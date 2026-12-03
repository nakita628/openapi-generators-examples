import { Hono } from 'hono'
import { getOrdersOrdersOrderIDNameHandler } from '../routes'

export const ordersHandler = new Hono().get(
  '/orders/orders/:orderID/:name',
  getOrdersOrdersOrderIDNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
