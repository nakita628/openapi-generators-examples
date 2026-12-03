import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AuthSchema, AuthErrorSchema, ErrorSchema, LegacyErrorSchema } from '../components'

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      operationId: 'exchange_auth_code',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthSchema) } },
          description: 'The authorization code was exchanged.',
        },
        '400': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthErrorSchema) } },
          description:
            "* The grant type is invalid.\n* The authorization code is invalid.\n* The redirect URI doesn't match the URI to create the authorization code.",
        },
      },
      summary: 'Exchange an authorization code for an access token',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
    describeRoute({
      description:
        'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
      operationId: 'client_auth',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthSchema) } },
          description: 'The authorization was successful.',
        },
        '401': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(ErrorSchema) } },
          description: 'Error code 8001: No such client secret exists.',
        },
      },
      summary: 'Authorize a client with OAuth',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
    describeRoute({
      operationId: 'convert_access_token',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthSchema) } },
          description: 'The tokens were converted.',
        },
        '400': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthErrorSchema) } },
          description: '* The token is invalid.\n* The token has unauthorized scopes.',
        },
      },
      summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
      tags: ['Authentication Extras\\Essentials'],
    }),
    validator(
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
  .get(
    '/oauth/verify',
    describeRoute({
      operationId: 'verify_token',
      responses: {
        '200': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(AuthSchema) } },
          description: 'The token was verified.',
        },
        '401': {
          content: { 'application/vnd.vimeo.auth+json': { schema: resolver(LegacyErrorSchema) } },
          description: "The token isn't a valid OAuth 2 token.",
        },
      },
      summary: 'Verify an OAuth 2 token',
      tags: ['Authentication Extras\\Essentials'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
