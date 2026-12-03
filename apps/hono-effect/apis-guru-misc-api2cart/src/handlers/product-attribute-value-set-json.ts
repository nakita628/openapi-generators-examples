import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        product_id: Schema.String,
        attribute_id: Schema.optionalKey(Schema.String),
        attribute_group_id: Schema.optionalKey(Schema.String),
        attribute_name: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
        value_id: Schema.optionalKey(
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
        lang_id: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
