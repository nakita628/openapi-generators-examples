import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const emailHandler = new Hono().post(
  '/email/enrich',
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
      Schema.Struct({ Email: Schema.optionalKey(Schema.String) }).annotate({
        jsonSchemaExamples: [{ Email: '' }],
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
