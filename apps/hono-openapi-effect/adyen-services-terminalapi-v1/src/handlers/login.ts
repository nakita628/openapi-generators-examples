import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LoginRequestSchema, LoginResponseSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    description:
      'It conveys information related to the session (period between a Login and the following Logout) to process.\nContent of the `LoginRequest` message.',
    summary: 'Login Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LoginResponseSchema)) },
        },
        description:
          'It conveys Information related to the Login to process.\nContent of the Login Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(LoginRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
