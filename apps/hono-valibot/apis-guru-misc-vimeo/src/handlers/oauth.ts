import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'json',
      v.object({
        code: v.pipe(
          v.string(),
          v.description('The authorization code received from the authorization server.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
        grant_type: v.pipe(
          v.literal('authorization_code'),
          v.description('The grant type. Must be set to `authorization_code`.'),
        ),
        redirect_uri: v.pipe(
          v.string(),
          v.description('The redirect URI. Must match the URI from `/oauth/authorize`.'),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    sValidator(
      'json',
      v.object({
        grant_type: v.pipe(
          v.literal('client_credentials'),
          v.description('The grant type. Must be set to `client_credentials`.'),
        ),
        scope: v.pipe(
          v.string(),
          v.description(
            'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
          ),
          v.metadata({ examples: ['public'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    sValidator(
      'json',
      v.object({
        grant_type: v.pipe(
          v.literal('vimeo_oauth1'),
          v.description('The grant type. Must be set to `vimeo_oauth1`.'),
        ),
        token: v.pipe(
          v.string(),
          v.description('The OAuth 1 token.'),
          v.metadata({ examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'] }),
        ),
        token_secret: v.pipe(
          v.string(),
          v.description('The OAuth 1 token secret.'),
          v.metadata({ examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/verify', (c) => { throw new Error('Not implemented') })
