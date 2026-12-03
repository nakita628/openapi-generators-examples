import { Elysia, t } from 'elysia'
import { V1Model } from './model'

export const v1 = new Elysia()
  .get('/v1/correlation', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.correlationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Correlation',
      description: 'Correlation',
      operationId: 'correlation',
    },
  })
  .get('/v1/indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.indicesQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Indices', description: 'Indices', operationId: 'indices' },
  })
  .get('/v1/investor-grades', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.investorGradesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Investor Grades',
      description: 'Investor Grades',
      operationId: 'investorGrades',
    },
  })
  .get('/v1/market-indicator', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.marketIndicatorQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Market Indicator',
      description: 'Market Indicator',
      operationId: 'marketIndicator',
    },
  })
  .get('/v1/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.priceQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Price', description: 'Price', operationId: 'price' },
  })
  .get('/v1/price-prediction', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.pricePredictionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Price Prediction',
      description: 'Price Prediction',
      operationId: 'pricePrediction',
    },
  })
  .get('/v1/quantmetrics-tier-1', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.quantmetricsTier1Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Quantmetrics Tier 1',
      description: 'Quantmetrics Tier 1',
      operationId: 'quantmetricsTier1',
    },
  })
  .get('/v1/quantmetrics-tier-2', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.quantmetricsTier2Query,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Quantmetrics Tier 2',
      description: 'Quantmetrics Tier 2',
      operationId: 'quantmetricsTier2',
    },
  })
  .get('/v1/resistance-support', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.resistanceSupportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Resistance & Support',
      description: 'Resistance & Support',
      operationId: 'resistanceSupport',
    },
  })
  .get('/v1/scenario-analysis', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.scenarioAnalysisQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Scenario Analysis',
      description: 'Scenario Analysis',
      operationId: 'scenarioAnalysis',
    },
  })
  .get('/v1/sentiments', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.sentimentsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Sentiments',
      description: 'Sentiments',
      operationId: 'sentiments',
    },
  })
  .get('/v1/tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.tokensQuery,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'Tokens', description: 'Tokens', operationId: 'tokens' },
  })
  .get('/v1/trader-grades', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.traderGradesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Trader Grades',
      description: 'Trader Grades',
      operationId: 'traderGrades',
    },
  })
  .get('/v1/trading-indicator', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.tradingIndicatorQuery,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Trading Indicator',
      description: 'Trading Indicator',
      operationId: 'tradingIndicator',
    },
  })
