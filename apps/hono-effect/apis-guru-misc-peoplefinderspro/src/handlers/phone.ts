import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'galaxy-ap-name': Schema.optionalKey(Schema.String),
        'galaxy-ap-password': Schema.optionalKey(Schema.String),
        'galaxy-search-type': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ Phone: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ Phone: '' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
