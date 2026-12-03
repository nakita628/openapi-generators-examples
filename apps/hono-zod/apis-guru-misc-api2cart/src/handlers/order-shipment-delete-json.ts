import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderShipmentDeleteJsonHandler = new Hono().delete(
  '/order.shipment.delete.json',
  sValidator(
    'query',
    z.object({
      shipment_id: z.string(),
      order_id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
