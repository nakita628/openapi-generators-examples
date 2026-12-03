import { Hono } from 'hono'
import { getOrderStatusListJsonHandler } from '../routes'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  getOrderStatusListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
