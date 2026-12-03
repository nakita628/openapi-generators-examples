import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const buscaautocompleteHandler = new Hono().get(
  '/buscaautocomplete',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        productNameContains: Schema.String.annotate({ jsonSchemaExamples: ['jeans'] }),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
