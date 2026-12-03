import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StandalonePaymentCancelRequestSchema } from '../components'

export const cancelsHandler = new Hono().post(
  '/cancels',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', StandalonePaymentCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
