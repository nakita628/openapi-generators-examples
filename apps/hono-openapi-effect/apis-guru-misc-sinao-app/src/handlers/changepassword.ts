import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const changepasswordHandler = new Hono().post(
  '/changepassword',
  describeRoute({
    description: 'Change password by email forgotten_password_token',
    operationId: 'auth.changepassword',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Unprocessable Entity' },
    },
    security: [{}],
    summary: 'Change password',
    tags: ['hidden'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ forgotten_password_token: Schema.String, password: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
