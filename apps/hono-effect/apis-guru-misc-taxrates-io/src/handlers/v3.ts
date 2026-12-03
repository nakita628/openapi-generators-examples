import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
        filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        cursor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
        Product_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['C012'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
