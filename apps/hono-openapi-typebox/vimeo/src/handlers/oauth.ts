import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthSchema, AuthErrorSchema, ErrorSchema, LegacyErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oauthHandler = new Hono()
  .post(
    '/oauth/access_token',
    describeRoute({
      summary: 'Exchange an authorization code for an access token',
      description: 'This method exchanges an OAuth authorization code for an OAuth access token.',
      operationId: 'exchange_auth_code',
      tags: ['Authentication Extras\\Essentials'],
      responses: {
        '200': {
          description: 'The authorization code was exchanged.',
          content: {
            'application/vnd.vimeo.auth+json': { schema: resolver(toStandardSchemaV1(AuthSchema)) },
          },
        },
        '400': {
          description:
            "* The grant type is invalid.\n* The authorization code is invalid.\n* The redirect URI doesn't match the URI to create the authorization code.",
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(toStandardSchemaV1(AuthErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/client',
    describeRoute({
      summary: 'Authorize a client with OAuth',
      description:
        'For information on utilizing OAuth client authorization, see our\n[authentication](/api/authentication#generate-unauthenticated-tokens) documentation or the\n[Client Credentials Grant](https://tools.ietf.org/html/draft-ietf-oauth-v2-31#section-4.4) section of the\n[OAuth spec](https://tools.ietf.org/html/draft-ietf-oauth-v2-31.',
      operationId: 'client_auth',
      tags: ['Authentication Extras\\Essentials'],
      responses: {
        '200': {
          description: 'The authorization was successful.',
          content: {
            'application/vnd.vimeo.auth+json': { schema: resolver(toStandardSchemaV1(AuthSchema)) },
          },
        },
        '401': {
          description: 'Error code 8001: No such client secret exists.',
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          grant_type: Type.Literal('client_credentials', {
            description: 'The grant type. Must be set to `client_credentials`.',
          }),
          scope: Type.String({
            description:
              'A space-separated list of the authentication [scopes](https://developer.vimeo.com/api/authentication#table-1) that you want to access. The default is `public`.',
            examples: ['public'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorize/vimeo_oauth1',
    describeRoute({
      summary: 'Convert OAuth 1 access tokens to OAuth 2 access tokens',
      description:
        'This method exchanges a legacy Advanced API OAuth 1 token for an APIv3 OAuth 2 token.',
      operationId: 'convert_access_token',
      tags: ['Authentication Extras\\Essentials'],
      responses: {
        '200': {
          description: 'The tokens were converted.',
          content: {
            'application/vnd.vimeo.auth+json': { schema: resolver(toStandardSchemaV1(AuthSchema)) },
          },
        },
        '400': {
          description: '* The token is invalid.\n* The token has unauthorized scopes.',
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(toStandardSchemaV1(AuthErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/verify',
    describeRoute({
      summary: 'Verify an OAuth 2 token',
      description: 'This method verifies that an OAuth 2 token exists.',
      operationId: 'verify_token',
      tags: ['Authentication Extras\\Essentials'],
      responses: {
        '200': {
          description: 'The token was verified.',
          content: {
            'application/vnd.vimeo.auth+json': { schema: resolver(toStandardSchemaV1(AuthSchema)) },
          },
        },
        '401': {
          description: "The token isn't a valid OAuth 2 token.",
          content: {
            'application/vnd.vimeo.auth+json': {
              schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
