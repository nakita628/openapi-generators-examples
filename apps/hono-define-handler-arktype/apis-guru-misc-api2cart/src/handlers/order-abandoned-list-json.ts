import { Hono } from 'hono'
import { getOrderAbandonedListJsonHandler } from '../routes'

export const orderAbandonedListJsonHandler = new Hono().get(
  '/order.abandoned.list.json',
  getOrderAbandonedListJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
