export default function App() {
  const gardenServices = [
    ['Rasen mähen klein', '15€'],
    ['Rasen mähen groß', '25€'],
    ['Hecke schneiden klein', '20€'],
    ['Hecke schneiden groß', '40€'],
    ['Unkraut entfernen', '12€'],
    ['Laub entfernen', '15€'],
    ['Beetpflege', '15€'],
    ['Garten sauber machen', '20€'],
  ];

  const autoServices = [
    ['Auto waschen außen', '12€'],
    ['Auto waschen + Felgen', '18€'],
    ['Innenreinigung', '20€'],
    ['Innen- & Außenreinigung', '30€'],
    ['Polsterreinigung', '20€'],
    ['Ölwechsel', '45€'],
    ['Reifenwechsel', '20€'],
  ];

  return (
    <div className="bg-[#f5f5f5] text-gray-900 min-h-screen font-sans">

      {/* NAVBAR */}
      <header className="bg-black text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">GARTEN & AUTO</h1>
            <p className="text-green-500 font-semibold">SERVICE NÜRNBERG</p>
          </div>

          <a
            href="https://wa.me/4917621600582"
            className="bg-green-500 px-6 py-3 rounded-2xl font-bold"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative min-h-[700px] flex items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <div className="inline-block bg-green-500/20 border border-green-500/30 px-5 py-2 rounded-full text-green-300 font-semibold mb-6">
              IHR SERVICEPARTNER IN NÜRNBERG
            </div>

            <h1 className="text-6xl font-extrabold text-white leading-tight mb-6">
              Gartenpflege &
              <br />
              Autopflege
              <br />
              <span className="text-green-500">aus einer Hand</span>
            </h1>

            <p className="text-gray-200 text-xl leading-relaxed mb-8">
              Zuverlässig, gründlich und fair.
              Wir kümmern uns um Ihren Garten und Ihr Auto.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/4917621600582"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg"
              >
                Jetzt anfragen
              </a>

              <a
                href="tel:017621600582"
                className="border border-white/40 bg-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg"
              >
                0176 21600582
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <h3 className="text-5xl font-bold text-green-600">2+</h3>
            <p className="text-xl mt-3">Jahre Erfahrung</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <h3 className="text-5xl font-bold text-green-600">100+</h3>
            <p className="text-xl mt-3">Zufriedene Kunden</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <h3 className="text-5xl font-bold text-green-600">100%</h3>
            <p className="text-xl mt-3">Zuverlässig</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              Unsere Leistungen
            </h2>

            <p className="text-gray-600 text-xl">
              Faire Preise für jeden Service.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* GARTEN */}
            <div className="bg-white rounded-[30px] shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop"
                className="h-72 w-full object-cover"
              />

              <div className="p-8">
                <h3 className="text-4xl font-bold mb-8 text-green-700">
                  🌿 Gartenpflege
                </h3>

                <div className="space-y-4">
                  {gardenServices.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between bg-gray-100 rounded-2xl p-4"
                    >
                      <span>{item[0]}</span>
                      <span className="font-bold text-green-700">{item[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AUTO */}
            <div className="bg-white rounded-[30px] shadow-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400&auto=format&fit=crop"
                className="h-72 w-full object-cover"
              />

              <div className="p-8">
                <h3 className="text-4xl font-bold mb-8 text-green-700">
                  🚗 Autopflege
                </h3>

                <div className="space-y-4">
                  {autoServices.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between bg-gray-100 rounded-2xl p-4"
                    >
                      <span>{item[0]}</span>
                      <span className="font-bold text-green-700">{item[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto bg-white rounded-[35px] shadow-2xl overflow-hidden grid lg:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=1400&auto=format&fit=crop"
            className="h-full object-cover"
          />

          <div className="p-12 flex flex-col justify-center">
            <h2 className="text-5xl font-bold mb-6">
              Warum wir?
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Wir bieten professionelle Garten- und Auto-Services
              zu fairen Preisen in Nürnberg.
            </p>

            <ul className="space-y-4 text-lg">
              <li>✔ Faire Preise</li>
              <li>✔ Schnelle Termine</li>
              <li>✔ Zuverlässig</li>
              <li>✔ Freundlicher Service</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-black text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Kontakt
          </h2>

          <p className="text-xl text-gray-400 mb-16">
            Schreiben oder rufen Sie uns direkt an.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 rounded-3xl p-8">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold mb-2">Telefon</h3>
              <p>0176 21600582</p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-2xl font-bold mb-2">E-Mail</h3>
              <p>timomuller932@gmail.com</p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-2xl font-bold mb-2">Standort</h3>
              <p>Nürnberg 90427</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
