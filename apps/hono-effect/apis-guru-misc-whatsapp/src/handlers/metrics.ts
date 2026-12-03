import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const metricsHandler = new Hono().get(
  '/metrics',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
