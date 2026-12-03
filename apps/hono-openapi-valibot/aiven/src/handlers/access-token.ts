import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(AccessTokenListResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(AccessTokenCreateResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', AccessTokenCreateRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(AccessTokenUpdateResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', v.object({ token_prefix: v.string() })),
    validator('json', AccessTokenUpdateRequestBodySchema),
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
          content: { 'application/json': { schema: resolver(AccessTokenRevokeResponseSchema) } },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('param', v.object({ token_prefix: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
