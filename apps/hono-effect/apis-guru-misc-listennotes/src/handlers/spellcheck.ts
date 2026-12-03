import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const spellcheckHandler = new Hono().get(
  '/spellcheck',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ q: Schema.String.annotate({ jsonSchemaExamples: ['evergrand stok'] }) }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-listenapi-key': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
