import { useState, useRef } from "react";

const CATEGORIES = [
  {
    id: "coconut",
    emoji: "🥥",
    name: "มะพร้าว",
    color: "#2d5a1b",
    bg: "#e8f5e9",
    items: ["มะพร้าว"],
  },
  {
    id: "packaging",
    emoji: "🍶",
    name: "บรรจุภัณฑ์",
    color: "#1565c0",
    bg: "#e3f2fd",
    items: [
      "ขวด 250 ml + ฝา",
      "ขวด 200 ml + ฝาขาว + ฝาทอง",
      "ขวด 1000 ml + ฝา",
      "แก้ว",
      "ฝาโดม",
      "ฝาฮาฟ",
      "ถ้วยพุดดิ้ง",
    ],
  },
  {
    id: "bags",
    emoji: "🛍️",
    name: "ถุง & หลอด",
    color: "#6a1b9a",
    bg: "#f3e5f5",
    items: [
      "ถุงขยะดำ",
      "ถุงหิ้ว 12x20",
      "ถุงหิ้ว 8x16",
      "ถุงหิ้ว 6x14",
      "ถุงเดี่ยว",
      "ถุงคู่",
      "หลอดเขียวปลายช้อน",
      "หลอดน้ำตาลทอง",
      "หลอดขาวเล็ก",
      "ช้อนไอติม",
    ],
  },
  {
    id: "stickers",
    emoji: "🏷️",
    name: "สติกเกอร์ & กระดาษ",
    color: "#e65100",
    bg: "#fff3e0",
    items: [
      "สติกเกอร์ พุดดิ้ง",
      "สติกเกอร์ อโวคาโดพร้อมดื่ม",
      "สติกเกอร์ น้ำมะพร้าว",
      "สติกเกอร์ปิดฝา",
      "กระดาษจดเมนู",
      "กระดาษใบเสร็จ",
    ],
  },
  {
    id: "office",
    emoji: "🧴",
    name: "เบิกของออฟฟิศ",
    color: "#00695c",
    bg: "#e0f2f1",
    items: [
      "อโวคาโด",
      "น้ำผึ้ง",
      "แกลลอนใส่น้ำมะพร้าว",
      "หญ้าหวาน",
      "ขนมปังกรอบรสต่างๆ",
      "ถุงมือ",
      "น้ำบ่อดัก",
      "ยาฆ่ามด",
      "ลูกแม็ก",
    ],
  },
  {
    id: "macro_food",
    emoji: "🛒",
    name: "แม็คโคร - วัตถุดิบ",
    color: "#c62828",
    bg: "#ffebee",
    items: [
      "น้ำเชื่อม",
      "นมข้นหวาน",
      "ครีมเมอร์",
      "นมข้นจืด",
      "นมสด",
      "เม็ดแมงลัก",
      "งาดำ",
      "ผงวุ้น",
      "น้ำตาลทราย",
      "ปีโป้",
      "ลิควิด",
    ],
  },
  {
    id: "macro_clean",
    emoji: "🧹",
    name: "แม็คโคร - ทำความสะอาด",
    color: "#4527a0",
    bg: "#ede7f6",
    items: [
      "ทิชชู่",
      "น้ำยาเช็ดกระจก",
      "ซันไล",
      "น้ำยาซักผ้า",
      "น้ำยาถูพื้น",
    ],
  },
];

const BRANCHES = [
  "สาขา 1 ปตท. มีนบุรี-สุวินทวงศ์ (ขาออก)",
  "สาขา 2 ปตท. สุวินทวงศ์ กม.36 (ขาเข้า)",
  "สาขา 3 ปั๊มน้ำมันบางจาก สุขาภิบาล 3 (ขาเข้า)",
  "สาขา 4 OR Space รามคำแหง",
];

const today = () => {
  const d = new Date();
  return `${d.getDate().toString().padStart(2,"0")}/${(d.getMonth()+1).toString().padStart(2,"0")}/${d.getFullYear()+543}`;
};

