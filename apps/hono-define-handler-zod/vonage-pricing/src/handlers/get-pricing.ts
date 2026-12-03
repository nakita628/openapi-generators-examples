import { Hono } from 'hono'
import { getGetPricingOutboundTypeHandler } from '../routes'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  getGetPricingOutboundTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
