import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const fontHandler = new Hono().get(
  '/font/:fontstack/:start-:end',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fontstack: Schema.String,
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
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
        end: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
