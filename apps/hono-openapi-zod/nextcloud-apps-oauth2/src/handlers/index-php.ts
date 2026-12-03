import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
          content: { 'text/html': { schema: resolver(z.string()) } },
        },
        '303': {
          description: 'Redirect to the login URL',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        client_id: z.string(),
        state: z.string(),
        response_type: z.string(),
        redirect_uri: z.string().default('').exactOptional(),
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
                z.object({
                  access_token: z.string(),
                  token_type: z.string(),
                  expires_in: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64()),
                  refresh_token: z.string(),
                  user_id: z.string(),
                  'x.nc-gss.secondary_url': z.string().nullable().exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Getting token is not possible',
          content: { 'application/json': { schema: resolver(z.object({ error: z.string() })) } },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(z.string()) } } },
      },
    }),
    validator(
      'json',
      z.object({
        grant_type: z
          .enum(['authorization_code', 'refresh_token'])
          .meta({ description: 'Token type that should be granted' }),
        code: z.string().nullable().meta({ description: 'Code of the flow' }).exactOptional(),
        refresh_token: z.string().nullable().meta({ description: 'Refresh token' }).exactOptional(),
        client_id: z.string().nullable().meta({ description: 'Client ID' }).exactOptional(),
        client_secret: z.string().nullable().meta({ description: 'Client secret' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
