import { Hono } from 'hono'
import { postPaymentMethodsHandler, postPaymentMethodsBalanceHandler } from '../routes'

export const paymentMethodsHandler = new Hono()
  .post(
    '/paymentMethods',
    postPaymentMethodsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/paymentMethods/balance',
    postPaymentMethodsBalanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
