import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { PaymentRequestSchema } from '../components'

export const authoriseHandler = new Hono().post(
  '/authorise',
  tbValidator('json', PaymentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
