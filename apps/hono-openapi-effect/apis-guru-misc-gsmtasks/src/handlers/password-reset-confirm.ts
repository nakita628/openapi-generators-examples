import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  describeRoute({
    operationId: 'password_reset_confirm_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
          },
        },
        description: '',
      },
    },
    tags: ['password_reset_confirm'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
  validator('form', Schema.toStandardSchemaV1(PasswordResetConfirmSchema)),
  (c) => { throw new Error('Not implemented') },
)
