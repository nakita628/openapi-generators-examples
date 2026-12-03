import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const configHandler = new Hono().get(
  '/config',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
