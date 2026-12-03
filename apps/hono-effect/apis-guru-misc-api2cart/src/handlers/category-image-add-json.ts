import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        category_id: Schema.String,
        image_name: Schema.String,
        url: Schema.String,
        label: Schema.optionalKey(Schema.String),
        mime: Schema.optionalKey(Schema.String),
        type: Schema.Literals(['base', 'thumbnail']),
        position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
