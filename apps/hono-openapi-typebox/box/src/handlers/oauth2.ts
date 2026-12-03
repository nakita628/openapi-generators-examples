import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccessTokenSchema,
  OAuth2ErrorSchema,
  PostOAuth2RevokeSchema,
  PostOAuth2TokenSchema,
  PostOAuth2TokenRefreshAccessTokenSchema,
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

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/token',
    describeRoute({
      operationId: 'post_oauth2_token',
      summary: 'Request access token',
      description:
        'Request an Access Token using either a client-side obtained OAuth 2.0\nauthorization code or a server-side JWT assertion.\n\nAn Access Token is a string that enables Box to verify that a\nrequest belongs to an authorized session. In the normal order of\noperations you will begin by requesting authentication from the\n[authorize](https://developer.box.com/reference/get-authorize) endpoint and Box will send you an\nauthorization code.\n\nYou will then send this code to this endpoint to exchange it for\nan Access Token. The returned Access Token can then be used to to make\nBox API calls.',
      responses: {
        '200': {
          description:
            'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        '400': {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
        default: {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
      },
      security: [],
      servers: [
        { url: 'https://api.box.com', description: 'Server for server-side authentication.' },
      ],
      tags: ['Authorization'],
    }),
    validator('form', toStandardSchemaV1(PostOAuth2TokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token#refresh',
    describeRoute({
      operationId: 'post_oauth2_token#refresh',
      summary: 'Refresh access token',
      description: 'Refresh an Access Token using its client ID, secret, and refresh token.',
      responses: {
        '200': {
          description:
            'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        '400': {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
        default: {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
      },
      security: [],
      servers: [
        { url: 'https://api.box.com', description: 'Server for server-side authentication.' },
      ],
      tags: ['Authorization'],
    }),
    validator('form', toStandardSchemaV1(PostOAuth2TokenRefreshAccessTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    describeRoute({
      operationId: 'post_oauth2_revoke',
      summary: 'Revoke access token',
      description:
        'Revoke an active Access Token, effectively logging a user out\nthat has been previously authenticated.',
      responses: {
        '200': {
          description: 'Returns an empty response when the token was successfully revoked.',
        },
        '400': {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
        default: {
          description: 'An authentication error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
        },
      },
      security: [],
      servers: [
        { url: 'https://api.box.com', description: 'Server for server-side authentication.' },
      ],
      tags: ['Authorization'],
    }),
    validator('form', toStandardSchemaV1(PostOAuth2RevokeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
