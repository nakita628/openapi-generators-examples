import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get(
    '/v1/correlation',
    describeRoute({
      description: 'Correlation',
      operationId: 'correlation',
      responses: { '200': { description: '' } },
      summary: 'Correlation',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/indices',
    describeRoute({
      description: 'Indices',
      operationId: 'indices',
      responses: { '200': { description: '' } },
      summary: 'Indices',
    }),
    validator(
      'query',
      z.object({
        exchanges: z
          .string()
          .meta({ examples: ['binance'] })
          .exactOptional(),
        timeHorizon: z
          .string()
          .meta({ examples: ['daily'] })
          .exactOptional(),
        lowCap: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/investor-grades',
    describeRoute({
      description: 'Investor Grades',
      operationId: 'investorGrades',
      responses: { '200': { description: '' } },
      summary: 'Investor Grades',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/market-indicator',
    describeRoute({
      description: 'Market Indicator',
      operationId: 'marketIndicator',
      responses: { '200': { description: '' } },
      summary: 'Market Indicator',
    }),
    validator(
      'query',
      z.object({
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price',
    describeRoute({
      description: 'Price',
      operationId: 'price',
      responses: { '200': { description: '' } },
      summary: 'Price',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/price-prediction',
    describeRoute({
      description: 'Price Prediction',
      operationId: 'pricePrediction',
      responses: { '200': { description: '' } },
      summary: 'Price Prediction',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-1',
    describeRoute({
      description: 'Quantmetrics Tier 1',
      operationId: 'quantmetricsTier1',
      responses: { '200': { description: '' } },
      summary: 'Quantmetrics Tier 1',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/quantmetrics-tier-2',
    describeRoute({
      description: 'Quantmetrics Tier 2',
      operationId: 'quantmetricsTier2',
      responses: { '200': { description: '' } },
      summary: 'Quantmetrics Tier 2',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2023-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/resistance-support',
    describeRoute({
      description: 'Resistance & Support',
      operationId: 'resistanceSupport',
      responses: { '200': { description: '' } },
      summary: 'Resistance & Support',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/scenario-analysis',
    describeRoute({
      description: 'Scenario Analysis',
      operationId: 'scenarioAnalysis',
      responses: { '200': { description: '' } },
      summary: 'Scenario Analysis',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sentiments',
    describeRoute({
      description: 'Sentiments',
      operationId: 'sentiments',
      responses: { '200': { description: '' } },
      summary: 'Sentiments',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    describeRoute({
      description: 'Tokens',
      operationId: 'tokens',
      responses: { '200': { description: '' } },
      summary: 'Tokens',
    }),
    validator(
      'query',
      z.object({
        token_ids: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        token_names: z
          .string()
          .meta({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] })
          .exactOptional(),
        token_symbols: z
          .string()
          .meta({ examples: ['bds, bds, btc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trader-grades',
    describeRoute({
      description: 'Trader Grades',
      operationId: 'traderGrades',
      responses: { '200': { description: '' } },
      summary: 'Trader Grades',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        startDate: z
          .string()
          .meta({ examples: ['2023-01-10'] })
          .exactOptional(),
        endDate: z
          .string()
          .meta({ examples: ['2023-01-11'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/trading-indicator',
    describeRoute({
      description: 'Trading Indicator',
      operationId: 'tradingIndicator',
      responses: { '200': { description: '' } },
      summary: 'Trading Indicator',
    }),
    validator(
      'query',
      z.object({
        tokens: z
          .string()
          .meta({ examples: ['3375, 3306'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1000'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
