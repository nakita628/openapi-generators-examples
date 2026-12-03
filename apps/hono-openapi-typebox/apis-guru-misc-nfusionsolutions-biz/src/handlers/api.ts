import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/Currencies/history',
    describeRoute({
      description:
        'Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
      operationId: 'Currencies_History_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get historical prices for requested currency pairs',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pairs: Type.String(),
          start: Type.String({ format: 'date-time' }),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          interval: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/history/supported',
    describeRoute({
      description:
        'Only the currency pairs in the direction noted can be used with the history endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      operationId: 'Currencies_SupportedCurrencies_History_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currency pairs supported by the history endpoint',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate',
    describeRoute({
      description: 'Current Mid Rate',
      operationId: 'Currencies_Rate_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RateResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(RateResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get latest mid rate for requested currency pairs',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pairs: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/rate/supported',
    describeRoute({
      description:
        'Any of the currencies in this list can be paired with any other currency in this list when supplied to the Rate endpoint.\r\nFor example: USD/CAD,CAD/USD,USD/EUR,EUR/CAD',
      operationId: 'Currencies_SupportedCurrencies_Rate_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currencies supported by the rate endpoint',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary',
    describeRoute({
      description: 'Current and daily summary information combined into a single quote',
      operationId: 'Currencies_Summary_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get latest Summary for requested currency pairs',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pairs: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Currencies/summary/supported',
    describeRoute({
      description:
        'Only the currency pairs in the direction noted can be used with the Summary endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      operationId: 'Currencies_SupportedCurrencies_Summary_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currency pairs supported by the Summary endpoint',
      tags: ['Currencies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/history',
    describeRoute({
      description:
        "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
      operationId: 'Metals_BenchmarkHistory_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get historical benchmark prices for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          start: Type.String({ format: 'date-time' }),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          interval: Type.Optional(Type.String()),
          historicalfx: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/summary',
    describeRoute({
      description: 'Benchmark price information',
      operationId: 'Metals_BenchmarkSummary_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get latest Benchmark prices for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/benchmark/supported',
    describeRoute({
      description: '',
      operationId: 'Metals_BenchmarkSupportedMetals_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of symbols supported by the benchmark endpoints',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/history',
    describeRoute({
      description:
        "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
      operationId: 'Metals_SpotHistory_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get historical Spot prices for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          start: Type.String({ format: 'date-time' }),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          interval: Type.Optional(Type.String()),
          historicalfx: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance',
    describeRoute({
      description: 'Historical Performance information',
      operationId: 'Metals_SpotHistoricalPerformance_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get Historical Performance for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/performance/annual',
    describeRoute({
      description: 'Annual Historical Performance information',
      operationId: 'Metals_SpotAnnualHistoricalPerformance_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get Historical Annual Performance for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          years: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/ratio/history',
    describeRoute({
      description:
        'Historical data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
      operationId: 'Metals_SpotRatioHistory_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(IntervalCollectionResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get historical Spot Ratio prices for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pairs: Type.String(),
          start: Type.String({ format: 'date-time' }),
          end: Type.Optional(Type.String({ format: 'date-time' })),
          interval: Type.Optional(Type.String()),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/ratio/summary',
    describeRoute({
      description: 'Ratios between prices of two metals',
      operationId: 'Metals_SpotRatioSummary_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get latest Spot Summary for requested metal ratios',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pairs: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/summary',
    describeRoute({
      description: 'Current and daily summary information combined into a single quote',
      operationId: 'Metals_SpotSummary_GET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(SummaryResponseSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get latest Spot Summary for requested metals',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          metals: Type.String(),
          currency: Type.Optional(Type.String()),
          unitofmeasure: Type.Optional(
            Type.Union([
              Type.Literal('mg'),
              Type.Literal('g'),
              Type.Literal('kg'),
              Type.Literal('gr'),
              Type.Literal('oz'),
              Type.Literal('toz'),
              Type.Literal('ct'),
              Type.Literal('dwt'),
            ]),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/spot/supported',
    describeRoute({
      description: '',
      operationId: 'Metals_SpotSupportedMetals_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of symbols supported by the spot endpoints',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Metals/supported/currency',
    describeRoute({
      description: '',
      operationId: 'Metals_SupportedCurrencies_Metals_GET',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currencies supported by metals endpoints for currency conversion',
      tags: ['Metals'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
