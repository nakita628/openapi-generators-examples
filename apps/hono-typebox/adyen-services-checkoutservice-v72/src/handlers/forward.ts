import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CheckoutForwardRequestSchema } from '../components'

export const forwardHandler = new Hono().post(
  '/forward',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', CheckoutForwardRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
