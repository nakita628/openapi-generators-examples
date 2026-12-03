import { Hono } from 'hono'
import { postPaymentHandler } from '../routes'

export const paymentHandler = new Hono().post(
  '/payment',
  postPaymentHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
