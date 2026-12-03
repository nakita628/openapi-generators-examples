import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const wimHandler = new Hono().get(
  '/wim/status',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ vid: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
