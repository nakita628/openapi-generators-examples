import { Hono } from 'hono'
import { getTimeSeriesHandler, getTimeSeriesCrossHandler } from '../routes'

export const timeSeriesHandler = new Hono()
  .get(
    '/time_series',
    getTimeSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/time_series/cross',
    getTimeSeriesCrossHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
