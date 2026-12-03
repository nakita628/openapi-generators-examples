import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AppPostLoginBodySchema, HTTPValidationErrorSchema } from '../components'

export const loginHandler = new Hono().post(
  '/login',
  describeRoute({
    tags: ['Auth'],
    summary: 'Login with credentials',
    description:
      '**Access:** Public — no authentication required.\n\nAuthenticates a user with username and password. Returns a JWT token as a secure HTTP-only cookie that can be used for subsequent API requests. The JWT token can also be retrieved from the response and used as a Bearer token in the Authorization header.\n\nExample using Bearer token:\n```\ncurl -H "Authorization: Bearer <token_value>" https://frigate_ip:8971/api/profile\n```',
    operationId: 'login_login_post',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
      '422': {
        description: 'Validation Error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
      },
    },
    security: [],
  }),
  validator('json', Schema.toStandardSchemaV1(AppPostLoginBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
