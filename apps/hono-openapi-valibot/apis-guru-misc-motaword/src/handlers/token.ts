import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      grant_type: v.pipe(
        v.string(),
        v.description(
          "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description('MW Account password (to be used in password grant type)'),
        ),
      ),
      refresh_token: v.optional(
        v.pipe(v.string(), v.description('Refresh token value for refresh token flow.')),
      ),
      scope: v.pipe(
        v.string(),
        v.description("Authorization scope. Use 'privileged' for private endpoints."),
      ),
      user_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Value for user_id grant type flow.'),
        ),
      ),
      username: v.optional(
        v.pipe(v.string(), v.description('MW Account email (to be used in password grant type)')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
