import { Hono } from 'hono'
import { getMarketCapHandler } from '../routes'

export const marketCapHandler = new Hono().get(
  '/market_cap',
  getMarketCapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
