import { Elysia } from 'elysia'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../../components/schemas'
import { ApikeysModel } from './model'

export const apikeys = new Elysia()
  .model({ APIKey: APIKeySchema, APIKeyScope: APIKeyScopeSchema, ApiResponse: ApiResponseSchema })
  .get('/apikeys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApikeysModel.get_api_keysQuery,
    response: {
      200: ApikeysModel.get_api_keysResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['API keys'],
      summary: 'Get API keys',
      description:
        'Returns an array with one or more API keys. For security reasons hashed keys are omitted in the response',
      operationId: 'get_api_keys',
      security: [{ BearerAuth: [] }],
    },
  })
  .post('/apikeys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'APIKey',
    response: {
      201: ApikeysModel.add_api_keyResponse201,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['API keys'],
      summary: 'Add API key',
      description: 'Adds a new API key',
      operationId: 'add_api_key',
      security: [{ BearerAuth: [] }],
    },
  })
  .get('/apikeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.get_api_key_by_idParams,
    response: {
      200: 'APIKey',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['API keys'],
      summary: 'Find API key by id',
      description:
        'Returns the API key with the given id, if it exists. For security reasons the hashed key is omitted in the response',
      operationId: 'get_api_key_by_id',
      security: [{ BearerAuth: [] }],
    },
  })
  .put('/apikeys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.update_api_keyParams,
    body: 'APIKey',
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['API keys'],
      summary: 'Update API key',
      description:
        'Updates an existing API key. You cannot update the key itself, the creation date and the last use',
      operationId: 'update_api_key',
      security: [{ BearerAuth: [] }],
    },
  })
  .delete('/apikeys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApikeysModel.delete_api_keyParams,
    response: {
      200: 'ApiResponse',
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      404: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['API keys'],
      summary: 'Delete API key',
      description: 'Deletes an existing API key',
      operationId: 'delete_api_key',
      security: [{ BearerAuth: [] }],
    },
  })
