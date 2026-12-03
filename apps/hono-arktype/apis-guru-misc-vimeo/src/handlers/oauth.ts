import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'json',
      type({
        code: type('string').describe(
          'The authorization code received from the authorization server.',
        ),
        grant_type: type("'authorization_code'").describe(
          'The grant type. Must be set to `authorization_code`.',
        ),
        redirect_uri: type('string').describe(
          'The redirect URI. Must match the URI from `/oauth/authorize`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    sValidator(
      'json',
      type({
        grant_type: type("'client_credentials'").describe(
          'The grant type. Must be set to `client_credentials`.',
        ),
        scope: type('string').describe(
          'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    sValidator(
      'json',
      type({
        grant_type: type("'vimeo_oauth1'").describe(
          'The grant type. Must be set to `vimeo_oauth1`.',
        ),
        token: type('string').describe('The OAuth 1 token.'),
        token_secret: type('string').describe('The OAuth 1 token secret.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/verify', (c) => { throw new Error('Not implemented') })
