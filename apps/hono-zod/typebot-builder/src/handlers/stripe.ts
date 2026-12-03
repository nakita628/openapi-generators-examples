import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  sValidator('header', z.object({ 'stripe-signature': z.string() })),
  sValidator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
