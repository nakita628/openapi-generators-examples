import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const aboutHandler = new Hono().get(
  '/about',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ outputFormat: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
