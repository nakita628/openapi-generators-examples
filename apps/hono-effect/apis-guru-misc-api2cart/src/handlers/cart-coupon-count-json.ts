import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        store_id: Schema.optionalKey(Schema.String),
        date_start_from: Schema.optionalKey(Schema.String),
        date_start_to: Schema.optionalKey(Schema.String),
        date_end_from: Schema.optionalKey(Schema.String),
        date_end_to: Schema.optionalKey(Schema.String),
        avail: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
