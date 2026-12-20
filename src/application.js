import {createClient} from "https://esm.sh/@supabase/supabase-js@2";
const db=createClient("https://dsadfyebhglnaqpxxmxu.supabase.co","sb_publishable_4ArW6ENo7ew8Oocaiwx1Nw_aOh4VUhP");
const form=document.querySelector("#partnerApplicationForm");
if(form){
 const button=form.querySelector('button[type="submit"]');
 const status=document.createElement("p");status.className="hint";status.setAttribute("role","status");button.parentElement.append(status);
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(!form.reportValidity())return;
  button.disabled=true;button.textContent="Отправляем…";status.textContent="";
  const v=id=>form.querySelector("#"+id)?.value?.trim()||null;
  const payload={
   company_name:v("company"),website:v("site"),country:v("country"),legal_status:v("status"),
   contact_name:v("person"),position:v("position"),email:v("email"),contact_method:v("contact"),
   catalog_size:v("catalog"),territories:v("territories"),dsp:v("dsp"),
   cooperation_model:v("model"),portfolio:v("portfolio"),extra_info:v("extra")
  };
  const {error}=await db.from("partner_applications").insert(payload);
  if(error){status.textContent="Не удалось отправить заявку. Попробуйте позже или напишите labsonoradigital@gmail.com.";status.style.color="#b43e47";button.disabled=false;button.textContent="Повторить отправку ↗";return;}
  form.reset();status.textContent="Заявка отправлена! Команда SonoraLab рассмотрит её и свяжется с вами по электронной почте.";status.style.color="#078f82";button.textContent="Заявка отправлена ✓";
 });
}