import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaymentRequestSchema } from '../components'

export const paymentHandler = new Hono().post(
  '/payment',
  sValidator('json', PaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
