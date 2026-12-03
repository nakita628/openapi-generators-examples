import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const searchHandler = new Hono().get(
  '/search',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String.annotate({ jsonSchemaExamples: ['nano banana'] }),
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
          .annotate({ jsonSchemaExamples: [10] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
