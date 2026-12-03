import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesRemoteShareHandler = new Hono().get(
  '/files.remote.share',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.optionalKey(Schema.String),
        file: Schema.optionalKey(Schema.String),
        external_id: Schema.optionalKey(Schema.String),
        channels: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
