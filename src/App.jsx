import { useState } from "react";

const tipSizes = [{ mm: "2.5", label: "Infant", color: "#e8753b", ages: "6-12 months",  outerDiameter: "~4.2 mm base / 2.5 mm tip" },
  { mm: "3.0", label: "Toddler", color: "#e8a0bf", ages: "0-3 years",  outerDiameter: "~4.2 mm base / 3.0 mm tip" },
  { mm: "4.0", label: "Child/Teen", color: "#9dd09d", ages: "3-18 years", outerDiameter: "~5.2 mm base / 3-4.0 mm tip" },
  { mm: "4.0", label: "Adult", color: "#0e0e0d", ages: "  18+ years", touterDiameter: "~6.2 mm base / 4 mm tip" }, 
  { mm: "5.0", label: "Large Adult ", color: "#080875", ages: "18+ years", outerDiameter: "~6.2 mm base / 5.0 mm tip" }
];

const ageGroups = [

  {
    id: "infant",
    label: "Infants",
    age: "6\u201312 months",
    icon: "\u{1F476}",
    tipSize: "2.5",
    tipColor: "#e8a0bf",
    canalDiameter: "2.5–3.0 mm",
    canalLength: "12–16 mm",
    safeDepth: "6–8 mm",
    canUse: true,
    dangerLevel: 2,
    designNote: "Speculum tip length should be ≤ 6 mm",
    },

  {
    id: "toddler",
    label: "Toddlers",
    age: "1-3 years",
    icon: "\u{1F9D2}",
    tipSize: "3.0",
    tipColor: "#e8a0bf",
    canalDiameter: "3.0–3.5 mm",
    canalLength: "14–18 mm",
    safeDepth: "8–10 mm",
    canUse: true,
    dangerLevel: 2,
    designNote: "Tip length ≤ 8–9 mm",
    },
  
  {
    id: "child",
    label: "Children/Teens",
    age: "3\u201318 years",
    icon: "\u{1F466}",
    tipSize: "4.0",
    tipColor: "#e8c878",
    canalDiameter: "4.0–5.5 mm",
    canalLength: "16–22 mm",
    safeDepth: "10–14 mm",
    canUse: true,
    dangerLevel: 0,
    designNote: "Tip length ≤ 10–12 mm",
    },

  {
    id: "adult",
    label: "Adults",
    age: "6.0–7.5 mm",
    icon: "\u{1F9D1}",
    tipSize: "4.0\u20135.0",
    tipColor: "#78b8e0",
    canalDiameter: "6-7.5 mm",
    canalLength: "22–26 mm",
    safeDepth: "14–18 mm",
    canUse: true,
    dangerLevel: 0,
    designNote: "Tip length ≤ 12–15 mm",
    
    },
];

const safetyRules = [
  { num: "1", title: "Always Start with the Largest Tip", text: "A larger tip acts as a mechanical depth stop \u2014 it physically cannot reach the eardrum. Try the biggest recommended size first; only step down if it doesn\u2019t fit." },
  { num: "2", title: "Brace Against the Head", text: "Rest your 4th and 5th fingers on the patient\u2019s cheek or temple. If they move, the device moves with them." },
  { num: "3", title: "Stop at Any Resistance", text: "If the tip doesn\u2019t glide in smoothly, STOP. Never push through resistance." },
  { num: "4", title: "Outer Third Only", text: "Insert only into the cartilaginous portion (outer 1/3). You look THROUGH the speculum, not probe with it." },
  { num: "5", title: "Secure the Patient", text: "Children under 6 must be held by a second person. Sudden head movement is the #1 cause of otoscope injuries." },
];

function DangerBar({ level }) {
  const colors = ["#52a072", "#d8a040", "#d07848", "#c05050"];
  const labels = ["Low Risk", "Moderate", "High Caution", "Max Caution"];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 4 }}>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} style={{ width: 24, height: 7, borderRadius: 4, background: i <= level ? colors[level] : "#ddd", transition: "background 0.3s" }} />
      ))}
      <span style={{ fontSize: 10, fontWeight: 700, color: colors[level], letterSpacing: "0.05em", textTransform: "uppercase", marginLeft: 4 }}>{labels[level]}</span>
    </div>
  );
}

