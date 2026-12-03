import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const orderShipmentDeleteJsonHandler = new Hono().delete(
  '/order.shipment.delete.json',
  sValidator('query', type({ shipment_id: 'string', order_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
