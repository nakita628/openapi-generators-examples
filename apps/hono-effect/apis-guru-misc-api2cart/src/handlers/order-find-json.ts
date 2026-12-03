import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const orderFindJsonHandler = new Hono().get(
  '/order.find.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        customer_id: Schema.optionalKey(Schema.String),
        customer_email: Schema.optionalKey(Schema.String),
        order_status: Schema.optionalKey(Schema.String),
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
        params: Schema.String.pipe(
          Schema.withDecodingDefaultType(
            Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
          ),
        ),
        exclude: Schema.optionalKey(Schema.String),
        created_to: Schema.optionalKey(Schema.String),
        created_from: Schema.optionalKey(Schema.String),
        modified_to: Schema.optionalKey(Schema.String),
        modified_from: Schema.optionalKey(Schema.String),
        financial_status: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
