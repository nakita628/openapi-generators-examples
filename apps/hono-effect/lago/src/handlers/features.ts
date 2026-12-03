import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { FeatureCreateInputSchema, FeatureUpdateInputSchema } from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          search_term: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/features',
    sValidator('json', Schema.toStandardSchemaV1(FeatureCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/features/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(FeatureUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
