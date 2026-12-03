import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sendpasswordHandler = new Hono().post(
  '/sendpassword',
  describeRoute({
    description: 'Send a forgotten_password_token by email to recover password',
    operationId: 'auth.sendpassword',
    responses: {
      '200': { description: 'Successful Operation' },
      '422': { description: 'Email does not exists' },
    },
    security: [{}],
    summary: 'Password recover by email',
    tags: ['hidden'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
