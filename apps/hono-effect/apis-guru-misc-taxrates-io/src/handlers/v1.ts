import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
          ),
          country_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71642'] })),
          'product_codes[]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C010'] }),
          ),
          'province ': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-09-02'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
          ),
          ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['86.139.70.49'] })),
          filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          product_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C010'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