function CanalDiagram({ data }) {
  const canalW = 170;
  const isInfant = ["newborn", "infant", "toddler"].includes(data.id);
  const canalH = isInfant ? 28 : data.id === "child_small" ? 34 : data.id === "child" ? 40 : 48;
  const tipW = isInfant ? 35 : data.id === "child_small" ? 50 : data.id === "child" ? 65 : 80;
  const drumX = canalW + 35;
  const tipH = Math.max(canalH * 0.42, 12);
  const cameraW = isInfant ? 22 : 0;

  return (
    <svg viewBox="0 0 310 105" style={{ width: "100%", maxWidth: 340, display: "block", margin: "8px auto" }}>
      <defs>
        <linearGradient id={`g-${data.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f8f0e8" />
          <stop offset="100%" stopColor="#e8d8c8" />
        </linearGradient>
      </defs>
      {/* Canal */}
      <rect x={35} y={50 - canalH / 2} width={canalW} height={canalH} rx={4} fill={`url(#g-${data.id})`} stroke="#b8a898" strokeWidth={1.2} />
      {/* Eardrum */}
      <ellipse cx={drumX} cy={50} rx={3} ry={canalH / 2 - 2} fill="#f0d8b0" stroke="#c8a878" strokeWidth={1.5} />
      <text x={drumX + 9} y={46} fontSize={7} fill="#887060" fontFamily="monospace">Eardrum</text>
      <text x={drumX + 9} y={56} fontSize={7} fill="#887060" fontFamily="monospace">(TM)</text>
      {/* Camera body (for infant sizes) */}
      {isInfant && (
        <>
          <rect x={35 - cameraW} y={50 - tipH * 0.7} width={cameraW} height={tipH * 1.4} rx={3} fill="#a0b8d0" opacity={0.5} stroke="#6090b8" strokeWidth={1} />
          <text x={35 - cameraW / 2} y={50} fontSize={5.5} fill="#405870" dominantBaseline="middle" textAnchor="middle" fontWeight="bold">CAM</text>
        </>
      )}
      {/* Tip */}
      {isInfant ? (
        <polygon points={`${35},${50 - tipH * 0.7} ${35 + tipW},${50 - tipH / 2} ${35 + tipW},${50 + tipH / 2} ${35},${50 + tipH * 0.7}`} fill={data.tipColor} opacity={0.6} stroke={data.tipColor} strokeWidth={1} />
      ) : (
        <rect x={35} y={50 - tipH / 2} width={tipW} height={tipH} rx={3} fill={data.tipColor} opacity={0.55} stroke={data.tipColor} strokeWidth={1} />
      )}
      <text x={35 + tipW / 2} y={50} fontSize={isInfant ? 6.5 : 7} fill="#333" dominantBaseline="middle" textAnchor="middle" fontWeight="bold" fontFamily="monospace">
        {data.tipSize.split("\u2013")[0].split(" ")[0]} mm
      </text>
      {/* Safe depth bracket */}
      <line x1={isInfant ? 35 : 35} y1={86} x2={35 + tipW} y2={86} stroke="#5090c0" strokeWidth={1.5} />
      <line x1={isInfant ? 35 : 35} y1={82} x2={isInfant ? 35 : 35} y2={90} stroke="#5090c0" strokeWidth={1} />
      <line x1={35 + tipW} y1={82} x2={35 + tipW} y2={90} stroke="#5090c0" strokeWidth={1} />
      <text x={(isInfant ? 35 : 35) + tipW / 2} y={99} fontSize={7} fill="#5090c0" textAnchor="middle" fontFamily="monospace">max {data.safeDepth.split(" ")[0]} mm</text>
      {/* Buffer zone */}
      <rect x={35 + tipW + 4} y={50 - canalH / 2 + 2} width={drumX - tipW - 39} height={canalH - 4} rx={2} fill="#e08060" opacity={0.08} />
      <text x={(35 + tipW + 4 + drumX) / 2} y={50} fontSize={5.5} fill="#c07050" textAnchor="middle" dominantBaseline="middle" fontWeight="bold" opacity={0.5}>SAFETY BUFFER</text>
      <text x={10} y={56} fontSize={18}>{"\u{1F442}"}</text>
    </svg>
  );
}

export default function OtoscopeTipGuide() {
  const [selectedAge, setSelectedAge] = useState(null);
  const [activeTab, setActiveTab] = useState("guide");
  const selectedData = ageGroups.find((d) => d.id === selectedAge);

  return (
    <div style={{
      "--bg": "#faf7f3",
      "--card-bg": "#ffffff",
      "--card-border": "#e8e0d8",
      "--border": "#e8e2da",
      "--text": "#2c2420",
      "--text-muted": "#706858",
      "--accent": "#3878a8",
      "--accent-soft": "rgba(56,120,168,0.08)",
      "--danger": "#b84040",
      "--danger-soft": "rgba(184,64,64,0.06)",
      "--success": "#408860",
      "--success-soft": "rgba(64,136,96,0.08)",
      "--warn": "#c88820",
      "--warn-soft": "rgba(200,136,32,0.08)",
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      color: "var(--text)",
      background: "var(--bg)",
      minHeight: "100vh",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,500;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .tab-btn { background: none; border: none; color: var(--text-muted); font-size: 12.5px; font-weight: 500; padding: 10px 16px; cursor: pointer; border-bottom: 2px solid transparent; font-family: inherit; transition: all 0.2s; }
        .tab-btn:hover { color: var(--text); }
        .tab-btn.active { color: var(--accent); border-bottom-color: var(--accent); }
        .age-btn { background: var(--card-bg); border: 1.5px solid var(--card-border); border-radius: 10px; padding: 12px 10px; cursor: pointer; text-align: center; transition: all 0.25s; color: var(--text); font-family: inherit; min-width: 0; box-shadow: 0 1px 3px rgba(0,0,0,0.04); }
        .age-btn:hover { border-color: var(--accent); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(56,120,168,0.1); }
        .age-btn.selected { border-color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1.5px var(--accent), 0 4px 12px rgba(56,120,168,0.1); }
        .card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 12px; padding: 18px; box-shadow: 0 1px 4px rgba(0,0,0,0.03); }
        .tip-row { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 8px; background: var(--bg); margin-bottom: 6px; transition: background 0.2s; }
        .tip-row:hover { background: var(--accent-soft); }
        .note-item { padding: 5px 0; font-size: 12.5px; color: var(--text-muted); line-height: 1.5; border-bottom: 1px solid var(--border); display: flex; gap: 8px; align-items: baseline; }
        .note-item:last-child { border: none; }
        .cite-item { padding: 8px 10px; font-size: 11px; color: var(--text-muted); line-height: 1.5; background: var(--bg); border-radius: 6px; margin-bottom: 5px; border-left: 3px solid var(--accent); }
        .cite-item strong { color: var(--text); font-weight: 600; display: block; margin-bottom: 2px; font-size: 11.5px; }
        .safety-card { background: var(--bg); border-radius: 10px; padding: 14px; margin-bottom: 8px; border-left: 3px solid var(--warn); }
        .section-label { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }
        .badge { display: inline-block; padding: 3px 9px; border-radius: 20px; font-size: 10px; font-weight: 700; font-family: 'JetBrains Mono', monospace; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Header */}
      <div style={{ padding: "24px 20px 0", maxWidth: 720, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "linear-gradient(135deg, #e8d8c8, #d0c0b0)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{"\u{1F52C}"}</div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2 }}>Otoscope Speculum Sizing Guide</h1>
            <p style={{ fontSize: 11.5, color: "var(--text-muted)", marginTop: 2 }}>Home-Use Digital Otoscope ~ 3.9 mm Camera Module</p>
          </div>
        </div>

       

        <div style={{ display: "flex", borderBottom: "1px solid var(--border)", marginTop: 12 }}>
          {[{ key: "guide", label: "Age Guide" }, { key: "tips", label: "Tip Sizes" }].map((t) => (
            <button key={t.key} className={`tab-btn ${activeTab === t.key ? "active" : ""}`} onClick={() => setActiveTab(t.key)}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "18px 20px 40px", maxWidth: 720, margin: "0 auto" }}>

        {activeTab === "guide" && (<>
          <p className="section-label">Select age group</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(85px, 1fr))", gap: 6, marginBottom: 18 }}>
            {ageGroups.map((d) => (
              <button key={d.id} className={`age-btn ${selectedAge === d.id ? "selected" : ""}`} onClick={() => setSelectedAge(d.id)}>
                <div style={{ fontSize: 16, marginBottom: 2 }}>{d.icon}</div>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--accent)", marginBottom: 1 }}>{d.label}</div>
                <div style={{ fontSize: 9, color: "var(--text-muted)" }}>{d.age}</div>
              </button>
            ))}
          </div>

          {selectedData ? (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <div className="card" style={{ borderColor: selectedData.tipColor, borderWidth: 2 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div>
                    <div className="section-label">Recommended tip</div>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span style={{ fontSize: 32, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "var(--accent)" }}>{selectedData.tipSize}</span>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>mm speculum</span>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{selectedData.designNote}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div className="section-label">Age range</div>
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{selectedData.age}</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 16 }}>
                  <div><div className="section-label">Canal diameter</div><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600 }}>{selectedData.canalDiameter}</div></div>
                  <div><div className="section-label">Canal length</div><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600 }}>{selectedData.canalLength}</div></div>
                  <div><div className="section-label">Max safe insertion</div><div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 600, color: "var(--accent)" }}>{selectedData.safeDepth}</div></div>
                  <div><div className="section-label">Risk level</div><DangerBar level={selectedData.dangerLevel} /></div>
                </div>
              </div>

              

            

             
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-muted)" }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>{"\u{1F446}"}</div>
              <div style={{ fontSize: 13 }}>Select an age group to see recommended tip size, anatomy data, and supporting citations.</div>
            </div>
          )}
        </>)}

        {activeTab === "tips" && (<>
          <div style={{ background: "var(--accent-soft)", border: "1px solid rgba(56,120,168,0.15)", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", marginBottom: 4 }}>5-Size Speculum System</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)", lineHeight: 1.5 }}>
              All specula use a tapered funnel design. The 3.9 mm camera stays at the wide base while the narrow end enters the canal. For infants (3.0 mm tip), the camera sits behind the speculum and views through the funnel. The same approach is used by TytoCare and other FDA-registered telehealth otoscopes.
            </div>
          </div>

          
          <div className="card" style={{ padding: 12 }}>
            {[...tipSizes].reverse().map((t, i) => (
              <div key={t.mm} className="tip-row">
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'JetBrains Mono', monospace", fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0, textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}>{t.mm}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.label}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-muted)" }}>{t.ages}</div>
                  <div style={{ fontSize: 9.5, color: "var(--text-muted)", fontStyle: "italic" }}>{t.type}</div>
                </div>
                
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: 12, borderLeft: "3px solid var(--accent)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)", marginBottom: 6 }}>Why Largest First?</div>
            <div style={{ fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.6 }}>
              A wider speculum acts as a mechanical depth stop as it physically cannot advance deep enough to contact the eardrum. It also provides a wider field of view. Step down only when the largest size does not fit comfortably.
            </div>
          </div>


          
        </>)}

        {activeTab === "anatomy" && (<>
          

          

          <div className="card" style={{ marginTop: 14 }}>
            <div className="section-label">Pinna technique by age</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
              <div style={{ background: "var(--bg)", borderRadius: 8, padding: 12, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 16, marginBottom: 4 }}>{"\u{1F476}"}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>Under 3 years</div>
                <div style={{ fontSize: 10.5, color: "var(--text-muted)", lineHeight: 1.5 }}>Pull ear <strong style={{ color: "var(--accent)" }}>DOWN & BACK</strong></div>
              </div>
              <div style={{ background: "var(--bg)", borderRadius: 8, padding: 12, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 16, marginBottom: 4 }}>{"\u{1F9D1}"}</div>
                <div style={{ fontSize: 11.5, fontWeight: 700, marginBottom: 3 }}>3 years and up</div>
                <div style={{ fontSize: 10.5, color: "var(--text-muted)", lineHeight: 1.5 }}>Pull ear <strong style={{ color: "var(--accent)" }}>UP & BACK</strong></div>
              </div>
            </div>
          </div>

         

          <div className="card" style={{ marginTop: 12 }}>
            <div className="section-label">Ear canal anatomy reference</div>
            <div style={{ fontSize: 10.5, color: "var(--text-muted)", lineHeight: 2, fontFamily: "'JetBrains Mono', monospace" }}>
              <div>Newborn  \u00B7 ~13 mm long \u00B7 ~3.5 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>3.0 mm tip</span></div>
              <div>6 mo     \u00B7 ~15 mm long \u00B7 ~4.5 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>3.0 mm tip</span></div>
              <div>1\u20133 yrs  \u00B7 ~17 mm long \u00B7 ~5.0 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>3.0 mm tip</span></div>
              <div>3\u20136 yrs  \u00B7 ~20 mm long \u00B7 ~5.5 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>4.0 mm tip</span></div>
              <div>6\u201312 yrs \u00B7 ~23 mm long \u00B7 ~7.0 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>5.0 mm tip</span></div>
              <div>12+ yrs  \u00B7 ~25 mm long \u00B7 ~8.0 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>6.0 mm tip</span></div>
              <div>Adult    \u00B7 ~25 mm long \u00B7 ~7\u201310 mm diam \u00B7 {"\u2192"} <span style={{ color: "var(--accent)" }}>6\u20137.0 mm tip</span></div>
            </div>
          </div>
        </>)}
      </div>
    </div>
  );
}
