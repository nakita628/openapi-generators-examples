import { Hono } from 'hono'
import { postApiPricingHubPricesHandler } from '../routes'

export const apiHandler = new Hono().post(
  '/api/pricing-hub/prices',
  postApiPricingHubPricesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
