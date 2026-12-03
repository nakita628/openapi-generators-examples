import { Elysia } from 'elysia'
import { IamApiKeySchema, IamApiKeyCreatedSchema, OperationSchema } from '../../components/schemas'
import { ApiKeyModel } from './model'

export const apiKey = new Elysia()
  .model({
    IamApiKey: IamApiKeySchema,
    IamApiKeyCreated: IamApiKeyCreatedSchema,
    Operation: OperationSchema,
  })
  .get('/api-key', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiKeyModel.listApiKeysResponse200 },
    detail: { tags: ['api-key'], summary: 'List API keys', operationId: 'list-api-keys' },
  })
  .post('/api-key', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiKeyModel.createApiKeyBody,
    response: { 200: 'IamApiKeyCreated' },
    detail: { tags: ['api-key'], summary: 'Create a new API key', operationId: 'create-api-key' },
  })
  .get('/api-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeyModel.getApiKeyParams,
    response: { 200: 'IamApiKey' },
    detail: { tags: ['api-key'], summary: 'Get API key', operationId: 'get-api-key' },
  })
  .delete('/api-key/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeyModel.deleteApiKeyParams,
    response: { 200: 'Operation' },
    detail: { tags: ['api-key'], summary: 'Delete an API key', operationId: 'delete-api-key' },
  })
