import { Hono } from 'hono'
import { postTimeSeriesServiceStatisticsHandler } from '../routes'

export const timeSeriesServiceStatisticsHandler = new Hono().post(
  '/TimeSeriesServiceStatistics',
  postTimeSeriesServiceStatisticsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
