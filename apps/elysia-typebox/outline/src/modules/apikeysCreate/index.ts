import { Elysia } from 'elysia'
import { ApiKeySchema, ErrorSchema } from '../../components/schemas'
import { ApikeysCreateModel } from './model'

export const apikeysCreate = new Elysia()
  .model({ ApiKey: ApiKeySchema, Error: ErrorSchema })
  .post('/apiKeys.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApikeysCreateModel.apiKeysCreateBody,
    response: {
      200: ApikeysCreateModel.apiKeysCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      429: ApikeysCreateModel.apiKeysCreateResponse429,
    },
    detail: {
      tags: ['ApiKeys'],
      summary: 'Create an API key',
      description:
        'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
      operationId: 'apiKeysCreate',
    },
  })
