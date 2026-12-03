import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  sValidator(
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
