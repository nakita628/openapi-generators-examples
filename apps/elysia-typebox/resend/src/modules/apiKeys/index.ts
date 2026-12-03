import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  CreateApiKeyRequestSchema,
  CreateApiKeyResponseSchema,
  DeleteApiKeyResponseSchema,
  ListApiKeysResponseSchema,
  UpdateApiKeyRequestSchema,
  UpdateApiKeyResponseSchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    CreateApiKeyRequest: CreateApiKeyRequestSchema,
    CreateApiKeyResponse: CreateApiKeyResponseSchema,
    DeleteApiKeyResponse: DeleteApiKeyResponseSchema,
    ListApiKeysResponse: ListApiKeysResponseSchema,
    UpdateApiKeyRequest: UpdateApiKeyRequestSchema,
    UpdateApiKeyResponse: UpdateApiKeyResponseSchema,
  })
  .get('/api-keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiKeysModel.apiKeysListQuery,
    response: { 200: 'ListApiKeysResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Retrieve a list of API keys',
      operationId: 'api-keys/list',
    },
  })
  .post('/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiKeyRequest',
    response: { 201: 'CreateApiKeyResponse' },
    detail: { tags: ['API Keys'], summary: 'Create a new API key', operationId: 'api-keys/create' },
  })
  .delete('/api-keys/:api_key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.apiKeysRemoveParams,
    response: { 200: 'DeleteApiKeyResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Remove an existing API key',
      operationId: 'api-keys/remove',
    },
  })
  .patch('/api-keys/:api_key_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.apiKeysUpdateParams,
    body: 'UpdateApiKeyRequest',
    response: { 200: 'UpdateApiKeyResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Update an existing API key',
      operationId: 'api-keys/update',
    },
  })
