import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const commentsDeleteHandler = new Hono().post(
  '/comments.delete',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
