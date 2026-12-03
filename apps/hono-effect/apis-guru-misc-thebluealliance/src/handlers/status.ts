import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const statusHandler = new Hono().get(
  '/status',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
