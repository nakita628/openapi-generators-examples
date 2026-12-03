import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exchanges: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['binance'] }),
          ),
          timeHorizon: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['daily'] }),
          ),
          lowCap: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
          page: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2023-02-01'] })),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_ids: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          token_names: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'],
            }),
          ),
          token_symbols: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bds, bds, btc'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-10'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-11'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tokens: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3375, 3306'] }),
          ),
          limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
