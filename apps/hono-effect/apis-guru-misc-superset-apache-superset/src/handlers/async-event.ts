import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ last_id: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
