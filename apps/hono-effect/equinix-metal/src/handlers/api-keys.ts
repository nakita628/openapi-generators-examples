import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiKeysHandler = new Hono().delete(
  '/api-keys/:id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
