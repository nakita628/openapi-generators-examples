import { Elysia } from 'elysia'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenCreateResponseSchema,
  AccessTokenListResponseSchema,
  AccessTokenRevokeResponseSchema,
  AccessTokenUpdateRequestBodySchema,
  AccessTokenUpdateResponseSchema,
} from '../../components/schemas'
import { AccessTokenModel } from './model'

export const accessToken = new Elysia()
  .model({
    AccessTokenCreateRequestBody: AccessTokenCreateRequestBodySchema,
    AccessTokenCreateResponse: AccessTokenCreateResponseSchema,
    AccessTokenListResponse: AccessTokenListResponseSchema,
    AccessTokenRevokeResponse: AccessTokenRevokeResponseSchema,
    AccessTokenUpdateRequestBody: AccessTokenUpdateRequestBodySchema,
    AccessTokenUpdateResponse: AccessTokenUpdateResponseSchema,
  })
  .get('/access_token', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AccessTokenListResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List all valid access tokens',
      operationId: 'AccessTokenList',
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    },
  })
  .post('/access_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccessTokenCreateRequestBody',
    response: { 200: 'AccessTokenCreateResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Create new access token',
      operationId: 'AccessTokenCreate',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .put('/access_token/:token_prefix', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccessTokenModel.AccessTokenUpdateParams,
    body: 'AccessTokenUpdateRequestBody',
    response: { 200: 'AccessTokenUpdateResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Update an existing access token',
      operationId: 'AccessTokenUpdate',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .delete('/access_token/:token_prefix', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccessTokenModel.AccessTokenRevokeParams,
    response: { 200: 'AccessTokenRevokeResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Revoke an access token',
      operationId: 'AccessTokenRevoke',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
