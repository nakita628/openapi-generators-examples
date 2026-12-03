import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getglobaltimeHandler = new Hono().get(
  '/getglobaltime',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, locale: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
