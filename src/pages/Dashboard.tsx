import React, { useState } from 'react';
import { motion, Variants } from 'framer-motion';
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const dataAnalysis = [
    { month: 'Jan', documents: 4200, analyses: 3100, insights: 2400 },
    { month: 'Fév', documents: 5100, analyses: 4200, insights: 3200 },
    { month: 'Mar', documents: 4800, analyses: 3900, insights: 2900 },
    { month: 'Avr', documents: 6200, analyses: 5100, insights: 4100 },
    { month: 'Mai', documents: 7100, analyses: 6200, insights: 5200 },
    { month: 'Jun', documents: 8400, analyses: 7300, insights: 6100 },
  ];

  const sourceData = [
    { name: 'Médias sociaux', value: 35, color: '#00AEEF' },
    { name: 'Sites institutionnels', value: 28, color: '#7B1FA2' },
    { name: 'Presse en ligne', value: 22, color: '#40E0D0' },
    { name: 'Documents PDF', value: 15, color: '#FFA500' },
  ];

  const sentimentData = [
    { category: 'Positif', count: 450, color: '#4CAF50' },
    { category: 'Neutre', count: 320, color: '#87CEEB' },
    { category: 'Négatif', count: 180, color: '#E60023' },
  ];

  const automationData = [
    { process: 'Extraction', performance: 95, target: 90 },
    { process: 'Nettoyage', performance: 92, target: 85 },
    { process: 'Catégorisation', performance: 88, target: 80 },
    { process: 'Reporting', performance: 97, target: 90 },
  ];

  const statsCards = [
    {
      title: 'Documents Traités',
      value: '847K',
      change: '+12.5%',
      trend: 'up',
      icon: '📊',
      color: 'from-[#00AEEF] to-[#0088cc]',
    },
    {
      title: 'Analyses en Temps Réel',
      value: '234',
      change: '+8.2%',
      trend: 'up',
      icon: '🔍',
      color: 'from-[#7B1FA2] to-[#5e1580]',
    },
    {
      title: 'Taux de Précision',
      value: '94.7%',
      change: '+2.1%',
      trend: 'up',
      icon: '🎯',
      color: 'from-[#40E0D0] to-[#2ebfb0]',
    },
    {
      title: 'Temps Économisé',
      value: '1,240h',
      change: '+15.3%',
      trend: 'up',
      icon: '⚡',
      color: 'from-[#FFA500] to-[#cc8400]',
    },
  ];

  const recentActivities = [
    { id: 1, type: 'Extraction', desc: 'Analyse de 1,250 articles de presse', time: 'Il y a 5 min', status: 'completed' },
    { id: 2, type: 'NLP', desc: 'Traitement sémantique de documents politiques', time: 'Il y a 12 min', status: 'in-progress' },
    { id: 3, type: 'Reporting', desc: 'Génération du rapport hebdomadaire', time: 'Il y a 25 min', status: 'completed' },
    { id: 4, type: 'Scraping', desc: 'Collecte de données institutionnelles', time: 'Il y a 1h', status: 'completed' },
    { id: 5, type: 'API', desc: 'Intégration GPT pour analyse contextuelle', time: 'Il y a 2h', status: 'completed' },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f5f7fa] via-[#e8ecf1] to-[#dce2e9] pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#002D62] to-[#7B1FA2] bg-clip-text text-transparent mb-2">
            Tableau de Bord Analytique
          </h1>
          <p className="text-gray-600 text-lg">
            Vue d&apos;ensemble de votre intelligence de données en temps réel
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8"
        >
          {statsCards.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${card.color} rounded-2xl p-6 text-white shadow-lg`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-4xl">{card.icon}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${card.trend === 'up' ? 'bg-green-400/30' : 'bg-red-400/30'}`}>
                  {card.change}
                </span>
              </div>
              <h3 className="text-sm font-medium opacity-90 mb-1">{card.title}</h3>
              <p className="text-3xl font-bold">{card.value}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-6">
          {['overview', 'sources', 'sentiment', 'automation'].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-[#002D62] to-[#7B1FA2] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {tab === 'overview' && 'Vue d\'ensemble'}
              {tab === 'sources' && 'Sources de Données'}
              {tab === 'sentiment' && 'Analyse Sentimentale'}
              {tab === 'automation' && 'Automatisation'}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Évolution des Analyses</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dataAnalysis}>
                <defs>
                  <linearGradient id="colorDocuments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00AEEF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#00AEEF" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorAnalyses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B1FA2" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#7B1FA2" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient id="colorInsights" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#40E0D0" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#40E0D0" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="documents"
                  stroke="#00AEEF"
                  fillOpacity={1}
                  fill="url(#colorDocuments)"
                  name="Documents"
                />
                <Area
                  type="monotone"
                  dataKey="analyses"
                  stroke="#7B1FA2"
                  fillOpacity={1}
                  fill="url(#colorAnalyses)"
                  name="Analyses"
                />
                <Area
                  type="monotone"
                  dataKey="insights"
                  stroke="#40E0D0"
                  fillOpacity={1}
                  fill="url(#colorInsights)"
                  name="Insights"
                />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Sources de Données</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {sourceData.map((source, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }}></div>
                    <span className="text-sm text-gray-700">{source.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{source.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Performance d&apos;Automatisation</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={automationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="process" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend />
                <Bar dataKey="performance" fill="#00AEEF" name="Performance" radius={[8, 8, 0, 0]} />
                <Bar dataKey="target" fill="#7B1FA2" name="Objectif" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-6"
          >
            <h2 className="text-2xl font-bold text-[#002D62] mb-6">Analyse Sentimentale</h2>
            <div className="space-y-4">
              {sentimentData.map((sentiment, idx) => (
                <motion.div
                  key={idx}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.5 + idx * 0.1, duration: 0.5 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-gray-700">{sentiment.category}</span>
                    <span className="text-sm font-bold text-gray-900">{sentiment.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(sentiment.count / 950) * 100}%` }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: sentiment.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Score de sentiment global</span>
                <span className="text-2xl font-bold bg-gradient-to-r from-[#00AEEF] to-[#7B1FA2] bg-clip-text text-transparent">
                  +68%
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-2xl font-bold text-[#002D62] mb-6">Activités Récentes</h2>
          <div className="space-y-3">
            {recentActivities.map((activity, idx) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + idx * 0.05 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="flex items-center space-x-4 flex-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    activity.status === 'completed' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {activity.status === 'completed' ? (
                      <span className="text-green-600 text-xl">✓</span>
                    ) : (
                      <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{activity.type}</p>
                    <p className="text-sm text-gray-600 truncate">{activity.desc}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500 ml-4 whitespace-nowrap">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
