const KIT_DEFAULTS=[
 ["Overall","🏆"],["LTMs","⚔️"],["Vanilla","⬡"],["UHC","♥"],["Pot","🧪"],["NethOP","♟"],["SMP","◉"],["Sword","🗡"],["Axe","⚒"],["Mace","⚒"]
];
const PLAYERS=[
 {id:"marlowww",username:"Marlowww",region:"NA",title:"Combat Grandmaster",score:450,skin:"https://mc-heads.net/body/Marlowww/100.png",
  tiers:{LTMs:"HT1",Vanilla:"HT1",UHC:"HT1",Pot:"HT1",NethOP:"HT1",SMP:"HT1",Sword:"HT1",Axe:"LT1"}},
 {id:"itzrealme",username:"ItzRealMe",region:"NA",title:"Combat Master",score:330,skin:"https://mc-heads.net/body/ItzRealMe/100.png",
  tiers:{LTMs:"HT3",Vanilla:"HT1",UHC:"HT1",Pot:"HT1",NethOP:"HT1",SMP:"LT2",Sword:"LT2",Axe:"LT2"}},
 {id:"coldified",username:"coldified",region:"EU",title:"Combat Master",score:326,skin:"https://mc-heads.net/body/coldified/100.png",
  tiers:{LTMs:"LT1",Vanilla:"LT3",UHC:"HT1",Pot:"HT1",NethOP:"LT1",SMP:"LT1",Sword:"LT1",Axe:"LT2"}},
 {id:"swight",username:"Swight",region:"NA",title:"Combat Master",score:290,skin:"https://mc-heads.net/body/Swight/100.png",
  tiers:{LTMs:"LT3",Vanilla:"HT1",UHC:"HT1",Pot:"HT2",NethOP:"LT2",SMP:"LT2",Sword:"LT2",Axe:"LT2"}}
];
function kits(){
 const extra=JSON.parse(localStorage.getItem("blast_kits")||"[]");
 return [...KIT_DEFAULTS,...extra];
}
function esc(x){return String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function tierRank(t){return t||"—";}
function kitIcon(name){return (kits().find(x=>x[0]===name)||["","◈"])[1];}
function renderTabs(){
 const box=document.getElementById("kitTabs"); if(!box)return;
 box.innerHTML=kits().map((k,i)=>`<button class="kit-tab ${i===0?"active":""}" data-kit="${esc(k[0])}"><span class="ico">${k[1]}</span><span>${esc(k[0])}</span></button>`).join("");
 box.querySelectorAll(".kit-tab").forEach(b=>b.onclick=()=>{box.querySelectorAll(".kit-tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderRows(b.dataset.kit);});
}
function renderRows(selected="Overall"){
 const box=document.getElementById("rankingRows"); if(!box)return;
 box.innerHTML=PLAYERS.map((p,i)=>{
   const rank=i<3?["gold","silver","bronze"][i]:"normal";
   const tierNames=kits().slice(1,9).map(k=>k[0]);
   const displayTiers=selected==="Overall"?tierNames:(selected? [selected]:[]);
   const icons=displayTiers.map(k=>`<div class="mc-tier"><span class="kit-logo">${kitIcon(k)}</span><strong class="${p.tiers[k]?"":"empty"}">${tierRank(p.tiers[k])}</strong></div>`).join("");
   const overallTier=p.tiers.Sword||"—";
   return `<div class="mc-player">
    <div class="mc-left ${rank}"><div class="mc-rank">${i+1}.</div><img class="mc-skin" src="${esc(p.skin)}" onerror="this.src='https://mc-heads.net/body/${encodeURIComponent(p.username)}/100.png'"></div>
    <a class="mc-name" href="player.html?id=${encodeURIComponent(p.id)}"><b>${esc(p.username)}</b><span>◆ ${esc(p.title)} <em>(${p.score} points)</em></span></a>
    <div class="mc-region ${p.region.toLowerCase()}">${esc(p.region)}</div><div class="mc-tiers">${icons}</div>
   </div>`;
 }).join("");
 const c=document.getElementById("countText"); if(c)c.textContent=`Showing 1–${PLAYERS.length} of ${PLAYERS.length} players`;
}
function renderRankings(){renderTabs();renderRows();}
function renderPlayers(){
 const box=document.getElementById("playerGrid"); if(!box)return;
 box.innerHTML=PLAYERS.map(p=>`<a class="player-card" href="player.html?id=${encodeURIComponent(p.id)}"><img src="${esc(p.skin)}" onerror="this.src='https://mc-heads.net/body/${encodeURIComponent(p.username)}/100.png'"><div><h3>${esc(p.username)}</h3><p>${esc(p.region)} • ${esc(p.title)} • ${p.score} points</p></div></a>`).join("");
}
function renderKitList(){
 const box=document.getElementById("kitList"); if(!box)return;
 box.innerHTML=kits().slice(1).map(k=>`<div class="kit-box"><div class="bigicon">${k[1]}</div><h3>${esc(k[0])}</h3><span>BlastTier ranked kit</span></div>`).join("");
 const sel=document.getElementById("tierKit"); if(sel)sel.innerHTML=kits().slice(1).map(k=>`<option>${esc(k[0])}</option>`).join("");
}
function renderPlayerDetail(){
 const id=new URLSearchParams(location.search).get("id")||PLAYERS[0].id,p=PLAYERS.find(x=>x.id===id)||PLAYERS[0],box=document.getElementById("playerDetail");
 box.innerHTML=`<div class="detail"><img src="${esc(p.skin)}" onerror="this.src='https://mc-heads.net/body/${encodeURIComponent(p.username)}/100.png'"><div><div class="eyebrow">${esc(p.region)} PLAYER</div><h1>${esc(p.username)}</h1><p>${esc(p.title)} • ${p.score} points</p><div class="detail-grid">${Object.entries(p.tiers).map(([k,v])=>`<div class="detail-kit">${kitIcon(k)} ${esc(k)}<strong>${esc(v)}</strong></div>`).join("")}</div></div></div>`;
}
document.addEventListener("DOMContentLoaded",()=>{
 const kf=document.getElementById("kitForm");
 if(kf)kf.onsubmit=e=>{e.preventDefault();const name=document.getElementById("kitName").value.trim(),icon=document.getElementById("kitIcon").value.trim()||"◈";if(!name)return;const a=JSON.parse(localStorage.getItem("blast_kits")||"[]");a.push([name,icon]);localStorage.setItem("blast_kits",JSON.stringify(a));document.getElementById("formMsg").textContent="Kit added successfully.";kf.reset();};
 const tf=document.getElementById("tierForm");
 if(tf){renderKitList();tf.onsubmit=e=>{e.preventDefault();const k=document.getElementById("tierKit").value,t=document.getElementById("tierName").value.trim();const a=JSON.parse(localStorage.getItem("blast_tiers")||"[]");a.push({kit:k,tier:t});localStorage.setItem("blast_tiers",JSON.stringify(a));document.getElementById("tierMsg").textContent=`${t} added to ${k}.`;tf.reset();};}
 const cf=document.getElementById("chatForm");
 if(cf){const render=()=>{const a=JSON.parse(localStorage.getItem("blast_chat")||"[]");document.getElementById("messages").innerHTML=(a.length?a:[{name:"BlastTier",text:"Welcome to the BlastTier community chat!"}]).map(m=>`<div class="msg"><b>${esc(m.name)}</b><p>${esc(m.text)}</p></div>`).join("");};render();cf.onsubmit=e=>{e.preventDefault();const i=document.getElementById("chatInput"),text=i.value.trim();if(!text)return;const a=JSON.parse(localStorage.getItem("blast_chat")||"[]");a.push({name:"You",text});localStorage.setItem("blast_chat",JSON.stringify(a));i.value="";render();};}
});