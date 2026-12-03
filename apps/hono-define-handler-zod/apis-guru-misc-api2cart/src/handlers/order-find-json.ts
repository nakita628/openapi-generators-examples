import { Hono } from 'hono'
import { getOrderFindJsonHandler } from '../routes'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  getOrderFindJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
