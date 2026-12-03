import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.object({
                access_token: v.optional(v.string()),
                expires_in: v.optional(v.pipe(v.number(), v.integer())),
                refresh_token: v.optional(v.string()),
                token_type: v.optional(v.string(), 'Bearer'),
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
    v.union([
      v.intersect([
        v.object({
          password: v.pipe(v.string(), v.description('')),
          username: v.pipe(v.string(), v.description('')),
        }),
        v.object({
          client_id: v.pipe(v.string(), v.description('Id and secret provided by FDC')),
          client_secret: v.string(),
          grant_type: v.pipe(
            v.picklist(['password', 'refresh_token']),
            v.description("Indicates how you're authenticating your request"),
          ),
          scope: v.pipe(
            v.optional(v.literal('oms'), 'oms'),
            v.description('Currently limited to Order Management System'),
          ),
        }),
      ]),
      v.intersect([
        v.object({
          refresh_token: v.pipe(
            v.string(),
            v.description(
              'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            ),
          ),
        }),
        v.lazy(
          () => Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ),
      ]),
    ]),
  ),
  (c) => { throw new Error('Not implemented') },
)
