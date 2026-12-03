import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'access_token?': 'string',
                'expires_in?': 'number.integer',
                'refresh_token?': 'string',
                'token_type?': 'string',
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
    type(
      type(
        type({ password: type('string').describe(''), username: type('string').describe('') }),
      ).and(
        type({
          client_id: type('string').describe('Id and secret provided by FDC'),
          client_secret: 'string',
          grant_type: type("'password' | 'refresh_token'").describe(
            "Indicates how you're authenticating your request",
          ),
          scope: type("'oms'").describe('Currently limited to Order Management System'),
        }),
      ),
    ).or(
      type(
        type({
          refresh_token: type('string').describe(
            'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
          ),
        }),
      ).and(Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
