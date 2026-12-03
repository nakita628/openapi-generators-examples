import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  sValidator('header', type({ 'stripe-signature': 'string' })),
  sValidator('json', type('string')),
  (c) => { throw new Error('Not implemented') },
)
