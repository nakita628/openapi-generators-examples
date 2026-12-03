import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono().post(
  '/oauth/token',
  sValidator(
    'header',
    type({
      'zuora-track-id?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    }),
  ),
  sValidator(
    'form',
    type({
      client_id: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The Client ID of the OAuth client.\n'),
      client_secret: type('string')
        .narrow((data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'))
        .describe('The Client Secret that was displayed when the OAuth client was created.\n'),
      grant_type: type("'client_credentials'").describe(
        'The OAuth grant type that will be used to generate the token. The value of this parameter must be `client_credentials`.\n',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
