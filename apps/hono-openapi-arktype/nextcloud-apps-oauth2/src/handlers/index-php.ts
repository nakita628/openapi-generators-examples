import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    describeRoute({
      operationId: 'login_redirector-authorize',
      summary: 'Authorize the user',
      tags: ['login_redirector'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Client not found',
          content: { 'text/html': { schema: resolver(type('string')) } },
        },
        '303': {
          description: 'Redirect to the login URL',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      type({
        client_id: 'string',
        state: 'string',
        response_type: 'string',
        'redirect_uri?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    describeRoute({
      operationId: 'oauth_api-get-token',
      summary: 'Get a token',
      tags: ['oauth_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Token returned',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  access_token: 'string',
                  token_type: 'string',
                  expires_in: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  refresh_token: 'string',
                  user_id: 'string',
                  'x.nc-gss.secondary_url?': 'string | null',
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting token is not possible',
          content: { 'application/json': { schema: resolver(type({ error: 'string' })) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(type('string')) } } },
      },
    }),
    validator(
      'json',
      type({
        grant_type: type("'authorization_code' | 'refresh_token'").describe(
          'Token type that should be granted',
        ),
        'code?': type('string | null').describe('Code of the flow'),
        'refresh_token?': type('string | null').describe('Refresh token'),
        'client_id?': type('string | null').describe('Client ID'),
        'client_secret?': type('string | null').describe('Client secret'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
