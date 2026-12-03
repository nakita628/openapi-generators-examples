import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      grant_type: type('string').describe(
        "OAuth2 grant type. Supports 'client_credentials', 'password', 'refresh_token' or 'user_id'.",
      ),
      'password?': type('string').describe(
        'MW Account password (to be used in password grant type)',
      ),
      'refresh_token?': type('string').describe('Refresh token value for refresh token flow.'),
      scope: type('string').describe(
        "Authorization scope. Use 'privileged' for private endpoints.",
      ),
      'user_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Value for user_id grant type flow.'),
      'username?': type('string').describe('MW Account email (to be used in password grant type)'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
