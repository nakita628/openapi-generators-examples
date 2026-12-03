import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ApiKeySchema,
  ErrorSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../../components/schemas'
import { ApikeysListModel } from './model'

export const apikeysList = new Elysia()
  .model({
    Ability: AbilitySchema,
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Policy: PolicySchema,
    Sorting: SortingSchema,
  })
  .post('/apiKeys.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApikeysListModel.apiKeysListBody,
    response: {
      200: ApikeysListModel.apiKeysListResponse200,
      401: 'Error',
      403: 'Error',
      429: ApikeysListModel.apiKeysListResponse429,
    },
    detail: {
      tags: ['ApiKeys'],
      summary: 'List API keys',
      description:
        'List API keys for the authenticated user, or for all users in the workspace when called by an administrator. The secret key `value` is never included in this response.',
      operationId: 'apiKeysList',
    },
  })
