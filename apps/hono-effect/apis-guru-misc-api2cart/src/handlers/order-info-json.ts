import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order_id: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
          ),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        enable_cache: Schema.String.check(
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
