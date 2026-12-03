import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SetupSchema } from '../components'

export const setupHandler = new Hono().post(
  '/Setup',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'xero-tenant-id': Schema.String,
        'idempotency-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(SetupSchema)),
  (c) => { throw new Error('Not implemented') },
)
