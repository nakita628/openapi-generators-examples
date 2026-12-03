import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CheckoutForwardRequestSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  sValidator('header', type({ 'idempotency-key?': 'string' })),
  sValidator('json', CheckoutForwardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
