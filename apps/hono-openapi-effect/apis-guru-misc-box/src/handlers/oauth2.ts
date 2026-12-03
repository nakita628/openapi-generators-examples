import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessTokenSchema,
  OAuth2ErrorSchema,
  PostOAuth2RevokeSchema,
  PostOAuth2TokenSchema,
  PostOAuth2TokenRefreshAccessTokenSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/revoke',
    describeRoute({
      description:
        'Revoke an active Access Token, effectively logging a user out\nthat has been previously authenticated.',
      operationId: 'post_oauth2_revoke',
      responses: {
        '200': {
          description: 'Returns an empty response when the token was successfully revoked.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
      },
      security: [],
      servers: [
        { description: 'Server for server-side authentication', url: 'https://api.box.com' },
      ],
      summary: 'Revoke access token',
      tags: ['Authorization'],
    }),
    validator('form', Schema.toStandardSchemaV1(PostOAuth2RevokeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    describeRoute({
      description:
        'Request an Access Token using either a client-side obtained OAuth 2.0\nauthorization code or a server-side JWT assertion.\n\nAn Access Token is a string that enables Box to verify that a\nrequest belongs to an authorized session. In the normal order of\noperations you will begin by requesting authentication from the\n[authorize](#get-authorize) endpoint and Box will send you an\nauthorization code.\n\nYou will then send this code to this endpoint to exchange it for\nan Access Token. The returned Access Token can then be used to to make\nBox API calls.',
      operationId: 'post_oauth2_token',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
          description:
            'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
      },
      security: [],
      servers: [
        { description: 'Server for server-side authentication', url: 'https://api.box.com' },
      ],
      summary: 'Request access token',
      tags: ['Authorization'],
    }),
    validator('form', Schema.toStandardSchemaV1(PostOAuth2TokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token#refresh',
    describeRoute({
      description: 'Refresh an Access Token using its client ID, secret, and refresh token.',
      operationId: 'post_oauth2_token#refresh',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
          description:
            'Returns a new Access Token that can be used to make authenticated\nAPI calls by passing along the token in a authorization header as\nfollows `Authorization: Bearer <Token>`.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ErrorSchema)) },
          },
          description: 'An authentication error.',
        },
      },
      security: [],
      servers: [
        { description: 'Server for server-side authentication', url: 'https://api.box.com' },
      ],
      summary: 'Refresh access token',
      tags: ['Authorization'],
    }),
    validator('form', Schema.toStandardSchemaV1(PostOAuth2TokenRefreshAccessTokenSchema)),
    (c) => { throw new Error('Not implemented') },
  )
