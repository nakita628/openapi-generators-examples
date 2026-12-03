import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const getFileHandler = new Hono().post(
  '/getFile',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.String.annotate({ description: 'File identifier to get info about' }),
      }),
    ),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.String.annotate({ description: 'File identifier to get info about' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
