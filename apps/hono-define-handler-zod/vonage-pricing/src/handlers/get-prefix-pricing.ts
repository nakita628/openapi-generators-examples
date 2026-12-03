import { Hono } from 'hono'
import { getGetPrefixPricingOutboundTypeHandler } from '../routes'

export const getPrefixPricingHandler = new Hono().get(
  '/get-prefix-pricing/outbound/:type',
  getGetPrefixPricingOutboundTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
