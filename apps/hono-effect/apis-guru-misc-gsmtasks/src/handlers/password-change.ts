import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PasswordChangeSchema)),
  sValidator('form', Schema.toStandardSchemaV1(PasswordChangeSchema)),
  (c) => { throw new Error('Not implemented') },
)
