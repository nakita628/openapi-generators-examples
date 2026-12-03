import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pathHandler = new Hono().put(
  '/path',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'content-md5': Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
