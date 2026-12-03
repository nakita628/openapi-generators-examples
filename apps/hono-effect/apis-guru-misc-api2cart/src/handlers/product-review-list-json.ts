import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const productReviewListJsonHandler = new Hono().get(
  '/product.review.list.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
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
        page_cursor: Schema.optionalKey(Schema.String),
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
        product_id: Schema.String,
        ids: Schema.optionalKey(Schema.String),
        store_id: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed(
              'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
            ),
          ),
        ),
        exclude: Schema.optionalKey(Schema.String),
        response_fields: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
