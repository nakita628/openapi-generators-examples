import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const devicesHandler = new Hono().get(
  '/devices',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ os: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
