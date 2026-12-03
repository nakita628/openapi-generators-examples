import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const inviteHandler = new Hono().post(
  '/invite',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ email: Schema.String, data: Schema.optionalKey(Schema.Struct({})) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
