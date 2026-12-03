import { Elysia } from 'elysia'
import {
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyCreatorDataSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
} from '../../components/schemas'
import { ApiKeysModel } from './model'

export const apiKeys = new Elysia()
  .model({
    ApiKeyCreateRequest: ApiKeyCreateRequestSchema,
    ApiKeyCreateResponse: ApiKeyCreateResponseSchema,
    ApiKeyCreatorData: ApiKeyCreatorDataSchema,
    ApiKeyRevokeResponse: ApiKeyRevokeResponseSchema,
    ApiKeysListResponseItem: ApiKeysListResponseItemSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
  })
  .get('/api_keys', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiKeysModel.listApiKeysResponse200, default: 'GeneralError' },
    detail: {
      tags: ['API Key'],
      summary: 'Get a list of API keys',
      description:
        'Retrieves the API keys for your Neon account.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'listApiKeys',
    },
  })
  .post('/api_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiKeyCreateRequest',
    response: { 200: 'ApiKeyCreateResponse', default: 'GeneralError' },
    detail: {
      tags: ['API Key'],
      summary: 'Create an API key',
      description:
        'Creates an API key.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'createApiKey',
    },
  })
  .delete('/api_keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiKeysModel.revokeApiKeyParams,
    response: { 200: 'ApiKeyRevokeResponse', default: 'GeneralError' },
    detail: {
      tags: ['API Key'],
      summary: 'Revoke an API key',
      description:
        'Revokes the specified API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for your Neon account.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      operationId: 'revokeApiKey',
    },
  })
