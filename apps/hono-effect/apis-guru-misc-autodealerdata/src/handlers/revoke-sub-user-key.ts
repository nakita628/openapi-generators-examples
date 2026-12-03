import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ apiID: Schema.String, apiKey: Schema.String, subUserKeyUUID: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
