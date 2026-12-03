import { Hono } from 'hono'
import {
  getV1CorrelationHandler,
  getV1IndicesHandler,
  getV1InvestorGradesHandler,
  getV1MarketIndicatorHandler,
  getV1PriceHandler,
  getV1PricePredictionHandler,
  getV1QuantmetricsTier1Handler,
  getV1QuantmetricsTier2Handler,
  getV1ResistanceSupportHandler,
  getV1ScenarioAnalysisHandler,
  getV1SentimentsHandler,
  getV1TokensHandler,
  getV1TraderGradesHandler,
  getV1TradingIndicatorHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    getV1CorrelationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/indices',
    getV1IndicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/investor-grades',
    getV1InvestorGradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/market-indicator',
    getV1MarketIndicatorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/price',
    getV1PriceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/price-prediction',
    getV1PricePredictionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/quantmetrics-tier-1',
    getV1QuantmetricsTier1Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/quantmetrics-tier-2',
    getV1QuantmetricsTier2Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/resistance-support',
    getV1ResistanceSupportHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/scenario-analysis',
    getV1ScenarioAnalysisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sentiments',
    getV1SentimentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tokens',
    getV1TokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trader-grades',
    getV1TraderGradesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/trading-indicator',
    getV1TradingIndicatorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
