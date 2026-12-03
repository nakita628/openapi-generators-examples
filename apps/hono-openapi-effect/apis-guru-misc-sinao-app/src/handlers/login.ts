import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description:
      'User login by email and password. Used only on Sinao API. CloudAccounting API needs a different API key',
    operationId: 'auth.login',
    responses: {
      '200': { description: 'Successful Operation' },
      '401': { description: 'Invalid password' },
      '404': { description: 'Email address not found' },
      '422': { description: 'No password defined' },
    },
    summary: 'Login',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        email: Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ),
        password: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
