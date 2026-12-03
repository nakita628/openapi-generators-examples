import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AddOnCreateInputSchema, AddOnUpdateInputSchema } from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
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
  .post(
    '/add_ons',
    sValidator('json', Schema.toStandardSchemaV1(AddOnCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/add_ons/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddOnUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
