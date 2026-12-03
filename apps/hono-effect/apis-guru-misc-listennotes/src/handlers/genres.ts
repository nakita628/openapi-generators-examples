import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const genresHandler = new Hono().get(
  '/genres',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        top_level_only: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
