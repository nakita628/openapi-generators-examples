import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const basketLiveShippingServiceCreateJsonHandler = new Hono().post(
  '/basket.live_shipping_service.create.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        store_id: Schema.optionalKey(Schema.String),
        name: Schema.String,
        callback: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
