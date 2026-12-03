import { Hono } from 'hono'
import {
  getApiV1CurrenciesHistoryHandler,
  getApiV1CurrenciesHistorySupportedHandler,
  getApiV1CurrenciesRateHandler,
  getApiV1CurrenciesRateSupportedHandler,
  getApiV1CurrenciesSummaryHandler,
  getApiV1CurrenciesSummarySupportedHandler,
  getApiV1MetalsBenchmarkHistoryHandler,
  getApiV1MetalsBenchmarkSummaryHandler,
  getApiV1MetalsBenchmarkSupportedHandler,
  getApiV1MetalsSpotHistoryHandler,
  getApiV1MetalsSpotPerformanceHandler,
  getApiV1MetalsSpotPerformanceAnnualHandler,
  getApiV1MetalsSpotRatioHistoryHandler,
  getApiV1MetalsSpotRatioSummaryHandler,
  getApiV1MetalsSpotSummaryHandler,
  getApiV1MetalsSpotSupportedHandler,
  getApiV1MetalsSupportedCurrencyHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/Currencies/history',
    getApiV1CurrenciesHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Currencies/history/supported',
    getApiV1CurrenciesHistorySupportedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Currencies/rate',
    getApiV1CurrenciesRateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Currencies/rate/supported',
    getApiV1CurrenciesRateSupportedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Currencies/summary',
    getApiV1CurrenciesSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Currencies/summary/supported',
    getApiV1CurrenciesSummarySupportedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/benchmark/history',
    getApiV1MetalsBenchmarkHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/benchmark/summary',
    getApiV1MetalsBenchmarkSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/benchmark/supported',
    getApiV1MetalsBenchmarkSupportedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/history',
    getApiV1MetalsSpotHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/performance',
    getApiV1MetalsSpotPerformanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/performance/annual',
    getApiV1MetalsSpotPerformanceAnnualHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/ratio/history',
    getApiV1MetalsSpotRatioHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/ratio/summary',
    getApiV1MetalsSpotRatioSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/summary',
    getApiV1MetalsSpotSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/spot/supported',
    getApiV1MetalsSpotSupportedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/Metals/supported/currency',
    getApiV1MetalsSupportedCurrencyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
