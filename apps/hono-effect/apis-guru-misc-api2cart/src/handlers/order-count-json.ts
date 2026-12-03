import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const orderCountJsonHandler = new Hono().get(
  '/order.count.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        customer_id: Schema.optionalKey(Schema.String),
        customer_email: Schema.optionalKey(Schema.String),
        order_status: Schema.optionalKey(Schema.String),
        order_status_ids: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        created_to: Schema.optionalKey(Schema.String),
        created_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        ids: Schema.optionalKey(Schema.String),
        order_ids: Schema.optionalKey(Schema.String),
        ebay_order_status: Schema.optionalKey(Schema.String),
        financial_status: Schema.optionalKey(Schema.String),
        fulfillment_status: Schema.optionalKey(Schema.String),
        shipping_method: Schema.optionalKey(Schema.String),
        delivery_method: Schema.optionalKey(Schema.String),
        ship_node_type: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
