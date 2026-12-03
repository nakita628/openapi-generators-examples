import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IntervalCollectionResponseSchema,
  RateResponseSchema,
  SummaryResponseSchema,
} from '../components'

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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        pairs: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currency pairs supported by the history endpoint',
      tags: ['Currencies'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
            'application/json': { schema: resolver(v.array(RateResponseSchema)) },
            'application/xml': { schema: resolver(v.array(RateResponseSchema)) },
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
      v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currencies supported by the rate endpoint',
      tags: ['Currencies'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
            'application/json': { schema: resolver(v.array(SummaryResponseSchema)) },
            'application/xml': { schema: resolver(v.array(SummaryResponseSchema)) },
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
      v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currency pairs supported by the Summary endpoint',
      tags: ['Currencies'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        metals: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        historicalfx: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(SummaryResponseSchema)) },
            'application/xml': { schema: resolver(v.array(SummaryResponseSchema)) },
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
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of symbols supported by the benchmark endpoints',
      tags: ['Metals'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        metals: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        historicalfx: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
        years: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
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
            'application/json': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
            'application/xml': { schema: resolver(v.array(IntervalCollectionResponseSchema)) },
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
      v.object({
        pairs: v.string(),
        start: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        interval: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(SummaryResponseSchema)) },
            'application/xml': { schema: resolver(v.array(SummaryResponseSchema)) },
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
      v.object({ pairs: v.string(), format: v.optional(v.picklist(['json', 'xml'])) }),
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
            'application/json': { schema: resolver(v.array(SummaryResponseSchema)) },
            'application/xml': { schema: resolver(v.array(SummaryResponseSchema)) },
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
      v.object({
        metals: v.string(),
        currency: v.optional(v.string()),
        unitofmeasure: v.optional(v.picklist(['mg', 'g', 'kg', 'gr', 'oz', 'toz', 'ct', 'dwt'])),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of symbols supported by the spot endpoints',
      tags: ['Metals'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
      },
      summary: 'Get list of currencies supported by metals endpoints for currency conversion',
      tags: ['Metals'],
    }),
    validator('query', v.partial(v.object({ format: v.picklist(['json', 'xml']) }))),
    (c) => { throw new Error('Not implemented') },
  )
