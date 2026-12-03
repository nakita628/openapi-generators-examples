import { Hono } from 'hono'
import { getPaymentMethodsHandler } from '../routes'

export const paymentMethodsHandler = new Hono().get(
  '/payment_methods',
  getPaymentMethodsHandler(async (c) => { throw new Error('Not implemented') }),
)
