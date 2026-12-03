import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ApiErrorResponseSchema, TokenResponseSchema } from '../components'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  describeRoute({
    description:
      'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
    operationId: 'get_oauth_token',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        description: 'Resulting JWT token',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ApiErrorResponseSchema) } },
        description: 'Internal error',
      },
    },
  }),
  validator(
    'form',
    type({
      'client_id?': type('string').describe('The type of client used for the OAuth token'),
      'grant_type?': type('string').describe('OAuth Grant type for token'),
      'password?': type('string').describe('Password for corresponding user'),
      'username?': type('string').describe('User to assign OAuth token to'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
