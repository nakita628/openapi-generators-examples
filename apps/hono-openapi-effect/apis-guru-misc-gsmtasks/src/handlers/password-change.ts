import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  describeRoute({
    operationId: 'password_change_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordChangeSchema)),
          },
          'application/xlsx; version=2.4.13': {
            schema: resolver(Schema.toStandardSchemaV1(PasswordChangeSchema)),
          },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['password_change'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])) }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PasswordChangeSchema)),
  validator('form', Schema.toStandardSchemaV1(PasswordChangeSchema)),
  (c) => { throw new Error('Not implemented') },
)
