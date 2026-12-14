import './style.css';
const PHONE="923044862219",GREET="Hello ORA HEALTH DENTAL CLINIC, I would like to book a dental appointment. Please share the available timings.";
const HOURS=[["Monday–Sunday","Please call to confirm (listed as closing 9 PM)"]]; /* edit clinic hours here */
const S=[["stethoscope","Dental Checkups & Consultation","Thorough examination and honest advice on your oral health."],
["sparkles","Teeth Cleaning & Scaling","Removal of plaque and tartar for fresher, healthier gums."],
["sun","Teeth Whitening","Brighten the shade of your smile."],
["circle-dot","Tooth Filling","Restore teeth affected by decay with comfortable care."],
["activity","Root Canal Treatment","Treatment to relieve pain and save an infected tooth."],
["scissors","Tooth Extraction","Gentle removal of teeth that cannot be saved."],
["crown","Dental Crowns & Bridges","Restore strength and appearance to damaged or missing teeth."],
["smile","Cosmetic Dentistry","Improve the look of your smile with tailored options."],
["shield-check","Preventive Dental Care","Regular care that helps prevent problems before they start."],
["baby","Children's Dental Care","Friendly dental care for younger patients."],
["anchor","Dental Implants","A fixed, natural-looking way to replace missing teeth."],
["eye-off","Invisible Braces","Discreet teeth straightening with clear, comfortable options."]];
const wa=t=>`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`;
document.querySelectorAll("[data-wa]").forEach(a=>a.href=wa(GREET));
sg.innerHTML=S.map(([i,t,d])=>`<button class="svc text-left bg-white rounded-3xl p-6 shadow-sm" aria-expanded="false"><span class="ic w-12 h-12 rounded-2xl bg-mint grid place-items-center text-navy"><i data-lucide="${i}"></i></span><h3 class="mt-4 font-extrabold">${t}</h3><p class="mt-2 text-sm opacity-80">${d}</p><span class="more mt-3 text-sm font-bold text-mint">Ask about this at your visit or book below.</span></button>`).join("");
sg.querySelectorAll(".svc").forEach(b=>b.onclick=()=>{const o=b.getAttribute("aria-expanded")=="true";sg.querySelectorAll(".svc").forEach(x=>x.setAttribute("aria-expanded","false"));b.setAttribute("aria-expanded",String(!o))});
fs.innerHTML=S.map(s=>`<li><a href="#services">${s[1]}</a></li>`).join("");
f.service.innerHTML='<option value="">Select…</option>'+S.map(s=>`<option>${s[1]}</option>`).join("")+"<option>Other / Not sure</option>";
hrs.innerHTML=HOURS.map(([d,h])=>`<li class="flex justify-between gap-4 bg-white rounded-xl px-4 py-3"><span class="font-bold">${d}</span><span class="text-right">${h}</span></li>`).join("");
yr.textContent=new Date().getFullYear();
mb.onclick=()=>{const h=mm.classList.toggle("hidden");mb.setAttribute("aria-expanded",String(!h))};mm.onclick=e=>{if(e.target.tagName=="A"){mm.classList.add("hidden");mb.setAttribute("aria-expanded","false")}};
f.date.min=new Date().toISOString().split("T")[0];
f.onsubmit=e=>{e.preventDefault();let ok=true;
 const chk=(n,bad,m)=>{const el=f[n],er=el.parentElement.querySelector(".err");const v=bad(el.value.trim());er.textContent=v?m:"";el.setAttribute("aria-invalid",v);if(v)ok=false};
 chk("name",v=>v.length<2,"Enter the patient's name.");
 chk("phone",v=>v.replace(/\D/g,"").length<10,"Enter a valid phone number.");
 chk("email",v=>v&&!/^\S+@\S+\.\S+$/.test(v),"Enter a valid email or leave blank.");
 chk("service",v=>!v,"Choose a service.");chk("date",v=>!v,"Choose a date.");chk("time",v=>!v,"Choose a time.");
 if(!ok)return;const d=Object.fromEntries(new FormData(f));
 const m=`Hello ORA HEALTH DENTAL CLINIC, I would like to request a dental appointment.\nName: ${d.name}\nPhone: ${d.phone}${d.email?"\nEmail: "+d.email:""}\nService: ${d.service}\nPreferred date: ${d.date}\nPreferred time: ${d.time}${d.msg?"\nMessage: "+d.msg:""}\nPlease confirm availability.`;
 const ok_=document.getElementById("ok");ok_.classList.remove("hidden");window.open(wa(m),"_blank","noopener")};
const R=[{q:"Dr Zahid shb is skilled, kind and professional. My wife got a smooth and painless tooth filling. Highly recommended.",a:"Owais Ajmal"}];
const H=["Skilled dentist","Cooperative staff","Cleanliness","Good results"];
hl.className="mt-5 flex flex-wrap justify-center gap-2";hl.innerHTML=H.map(h=>`<span class="bg-mint rounded-full px-4 py-1.5 text-sm font-bold">${h}</span>`).join("");
/* Slider: add more verified reviews to R; rotates automatically when more than one */
let ri=0;if(R.length>1)setInterval(()=>{ri=(ri+1)%R.length;sl.querySelector("blockquote").textContent="“"+R[ri].q+"”";sl.querySelector("p").firstChild.textContent=R[ri].a+" "},6000);
try{lucide.createIcons()}catch(e){}
