import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const productImageUpdateJsonHandler = new Hono().put(
  '/product.image.update.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        product_id: Schema.String,
        image_name: Schema.optionalKey(Schema.String),
        type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('additional'))),
        label: Schema.optionalKey(Schema.String),
        position: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        id: Schema.String,
        store_id: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        hidden: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
