import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  sValidator('param', z.object({ orderID: z.string(), name: z.string() })),
  sValidator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
