import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tag: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
        mode: Schema.String.annotate({ jsonSchemaExamples: ['new'] }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({ jsonSchemaExamples: [10] }),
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
          .annotate({ jsonSchemaExamples: [20] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
