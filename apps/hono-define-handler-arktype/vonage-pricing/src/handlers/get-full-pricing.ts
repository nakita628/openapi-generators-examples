import { Hono } from 'hono'
import { getGetFullPricingOutboundTypeHandler } from '../routes'

export const getFullPricingHandler = new Hono().get(
  '/get-full-pricing/outbound/:type',
  getGetFullPricingOutboundTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
