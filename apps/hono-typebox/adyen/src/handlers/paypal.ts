import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PaypalUpdateOrderRequestSchema } from '../components'

export const paypalHandler = new Hono().post(
  '/paypal/updateOrder',
  tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
  tbValidator('json', PaypalUpdateOrderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
