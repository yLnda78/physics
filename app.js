const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUBJ={M:'Mathematics',P:'Physics',C:'Computational Physics',R:'Projects and Research'};
const RES=[["Khan Academy Math","https://www.khanacademy.org/math"],["OpenStax Precalculus","https://openstax.org/details/books/precalculus-2e"],["MIT 18.01SC Calculus","https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/"],["MIT 18.02SC Multivariable Calculus","https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/"],["MIT 18.06SC Linear Algebra","https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"],["MIT 18.03SC Differential Equations","https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/"],["Harvard Stat 110","https://stat110.hsites.harvard.edu/youtube"],["MIT 18.05 Probability & Statistics","https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2014/"],["MIT 8.01SC Classical Mechanics","https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/"],["MIT 8.02 E&M","https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/"],["MIT 8.03SC Vibrations & Waves","https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/"],["MIT 8.04 Quantum Physics I","https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"],["OpenStax University Physics Vol. 1","https://openstax.org/details/books/university-physics-volume-1"],["OpenStax University Physics Vol. 2","https://openstax.org/details/books/university-physics-volume-2"],["OpenStax University Physics Vol. 3","https://openstax.org/details/books/university-physics-volume-3"],["Harvard CS50 Python","https://cs50.harvard.edu/python/"],["NumPy","https://numpy.org/learn/"],["Matplotlib","https://matplotlib.org/stable/tutorials/"],["Pandas","https://pandas.pydata.org/docs/getting_started/"],["SciPy","https://docs.scipy.org/doc/scipy/tutorial/"],["NASA Exoplanet Archive","https://exoplanetarchive.ipac.caltech.edu/"],["NASA Exoplanets","https://science.nasa.gov/exoplanets/"],["Google Scholar","https://scholar.google.com/"],["arXiv","https://arxiv.org/"],["Zotero","https://www.zotero.org/"],["Overleaf","https://www.overleaf.com/learn"],["PhET Simulations","https://phet.colorado.edu/"]];
const RR=[[1,10,[0,1]],[11,22,[2,0]],[23,29,[2]],[30,34,[8,12]],[35,42,[3]],[43,46,[4]],[47,51,[5]],[52,56,[9,13]],[57,57,[6,7]],[58,62,[10,12,25]],[63,65,[12]],[66,69,[14]],[70,73,[11,14]],[74,74,[15]],[75,75,[16]],[76,77,[17,18,19]],[78,79,[21,22,23,24]],[80,86,[20,21,22,25]],[87,90,[24,23,21]]];
const P=[["Mathematical Foundation",1,10,"Menguasai aritmetika, aljabar, fungsi, geometri, trigonometri, vektor; dasar fisika (SI, notasi ilmiah, analisis dimensi, kinematika)."],["Calculus I",11,22,"Menguasai limit, turunan, aplikasi turunan, integral, dan Teorema Dasar Kalkulus."],["Calculus II + Classical Mechanics",23,34,"Menguasai teknik integrasi, deret, koordinat polar; memahami hukum Newton, energi, momentum, rotasi, gravitasi."],["Calculus III + Linear Algebra",35,46,"Menguasai kalkulus multivariabel, kalkulus vektor, dan aljabar linear."],["Differential Equations + E&M + Statistics",47,57,"Menyelesaikan persamaan diferensial; memahami listrik-magnet hingga persamaan Maxwell; probabilitas, statistika, analisis galat."],["Waves + Thermodynamics",58,65,"Memahami osilasi, gelombang, optik, dan termodinamika."],["Modern Physics + Quantum Mechanics",66,73,"Memahami relativitas khusus, fisika atom/inti, dan mekanika kuantum pengantar."],["Computational Physics + Projects + Research",74,90,"Menguasai Python ilmiah dan metode numerik; menyelesaikan dua proyek, satu paper riset, dan satu presentasi."]];
const COURSES={M:[["Precalculus Foundation",1,10],["Calculus I",11,22],["Calculus II",23,29],["Calculus III",35,42],["Linear Algebra",43,46],["Differential Equations",47,51],["Statistics",57,57]],P:[["Physics Foundation",1,10],["Classical Mechanics",30,34],["Electricity and Magnetism",52,56],["Waves and Optics",58,62],["Thermodynamics",63,65],["Modern Physics",66,69],["Introductory Quantum Mechanics",70,73]],C:[["Computational Physics",74,77]]};
const W=`Basic Arithmetic, Fractions, Decimals, Integers
Exponents, Roots, Order of Operations
Algebraic Expressions and Simplification
Linear Equations and Inequalities
Polynomials and Factoring
Quadratic Equations
Functions, Relations and Graphs
Geometry and Coordinate Systems
Trigonometry and Trigonometric Functions
Precalculus Review, Vectors and Assessment
Functions and Limits
Continuity
Definition of Derivatives
Differentiation Rules
Chain Rule
Implicit Differentiation
Related Rates
Applications of Derivatives
Optimization
Antiderivatives and Indefinite Integrals
Definite Integrals and Riemann Sums
Fundamental Theorem of Calculus and Final Assessment
Integration by Parts
Trigonometric Integrals and Substitution
Partial Fractions and Improper Integrals
Sequences and Series
Convergence and Divergence
Power Series and Taylor Series
Parametric Equations and Polar Coordinates
Kinematics and Newton's Laws
Free-Body Diagrams, Friction and Circular Motion
Work, Energy and Conservation of Energy
Momentum, Impulse and Collisions
Rotational Motion, Torque and Gravitation
Three-Dimensional Coordinate Systems
Vectors in Three Dimensions
Vector Functions
Partial Derivatives
Gradient and Directional Derivatives
Double Integrals
Triple Integrals and Coordinate Transformations
Line Integrals and Vector Calculus
Matrices and Systems of Linear Equations
Gaussian Elimination, Determinants and Inverses
Vector Spaces, Basis and Linear Transformations
Eigenvalues, Eigenvectors and Orthogonality
Introduction to Differential Equations
First-Order Differential Equations
Second-Order Differential Equations
Systems of Differential Equations
Initial Value Problems and Numerical Solutions
Electric Charge, Coulomb's Law and Electric Fields
Electric Potential, Gauss's Law and Capacitance
Electric Current, Resistance and DC Circuits
Magnetic Fields, Magnetic Forces and Induction
Maxwell's Equations and Electromagnetic Waves
Probability, Distributions, Statistics and Error Analysis
Simple Harmonic Motion
Damped and Forced Oscillations, Resonance
Wave Motion, Superposition and Standing Waves
Interference, Diffraction and Sound
Reflection, Refraction, Mirrors and Lenses
Temperature, Heat and Thermal Expansion
Ideal Gas Law, Internal Energy and First Law
Heat Engines, Second Law and Entropy
Special Relativity
Photoelectric Effect and Photon Theory
Matter Waves and Atomic Models
Atomic Spectra and Nuclear Physics
Introduction to Quantum Theory and Wave Functions
Schrödinger Equation and Particle in a Box
Quantum Tunneling and Quantum Harmonic Oscillator
Quantum Operators, Eigenstates and Final Assessment
Python Scientific Computing Review
NumPy and Scientific Arrays
Matplotlib, Pandas and SciPy
Numerical Integration and Differential Equations
Select Two Projects and Formulate Research Questions
Literature Review and Project Methodology
Project 1 — Implementation
Project 1 — Analysis and Validation
Project 1 — Documentation
Project 2 — Implementation
Project 2 — Data Collection and Analysis
Project 2 — Results and Validation
Project 2 — Documentation
Research Paper Writing — Abstract, Introduction and Theory
Research Paper Writing — Methodology, Results and Discussion
Research Paper Revision and Presentation Preparation
Research Presentation, Portfolio and Final Evaluation`.split('\n');
const subj=w=>w>=78?'R':w>=74?'C':(w>=30&&w<=34)||(w>=52&&w<=56)||(w>=58&&w<=73)?'P':'M';
const T=W.map((x,i)=>({id:'w'+(i+1),w:i+1,title:x,subj:subj(i+1),subs:x.split(/, | and /)}));
T.push({id:'pf',w:10,title:'Physics Foundation',subj:'P',subs:['SI Units','Scientific Notation','Dimensional Analysis','Basic Kinematics']},{id:'c0',w:74,title:'Computational Physics Core Skills',subj:'C',subs:['Python Fundamentals','NumPy','Matplotlib','Pandas','SciPy','Numerical Integration','Numerical Differential Equations','Scientific Data Analysis','Data Visualization','Numerical Methods']},{id:'final',w:91,title:'Final Five Days (28 Aug – 1 Sep 2028)',subj:'R',subs:['Review all completed subjects','Review weak topics','Organize notes and problem sets','Check project repositories','Finalize research portfolio','Export academic progress report']});
// 90 topik dipadatkan ke 86 minggu (topik 1+2, 74+75, 81+82, 85+86 berbagi minggu) + 1 minggu penutup. ID tetap, progres aman.
const nw=o=>o-[2,75,82,86].filter(x=>o>=x).length;
T.forEach(t=>{t.o=t.w;t.w=nw(t.o)});T.sort((a,b)=>a.o-b.o);
const ow=w=>T.find(t=>t.w==w).o;
const mig=o=>{if(o&&o.per!=2){o.start='2027-01-04';o.deadline='2028-09-01';o.per=2}return o||{}};
const PR=[["Double Pendulum Simulation","Calculus I–II, Classical Mechanics, Python/SciPy (ODE)","Bagaimana sensitivitas terhadap kondisi awal memengaruhi gerak kacau pendulum ganda?"],["Orbital Mechanics Simulation","Hukum Newton & gravitasi, vektor, integrasi numerik","Seberapa baik metode Euler, RK4, dan Verlet menjaga energi dan momentum sudut orbit?"],["Light and Wave Experiments","Waves & Optics, NumPy, Matplotlib","Seberapa cocok pola interferensi/difraksi hasil simulasi atau eksperimen dengan teori?"],["Exoplanet Transit Analysis","Statistics, Pandas, Matplotlib, NASA Exoplanet Archive","Dapatkah periode dan kedalaman transit diestimasi dari data light curve publik?"],["Quantum Computational Study (Schrödinger 1D)","Linear Algebra, Differential Equations, Intro Quantum Mechanics","Seberapa akurat solusi numerik Schrödinger 1D dibanding solusi analitik?"]];
const ST=['Not Started','In Progress','Completed','Needs Review'];
const def=()=>({start:'2027-01-04',deadline:'2028-09-01',target:13,theme:'dark',sched:[["Mathematics",2],["Mathematics",2],["Physics",2],["Mathematics",2],["Physics / Python",2],["Problem Sets + Weekly Assessment",3],["Rest / Recovery",0]],st:{},log:{},extra:{},notes:[],proj:{},tg:{},gh:{repo:'yLnda78/',path:'physics-prep-data.json',auto:false}});
const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let S=Object.assign(def(),mig(L('pp_v1')||{})),pg=location.hash.slice(1)||'dash',Q='',F='',OP=new Set(),sel='',ne=null,tm,cm=new Date();cm.setDate(1);
const tok=()=>localStorage.getItem('pp_tok')||'';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=s=>new Date(s+'T00:00:00'),addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),today=D(iso(new Date()));
const dd=d=>d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const g=id=>S.st[id]||(S.st[id]={status:'Not Started',subs:{},sc:[]});
function save(){try{localStorage.setItem('pp_v1',JSON.stringify(S))}catch(e){}clearTimeout(tm);if(S.gh.auto&&tok()&&/\//.test(S.gh.repo))tm=setTimeout(push,15000)}
const pof=w=>w>90?7:P.findIndex(p=>w>=p[1]&&w<=p[2]);
const res=t=>t.id=='pf'?[8,12]:t.id=='c0'?[15,16,17,18,19]:t.id=='final'?[21,23,24]:(RR.find(r=>t.o>=r[0]&&t.o<=r[1])||[0,0,[0]])[2];
const lab=t=>t.id=='pf'?'Fnd':t.id=='c0'?'Core':t.id=='final'?'Final':'W'+t.w;
const pct=a=>a.length?Math.round(a.filter(t=>g(t.id).status=='Completed').length/a.length*100):0;
const SC={M:"var(--c1)",P:"var(--c2)",C:"var(--c3)",R:"var(--c4)"},PC=["var(--c1)","var(--c2)","var(--c3)","var(--c4)","var(--c5)"];let sc=0;
const pb=(p,c)=>`<div class=bar><i style="width:${p}%${c?`;background:${c}`:''}"></i></div>`;
function curW(){const n=Math.round((today-D(S.start))/864e5);return Math.min(Math.max(Math.floor(n/7)+1,1),87)}
function hrs(){const a=Array(92).fill(0);for(const[k,v]of Object.entries(S.log))if(v.s=='done'){const d=Math.round((D(k)-D(S.start))/864e5);if(d>=0)a[Math.floor(d/7)+1]+=+v.h||0}return a}
function streak(){let n=0,d=today;if(S.log[iso(d)]?.s!='done')d=addD(d,-1);for(;;d=addD(d,-1)){const k=iso(d);if(S.log[k]?.s=='done')n++;else if(d.getDay()==0&&!S.log[k])continue;else break}return n}
function tasks(d){const k=iso(d),n=Math.round((d-D(S.start))/864e5),o=[];if(n>=0&&d<=D(S.deadline)){const[l,h]=S.sched[(d.getDay()+6)%7];if(+h>0)o.push({l,h:+h})}(S.extra[k]||[]).forEach(e=>o.push({l:e.l+' (jadwal ulang dari '+e.f+')',h:e.h}));return o}
function bars(v,l){const w=Math.max(v.length*30,300),h=130,m=Math.max(S.target,...v,1);return `<div style="overflow-x:auto"><svg width="${w}" height="${h+22}">${v.map((x,i)=>`<rect x="${i*30+4}" y="${h-x/m*h}" width="22" height="${x/m*h}" fill="${x>=S.target?'var(--c3)':'var(--c1)'}"><title>${l[i]}: ${x} jam</title></rect><text x="${i*30+15}" y="${h+14}" font-size="9" text-anchor="middle" fill="var(--t2)">${l[i]}</text>`).join('')}<line x1="0" x2="${w}" y1="${h-S.target/m*h}" y2="${h-S.target/m*h}" stroke="var(--c4)" stroke-dasharray="4"/></svg></div><div class=k>Garis kuning = target ${S.target} jam/minggu</div>`}
const stat=(k,v)=>`<div class=c style="border-top:3px solid var(--c${sc++%5+1})"><div class=k>${k}</div><div class=v>${v}</div></div>`;
const vis=t=>(!Q||(t.title+t.subs.join(' ')).toLowerCase().includes(Q.toLowerCase()))&&(!F||g(t.id).status==F);
const filt=()=>`<div class=row style="margin-bottom:12px"><input id=q type=text style="max-width:260px" placeholder="Cari topik…" value="${esc(Q)}" onchange="Q=this.value;render()"><select onchange="F=this.value;render()"><option value="">Semua status</option>${ST.map(s=>`<option ${F==s?'selected':''}>${s}</option>`).join('')}</select></div>`;
function card(t){const s=g(t.id),o=s.ov||{},n=t.subs.filter((_,i)=>s.subs[i]).length,id=t.id,rs=res(t);
return `<details data-id="${id}" style="border-left:4px solid ${SC[t.subj]}"${OP.has(id)?' open':''}><summary><b>${lab(t)}</b> ${esc(o.title||t.title)} <span class=k>${n}/${t.subs.length} subtopik</span> <span class="s-${s.status.replace(' ','')}">● ${s.status}</span></summary><div>
<p class=k>ID ${id} · ${SUBJ[t.subj]} · Phase ${pof(t.o)+1} · Estimasi ${id[0]=='w'?13:'—'} jam (target mingguan)</p>
<label class=k>Nama topik (bisa diedit)</label><input type=text value="${esc(o.title||t.title)}" onchange="ovr('${id}','title',this.value)">
<label class=k>Learning objective</label><textarea onchange="ovr('${id}','obj',this.value)">${esc(o.obj??'Memahami dan mampu mengerjakan soal tentang: '+t.subs.join('; ')+'.')}</textarea>
<div class=k>Subtopik</div>${t.subs.map((x,i)=>`<label><input type=checkbox ${s.subs[i]?'checked':''} onchange="sub('${id}',${i},this.checked)"> ${esc(x)}</label>`).join('')}
<div class=k style="margin-top:6px">Resources</div>${rs.map(r=>`<a target=_blank rel=noopener href="${RES[r][1]}">${RES[r][0]}</a>`).join(' · ')}
<label class=k>Latihan soal</label><textarea onchange="ovr('${id}','ex',this.value)">${esc(o.ex??'Kerjakan 10–15 soal latihan dari sumber di atas untuk tiap subtopik.')}</textarea>
<label class=k>Pertanyaan assessment</label><textarea onchange="ovr('${id}','aq',this.value)">${esc(o.aq??'Quiz mingguan (Sabtu). Lulus minimal 80%.')}</textarea>
<div class=row style="margin:8px 0">Status <select onchange="up('${id}','status',this.value)">${ST.map(x=>`<option ${s.status==x?'selected':''}>${x}</option>`).join('')}</select><span class=k>Selesai: ${s.done||'—'}</span> Durasi aktual <input type=number step=.5 min=0 style="width:70px" value="${s.act||''}" onchange="up('${id}','act',this.value)"> jam</div>
<div class=row>Skor <input id="sc${id}" type=number min=0 max=100 style="width:70px">% <button onclick="addSc('${id}')">Simpan skor</button><span class=k>Riwayat: ${s.sc.map(x=>x.v+'%').join(', ')||'—'} (lulus ≥80%, di bawah itu = Needs Review)</span></div>
<label class=k>Catatan pribadi</label><textarea onchange="up('${id}','notes',this.value)">${esc(s.notes||'')}</textarea></div></details>`}
function ovr(id,k,v){const s=g(id);(s.ov=s.ov||{})[k]=v;save();render()}
function up(id,k,v){const s=g(id);s[k]=v;if(k=='status')s.done=v=='Completed'?iso(new Date()):'';save();render()}
function sub(id,i,v){g(id).subs[i]=v;save();render()}
function addSc(id){const v=+$('#sc'+id).value;if(isNaN(v)||$('#sc'+id).value==='')return;const s=g(id);s.sc.push({v,d:iso(new Date())});if(v<80)s.status='Needs Review';save();render()}
function dash(){sc=0;const cw=curW(),c=n=>T.filter(t=>g(t.id).status==n).length,h=hrs(),ph=P[pof(ow(cw))],left=Math.round((D(S.deadline)-today)/864e5),cur=T.filter(t=>t.w==cw||false),b=Math.max(1,cw-11),ups=[];
for(let i=0;i<7&&ups.length<5;i++){const d=addD(today<D(S.start)?D(S.start):today,i),t=tasks(d);if(t.length)ups.push(`<div>${dd(d)} — ${esc(t.map(x=>x.l+' ('+x.h+'j)').join(', '))}</div>`)}
return `<h2>Dashboard</h2>${today<D(S.start)?`<div class=c>Belajar dimulai ${dd(D(S.start))}.</div>`:''}<div class=g>${stat('Overall progress',pct(T)+'%')}${stat('Completed',c('Completed'))}${stat('In Progress',c('In Progress'))}${stat('Not Started',c('Not Started'))}${stat('Needs Review',c('Needs Review'))}${stat('Jam minggu ini',(h[cw]||0)+' / '+S.target)}${stat('Study streak',streak()+' hari')}${stat('Phase',`<span style="font-size:14px">${pof(ow(cw))+1}. ${esc(ph[0])}</span>`)}${stat('Minggu ke',cw+' / 87')}${stat('Subject',`<span style="font-size:15px">${SUBJ[subj(ow(cw))]}</span>`)}${stat('Countdown',left+' hari')}</div>
<div class=c><b>Progress per bidang</b>${Object.keys(SUBJ).map(k=>`<div class=k style="margin-top:8px">${SUBJ[k]} — ${pct(T.filter(t=>t.subj==k))}%</div>${pb(pct(T.filter(t=>t.subj==k)),SC[k])}`).join('')}</div>
<div class=c><b>Learning targets minggu ${cw}</b>${cur.map(t=>`<div>${lab(t)} ${esc(g(t.id).ov?.title||t.title)} <span class="s-${g(t.id).status.replace(' ','')}">● ${g(t.id).status}</span></div>`).join('')}</div>
<div class=c><b>Sesi mendatang</b>${ups.join('')||'<div class=k>Tidak ada.</div>'}</div>
<div class=c><b>Weekly completion (jam belajar, 12 minggu)</b>${bars(Array.from({length:12},(_,i)=>h[b+i]||0),Array.from({length:12},(_,i)=>'W'+(b+i)))}</div>`}
function road(){let o=`<h2>Roadmap</h2>${filt()}`;P.forEach((p,i)=>{const ts=T.filter(t=>pof(t.o)==i),vs=ts.filter(vis);if(!vs.length)return;const a=nw(p[1]),b=nw(p[2]),s=addD(D(S.start),7*(a-1)),e=i==7?D(S.deadline):addD(D(S.start),7*b-1),sj=[...new Set(ts.map(t=>SUBJ[t.subj]))],rs=[...new Set(ts.flatMap(res))];
o+=`<details data-id="p${i}"${OP.has('p'+i)||Q||F?' open':''}><summary><b>Phase ${i+1} — ${p[0]}</b> <span class=k>${dd(s)} – ${dd(e)} · Weeks ${a}–${i==7?87:b} · ${Math.round((e-s)/864e5)+1} hari · ${pct(ts)}% selesai</span></summary><div>${pb(pct(ts))}<p><b>Learning objectives:</b> ${p[3]}</p><p><b>Subjects:</b> ${sj.join(', ')}</p><p><b>Resources:</b> ${rs.map(r=>`<a target=_blank rel=noopener href="${RES[r][1]}">${RES[r][0]}</a>`).join(' · ')}</p><p><b>Assessment:</b> Quiz mingguan (Sabtu) + assessment akhir phase, lulus ≥80%.</p>${vs.map(t=>{const k=addD(D(S.start),7*(t.w-1));return (t.id!='final'?`<div class=k>Week ${t.w} · ${dd(k)}</div>`:'')+card(t)}).join('')}</div></details>`});return o}
function subjPage(k){return `<h2>${SUBJ[k]}</h2>${filt()}`+(COURSES[k]||[]).map(([n,a,b])=>{const ts=T.filter(t=>t.subj==k&&t.o>=a&&t.o<=b);const vs=ts.filter(vis);return vs.length?`<h3 style="color:${SC[k]}">${n} — ${pct(ts)}%</h3>${pb(pct(ts),SC[k])}<div style="margin-top:8px">${vs.map(card).join('')}</div>`:''}).join('')}
function proj(){const ns=PR.filter((_,i)=>S.proj[i]?.sel).length,f=(i,k,l,ty)=>`<label class=k>${l}</label>${ty=='t'?`<textarea onchange="pj(${i},'${k}',this.value)">${esc(S.proj[i]?.[k]||'')}</textarea>`:`<input type=url value="${esc(S.proj[i]?.[k]||'')}" onchange="pj(${i},'${k}',this.value)">`}`;
return `<h2>Projects and Research</h2><div class=c>Pilih 2 proyek utama (terpilih ${ns}/2).<div class=row><label><input type=checkbox ${S.tg.paper?'checked':''} onchange="S.tg.paper=this.checked;save();render()"> One completed research paper</label><label><input type=checkbox ${S.tg.pres?'checked':''} onchange="S.tg.pres=this.checked;save();render()"> One research presentation</label></div></div>`+PR.map((p,i)=>{const q=S.proj[i]||{};return `<details data-id="pr${i}"${OP.has('pr'+i)?' open':''}><summary><b>${p[0]}</b> ${q.sel?'<span class=s-Completed>● Dipilih</span>':''} <span class=k>${q.prog||0}%</span></summary><div><label><input type=checkbox ${q.sel?'checked':''} onchange="pj(${i},'sel',this.checked)"> Pilih sebagai proyek utama</label><p><b>Prerequisites:</b> ${p[1]}</p><p><b>Research question:</b> ${p[2]}</p><label class=k>Progress ${q.prog||0}%</label><input type=range min=0 max=100 value="${q.prog||0}" onchange="pj(${i},'prog',+this.value)">${f(i,'notes','Research notes','t')}${f(i,'repo','Code repository URL','u')}${f(i,'data','Data and results','t')}${f(i,'report','Final report (catatan/URL)','t')}${f(i,'pres','Research presentation (catatan/URL)','t')}</div></details>`}).join('')+`<div class=c><b>Topik Projects & Research (Phase 8)</b></div>${T.filter(t=>t.subj=='R').map(card).join('')}`}
function pj(i,k,v){const q=S.proj[i]=S.proj[i]||{};if(k=='sel'&&v&&PR.filter((_,j)=>S.proj[j]?.sel).length>=2){alert('Maksimal 2 proyek utama.');render();return}q[k]=v;save();render()}
function cal(){const y=cm.getFullYear(),mo=cm.getMonth(),off=(new Date(y,mo,1).getDay()+6)%7,n=new Date(y,mo+1,0).getDate();let c=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<b class=k>${x}</b>`).join('');for(let i=0;i<off;i++)c+='<span></span>';
for(let i=1;i<=n;i++){const d=new Date(y,mo,i),k=iso(d),l=S.log[k],t=tasks(d),tag=l?(l.s=='done'?'✓ '+l.h+'j':'✗ terlewat'):(t.length&&d<today?'? belum dicatat':'');c+=`<div style="${k==sel?'outline:2px solid var(--pr);':''}${k==iso(today)?'background:color-mix(in srgb,var(--pr) 18%,transparent)':''}" onclick="sel='${k}';render()"><b>${i}</b><br>${t.length?esc(t[0].l.slice(0,16)):''}<br><span style="color:${l?.s=='done'?'var(--ok)':'var(--wa)'}">${tag}</span></div>`}
let det='';if(sel){const d=D(sel),t=tasks(d),w=Math.floor(Math.round((d-D(S.start))/864e5)/7)+1,tp=T.filter(x=>x.w==w&&x.id!='pf'&&x.id!='c0'),l=S.log[sel];
det=`<div class=c><b>${dd(d)}</b> ${tp.length?`<div class=k>Topik minggu ${w}: ${tp.map(x=>esc(g(x.id).ov?.title||x.title)).join(' + ')}</div>`:''}${t.map(x=>`<div>${esc(x.l)} — ${x.h} jam</div>`).join('')||'<div class=k>Tidak ada sesi.</div>'}${t.length?`<div class=row style="margin-top:8px">Jam <input id=dh type=number step=.5 style="width:70px" value="${l?.h??t.reduce((a,x)=>a+x.h,0)}"><button class=p onclick="mark('${sel}','done')">Selesai</button><button onclick="mark('${sel}','missed')">Terlewat</button><button onclick="mark('${sel}')">Hapus catatan</button></div><div class=row style="margin-top:8px">Jadwalkan ulang ke <input id=rd type=date style="width:160px"><button onclick="resch('${sel}')">Reschedule</button></div>`:''}</div>`}
const ws=sel?D(sel):today,w0=addD(ws,-((ws.getDay()+6)%7)),wk=Array.from({length:7},(_,i)=>addD(w0,i)).map(d=>{const k=iso(d),l=S.log[k],t=tasks(d);return `<div class=row><span style="width:120px">${dd(d)}</span><span style="flex:1">${esc(t.map(x=>x.l).join(' + ')||'—')}</span><span style="color:${l?.s=='done'?'var(--ok)':'var(--wa)'}">${l?(l.s=='done'?'✓ '+l.h+'j':'✗'):''}</span></div>`}).join('');
const ms=[];for(let d=D(S.start);d<today&&ms.length<60;d=addD(d,1)){const k=iso(d);if(tasks(d).length&&S.log[k]?.s!='done')ms.push(`<div>${dd(d)} — ${S.log[k]?'terlewat':'belum dicatat'}</div>`)}
const cw=curW(),up=T.filter(t=>t.w>cw&&t.w<=cw+5&&t.id[0]=='w').map(t=>`<div>Week ${t.w}: ${esc(g(t.id).ov?.title||t.title)}</div>`).join('');
return `<h2>Study Calendar</h2><div class=row style="margin-bottom:8px"><button onclick="cm=new Date(cm.getFullYear(),cm.getMonth()-1,1);render()">←</button><b>${cm.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b><button onclick="cm=new Date(cm.getFullYear(),cm.getMonth()+1,1);render()">→</button></div><div class=cal>${c}</div>${det}<h3>Jadwal mingguan</h3><div class=c>${wk}</div><h3>Topik mendatang</h3><div class=c>${up}</div><h3>Sesi terlewat / belum dicatat</h3><div class=c>${ms.join('')||'<span class=k>Tidak ada.</span>'}</div>`}
function mark(k,s){const t=tasks(D(k));if(!s)delete S.log[k];else S.log[k]={s,h:s=='done'?+$('#dh').value||0:0};save();render()}
function resch(k){const nd=$('#rd').value;if(!nd)return;const t=tasks(D(k))[0];(S.extra[nd]=S.extra[nd]||[]).push({l:t.l,h:t.h,f:k});S.log[k]={s:'missed',h:0};save();render()}
function notes(){const n=S.notes.find(x=>x.id==ne)||{};return `<h2>Notes</h2><div class=c><input id=nt type=text placeholder="Judul" value="${esc(n.title)}"><textarea id=nb placeholder="Isi catatan">${esc(n.body)}</textarea><div class=row style="margin:6px 0"><select id=nl><option value="">— tautkan ke submateri —</option>${T.map(t=>`<option value="${t.id}" ${n.topic==t.id?'selected':''}>${lab(t)} ${esc(t.title.slice(0,50))}</option>`).join('')}</select></div><input id=nr type=text placeholder="Referensi (buku/paper)" value="${esc(n.ref)}" style="margin-bottom:6px"><input id=nu type=url placeholder="URL sumber" value="${esc(n.url)}"><div class=row style="margin-top:8px"><button class=p onclick="saveNote()">${ne?'Perbarui':'Tambah'} catatan</button>${ne?'<button onclick="ne=null;render()">Batal</button>':''}</div></div>`+S.notes.slice().reverse().map(n=>{const t=T.find(x=>x.id==n.topic);return `<div class=c><b>${esc(n.title)}</b> <span class=k>${n.d}${t?' · '+lab(t)+' '+esc(t.title):''}</span><div style="white-space:pre-wrap">${esc(n.body)}</div>${n.ref?`<div class=k>Ref: ${esc(n.ref)}</div>`:''}${/^https?:\/\//.test(n.url||'')?`<a target=_blank rel=noopener href="${esc(n.url)}">${esc(n.url)}</a>`:''}<div class=row style="margin-top:6px"><button onclick="ne=${n.id};render();scrollTo(0,0)">Edit</button><button onclick="delNote(${n.id})">Hapus</button></div></div>`}).join('')}
function saveNote(){const o={title:$('#nt').value||'(tanpa judul)',body:$('#nb').value,topic:$('#nl').value,ref:$('#nr').value,url:$('#nu').value};if(ne){Object.assign(S.notes.find(x=>x.id==ne),o)}else S.notes.push({id:Date.now(),d:iso(new Date()),...o});ne=null;save();render()}
function delNote(id){if(confirm('Hapus catatan ini?')){S.notes=S.notes.filter(x=>x.id!=id);save();render()}}
function stats(){const h=hrs(),sc=T.filter(t=>g(t.id).sc.length),ps=PR.map((p,i)=>[p[0],S.proj[i]?.prog||0,S.proj[i]?.sel]);const c=T.filter(t=>g(t.id).status=='Completed').length;
return `<h2>Statistics</h2><div class=c><b>Progress per subject</b>${Object.keys(SUBJ).map(k=>`<div class=k style="margin-top:6px">${SUBJ[k]} — ${pct(T.filter(t=>t.subj==k))}%</div>${pb(pct(T.filter(t=>t.subj==k)),SC[k])}`).join('')}</div><div class=c><b>Progress per phase</b>${P.map((p,i)=>`<div class=k style="margin-top:6px">Phase ${i+1} ${p[0]} — ${pct(T.filter(t=>pof(t.o)==i))}%</div>${pb(pct(T.filter(t=>pof(t.o)==i)),PC[i%5])}`).join('')}</div><div class=c><b>Jam belajar per minggu</b>${bars(h.slice(1,88),Array.from({length:87},(_,i)=>i+1))}</div><div class=c><b>Completed vs remaining</b><div>${c} selesai · ${T.length-c} tersisa dari ${T.length} topik</div>${pb(Math.round(c/T.length*100))}</div><div class=c><b>Assessment scores</b>${sc.map(t=>{const l=g(t.id).sc.at(-1).v;return `<div>${lab(t)} ${esc(t.title)}: ${g(t.id).sc.map(x=>x.v+'%').join(' → ')} <span class="${l>=80?'s-Completed':'s-NeedsReview'}">${l>=80?'lulus':'Needs Review'}</span></div>`}).join('')||'<span class=k>Belum ada skor.</span>'}</div><div class=c><b>Project progress</b>${ps.map(p=>`<div class=k style="margin-top:6px">${p[0]} ${p[2]?'(dipilih)':''} — ${p[1]}%</div>${pb(p[1])}`).join('')}<div class=k style="margin-top:8px">Paper: ${S.tg.paper?'selesai':'belum'} · Presentasi: ${S.tg.pres?'selesai':'belum'}</div></div>`}
function set(){const h=S.gh;return `<h2>Settings</h2><div class=c><div class=row><label>Start date<input type=date value="${S.start}" onchange="S.start=this.value;save();render()"></label><label>Deadline<input type=date value="${S.deadline}" onchange="S.deadline=this.value;save();render()"></label><label>Target jam/minggu<input type=number min=1 value="${S.target}" style="width:90px" onchange="S.target=+this.value;save();render()"></label><label>Theme<select onchange="S.theme=this.value;save();render()"><option value=dark ${S.theme=='dark'?'selected':''}>Dark</option><option value=light ${S.theme=='light'?'selected':''}>Light</option></select></label></div><p class=k>Mengubah tanggal mulai hanya menggeser kalender; progres topik tidak berubah.</p></div>
<div class=c><b>Jadwal belajar</b>${['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'].map((d,i)=>`<div class=row style="margin-top:6px"><span style="width:60px">${d}</span><input type=text style="flex:1" value="${esc(S.sched[i][0])}" onchange="S.sched[${i}][0]=this.value;save()"><input type=number step=.5 min=0 style="width:70px" value="${S.sched[i][1]}" onchange="S.sched[${i}][1]=+this.value;save();render()"> jam</div>`).join('')}<div class=k style="margin-top:6px">Total: ${S.sched.reduce((a,x)=>a+(+x[1]||0),0)} jam/minggu</div></div>
<div class=c><b>Sinkron GitHub (supaya riwayat tidak hilang)</b><p class=k>Buat repo (disarankan private), lalu buat fine-grained token dengan akses hanya ke repo itu, izin Contents: Read and write. Token disimpan hanya di browser ini dan tidak ikut export JSON.</p><label class=k>Repo (owner/nama)</label><input type=text value="${esc(h.repo)}" placeholder="yLnda78/physics-preparation-data" onchange="S.gh.repo=this.value.trim();save()"><label class=k>Path file</label><input type=text value="${esc(h.path)}" onchange="S.gh.path=this.value.trim();save()"><label class=k>GitHub token</label><input type=password id=tk value="${esc(tok())}" placeholder="github_pat_…" onchange="localStorage.setItem('pp_tok',this.value.trim())"><label style="margin:8px 0"><input type=checkbox ${h.auto?'checked':''} onchange="S.gh.auto=this.checked;save()"> Auto-simpan ke GitHub (15 detik setelah perubahan)</label><div class=row><button class=p onclick="push()">Simpan ke GitHub</button><button onclick="pull()">Muat dari GitHub</button><button onclick="localStorage.removeItem('pp_tok');render()">Hapus token</button></div><div id=ghm class=k style="margin-top:6px">${esc(h.last?'Terakhir sinkron: '+h.last:'')}</div></div>
<div class=c><b>Backup / Export</b><div class=row><button onclick="exp()">Export JSON</button><label><input type=file accept=.json onchange="imp(this.files[0])"></label><button onclick="localStorage.setItem('pp_bk',JSON.stringify(S));alert('Backup lokal disimpan.')">Backup lokal</button><button onclick="rst()">Restore backup lokal</button></div></div>`}
const msg=t=>{const e=$('#ghm');if(e)e.textContent=t};
const enc=s=>btoa(unescape(encodeURIComponent(s))),dec=s=>decodeURIComponent(escape(atob(s.replace(/\n/g,''))));
const ghu=()=>`https://api.github.com/repos/${S.gh.repo}/contents/${S.gh.path||'physics-prep-data.json'}`,ghh=()=>({Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json'});
async function push(){if(!tok()||!/\//.test(S.gh.repo))return msg('Isi repo dan token dulu.');msg('Menyimpan ke GitHub…');try{let sha;const r=await fetch(ghu(),{headers:ghh()});if(r.ok)sha=(await r.json()).sha;else if(r.status!=404)throw new Error('Cek repo/token (HTTP '+r.status+')');S.gh.last=new Date().toLocaleString('id-ID');const b=await fetch(ghu(),{method:'PUT',headers:ghh(),body:JSON.stringify({message:'Update progress '+iso(new Date()),content:enc(JSON.stringify(S,null,1)),sha})});if(!b.ok)throw new Error('Gagal simpan (HTTP '+b.status+')');localStorage.setItem('pp_v1',JSON.stringify(S));msg('Tersimpan ke GitHub: '+S.gh.last)}catch(e){msg('Error: '+e.message)}}
async function pull(){if(!tok()||!/\//.test(S.gh.repo))return msg('Isi repo dan token dulu.');if(!confirm('Data lokal akan diganti data dari GitHub. Lanjut?'))return;msg('Memuat…');try{const r=await fetch(ghu(),{headers:ghh()});if(!r.ok)throw new Error('File tidak ditemukan / token salah (HTTP '+r.status+')');const d=JSON.parse(dec((await r.json()).content)),gh=S.gh;S=Object.assign(def(),mig(d));S.gh=Object.assign(S.gh,{repo:gh.repo,path:gh.path,auto:gh.auto});save();render();msg('Data dimuat dari GitHub.')}catch(e){msg('Error: '+e.message)}}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,1)],{type:'application/json'}));a.download='physics-prep-backup-'+iso(new Date())+'.json';a.click()}
function imp(f){if(!f)return;const r=new FileReader();r.onload=()=>{try{const gh=S.gh;S=Object.assign(def(),mig(JSON.parse(r.result)));S.gh=gh;save();render();alert('Import berhasil.')}catch(e){alert('File JSON tidak valid.')}};r.readAsText(f)}
function rst(){const b=L('pp_bk');if(!b)return alert('Belum ada backup lokal.');if(confirm('Ganti data sekarang dengan backup lokal?')){S=Object.assign(def(),mig(b));save();render()}}
const PG={dash,road,math:()=>subjPage('M'),phys:()=>subjPage('P'),comp:()=>subjPage('C'),proj,cal,notes,stats,set};
const NAV=[['dash','Dashboard'],['road','Roadmap'],['math','Mathematics'],['phys','Physics'],['comp','Computational Physics'],['proj','Projects & Research'],['cal','Study Calendar'],['notes','Notes'],['stats','Statistics'],['set','Settings']];
function go(k){pg=k;location.hash=k;render();scrollTo(0,0)}
function render(){const y=scrollY;document.documentElement.dataset.t=S.theme;if(!PG[pg])pg='dash';$('#app').innerHTML=`<nav><h1>PHYSICS PREPARATION<br>2027–2028</h1>${NAV.map(([k,n])=>`<a class="${pg==k?'on':''}" onclick="go('${k}')">${n}</a>`).join('')}</nav><main>${PG[pg]()}</main>`;scrollTo(0,y)}
document.addEventListener('toggle',e=>{const id=e.target.dataset?.id;if(id)e.target.open?OP.add(id):OP.delete(id)},true);
render();
