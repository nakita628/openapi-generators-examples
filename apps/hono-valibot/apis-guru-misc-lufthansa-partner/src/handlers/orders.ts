import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  sValidator('param', v.object({ orderID: v.string(), name: v.string() })),
  sValidator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
