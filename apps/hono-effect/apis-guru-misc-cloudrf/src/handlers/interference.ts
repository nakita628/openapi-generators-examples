import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const interferenceHandler = new Hono().get(
  '/interference',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ network: Schema.String, name: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
