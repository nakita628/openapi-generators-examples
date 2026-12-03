import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const forecastSubmissionsHandler = new Hono().get(
  '/forecast-submissions/2026-09/events',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
          .check(Schema.isInt32())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
          .annotate({ jsonSchemaExamples: [null] }),
        occurredAfter: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
        occurredBefore: Schema.optionalKey(
          Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
