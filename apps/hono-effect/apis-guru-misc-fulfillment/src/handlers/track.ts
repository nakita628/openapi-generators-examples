import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const trackHandler = new Hono().get(
  '/track',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ trackingNumber: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
