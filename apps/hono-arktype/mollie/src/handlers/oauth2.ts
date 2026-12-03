import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { OauthGrantTypeSchema, OauthTokenTypeHintSchema } from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/tokens',
    sValidator(
      'header',
      type({ authorization: 'string', 'content-type?': 'string', 'idempotency-key?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        grant_type: OauthGrantTypeSchema.describe(
          'If you wish to exchange your authorization code for an app access token, use grant type\n`authorization_code`. If you wish to renew your app access token with your refresh token, use grant type\n`refresh_token`.',
        ),
        'code?': type('string').describe(
          'The authorization code you received when creating the authorization. Only use this field when using\ngrant type `authorization_code`.',
        ),
        'refresh_token?': type('string').describe(
          'The refresh token you received when creating the authorization. Only use this field when using grant\ntype `refresh_token`.',
        ),
        'redirect_uri?': type('string').describe(
          'The URL the merchant is sent back to once the request has been authorized. It must match the URL you set\nwhen registering your app.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/tokens',
    sValidator(
      'header',
      type({ authorization: 'string', 'content-type?': 'string', 'idempotency-key?': 'string' }),
    ),
    sValidator(
      'json',
      type({
        token_type_hint: OauthTokenTypeHintSchema.describe('The type of token you want to revoke.'),
        token: type('string').describe('The token you want to revoke.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
