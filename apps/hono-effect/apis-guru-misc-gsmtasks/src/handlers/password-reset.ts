import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PasswordResetSchema)),
  sValidator('form', Schema.toStandardSchemaV1(PasswordResetSchema)),
  (c) => { throw new Error('Not implemented') },
)
