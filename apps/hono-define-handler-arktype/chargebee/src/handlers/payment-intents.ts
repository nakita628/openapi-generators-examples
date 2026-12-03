import { Hono } from 'hono'
import {
  getPaymentIntentsPaymentIntentIdHandler,
  postPaymentIntentsPaymentIntentIdHandler,
  postPaymentIntentsHandler,
} from '../routes'

export const paymentIntentsHandler = new Hono()
  .get(
    '/payment_intents/:payment-intent-id',
    getPaymentIntentsPaymentIntentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_intents/:payment-intent-id',
    postPaymentIntentsPaymentIntentIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_intents',
    postPaymentIntentsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
