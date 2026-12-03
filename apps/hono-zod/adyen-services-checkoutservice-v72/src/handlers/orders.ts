import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CancelOrderRequestSchema, CreateOrderRequestSchema } from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CreateOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/cancel',
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', CancelOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
