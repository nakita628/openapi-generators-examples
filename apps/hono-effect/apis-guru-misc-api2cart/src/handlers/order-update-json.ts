import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const orderUpdateJsonHandler = new Hono().put(
  '/order.update.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order_id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
        order_status: Schema.optionalKey(Schema.String),
        comment: Schema.optionalKey(Schema.String),
        admin_comment: Schema.optionalKey(Schema.String),
        admin_private_comment: Schema.optionalKey(Schema.String),
        date_modified: Schema.optionalKey(Schema.String),
        date_finished: Schema.optionalKey(Schema.String),
        financial_status: Schema.optionalKey(Schema.String),
        fulfillment_status: Schema.optionalKey(Schema.String),
        order_payment_method: Schema.optionalKey(Schema.String),
        send_notifications: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
