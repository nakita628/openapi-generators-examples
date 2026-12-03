import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  tbValidator('param', Type.Object({ orderID: Type.String(), name: Type.String() })),
  tbValidator('header', Type.Object({ accept: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
