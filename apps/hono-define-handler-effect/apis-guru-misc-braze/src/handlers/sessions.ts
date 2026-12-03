import { Hono } from 'hono'
import { getSessionsDataSeriesHandler } from '../routes'

export const sessionsHandler = new Hono().get(
  '/sessions/data_series',
  getSessionsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
