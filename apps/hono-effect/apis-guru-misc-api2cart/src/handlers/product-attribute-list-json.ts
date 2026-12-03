import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const productAttributeListJsonHandler = new Hono().get(
  '/product.attribute.list.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        product_id: Schema.String,
        attribute_id: Schema.optionalKey(Schema.String),
        variant_id: Schema.optionalKey(Schema.String),
        page_cursor: Schema.optionalKey(Schema.String),
        start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        attribute_group_id: Schema.optionalKey(Schema.String),
        set_name: Schema.optionalKey(Schema.String),
        lang_id: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('attribute_id'))),
        sort_direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('attribute_id,name')),
        ),
        response_fields: Schema.optionalKey(Schema.String),
        exclude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
