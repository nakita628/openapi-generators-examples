import { Hono } from 'hono'
import {
  getV1LocationFetchMultiDailyMetricsTimeSeriesHandler,
  getV1NameGetDailyMetricsTimeSeriesHandler,
  getV1ParentSearchkeywordsImpressionsMonthlyHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:location:fetchMultiDailyMetricsTimeSeries',
    getV1LocationFetchMultiDailyMetricsTimeSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:getDailyMetricsTimeSeries',
    getV1NameGetDailyMetricsTimeSeriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/searchkeywords/impressions/monthly',
    getV1ParentSearchkeywordsImpressionsMonthlyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
