import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OAuthTokenRequestSchema,
  OAuthTokenResponseSchema,
  OAuthIntrospectRequestSchema,
  OAuthIntrospectResponseSchema,
  OAuthErrorResponseSchema,
  OAuthRevokeRequestSchema,
  OAuthRevokeResponseSchema,
} from '../components'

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
    '/oauth/token',
    describeRoute({
      tags: ['plaid'],
      summary: 'Create or refresh an OAuth access token',
      externalDocs: { url: '/api/oauth/#oauthtoken' },
      operationId: 'oauthToken',
      description:
        '`/oauth/token` issues an access token and refresh token depending on the `grant_type` provided. This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthTokenResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    access_token: 'pda-RDdg0TUCB0FB25_UPIlnhA==',
                    refresh_token: 'pdr--viXurkDg88d5zf8m6Wl0g==',
                    expires_in: 900,
                    token_type: 'Bearer',
                    request_id: 'm8MDqcS6F3lzqvP',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(OAuthTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/introspect',
    describeRoute({
      tags: ['plaid'],
      summary: 'Get metadata about an OAuth token',
      externalDocs: { url: '/api/oauth/#oauthintrospect' },
      operationId: 'oauthIntrospect',
      description:
        '`/oauth/introspect` returns metadata about an access token or refresh token.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthIntrospectResponseSchema)),
              examples: {
                'example-1': {
                  value: {
                    active: true,
                    scope: 'user:read user:write exchange',
                    client_id: '68028ce48d2b0dec68747f6c',
                    exp: 1670000000,
                    iat: 1670000000,
                    sub: '68028ce48d2b0dec68747f6c',
                    aud: 'https://production.plaid.com',
                    iss: 'https://production.plaid.com',
                    token_type: 'Bearer',
                    request_id: 'm8MDqcS6F3lzqvP',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(OAuthIntrospectRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/revoke',
    describeRoute({
      tags: ['plaid'],
      summary: 'Revoke an OAuth token',
      externalDocs: { url: '/api/oauth/#oauthrevoke' },
      operationId: 'oauthRevoke',
      description:
        '`/oauth/revoke` revokes an access or refresh token, preventing any further use. If a refresh token is revoked, all access and refresh tokens derived from it are also revoked, including exchanged tokens.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthRevokeResponseSchema)),
              examples: { 'example-1': { value: { request_id: 'm8MDqcS6F3lzqvP' } } },
            },
          },
        },
        default: {
          description: 'Error response.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuthErrorResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(OAuthRevokeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
