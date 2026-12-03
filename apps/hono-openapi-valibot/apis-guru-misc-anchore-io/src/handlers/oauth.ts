import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      client_id: v.pipe(
        v.optional(v.string(), 'anonymous'),
        v.description('The type of client used for the OAuth token'),
      ),
      grant_type: v.pipe(
        v.optional(v.string(), 'password'),
        v.description('OAuth Grant type for token'),
      ),
      password: v.optional(v.pipe(v.string(), v.description('Password for corresponding user'))),
      username: v.optional(v.pipe(v.string(), v.description('User to assign OAuth token to'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
