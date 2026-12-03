import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const collectionsHandler = new Hono().get(
  '/collections',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ test: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
