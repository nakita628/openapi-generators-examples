import { Elysia, t } from 'elysia'
import { ApiKeyEntitySchema } from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({ ApiKeyEntity: ApiKeyEntitySchema })
  .get('/api_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiKeysModel.GetApiKeysQuery,
    response: {
      200: ApiKeysModel.GetApiKeysResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'List Api Keys',
      description: 'List Api Keys',
      operationId: 'GetApiKeys',
    },
  })
  .post('/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeysModel.PostApiKeysBody,
    response: {
      201: 'ApiKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Create Api Key',
      description: 'Create Api Key',
      operationId: 'PostApiKeys',
    },
  })
  .get('/api_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.GetApiKeysIdParams,
    response: {
      200: 'ApiKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Show Api Key',
      description: 'Show Api Key',
      operationId: 'GetApiKeysId',
    },
  })
  .delete('/api_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.DeleteApiKeysIdParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Delete Api Key',
      description: 'Delete Api Key',
      operationId: 'DeleteApiKeysId',
    },
  })
  .patch('/api_keys/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.PatchApiKeysIdParams,
    body: ApiKeysModel.PatchApiKeysIdBody,
    response: {
      200: 'ApiKeyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['api_keys'],
      summary: 'Update Api Key',
      description: 'Update Api Key',
      operationId: 'PatchApiKeysId',
    },
  })
