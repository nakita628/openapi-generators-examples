import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
  sValidator('form', Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
  (c) => { throw new Error('Not implemented') },
)
