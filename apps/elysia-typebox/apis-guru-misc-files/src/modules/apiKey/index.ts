import { Elysia, t } from 'elysia'
import { ApiKeyEntitySchema } from '../../components/schemas'
import { ApiKeyModel } from './model'

export const apiKey = new Elysia()
  .model({ ApiKeyEntity: ApiKeyEntitySchema })
  .get('/api_key', () => { throw new Error('Not implemented') }, {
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
      tags: ['api_key'],
      summary:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      description:
        'Show information about current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyFindCurrent',
    },
  })
  .delete('/api_key', () => { throw new Error('Not implemented') }, {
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
      tags: ['api_key'],
      summary: 'Delete current API key.  (Requires current API connection to be using an API key.)',
      description:
        'Delete current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyDeleteCurrent',
    },
  })
  .patch('/api_key', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeyModel.ApiKeyUpdateCurrentBody,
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
      tags: ['api_key'],
      summary: 'Update current API key.  (Requires current API connection to be using an API key.)',
      description:
        'Update current API key.  (Requires current API connection to be using an API key.)',
      operationId: 'ApiKeyUpdateCurrent',
    },
  })
