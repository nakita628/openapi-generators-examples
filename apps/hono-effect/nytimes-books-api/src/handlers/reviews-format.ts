import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const reviewsFormatHandler = new Hono().get(
  '/reviews.:format',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'jsonp']) })),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        isbn: Schema.optionalKey(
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
        title: Schema.optionalKey(Schema.String),
        author: Schema.optionalKey(Schema.String),
        'api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
