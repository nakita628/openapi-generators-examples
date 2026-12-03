import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        oauthClientId: Schema.String.check(Schema.isUUID()),
        scope: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
