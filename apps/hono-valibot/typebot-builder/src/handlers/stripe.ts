import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  sValidator('header', v.object({ 'stripe-signature': v.string() })),
  sValidator('json', v.string()),
  (c) => { throw new Error('Not implemented') },
)
