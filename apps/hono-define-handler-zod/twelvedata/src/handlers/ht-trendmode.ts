import { Hono } from 'hono'
import { getHtTrendmodeHandler } from '../routes'

export const htTrendmodeHandler = new Hono().get(
  '/ht_trendmode',
  getHtTrendmodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
