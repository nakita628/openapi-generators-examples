import { Hono } from 'hono'
import { getPricingHandler } from '../routes'

export const pricingHandler = new Hono().get(
  '/pricing',
  getPricingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
