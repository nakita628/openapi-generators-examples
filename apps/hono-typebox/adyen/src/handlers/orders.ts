import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CancelOrderRequestSchema, CreateOrderRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/cancel',
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', CancelOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
