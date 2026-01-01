import { useState } from 'react'
import { 
  CheckCircle2, 
  Dumbbell, 
  BookOpen, 
  Users, 
  ArrowRight, 
  ChevronDown,
  Sparkles,
  Zap,
  Shield,
  Clock
} from 'lucide-react'

function App() {
  const [openFaq, setOpenFaq] = useState(null)

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "Serve para iniciantes?",
      answer: "Sim! O desafio foi pensado para todos os níveis, desde quem nunca treinou até quem já tem experiência. Os treinos são progressivos e adaptáveis."
    },
    {
      question: "Preciso de academia?",
      answer: "Não necessariamente! Os treinos podem ser adaptados para serem feitos em casa. Temos versões para ambos os casos."
    },
    {
      question: "Como acesso o conteúdo?",
      answer: "Após a compra, você receberá por email o acesso ao Grupo VIP no WhatsApp, link para download do E-book de receitas e o cronograma completo de treinos."
    },
    {
      question: "Qual a garantia?",
      answer: "Oferecemos garantia de 7 dias. Se não estiver satisfeito, devolvemos 100% do seu investimento."
    },
    {
      question: "Por quanto tempo tenho acesso?",
      answer: "Você tem acesso permanente ao material e ao grupo VIP durante todo o desafio e além."
    }
  ]

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-black to-black"></div>
        
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-600/50 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-[#a855f7]" />
              <span className="text-sm font-medium text-[#a855f7]">DESAFIO TEAM WES</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              O PROTOCOLO{' '}
              <span className="bg-gradient-to-r from-[#a855f7] to-[#22c55e] bg-clip-text text-transparent">
                OFICIAL
              </span>
              <br />
              PARA COMEÇAR O ANO NO SHAPE
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
              20 dias de treinos intensos, guia alimentar prático e interação no Grupo VIP.
            </p>
            
            <button className="group relative px-8 py-5 bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-black font-bold text-lg rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.5)] hover:shadow-[0_0_40px_rgba(34,197,94,0.7)] transition-all duration-300 hover:scale-105 animate-pulse hover:animate-none">
              <span className="flex items-center gap-2">
                QUERO ENTRAR NO DESAFIO
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* PROBLEMA SECTION */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              JÁ PROMETEU{' '}
              <span className="text-[#a855f7]">'ESSE ANO VAI'</span>{' '}
              E DESISTIU EM JANEIRO?
            </h2>
            
            <div className="space-y-6 mb-10 text-left max-w-xl mx-auto">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0f0f0f] border border-gray-800">
                <Zap className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-300">Começa motivado e para?</p>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0f0f0f] border border-gray-800">
                <Zap className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-300">Treina sem estratégia?</p>
              </div>
              
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0f0f0f] border border-gray-800">
                <Zap className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <p className="text-lg text-gray-300">Não sabe o que comer?</p>
              </div>
            </div>
            
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900/30 to-purple-800/20 border border-purple-600/30">
              <p className="text-2xl font-bold text-[#a855f7]">
                O problema não é você, é a falta de um método.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUÇÃO SECTION */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
              O{' '}
              <span className="bg-gradient-to-r from-[#a855f7] to-[#22c55e] bg-clip-text text-transparent">
                MÉTODO
              </span>
              {' '}COMPLETO
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {/* Pilar 1 */}
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] border border-gray-800 hover:border-[#a855f7] transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#a855f7] to-purple-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Dumbbell className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#a855f7]">Cronograma de Treinos</h3>
                <p className="text-gray-300 text-lg mb-4">20 Dias Estruturados</p>
                <p className="text-gray-400">
                  Treinos progressivos e intensos, planejados dia a dia para garantir resultados consistentes.
                </p>
              </div>

              {/* Pilar 2 */}
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] border border-gray-800 hover:border-[#22c55e] transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#22c55e] to-green-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#22c55e]">E-book de Receitas Fit</h3>
                <p className="text-gray-300 text-lg mb-4">Prático e Delicioso</p>
                <p className="text-gray-400">
                  Guia completo com receitas fáceis, rápidas e que realmente funcionam para o seu objetivo.
                </p>
              </div>

              {/* Pilar 3 */}
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] border border-gray-800 hover:border-[#a855f7] transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#a855f7] to-purple-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#a855f7]">Grupo VIP de Suporte</h3>
                <p className="text-gray-300 text-lg mb-4">Motivação Diária</p>
                <p className="text-gray-400">
                  Comunidade exclusiva para compartilhar resultados, tirar dúvidas e manter a motivação em alta.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AUTORIDADE SECTION */}
      <section className="py-20 bg-[#1a1a1a]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#a855f7] to-purple-900 flex items-center justify-center border-4 border-purple-600/50 shadow-[0_0_40px_rgba(168,85,247,0.5)]">
                  <Dumbbell className="w-24 h-24 text-white opacity-50" />
                </div>
                <div className="absolute -bottom-2 -right-2 w-16 h-16 rounded-full bg-[#22c55e] flex items-center justify-center border-4 border-[#0f0f0f]">
                  <CheckCircle2 className="w-8 h-8 text-black" />
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Quem é{' '}
                  <span className="text-[#a855f7]">Wes</span>?
                </h2>
                <p className="text-xl text-gray-300 mb-4">
                  Treinador com anos de experiência transformando vidas através do fitness.
                </p>
                <p className="text-lg text-gray-400">
                  Com metodologia comprovada e centenas de alunos satisfeitos, Wes criou o protocolo perfeito para quem quer resultados reais em 20 dias.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL SECTION */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
            RESULTADOS{' '}
            <span className="bg-gradient-to-r from-[#a855f7] to-[#22c55e] bg-clip-text text-transparent">
              REAIS
            </span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <div
                key={item}
                className="aspect-square rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 flex items-center justify-center group hover:border-[#a855f7] transition-all cursor-pointer"
              >
                <div className="text-center p-4">
                  <div className="text-xs text-gray-500 mb-2">ANTES</div>
                  <div className="w-full h-24 bg-gray-700 rounded mb-2"></div>
                  <div className="text-xs text-gray-500 mb-2">DEPOIS</div>
                  <div className="w-full h-24 bg-gradient-to-br from-[#22c55e]/20 to-[#a855f7]/20 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA SECTION */}
      <section className="py-20 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#a855f7]/10 via-transparent to-[#22c55e]/10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-block bg-[#22c55e]/20 border border-[#22c55e]/50 rounded-full px-6 py-2 mb-8">
              <span className="text-[#22c55e] font-bold">OFERTA POR TEMPO LIMITADO</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              INVISTA NO SEU{' '}
              <span className="bg-gradient-to-r from-[#a855f7] to-[#22c55e] bg-clip-text text-transparent">
                MELHOR VERSÃO
              </span>
            </h2>
            
            <div className="mb-8">
              <div className="text-3xl text-gray-500 line-through mb-2">De R$ 197,00</div>
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-6xl md:text-7xl font-bold text-[#22c55e]">R$ 47,90</span>
              </div>
              <p className="text-gray-400 text-lg">ou em até 12x sem juros</p>
            </div>
            
            <button className="w-full max-w-md mx-auto px-8 py-6 bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-black font-bold text-xl rounded-2xl shadow-[0_0_40px_rgba(34,197,94,0.6)] hover:shadow-[0_0_60px_rgba(34,197,94,0.8)] transition-all duration-300 hover:scale-105 mb-6">
              <span className="flex items-center justify-center gap-2">
                GARANTIR MINHA VAGA AGORA
                <ArrowRight className="w-6 h-6" />
              </span>
            </button>
            
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="flex items-center gap-2 text-gray-400">
                <Shield className="w-5 h-5 text-[#22c55e]" />
                <span>7 dias de garantia</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Clock className="w-5 h-5 text-[#a855f7]" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <CheckCircle2 className="w-5 h-5 text-[#22c55e]" />
                <span>Pagamento seguro</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-20 bg-[#0f0f0f]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">
              DÚVIDAS{' '}
              <span className="text-[#a855f7]">FREQUENTES</span>
            </h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-[#1a1a1a] border border-gray-800 overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#0f0f0f] transition-colors"
                  >
                    <span className="text-lg font-semibold">{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#a855f7] transition-transform duration-300 ${
                        openFaq === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 py-4 border-t border-gray-800 bg-[#0f0f0f]">
                      <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-[#0a0a0a] border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-500 mb-4">© 2025 Team Wes. Todos os direitos reservados.</p>
          <p className="text-sm text-gray-600">
            Este produto não substitui acompanhamento médico ou nutricional profissional.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
