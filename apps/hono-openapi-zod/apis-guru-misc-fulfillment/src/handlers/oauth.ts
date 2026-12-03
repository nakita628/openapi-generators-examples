import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  describeRoute({
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    externalDocs: {
      description: 'More Information on Refresh Tokens',
      url: '#section/Getting-Started/Perpetuating-Access',
    },
    operationId: 'post-oauth-access_token',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                access_token: z.string().exactOptional(),
                expires_in: z.int().exactOptional(),
                refresh_token: z.string().exactOptional(),
                token_type: z.string().default('Bearer').exactOptional(),
              }),
            ),
          },
        },
        description: 'Authorized',
      },
      '401': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'Generate an Access Token',
    tags: ['Auth'],
  }),
  validator(
    'json',
    z.xor([
      z.intersection(
        z.object({
          password: z.string().meta({ description: '' }),
          username: z.string().meta({ description: '' }),
        }),
        z.object({
          client_id: z.string().meta({ description: 'Id and secret provided by FDC' }),
          client_secret: z.string(),
          grant_type: z
            .enum(['password', 'refresh_token'])
            .meta({ description: "Indicates how you're authenticating your request" }),
          scope: z
            .literal('oms')
            .default('oms')
            .meta({ description: 'Currently limited to Order Management System' }),
        }),
      ),
      z.intersection(
        z.object({
          refresh_token: z
            .string()
            .meta({
              description:
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            }),
        }),
        z.lazy(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ),
      ),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
