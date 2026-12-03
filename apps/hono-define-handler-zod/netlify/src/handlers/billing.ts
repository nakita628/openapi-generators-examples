import { Hono } from 'hono'
import { getBillingPaymentMethodsHandler } from '../routes'

export const billingHandler = new Hono().get(
  '/billing/payment_methods',
  getBillingPaymentMethodsHandler(async (c) => { throw new Error('Not implemented') }),
)
