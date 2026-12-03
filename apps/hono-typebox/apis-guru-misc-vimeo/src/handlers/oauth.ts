import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    tbValidator(
      'json',
      Type.Object({
        code: Type.String({
          description: 'The authorization code received from the authorization server.',
          examples: ['1234abcd'],
        }),
        grant_type: Type.Literal('authorization_code', {
          description: 'The grant type. Must be set to `authorization_code`.',
        }),
        redirect_uri: Type.String({
          description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
          examples: ['https://example.com'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    tbValidator(
      'json',
      Type.Object({
        grant_type: Type.Literal('client_credentials', {
          description: 'The grant type. Must be set to `client_credentials`.',
        }),
        scope: Type.String({
          description:
            'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
          examples: ['public'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    tbValidator(
      'json',
      Type.Object({
        grant_type: Type.Literal('vimeo_oauth1', {
          description: 'The grant type. Must be set to `vimeo_oauth1`.',
        }),
        token: Type.String({
          description: 'The OAuth 1 token.',
          examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
        }),
        token_secret: Type.String({
          description: 'The OAuth 1 token secret.',
          examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/verify', (c) => { throw new Error('Not implemented') })
