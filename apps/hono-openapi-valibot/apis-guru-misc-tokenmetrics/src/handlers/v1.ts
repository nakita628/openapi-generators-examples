import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          exchanges: v.pipe(v.string(), v.metadata({ examples: ['binance'] })),
          timeHorizon: v.pipe(v.string(), v.metadata({ examples: ['daily'] })),
          lowCap: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
          page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2023-02-01'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          token_ids: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          token_names: v.pipe(
            v.string(),
            v.metadata({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
          ),
          token_symbols: v.pipe(v.string(), v.metadata({ examples: ['bds, bds, btc'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          startDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-10'] })),
          endDate: v.pipe(v.string(), v.metadata({ examples: ['2023-01-11'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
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
      v.partial(
        v.object({
          tokens: v.pipe(v.string(), v.metadata({ examples: ['3375, 3306'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
