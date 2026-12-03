import { Elysia, t } from 'elysia'
import {
  ApiKeyListSchema,
  ApiKeyResponseSchema,
  CreateApiKeySchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    ApiKeyList: ApiKeyListSchema,
    ApiKeyResponse: ApiKeyResponseSchema,
    CreateApiKey: CreateApiKeySchema,
  })
  .get('/api-keys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiKeysModel.listApiKeysHeaders,
    response: { 200: ApiKeysModel.listApiKeysResponse200, 500: t.Void() },
    detail: {
      tags: ['api-keys'],
      summary: 'List API keys',
      operationId: 'listApiKeys',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/api-keys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiKeysModel.createApiKeyHeaders,
    body: 'CreateApiKey',
    response: { 201: 'ApiKeyResponse' },
    detail: {
      tags: ['api-keys'],
      summary: 'Create API key',
      operationId: 'createApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/api-keys/current', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiKeysModel.getCurrentApiKeyHeaders,
    response: { 200: 'ApiKeyList' },
    detail: {
      tags: ['api-keys'],
      summary: "Get current API key's details",
      operationId: 'getCurrentApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/api-keys/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.getApiKeyParams,
    headers: ApiKeysModel.getApiKeyHeaders,
    response: { 200: 'ApiKeyList' },
    detail: {
      tags: ['api-keys'],
      summary: 'Get API key',
      operationId: 'getApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/api-keys/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteApiKeyParams,
    headers: ApiKeysModel.deleteApiKeyHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['api-keys'],
      summary: 'Delete API key',
      operationId: 'deleteApiKey',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/api-keys/:userId/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteApiKeyForUserParams,
    headers: ApiKeysModel.deleteApiKeyForUserHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['api-keys'],
      summary: 'Delete API key for user',
      operationId: 'deleteApiKeyForUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
