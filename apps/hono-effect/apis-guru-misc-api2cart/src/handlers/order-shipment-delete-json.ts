import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const orderShipmentDeleteJsonHandler = new Hono().delete(
  '/order.shipment.delete.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        shipment_id: Schema.String,
        order_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
