import { Elysia, t } from 'elysia'
import {
  IntervalSchema,
  IntervalCollectionSchema,
  IntervalCollectionResponseSchema,
  RateSchema,
  RateResponseSchema,
  SummarySchema,
  SummaryResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Interval: IntervalSchema,
    IntervalCollection: IntervalCollectionSchema,
    IntervalCollectionResponse: IntervalCollectionResponseSchema,
    Rate: RateSchema,
    RateResponse: RateResponseSchema,
    Summary: SummarySchema,
    SummaryResponse: SummaryResponseSchema,
  })
  .get('/api/v1/Currencies/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_History_GETQuery,
    response: { 200: ApiModel.Currencies_History_GETResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Currencies'],
      summary: 'Get historical prices for requested currency pairs',
      description:
        'Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
      operationId: 'Currencies_History_GET',
    },
  })
  .get('/api/v1/Currencies/history/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_SupportedCurrencies_History_GETQuery,
    response: {
      200: ApiModel.Currencies_SupportedCurrencies_History_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Currencies'],
      summary: 'Get list of currency pairs supported by the history endpoint',
      description:
        'Only the currency pairs in the direction noted can be used with the history endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      operationId: 'Currencies_SupportedCurrencies_History_GET',
    },
  })
  .get('/api/v1/Currencies/rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_Rate_GETQuery,
    response: { 200: ApiModel.Currencies_Rate_GETResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Currencies'],
      summary: 'Get latest mid rate for requested currency pairs',
      description: 'Current Mid Rate',
      operationId: 'Currencies_Rate_GET',
    },
  })
  .get('/api/v1/Currencies/rate/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_SupportedCurrencies_Rate_GETQuery,
    response: {
      200: ApiModel.Currencies_SupportedCurrencies_Rate_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Currencies'],
      summary: 'Get list of currencies supported by the rate endpoint',
      description:
        'Any of the currencies in this list can be paired with any other currency in this list when supplied to the Rate endpoint.\r\nFor example: USD/CAD,CAD/USD,USD/EUR,EUR/CAD',
      operationId: 'Currencies_SupportedCurrencies_Rate_GET',
    },
  })
  .get('/api/v1/Currencies/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_Summary_GETQuery,
    response: { 200: ApiModel.Currencies_Summary_GETResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Currencies'],
      summary: 'Get latest Summary for requested currency pairs',
      description: 'Current and daily summary information combined into a single quote',
      operationId: 'Currencies_Summary_GET',
    },
  })
  .get('/api/v1/Currencies/summary/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Currencies_SupportedCurrencies_Summary_GETQuery,
    response: {
      200: ApiModel.Currencies_SupportedCurrencies_Summary_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Currencies'],
      summary: 'Get list of currency pairs supported by the Summary endpoint',
      description:
        'Only the currency pairs in the direction noted can be used with the Summary endpoint.\r\nFor example: USD/CAD is not the same as CAD/USD',
      operationId: 'Currencies_SupportedCurrencies_Summary_GET',
    },
  })
  .get('/api/v1/Metals/benchmark/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_BenchmarkHistory_GETQuery,
    response: {
      200: ApiModel.Metals_BenchmarkHistory_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get historical benchmark prices for requested metals',
      description:
        "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
      operationId: 'Metals_BenchmarkHistory_GET',
    },
  })
  .get('/api/v1/Metals/benchmark/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_BenchmarkSummary_GETQuery,
    response: {
      200: ApiModel.Metals_BenchmarkSummary_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get latest Benchmark prices for requested metals',
      description: 'Benchmark price information',
      operationId: 'Metals_BenchmarkSummary_GET',
    },
  })
  .get('/api/v1/Metals/benchmark/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_BenchmarkSupportedMetals_GETQuery,
    response: {
      200: ApiModel.Metals_BenchmarkSupportedMetals_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get list of symbols supported by the benchmark endpoints',
      operationId: 'Metals_BenchmarkSupportedMetals_GET',
    },
  })
  .get('/api/v1/Metals/spot/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotHistory_GETQuery,
    response: { 200: ApiModel.Metals_SpotHistory_GETResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Metals'],
      summary: 'Get historical Spot prices for requested metals',
      description:
        "Historical OHLC data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.\r\n\r\nThe historicalfx flag is used to determine whether to apply today's fx rates to a historical period, or to apply the historical rates from that same time frame.",
      operationId: 'Metals_SpotHistory_GET',
    },
  })
  .get('/api/v1/Metals/spot/performance', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotHistoricalPerformance_GETQuery,
    response: {
      200: ApiModel.Metals_SpotHistoricalPerformance_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get Historical Performance for requested metals',
      description: 'Historical Performance information',
      operationId: 'Metals_SpotHistoricalPerformance_GET',
    },
  })
  .get('/api/v1/Metals/spot/performance/annual', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotAnnualHistoricalPerformance_GETQuery,
    response: {
      200: ApiModel.Metals_SpotAnnualHistoricalPerformance_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get Historical Annual Performance for requested metals',
      description: 'Annual Historical Performance information',
      operationId: 'Metals_SpotAnnualHistoricalPerformance_GET',
    },
  })
  .get('/api/v1/Metals/spot/ratio/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotRatioHistory_GETQuery,
    response: {
      200: ApiModel.Metals_SpotRatioHistory_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get historical Spot Ratio prices for requested metals',
      description:
        'Historical data for the specified period and interval size\r\n\r\nThe combination of the interval parameter and start and end dates can result in results\r\nbeing truncated to conform to result size limits. See comments on interval parameter for details on valid interval values.',
      operationId: 'Metals_SpotRatioHistory_GET',
    },
  })
  .get('/api/v1/Metals/spot/ratio/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotRatioSummary_GETQuery,
    response: {
      200: ApiModel.Metals_SpotRatioSummary_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get latest Spot Summary for requested metal ratios',
      description: 'Ratios between prices of two metals',
      operationId: 'Metals_SpotRatioSummary_GET',
    },
  })
  .get('/api/v1/Metals/spot/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotSummary_GETQuery,
    response: { 200: ApiModel.Metals_SpotSummary_GETResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Metals'],
      summary: 'Get latest Spot Summary for requested metals',
      description: 'Current and daily summary information combined into a single quote',
      operationId: 'Metals_SpotSummary_GET',
    },
  })
  .get('/api/v1/Metals/spot/supported', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SpotSupportedMetals_GETQuery,
    response: {
      200: ApiModel.Metals_SpotSupportedMetals_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get list of symbols supported by the spot endpoints',
      operationId: 'Metals_SpotSupportedMetals_GET',
    },
  })
  .get('/api/v1/Metals/supported/currency', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.Metals_SupportedCurrencies_Metals_GETQuery,
    response: {
      200: ApiModel.Metals_SupportedCurrencies_Metals_GETResponse200,
      400: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['Metals'],
      summary: 'Get list of currencies supported by metals endpoints for currency conversion',
      operationId: 'Metals_SupportedCurrencies_Metals_GET',
    },
  })
