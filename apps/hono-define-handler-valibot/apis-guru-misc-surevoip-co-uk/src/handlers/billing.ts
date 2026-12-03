import { Hono } from 'hono'
import { getBillingHandler } from '../routes'

export const billingHandler = new Hono().get(
  '/billing',
  getBillingHandler(async (c) => { throw new Error('Not implemented') }),
)
