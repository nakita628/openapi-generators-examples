import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthSchema, AuthErrorSchema, ErrorSchema, LegacyErrorSchema } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      operationId: 'exchange_auth_code',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
            },
          },
          description: 'The authorization code was exchanged.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthErrorSchema)),
            },
          },
          description:
            "* The grant type is invalid.\n* The authorization code is invalid.\n* The redirect URI doesn't match the URI to create the authorization code.",
        },
      },
      summary: 'Exchange an authorization code for an access token',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
    describeRoute({
      description:
        'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
      operationId: 'client_auth',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
            },
          },
          description: 'The authorization was successful.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
          description: 'Error code 8001: No such client secret exists.',
        },
      },
      summary: 'Authorize a client with OAuth',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
    describeRoute({
      operationId: 'convert_access_token',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
            },
          },
          description: 'The tokens were converted.',
        },
        '400': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthErrorSchema)),
            },
          },
          description: '* The token is invalid.\n* The token has unauthorized scopes.',
        },
      },
      summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
  .get(
    '/oauth/verify',
    describeRoute({
      operationId: 'verify_token',
      responses: {
        '200': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthSchema)),
            },
          },
          description: 'The token was verified.',
        },
        '401': {
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(Schema.toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
          description: "The token isn't a valid OAuth 2 token.",
        },
      },
      summary: 'Verify an OAuth 2 token',
      tags: ['Authentication Extras\\Essentials'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
