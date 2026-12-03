import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1CorrelationHandler = defineHandler({
  query: { '~standard': type({ 'tokens?': 'string', 'limit?': 'string' })['~standard'] },
})

export const getV1IndicesHandler = defineHandler({
  query: {
    '~standard': type({
      'exchanges?': 'string',
      'timeHorizon?': 'string',
      'lowCap?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
})

export const getV1InvestorGradesHandler = defineHandler({
  query: {
    '~standard': type({
      'tokens?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
})

export const getV1MarketIndicatorHandler = defineHandler({
  query: {
    '~standard': type({ 'startDate?': 'string', 'endDate?': 'string', 'limit?': 'string' })[
      '~standard'
    ],
  },
})

export const getV1PriceHandler = defineHandler({
  query: {
    '~standard': type({
      'tokens?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
      'page?': 'string',
    })['~standard'],
  },
})

export const getV1PricePredictionHandler = defineHandler({
  query: {
    '~standard': type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })['~standard'],
  },
})

export const getV1QuantmetricsTier1Handler = defineHandler({
  query: {
    '~standard': type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })['~standard'],
  },
})

export const getV1QuantmetricsTier2Handler = defineHandler({
  query: {
    '~standard': type({ 'tokens?': 'string', 'date?': 'string', 'limit?': 'string' })['~standard'],
  },
})

export const getV1ResistanceSupportHandler = defineHandler({
  query: {
    '~standard': type({
      'tokens?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
})

export const getV1ScenarioAnalysisHandler = defineHandler({
  query: { '~standard': type({ 'tokens?': 'string', 'limit?': 'string' })['~standard'] },
})

export const getV1SentimentsHandler = defineHandler({
  query: {
    '~standard': type({
      'tokens?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
})

export const getV1TokensHandler = defineHandler({
  query: {
    '~standard': type({
      'token_ids?': 'string',
      'token_names?': 'string',
      'token_symbols?': 'string',
    })['~standard'],
  },
})

export const getV1TraderGradesHandler = defineHandler({
  query: {
    '~standard': type({
      'tokens?': 'string',
      'startDate?': 'string',
      'endDate?': 'string',
      'limit?': 'string',
    })['~standard'],
  },
})

export const getV1TradingIndicatorHandler = defineHandler({
  query: { '~standard': type({ 'tokens?': 'string', 'limit?': 'string' })['~standard'] },
})
