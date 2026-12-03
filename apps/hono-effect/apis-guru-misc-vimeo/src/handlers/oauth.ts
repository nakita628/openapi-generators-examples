import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description: 'The authorization code received from the authorization server.',
            jsonSchemaExamples: ['1234abcd'],
          }),
          grant_type: Schema.Literal('authorization_code').annotate({
            description: 'The grant type. Must be set to `authorization_code`.',
          }),
          redirect_uri: Schema.String.annotate({
            description: 'The redirect URI. Must match the URI from `/oauth/authorize`.',
            jsonSchemaExamples: ['https://example.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literal('client_credentials').annotate({
            description: 'The grant type. Must be set to `client_credentials`.',
          }),
          scope: Schema.String.annotate({
            description:
              'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#supported-scopes) that you want to access. The default is `public`.',
            jsonSchemaExamples: ['public'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literal('vimeo_oauth1').annotate({
            description: 'The grant type. Must be set to `vimeo_oauth1`.',
          }),
          token: Schema.String.annotate({
            description: 'The OAuth 1 token.',
            jsonSchemaExamples: ['58037c0078d5f54e15e638cc0dd882a570b13c50'],
          }),
          token_secret: Schema.String.annotate({
            description: 'The OAuth 1 token secret.',
            jsonSchemaExamples: ['NTgwMzdjMDA3OGQ1ZjU0ZTE1ZTYzOGNjMGRkODgyYTU3MGIxM2M1MA=='],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/verify', (c) => { throw new Error('Not implemented') })
