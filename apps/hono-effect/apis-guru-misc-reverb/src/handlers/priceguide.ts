import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        number_of_months: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
        condition: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('used'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
