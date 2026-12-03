import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const uploadsHandler = new Hono().post(
  '/uploads/',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.instanceOf(File).annotate({
          description: 'File which should be uploaded. Supported file types are: JPEG and PNG',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