export default function App() {
  const [step, setStep] = useState("form"); // form | preview
  const [branch, setBranch] = useState("");
  const [empName, setEmpName] = useState("");
  const [qtys, setQtys] = useState({});
  const [extra, setExtra] = useState("");
  const printRef = useRef();

  const setQty = (item, val) => {
    setQtys(prev => ({ ...prev, [item]: val }));
  };

  const filledCount = Object.values(qtys).filter(v => v && v !== "0" && v !== "").length;

  const handlePrint = () => {
    window.print();
  };

  if (step === "preview") {
    return (
      <div>
        {/* Print styles */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap');
          * { font-family: 'Sarabun', sans-serif; box-sizing: border-box; }
          @media print {
            .no-print { display: none !important; }
            body { margin: 0; }
            .print-area { padding: 8px; }
          }
          body { background: #f5f5f5; }
        `}</style>

        {/* Top bar - no print */}
        <div className="no-print" style={{background:"#2d5a1b",padding:"12px 16px",display:"flex",alignItems:"center",gap:12,position:"sticky",top:0,zIndex:10}}>
          <button onClick={() => setStep("form")} style={{background:"rgba(255,255,255,0.2)",border:"none",color:"#fff",padding:"8px 16px",borderRadius:8,fontSize:16,cursor:"pointer"}}>
            ← แก้ไข
          </button>
          <span style={{color:"#fff",fontWeight:700,fontSize:18,flex:1,textAlign:"center"}}>ตรวจสอบใบสั่งซื้อ</span>
          <button onClick={handlePrint} style={{background:"#fff",border:"none",color:"#2d5a1b",padding:"8px 16px",borderRadius:8,fontSize:16,fontWeight:700,cursor:"pointer"}}>
            🖨️ พิมพ์
          </button>
        </div>

        {/* Print area */}
        <div ref={printRef} className="print-area" style={{maxWidth:700,margin:"16px auto",background:"#fff",padding:"16px",borderRadius:8,boxShadow:"0 2px 8px rgba(0,0,0,0.1)"}}>
          {/* Header */}
          <div style={{textAlign:"center",borderBottom:"2px solid #2d5a1b",paddingBottom:8,marginBottom:12}}>
            <div style={{fontSize:20,fontWeight:700,color:"#2d5a1b"}}>บริษัท ลองหอม จำกัด (สำนักงานใหญ่)</div>
            <div style={{fontSize:15,color:"#555"}}>83 ซอยสามวา 20 แขวงบางชัน เขตคลองสามวา กรุงเทพมหานคร 10510</div>
            <div style={{fontSize:16,fontWeight:700,marginTop:4}}>ใบกำกับการรับ / ส่งพัสดุ</div>
          </div>

          {/* Info */}
          <table style={{width:"100%",borderCollapse:"collapse",marginBottom:12,fontSize:15}}>
            <tbody>
              <tr>
                <td style={{background:"#e8f5e9",padding:"6px 10px",fontWeight:700,border:"1px solid #ccc",width:"20%"}}>สาขา</td>
                <td style={{padding:"6px 10px",border:"1px solid #ccc",width:"30%"}}>{branch}</td>
                <td style={{background:"#e8f5e9",padding:"6px 10px",fontWeight:700,border:"1px solid #ccc",width:"20%"}}>วันที่สั่งซื้อ</td>
                <td style={{padding:"6px 10px",border:"1px solid #ccc",width:"30%"}}>{today()}</td>
              </tr>
              <tr>
                <td style={{background:"#e8f5e9",padding:"6px 10px",fontWeight:700,border:"1px solid #ccc"}}>ชื่อพนักงาน</td>
                <td style={{padding:"6px 10px",border:"1px solid #ccc"}} colSpan={3}>{empName}</td>
              </tr>
            </tbody>
          </table>

          {/* Items table */}
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:14}}>
            <thead>
              <tr style={{background:"#2d5a1b",color:"#fff"}}>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"8%"}}>ลำดับ</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"38%",textAlign:"left"}}>รายการ</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"12%"}}>จำนวนสั่ง</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"12%"}}>จำนวนส่ง</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"10%"}}>เกิน</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"10%"}}>ขาด</th>
                <th style={{padding:"6px 8px",border:"1px solid #ccc",width:"10%"}}>หมายเหตุ</th>
              </tr>
            </thead>
            <tbody>
              {(() => {
                let num = 1;
                const rows = [];
                CATEGORIES.forEach(cat => {
                  const catItems = cat.items.filter(item => qtys[item] && qtys[item] !== "0" && qtys[item] !== "");
                  if (catItems.length === 0) return;
                  rows.push(
                    <tr key={cat.id + "_header"}>
                      <td colSpan={7} style={{background:cat.bg,padding:"5px 8px",fontWeight:700,border:"1px solid #ccc",color:cat.color}}>
                        {cat.emoji} {cat.name}
                      </td>
                    </tr>
                  );
                  catItems.forEach(item => {
                    rows.push(
                      <tr key={item} style={{background: num%2===0?"#fafafa":"#fff"}}>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc",textAlign:"center"}}>{num++}</td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}>{item}</td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc",textAlign:"center",background:"#fff9c4",fontWeight:700}}>{qtys[item]}</td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                      </tr>
                    );
                  });
                });
                // Items with no qty (show all empty rows)
                CATEGORIES.forEach(cat => {
                  const emptyItems = cat.items.filter(item => !qtys[item] || qtys[item] === "0" || qtys[item] === "");
                  if (emptyItems.length === 0) return;
                  const hasAny = cat.items.some(item => qtys[item] && qtys[item] !== "0" && qtys[item] !== "");
                  if (!hasAny) {
                    rows.push(
                      <tr key={cat.id + "_header_empty"}>
                        <td colSpan={7} style={{background:cat.bg,padding:"5px 8px",fontWeight:700,border:"1px solid #ccc",color:cat.color}}>
                          {cat.emoji} {cat.name}
                        </td>
                      </tr>
                    );
                  }
                  emptyItems.forEach(item => {
                    rows.push(
                      <tr key={item+"_empty"} style={{background: num%2===0?"#fafafa":"#fff"}}>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc",textAlign:"center"}}>{num++}</td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}>{item}</td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                        <td style={{padding:"5px 8px",border:"1px solid #ccc"}}></td>
                      </tr>
                    );
                  });
                });
                if (extra) {
                  rows.push(
                    <tr key="extra">
                      <td colSpan={7} style={{padding:"5px 8px",border:"1px solid #ccc",background:"#fff8e1"}}>
                        <strong>เพิ่มเติม:</strong> {extra}
                      </td>
                    </tr>
                  );
                }
                return rows;
              })()}
            </tbody>
          </table>

          {/* Signatures */}
          <table style={{width:"100%",borderCollapse:"collapse",marginTop:16,fontSize:14}}>
            <tbody>
              <tr>
                {["ผู้อนุมัติส่ง","ผู้ตรวจสอบ","พนักงานขับรถ","ผู้รับพัสดุ"].map(s => (
                  <td key={s} style={{border:"1px solid #ccc",padding:"8px",textAlign:"center",background:"#e8f5e9",fontWeight:700}}>{s}</td>
                ))}
              </tr>
              <tr>
                {[0,1,2,3].map(i => (
                  <td key={i} style={{border:"1px solid #ccc",padding:"24px 8px 8px",textAlign:"center",fontSize:12}}>
                    (............/............/............)
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // FORM VIEW
  return (
    <div style={{minHeight:"100vh",background:"#f0f4f0",fontFamily:"'Sarabun',sans-serif"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap');
        * { font-family: 'Sarabun', sans-serif; box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button { opacity: 1; transform: scale(1.3); }
      `}</style>

      {/* Header */}
      <div style={{background:"#2d5a1b",padding:"16px",textAlign:"center",position:"sticky",top:0,zIndex:10,boxShadow:"0 2px 8px rgba(0,0,0,0.3)"}}>
        <div style={{color:"#fff",fontSize:20,fontWeight:700}}>🥥 LongD CoDo</div>
        <div style={{color:"#c8e6c9",fontSize:14}}>ใบสั่งซื้อวัตถุดิบ</div>
        {filledCount > 0 && (
          <div style={{background:"#ff8f00",color:"#fff",borderRadius:20,padding:"2px 12px",display:"inline-block",fontSize:13,marginTop:4}}>
            กรอกแล้ว {filledCount} รายการ
          </div>
        )}
      </div>

      <div style={{maxWidth:600,margin:"0 auto",padding:"12px"}}>

        {/* ข้อมูลทั่วไป */}
        <div style={{background:"#fff",borderRadius:12,padding:"16px",marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>
          <div style={{fontSize:17,fontWeight:700,color:"#2d5a1b",marginBottom:12}}>📋 ข้อมูลการสั่งซื้อ</div>

          <div style={{marginBottom:12}}>
            <label style={{display:"block",fontSize:16,fontWeight:600,marginBottom:6,color:"#333"}}>สาขา <span style={{color:"red"}}>*</span></label>
            <select value={branch} onChange={e=>setBranch(e.target.value)}
              style={{width:"100%",padding:"12px",fontSize:16,borderRadius:8,border:"2px solid #c8e6c9",background:"#fff",color:branch?"#333":"#999"}}>
              <option value="">-- เลือกสาขา --</option>
              {BRANCHES.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>

          <div>
            <label style={{display:"block",fontSize:16,fontWeight:600,marginBottom:6,color:"#333"}}>ชื่อพนักงาน <span style={{color:"red"}}>*</span></label>
            <input type="text" value={empName} onChange={e=>setEmpName(e.target.value)}
              placeholder="พิมพ์ชื่อ-นามสกุล"
              style={{width:"100%",padding:"12px",fontSize:16,borderRadius:8,border:"2px solid #c8e6c9"}} />
          </div>
        </div>

        {/* หมวดสินค้า */}
        {CATEGORIES.map(cat => (
          <div key={cat.id} style={{background:"#fff",borderRadius:12,marginBottom:12,overflow:"hidden",boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>
            {/* หัวหมวด */}
            <div style={{background:cat.color,padding:"12px 16px",display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:22}}>{cat.emoji}</span>
              <span style={{color:"#fff",fontWeight:700,fontSize:17}}>{cat.name}</span>
            </div>

            {/* รายการ */}
            <div style={{padding:"8px"}}>
              {cat.items.map((item, idx) => (
                <div key={item} style={{
                  display:"flex",alignItems:"center",padding:"10px 8px",
                  borderBottom: idx < cat.items.length-1 ? "1px solid #f0f0f0" : "none",
                  background: qtys[item] && qtys[item]!=="0" ? "#fffde7" : "transparent",
                  borderRadius:8,marginBottom:2
                }}>
                  <div style={{flex:1,fontSize:16,color:"#333"}}>{item}</div>
                  <input
                    type="number"
                    min="0"
                    value={qtys[item] || ""}
                    onChange={e => setQty(item, e.target.value)}
                    placeholder="0"
                    style={{
                      width:80,padding:"8px",fontSize:18,textAlign:"center",
                      borderRadius:8,border:"2px solid",
                      borderColor: qtys[item] && qtys[item]!=="0" ? cat.color : "#ddd",
                      background: qtys[item] && qtys[item]!=="0" ? "#fff9c4" : "#fafafa",
                      fontWeight: qtys[item] && qtys[item]!=="0" ? 700 : 400,
                      color: cat.color
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* เพิ่มเติม */}
        <div style={{background:"#fff",borderRadius:12,padding:"16px",marginBottom:80,boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>
          <label style={{display:"block",fontSize:16,fontWeight:700,color:"#333",marginBottom:8}}>
            ➕ เพิ่มเติม (ระบุชื่อและจำนวน)
          </label>
          <textarea value={extra} onChange={e=>setExtra(e.target.value)}
            placeholder="เช่น น้ำมะพร้าว 10 ลูก, ฯลฯ"
            rows={3}
            style={{width:"100%",padding:"12px",fontSize:15,borderRadius:8,border:"2px solid #ddd",resize:"vertical"}} />
        </div>
      </div>

      {/* ปุ่ม Generate - fixed bottom */}
      <div style={{position:"fixed",bottom:0,left:0,right:0,padding:"12px 16px",background:"#fff",boxShadow:"0 -2px 12px rgba(0,0,0,0.15)"}}>
        <button
          onClick={() => {
            if (!branch) { alert("กรุณาเลือกสาขาก่อนนะคะ 😊"); return; }
            if (!empName.trim()) { alert("กรุณาใส่ชื่อพนักงานก่อนนะคะ 😊"); return; }
            setStep("preview");
          }}
          style={{
            width:"100%",padding:"16px",fontSize:20,fontWeight:700,
            background:"#2d5a1b",color:"#fff",border:"none",borderRadius:12,
            cursor:"pointer",boxShadow:"0 4px 12px rgba(45,90,27,0.4)"
          }}
        >
          ✅ สร้างใบสั่งซื้อ {filledCount > 0 ? `(${filledCount} รายการ)` : ""}
        </button>
      </div>
    </div>
  );
}
