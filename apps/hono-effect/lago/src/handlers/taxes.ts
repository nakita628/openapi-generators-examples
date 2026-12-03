import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TaxCreateInputSchema, TaxUpdateInputSchema } from '../components'

export const taxesHandler = new Hono()
  .get(
    '/taxes',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/taxes', sValidator('json', Schema.toStandardSchemaV1(TaxCreateInputSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/taxes/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/taxes/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaxUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/taxes/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['french_standard_vat'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
