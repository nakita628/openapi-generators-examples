import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const uploadHandler = new Hono().post(
  '/upload/tls/:certificate',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ certificate: Schema.Literals(['ca', 'cert', 'key']) }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        folder: Schema.String.annotate({
          description: 'Folder where the TLS file will be stored. Will be created if not existing',
        }),
        file: Schema.instanceOf(File).annotate({ description: 'The file to upload' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
