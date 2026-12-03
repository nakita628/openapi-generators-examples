import { Hono } from 'hono'
import { getOrderFulfillmentStatusListJsonHandler } from '../routes'

export const orderFulfillmentStatusListJsonHandler = new Hono().get(
  '/order.fulfillment_status.list.json',
  getOrderFulfillmentStatusListJsonHandler(async (c) => { throw new Error('Not implemented') }),
)
