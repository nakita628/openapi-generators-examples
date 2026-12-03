import { Hono } from 'hono'

export const orderFulfillmentStatusListJsonHandler = new Hono().get(
  '/order.fulfillment_status.list.json',
  (c) => { throw new Error('Not implemented') },
)
