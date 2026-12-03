import { Hono } from 'hono'
import { getPaymentServicesHandler, putPaymentServicesHandler } from '../routes'

export const paymentServicesHandler = new Hono()
  .get(
    '/PaymentServices',
    getPaymentServicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/PaymentServices',
    putPaymentServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
