import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1851),
            Schema.isLessThanOrEqualTo(2030),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(2016))),
        month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
