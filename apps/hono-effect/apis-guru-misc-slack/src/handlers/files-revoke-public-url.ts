import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesRevokePublicUrlHandler = new Hono().post(
  '/files.revokePublicURL',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(Schema.String.annotate({ description: 'File to revoke' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
