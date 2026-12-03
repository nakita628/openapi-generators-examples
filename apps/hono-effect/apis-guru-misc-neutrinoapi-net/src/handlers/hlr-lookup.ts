import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ number: Schema.String, 'country-code': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
