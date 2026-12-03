import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const orderShipmentDeleteJsonHandler = new Hono().delete(
  '/order.shipment.delete.json',
  sValidator(
    'query',
    v.object({ shipment_id: v.string(), order_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
