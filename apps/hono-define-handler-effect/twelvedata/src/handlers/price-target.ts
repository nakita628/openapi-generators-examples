import { Hono } from 'hono'
import { getPriceTargetHandler } from '../routes'

export const priceTargetHandler = new Hono().get(
  '/price_target',
  getPriceTargetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
