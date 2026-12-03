import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        sessionId: Schema.String,
        blockId: Schema.String,
        fileName: Schema.String,
        fileType: Schema.optionalKey(Schema.String),
        fileSize: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
