import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const internalHandler = new Hono().get(
  '/internal/Netmon/correlation',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ macAddress: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
