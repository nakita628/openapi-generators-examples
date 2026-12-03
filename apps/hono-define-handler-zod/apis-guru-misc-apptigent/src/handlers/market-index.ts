import { Hono } from 'hono'
import { postMarketIndexHandler } from '../routes'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  postMarketIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
