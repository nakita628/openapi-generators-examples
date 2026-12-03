import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesDeleteHandler = new Hono().post(
  '/files.delete',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(Schema.String.annotate({ description: 'ID of file to delete.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
