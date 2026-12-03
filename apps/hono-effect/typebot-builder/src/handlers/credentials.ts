import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const credentialsHandler = new Hono()
  .get(
    '/credentials/google-sheets/consent-url',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          workspaceId: Schema.String,
          typebotId: Schema.optionalKey(Schema.String),
          blockId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/credentials/google-sheets/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String, state: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
