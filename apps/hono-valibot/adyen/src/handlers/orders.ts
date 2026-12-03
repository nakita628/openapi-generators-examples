import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CancelOrderRequestSchema, CreateOrderRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/cancel',
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', CancelOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
