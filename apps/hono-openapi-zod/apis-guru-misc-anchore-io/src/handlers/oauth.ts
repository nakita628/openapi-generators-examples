import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      client_id: z
        .string()
        .default('anonymous')
        .meta({ description: 'The type of client used for the OAuth token' })
        .exactOptional(),
      grant_type: z
        .string()
        .default('password')
        .meta({ description: 'OAuth Grant type for token' })
        .exactOptional(),
      password: z.string().meta({ description: 'Password for corresponding user' }).exactOptional(),
      username: z.string().meta({ description: 'User to assign OAuth token to' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
