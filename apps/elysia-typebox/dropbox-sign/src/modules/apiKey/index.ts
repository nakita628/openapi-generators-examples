import { Elysia, t } from 'elysia'
import {
  AccountApiKeyCreateRequestSchema,
  AccountApiKeyCreateResponseSchema,
  AccountApiKeyGetResponseSchema,
  AccountApiKeyListResponseSchema,
  AccountApiKeyResponseSchema,
  AccountApiKeySummaryResponseSchema,
  AccountApiKeyUpdateRequestSchema,
  ErrorResponseSchema,
  ErrorResponseErrorSchema,
  WarningResponseSchema,
} from '../../components/schemas'
import { ApiKeyModel } from './model'

export const apiKey = new Elysia()
  .model({
    AccountApiKeyCreateRequest: AccountApiKeyCreateRequestSchema,
    AccountApiKeyCreateResponse: AccountApiKeyCreateResponseSchema,
    AccountApiKeyGetResponse: AccountApiKeyGetResponseSchema,
    AccountApiKeyListResponse: AccountApiKeyListResponseSchema,
    AccountApiKeyResponse: AccountApiKeyResponseSchema,
    AccountApiKeySummaryResponse: AccountApiKeySummaryResponseSchema,
    AccountApiKeyUpdateRequest: AccountApiKeyUpdateRequestSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseError: ErrorResponseErrorSchema,
    WarningResponse: WarningResponseSchema,
  })
  .get('/api_key', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiKeyModel.accountApiKeyListQuery,
    response: { 200: 'AccountApiKeyListResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'List API Keys',
      description: 'Returns the API keys on the specified account. The key secret is not included.',
      operationId: 'accountApiKeyList',
      security: [{ api_key: [] }],
    },
  })
  .post('/api_key', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ApiKeyModel.accountApiKeyCreateQuery,
    body: 'AccountApiKeyCreateRequest',
    response: { 201: 'AccountApiKeyCreateResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Create API Key',
      description:
        'Creates a named API key on the specified account. The secret is returned only in this response.',
      operationId: 'accountApiKeyCreate',
      security: [{ api_key: [] }],
    },
  })
  .get('/api_key/:api_key_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiKeyModel.accountApiKeyGetParams,
    query: ApiKeyModel.accountApiKeyGetQuery,
    response: { 200: 'AccountApiKeyGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Get API Key',
      description: 'Returns one API key on the specified account. The key secret is not included.',
      operationId: 'accountApiKeyGet',
      security: [{ api_key: [] }],
    },
  })
  .put('/api_key/:api_key_id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ApiKeyModel.accountApiKeyUpdateParams,
    query: ApiKeyModel.accountApiKeyUpdateQuery,
    body: 'AccountApiKeyUpdateRequest',
    response: { 200: 'AccountApiKeyGetResponse', '4XX': 'ErrorResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Update API Key',
      description:
        "Updates an API key's name, or promotes it to the primary key. Provide at least one of `name` or `is_primary`. `is_primary` can only be set to `true`.",
      operationId: 'accountApiKeyUpdate',
      security: [{ api_key: [] }],
    },
  })
  .delete('/api_key/:api_key_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiKeyModel.accountApiKeyDeleteParams,
    query: ApiKeyModel.accountApiKeyDeleteQuery,
    response: { 204: t.Void(), '4XX': 'ErrorResponse' },
    detail: {
      tags: ['API Keys'],
      summary: 'Delete API Key',
      description:
        'Deletes an API key. The primary key cannot be deleted. Promote another key first.',
      operationId: 'accountApiKeyDelete',
      security: [{ api_key: [] }],
    },
  })
