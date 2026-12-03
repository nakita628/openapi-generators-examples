import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
          content: { 'text/html': { schema: resolver(v.string()) } },
        },
        '303': {
          description: 'Redirect to the login URL',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        client_id: v.string(),
        state: v.string(),
        response_type: v.string(),
        redirect_uri: v.optional(v.string(), ''),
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
                v.object({
                  access_token: v.string(),
                  token_type: v.string(),
                  expires_in: v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  refresh_token: v.string(),
                  user_id: v.string(),
                  'x.nc-gss.secondary_url': v.optional(v.nullable(v.string())),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting token is not possible',
          content: { 'application/json': { schema: resolver(v.object({ error: v.string() })) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator(
      'json',
      v.object({
        grant_type: v.pipe(
          v.picklist(['authorization_code', 'refresh_token']),
          v.description('Token type that should be granted'),
        ),
        code: v.optional(v.pipe(v.nullable(v.string()), v.description('Code of the flow'))),
        refresh_token: v.optional(v.pipe(v.nullable(v.string()), v.description('Refresh token'))),
        client_id: v.optional(v.pipe(v.nullable(v.string()), v.description('Client ID'))),
        client_secret: v.optional(v.pipe(v.nullable(v.string()), v.description('Client secret'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
