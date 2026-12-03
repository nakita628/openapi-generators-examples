import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ApiKeyDeleteResponseSchema,
  ApiKeySchemaSchema,
  ApiKeysResponseSchema,
  ApiResponseSchema,
} from '../../components/schemas'
import { KeysModel } from './model'

export const keys = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    ApiKeyDeleteResponse: ApiKeyDeleteResponseSchema,
    ApiKeySchema: ApiKeySchemaSchema,
    ApiKeysResponse: ApiKeysResponseSchema,
    ApiResponse: ApiResponseSchema,
  })
  .get('/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiKeysResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Retrieve (metadata about) all keys.',
      operationId: 'getKeys',
    },
  })
  .post('/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiKeySchema',
    response: { 201: 'ApiKey', 400: 'ApiResponse', 409: 'ApiResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Create an API Key',
      description:
        'Create an API Key with fine-grain access control. You can restrict access on both a per-collection and per-action level. The generated key is returned only during creation. You want to store this key carefully in a secure place.',
      operationId: 'createKey',
    },
  })
  .get('/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.getKeyParams,
    response: { 200: 'ApiKey', 404: 'ApiResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Retrieve (metadata about) a key',
      description:
        'Retrieve (metadata about) a key. Only the key prefix is returned when you retrieve a key. Due to security reasons, only the create endpoint returns the full API key.',
      operationId: 'getKey',
    },
  })
  .delete('/keys/:keyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: KeysModel.deleteKeyParams,
    response: { 200: 'ApiKeyDeleteResponse', 400: 'ApiResponse', 404: 'ApiResponse' },
    detail: {
      tags: ['keys'],
      summary: 'Delete an API key given its ID.',
      operationId: 'deleteKey',
    },
  })
