import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const filesCommentsDeleteHandler = new Hono().post(
  '/files.comments.delete',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file: Schema.optionalKey(
          Schema.String.annotate({ description: 'File to delete a comment from.' }),
        ),
        id: Schema.optionalKey(Schema.String.annotate({ description: 'The comment to delete.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
