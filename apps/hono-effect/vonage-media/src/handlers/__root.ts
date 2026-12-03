import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        order: Schema.Literals(['ascending', 'descending'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('descending')))
          .annotate({ jsonSchemaExamples: ['ascending'] }),
        page_index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [1] }),
        page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
          .annotate({ jsonSchemaExamples: [50] }),
        start_time: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('1 week ago')),
        ).annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
        end_time: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['2020-01-01T14:00:00.000Z'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
