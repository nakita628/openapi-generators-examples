import { Hono } from 'hono'
import { getOrderCountJsonHandler } from '../routes'

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  getOrderCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
