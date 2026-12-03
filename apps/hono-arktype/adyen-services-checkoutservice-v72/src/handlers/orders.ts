import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelOrderRequestSchema, CreateOrderRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/cancel',
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', CancelOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
