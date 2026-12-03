import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const topWriterHandler = new Hono().get(
  '/top_writer/:topic_slug',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['relationships'] }),
      }),
    ),
  ),
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        count: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [10] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
