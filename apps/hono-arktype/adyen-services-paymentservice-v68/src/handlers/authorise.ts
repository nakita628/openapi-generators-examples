import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { PaymentRequestSchema } from '../components'

export const authoriseHandler = new Hono().post(
  '/authorise',
  sValidator('json', PaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
