import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          exchanges: Type.Optional(Type.String({ examples: ['binance'] })),
          timeHorizon: Type.Optional(Type.String({ examples: ['daily'] })),
          lowCap: Type.Optional(Type.String({ examples: ['true'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
          page: Type.Optional(Type.String({ examples: ['1'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          date: Type.Optional(Type.String({ examples: ['2023-02-01'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          token_ids: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          token_names: Type.Optional(
            Type.String({ examples: ['Hivemapper, Sei_Network, Layer_Zero, Lyra Huobi'] }),
          ),
          token_symbols: Type.Optional(Type.String({ examples: ['bds, bds, btc'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          startDate: Type.Optional(Type.String({ examples: ['2023-01-10'] })),
          endDate: Type.Optional(Type.String({ examples: ['2023-01-11'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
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
      toStandardSchemaV1(
        Type.Object({
          tokens: Type.Optional(Type.String({ examples: ['3375, 3306'] })),
          limit: Type.Optional(Type.String({ examples: ['1000'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
