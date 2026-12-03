import { Hono } from 'hono'
import { getOrderInfoJsonHandler } from '../routes'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  getOrderInfoJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
