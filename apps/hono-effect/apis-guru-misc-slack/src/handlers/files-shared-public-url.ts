import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesSharedPublicUrlHandler = new Hono().post(
  '/files.sharedPublicURL',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(Schema.String.annotate({ description: 'File to share' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
