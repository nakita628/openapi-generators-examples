import { Hono } from 'hono'
import { getSendsDataSeriesHandler } from '../routes'

export const sendsHandler = new Hono().get(
  '/sends/data_series',
  getSendsDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
