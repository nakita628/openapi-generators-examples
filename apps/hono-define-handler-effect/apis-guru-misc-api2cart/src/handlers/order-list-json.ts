import { Hono } from 'hono'
import { getOrderListJsonHandler } from '../routes'

export const orderListJsonHandler = new Hono().get(
  '/order.list.json',
  getOrderListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
