import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { StandalonePaymentCancelRequestSchema } from '../components'

export const cancelsHandler = new Hono().post(
  '/cancels',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', StandalonePaymentCancelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
