import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const explorerHandler = new Hono().get(
  '/explorer',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ sql: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
