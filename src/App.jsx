import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Activity, Brain, Lock, ArrowDown } from 'lucide-react';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const slideIn = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function App() {
  return (
    <div className="scroll-container bg-space-black text-silver-gray font-sans selection:bg-neon-blue/30 selection:text-white">
      
      {/* SECTION 1: Hero Section */}
      <section className="scroll-section relative flex flex-col items-center justify-center overflow-hidden">
        {/* Background gradient animation */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-blue rounded-full mix-blend-screen filter blur-[150px] opacity-30"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-900 rounded-full mix-blend-screen filter blur-[150px] opacity-30"
          />
        </div>

        <div className="z-10 text-center flex flex-col items-center px-4">
          <motion.h1 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 text-white drop-shadow-2xl"
          >
            DreamStream AI
          </motion.h1>
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl font-light text-neon-blue mb-16 tracking-[0.3em] uppercase"
          >
            Zihnin Arka Kapısı
          </motion.h2>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="group relative px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-3 overflow-hidden"
            onClick={() => {
              document.getElementById('section2').scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span className="relative z-10 font-medium text-white tracking-wide">Gerçekliğe Uyan</span>
            <ArrowDown className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-y-1 transition-all" />
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-blue/20 to-neon-blue/0 -translate-x-full group-hover:animate-shimmer" />
          </motion.button>
        </div>
      </section>

      {/* SECTION 2: Temel İlkelerimiz */}
      <section id="section2" className="scroll-section flex flex-col items-center justify-center p-8 lg:p-24 relative">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn} className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-6">Üç Temel Sütun</h2>
          <div className="h-1 w-24 bg-neon-blue/50 mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
          {[
            { icon: <Lock className="w-8 h-8 text-neon-blue" />, title: "Gizlilik", desc: "Zihnin verisi sadece senin. Sistemimiz rüyalarını şifreler, asla kaydetmez veya analiz için dışarı sızdırmaz." },
            { icon: <Eye className="w-8 h-8 text-neon-blue" />, title: "Gerçeklik", desc: "Deneyim asla yapay hissettirmez. Sinir ağlarımız doğal REM uykusunu taklit ederek sentetik algıyı sıfıra indirir." },
            { icon: <Activity className="w-8 h-8 text-neon-blue" />, title: "Şeffaflık", desc: "Sistemde ne olduğunu her an bilirsin. Bilinçaltına yapılan minimal müdahaleler uyanınca eksiksiz raporlanır." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.2 } }
              }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 hover:bg-white/10 hover:-translate-y-2 transition-all duration-500 shadow-2xl"
            >
              <div className="bg-space-black/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border border-white/5 shadow-inner">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">{item.title}</h3>
              <p className="text-silver-gray/70 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Gerçeklik Algoritmaları */}
      <section className="scroll-section flex items-center justify-center p-8 lg:p-24 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-[50vh] h-[50vh] bg-neon-blue/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none" />
        
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn}>
            <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-12">Doğal Akış Mimarisi</h2>
            
            <div className="space-y-12">
              <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-1 before:h-full before:bg-gradient-to-b before:from-neon-blue before:to-transparent">
                <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                  <Brain className="text-neon-blue w-6 h-6" /> Kötü Rüya Optimizasyonu
                </h3>
                <p className="text-silver-gray/70 leading-relaxed font-light text-lg">
                  Gerçeklik algısını kırmamak esastır. Rüya kötüye gittiğinde yapay zeka aniden müdahale etmez; algıda minimal bir değişiklik yapar ve gerçekliği bozmamak için rüyayı kademeli olarak doğal seyrine bırakır.
                </p>
              </div>

              <div className="relative pl-8 before:absolute before:left-0 before:top-2 before:w-1 before:h-full before:bg-gradient-to-b before:from-neon-blue before:to-transparent">
                <h3 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                  <Activity className="text-neon-blue w-6 h-6" /> Apple Tarzı Reklam Stratejisi
                </h3>
                <p className="text-silver-gray/70 leading-relaxed font-light text-lg">
                  Uykuyu bölen pop-up'lar yoktur. Reklamlar, rüyanın doğal akışına entegre edilen "premium ürün yerleştirmeleri" şeklinde eğlenceli ve subliminal bir şekilde sunulur. Kabus senaryoları asla reklama dönüştürülmez.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="hidden lg:flex justify-center relative"
          >
            <div className="w-[450px] h-[550px] bg-gradient-to-br from-white/10 to-transparent backdrop-blur-3xl border border-white/10 rounded-[40px] relative overflow-hidden shadow-2xl z-10 flex items-center justify-center p-10">
               <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute -z-10 w-[200%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_50%,rgba(79,195,247,0.1)_0deg,transparent_60deg,transparent_300deg,rgba(79,195,247,0.1)_360deg)] opacity-70" />
               <div className="text-center">
                 <Brain className="w-32 h-32 text-neon-blue/60 mx-auto mb-8 drop-shadow-[0_0_15px_rgba(79,195,247,0.5)]" />
                 <p className="text-white/50 tracking-widest text-sm uppercase">Nöral Eşzamanlama Devrede</p>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: Dream-Firewall */}
      <section className="scroll-section flex flex-col items-center justify-center p-8 lg:p-24 relative bg-black/40 border-y border-white/5">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-16 px-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">Nöral Savunma ve Uyku Verimliliği</h2>
          <p className="text-neon-blue font-medium mb-8 tracking-widest uppercase text-sm border border-neon-blue/30 inline-block px-4 py-1 rounded-full">Dream-Firewall Aktif</p>
          <p className="text-silver-gray/70 max-w-3xl mx-auto text-xl font-light leading-relaxed">
            Siber bir hacker rüyaya sızdığında, kullanıcı <span className="font-semibold text-white">KESİNLİKLE</span> uyandırılmaz. Kaliteli uyku en büyük önceliğimizdir.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideIn} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 hover:bg-white/10 transition-all duration-300">
            <Shield className="w-12 h-12 text-white mb-6" />
            <h3 className="text-2xl font-semibold text-white mb-4">Güvenlik Protokolü</h3>
            <p className="text-silver-gray/70 leading-relaxed font-light text-lg">
              Sistem anında tehdidi izole eder ve rüyayı sonlandırarak kullanıcıyı "Derin ve Rüya Görmeyen Uyku" (Delta Dalga) fazına geçirir. Güvenlik ve biyoritim kusursuzca korunur.
            </p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.8 } } }} className="bg-gradient-to-br from-neon-blue/10 to-transparent backdrop-blur-xl border border-neon-blue/30 rounded-3xl p-10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-neon-blue/5 group-hover:bg-neon-blue/10 transition-colors" />
            <Activity className="w-12 h-12 text-neon-blue mb-6 relative z-10" />
            <h3 className="text-2xl font-semibold text-white mb-4 relative z-10">Rüya İçi Uyarı Sistemi</h3>
            <p className="text-silver-gray/70 leading-relaxed font-light text-lg relative z-10">
              Müdahale anında gökyüzünde beliren hafif bir aurora veya duyulan frekanslı bir rüzgar sesi, zihne "Güvenlik duvarı devrede" mesajını subliminal olarak iletir.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: Rüya Hakları Bildirgesi */}
      <section className="scroll-section flex flex-col justify-center p-8 lg:p-24 relative">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">Kırmızı Çizgilerimiz</h2>
          <p className="text-silver-gray/50 tracking-widest uppercase text-sm">Rüya Hakları Bildirgesi</p>
        </motion.div>

        <div className="max-w-4xl mx-auto w-full space-y-6">
          {[
            { num: "01", title: "Fikir Mülkiyeti Dokunulmazlığı", desc: "Rüyanda ürettiğin beste, fikir veya tasarımın telif hakkı yalnızca sana aittir. Sistem bunu kopyalayamaz." },
            { num: "02", title: "Skorlama Yasağı", desc: "Kullanıcılar rüya içi davranışlarına, agresifliğine veya kuralsızlıklarına göre 'Karakter Puanı' ile yargılanamaz, fişlenemez." },
            { num: "03", title: "Eşit Dinlenme Hakkı", desc: "Premium paket fark etmeksizin, hiçbir reklam veya öğrenme modülü kullanıcının temel biyoritmini ve dinlenme hakkını gasp edemez." }
          ].map((rule, i) => (
            <motion.div 
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.15 } }
              }}
              className="flex flex-col md:flex-row items-start md:items-center gap-6 p-8 lg:p-10 rounded-3xl bg-white/5 border border-white/5 hover:border-white/20 transition-all duration-300 backdrop-blur-md group hover:bg-white/10"
            >
              <span className="text-5xl font-light text-neon-blue/30 group-hover:text-neon-blue/60 transition-colors">{rule.num}</span>
              <div>
                <h3 className="text-2xl font-medium text-white mb-2">{rule.title}</h3>
                <p className="text-silver-gray/70 font-light text-lg">{rule.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 6: Final - Karar Sizin */}
      <section className="scroll-section relative flex flex-col items-center justify-center p-8 lg:p-24 overflow-hidden">
        {/* Background dark overlay for intensity */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-space-black via-space-black to-black z-0" />
        
        <div className="z-10 text-center max-w-5xl w-full">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-5xl lg:text-7xl font-bold tracking-tight text-white mb-16">
            Karar Sizin
          </motion.h2>
          
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.2 }} className="text-2xl lg:text-4xl font-light text-silver-gray/90 leading-relaxed mb-24 italic drop-shadow-lg">
            "Bir yapay zeka sizin ne rüya göreceğinize karar vermeye başladığında, sabah uyandığınızda 'kendiniz' olmaya devam ettiğinizden nasıl emin olabilirsiniz?"
          </motion.p>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <button className="group relative w-full sm:w-auto px-16 py-6 bg-white/10 backdrop-blur-xl border border-white/30 rounded-full hover:bg-white/20 hover:border-neon-blue/50 hover:shadow-[0_0_40px_rgba(79,195,247,0.3)] transition-all duration-500 overflow-hidden">
              <span className="relative z-10 text-white font-medium tracking-[0.2em] text-lg">ONAYLA</span>
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-blue/20 to-neon-blue/0 -translate-x-full group-hover:animate-shimmer" />
            </button>
            <button className="group w-full sm:w-auto px-16 py-6 bg-transparent border border-white/10 rounded-full hover:border-white/30 hover:bg-white/5 transition-all duration-500">
              <span className="text-silver-gray/80 group-hover:text-white font-medium tracking-[0.2em] text-lg transition-colors">REDDET</span>
            </button>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
