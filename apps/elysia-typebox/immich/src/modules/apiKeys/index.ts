import { Elysia, t } from 'elysia'
import {
  ApiKeyCreateDtoSchema,
  ApiKeyCreateResponseDtoSchema,
  ApiKeyResponseDtoSchema,
  ApiKeyUpdateDtoSchema,
  PermissionSchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    ApiKeyCreateDto: ApiKeyCreateDtoSchema,
    ApiKeyCreateResponseDto: ApiKeyCreateResponseDtoSchema,
    ApiKeyResponseDto: ApiKeyResponseDtoSchema,
    ApiKeyUpdateDto: ApiKeyUpdateDtoSchema,
    Permission: PermissionSchema,
  })
  .get('/api-keys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiKeysModel.getApiKeysResponse200 },
    detail: {
      tags: ['API keys'],
      summary: 'List all API keys',
      description: 'Retrieve all API keys of the current user.',
      operationId: 'getApiKeys',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/api-keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiKeyCreateDto',
    response: { 201: 'ApiKeyCreateResponseDto' },
    detail: {
      tags: ['API keys'],
      summary: 'Create an API key',
      description: 'Creates a new API key. It will be limited to the permissions specified.',
      operationId: 'createApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/api-keys/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ApiKeyResponseDto' },
    detail: {
      tags: ['API keys'],
      summary: 'Retrieve the current API key',
      description: 'Retrieve the API key that is used to access this endpoint.',
      operationId: 'getMyApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/api-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.getApiKeyParams,
    response: { 200: 'ApiKeyResponseDto' },
    detail: {
      tags: ['API keys'],
      summary: 'Retrieve an API key',
      description: 'Retrieve an API key by its ID. The current user must own this API key.',
      operationId: 'getApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .put('/api-keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.updateApiKeyParams,
    body: 'ApiKeyUpdateDto',
    response: { 200: 'ApiKeyResponseDto' },
    detail: {
      tags: ['API keys'],
      summary: 'Update an API key',
      description:
        'Updates the name and permissions of an API key by its ID. The current user must own this API key.',
      operationId: 'updateApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .delete('/api-keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.deleteApiKeyParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['API keys'],
      summary: 'Delete an API key',
      description:
        'Deletes an API key identified by its ID. The current user must own this API key.',
      operationId: 'deleteApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .post('/api-keys/:id/rotate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.rotateApiKeyParams,
    response: { 201: 'ApiKeyCreateResponseDto' },
    detail: {
      tags: ['API keys'],
      summary: 'Rotate an API key',
      description:
        'Generates a new secret for an API key, immediately invalidating the previous one. The current user must own this API key.',
      operationId: 'rotateApiKey',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
