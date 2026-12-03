import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaymentRequestSchema } from '../components'

export const paymentHandler = new Hono().post(
  '/payment',
  tbValidator('json', PaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
