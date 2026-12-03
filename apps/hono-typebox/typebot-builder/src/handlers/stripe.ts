import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const stripeHandler = new Hono().post(
  '/stripe/webhook',
  tbValidator('header', Type.Object({ 'stripe-signature': Type.String() })),
  tbValidator('json', Type.String()),
  (c) => { throw new Error('Not implemented') },
)
