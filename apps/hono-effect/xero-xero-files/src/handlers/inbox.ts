import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const inboxHandler = new Hono().get(
  '/Inbox',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
