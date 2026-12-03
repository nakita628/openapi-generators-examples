import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:word/videos',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['created_time', 'duration', 'name'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
