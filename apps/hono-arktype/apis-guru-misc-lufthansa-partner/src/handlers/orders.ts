import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  sValidator('param', type({ orderID: 'string', name: 'string' })),
  sValidator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
