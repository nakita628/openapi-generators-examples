import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'json',
      z.object({
        code: z
          .string()
          .meta({
            description: 'The authorization code received from the authorization server.',
            examples: ['1234abcd'],
          }),
        grant_type: z
          .literal('authorization_code')
          .meta({ description: 'The grant type. Must be set to `authorization_code`.' }),
        redirect_uri: z
          .string()
          .meta({
            description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
            examples: ['https://example.com'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    sValidator(
      'json',
      z.object({
        grant_type: z
          .literal('client_credentials')
          .meta({ description: 'The grant type. Must be set to `client_credentials`.' }),
        scope: z
          .string()
          .meta({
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
    sValidator(
      'json',
      z.object({
        grant_type: z
          .literal('vimeo_oauth1')
          .meta({ description: 'The grant type. Must be set to `vimeo_oauth1`.' }),
        token: z
          .string()
          .meta({
            description: 'The OAuth 1 token.',
            examples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
          }),
        token_secret: z
          .string()
          .meta({
            description: 'The OAuth 1 token secret.',
            examples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/verify', (c) => { throw new Error('Not implemented') })
