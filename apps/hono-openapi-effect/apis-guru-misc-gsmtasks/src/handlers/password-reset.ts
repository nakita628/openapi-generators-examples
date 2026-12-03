import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  describeRoute({
    operationId: 'password_reset_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordResetSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordResetSchema)),
          },
        },
        description: '',
      },
    },
    tags: ['password_reset'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PasswordResetSchema)),
  validator('form', Schema.toStandardSchemaV1(PasswordResetSchema)),
  (c) => { throw new Error('Not implemented') },
)
