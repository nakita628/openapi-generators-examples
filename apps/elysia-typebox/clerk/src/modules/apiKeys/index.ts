import { Elysia } from 'elysia'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .get('/api_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiKeysModel.getApiKeysQuery,
    response: {
      200: ApiKeysModel.getApiKeysResponse200,
      400: ApiKeysModel.getApiKeysResponse400,
      404: ApiKeysModel.getApiKeysResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Get API Keys', operationId: 'getApiKeys' },
  })
  .post('/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeysModel.createApiKeyBody,
    response: {
      200: ApiKeysModel.createApiKeyResponse200,
      400: ApiKeysModel.createApiKeyResponse400,
      409: ApiKeysModel.createApiKeyResponse409,
    },
    detail: { tags: ['API Keys'], summary: 'Create an API Key', operationId: 'createApiKey' },
  })
  .get('/api_keys/:apiKeyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.getApiKeyParams,
    response: {
      200: ApiKeysModel.getApiKeyResponse200,
      400: ApiKeysModel.getApiKeyResponse400,
      404: ApiKeysModel.getApiKeyResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Get an API Key by ID', operationId: 'getApiKey' },
  })
  .delete('/api_keys/:apiKeyID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteApiKeyParams,
    response: {
      200: ApiKeysModel.deleteApiKeyResponse200,
      400: ApiKeysModel.deleteApiKeyResponse400,
      404: ApiKeysModel.deleteApiKeyResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Delete an API Key', operationId: 'deleteApiKey' },
  })
  .patch('/api_keys/:apiKeyID', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.updateApiKeyParams,
    body: ApiKeysModel.updateApiKeyBody,
    response: {
      200: ApiKeysModel.updateApiKeyResponse200,
      400: ApiKeysModel.updateApiKeyResponse400,
      404: ApiKeysModel.updateApiKeyResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Update an API Key', operationId: 'updateApiKey' },
  })
  .get('/api_keys/:apiKeyID/secret', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.getApiKeySecretParams,
    response: {
      200: ApiKeysModel.getApiKeySecretResponse200,
      400: ApiKeysModel.getApiKeySecretResponse400,
      404: ApiKeysModel.getApiKeySecretResponse404,
    },
    detail: {
      tags: ['API Keys'],
      summary: 'Get an API Key Secret',
      operationId: 'getApiKeySecret',
    },
  })
  .post('/api_keys/:apiKeyID/revoke', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.revokeApiKeyParams,
    body: ApiKeysModel.revokeApiKeyBody,
    response: {
      200: ApiKeysModel.revokeApiKeyResponse200,
      400: ApiKeysModel.revokeApiKeyResponse400,
      404: ApiKeysModel.revokeApiKeyResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Revoke an API Key', operationId: 'revokeApiKey' },
  })
  .post('/api_keys/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeysModel.verifyApiKeyBody,
    response: {
      200: ApiKeysModel.verifyApiKeyResponse200,
      400: ApiKeysModel.verifyApiKeyResponse400,
      404: ApiKeysModel.verifyApiKeyResponse404,
    },
    detail: { tags: ['API Keys'], summary: 'Verify an API Key', operationId: 'verifyApiKey' },
  })
