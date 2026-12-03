import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const superfundProductsHandler = new Hono().get(
  '/SuperfundProducts',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ABN: Schema.optionalKey(Schema.String),
        USI: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
