import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TokenSchema, TokenErrorSchema, TokenRequestSchema } from '../components'

export const tokenHandler = new Hono().post(
  '/token',
  describeRoute({
    description:
      'MotaWord API is using OAuth2 procedures when authenticating or authorizing your API call.\n',
    operationId: 'getAccessToken',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TokenSchema) } },
        description: 'Authentication response',
      },
      default: {
        content: { 'application/json': { schema: resolver(TokenErrorSchema) } },
        description:
          'Authentication error - for vendor auth, it will also fail if their account is not approved yet. In that case, the error response will include "account_status" key.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Retrieve an access token',
    tags: ['Auth'],
  }),
  validator('json', TokenRequestSchema),
  validator(
    'form',
    z.object({
      grant_type: z
        .string()
        .meta({
          description:
            "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
        }),
      password: z
        .string()
        .meta({ description: 'MW Account password (to be used in password grant type)' })
        .exactOptional(),
      refresh_token: z
        .string()
        .meta({ description: 'Refresh token value for refresh token flow.' })
        .exactOptional(),
      scope: z
        .string()
        .meta({ description: "Authorization scope. Use 'privileged' for private endpoints." }),
      user_id: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'Value for user_id grant type flow.' })
        .exactOptional(),
      username: z
        .string()
        .meta({ description: 'MW Account email (to be used in password grant type)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
