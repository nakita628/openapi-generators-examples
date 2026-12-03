import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ apiID: Schema.String, apiKey: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
