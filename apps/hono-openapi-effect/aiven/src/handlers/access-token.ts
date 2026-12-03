import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateRequestBodySchema,
  AccessTokenUpdateResponseSchema,
} from '../components'

export const accessTokenHandler = new Hono()
  .get(
    '/access_token',
    describeRoute({
      summary: 'List all valid access tokens',
      tags: ['Users'],
      operationId: 'AccessTokenList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/access_token',
    describeRoute({
      summary: 'Create new access token',
      tags: ['Users'],
      operationId: 'AccessTokenCreate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenCreateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(AccessTokenCreateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/access_token/:token_prefix',
    describeRoute({
      summary: 'Update an existing access token',
      tags: ['Users'],
      operationId: 'AccessTokenUpdate',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AccessTokenUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    describeRoute({
      summary: 'Revoke an access token',
      tags: ['Users'],
      operationId: 'AccessTokenRevoke',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccessTokenRevokeResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ token_prefix: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
