import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ os: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
