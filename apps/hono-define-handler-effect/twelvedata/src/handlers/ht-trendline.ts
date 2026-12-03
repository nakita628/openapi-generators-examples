import { Hono } from 'hono'
import { getHtTrendlineHandler } from '../routes'

export const htTrendlineHandler = new Hono().get(
  '/ht_trendline',
  getHtTrendlineHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
