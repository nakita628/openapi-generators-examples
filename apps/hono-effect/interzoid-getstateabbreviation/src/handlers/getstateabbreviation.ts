import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getstateabbreviationHandler = new Hono().get(
  '/getstateabbreviation',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, state: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
