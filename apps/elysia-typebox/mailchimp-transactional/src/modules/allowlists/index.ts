import { Elysia } from 'elysia'
import {
  AllowlistsAddRequestSchema,
  AllowlistsAddResponseSchema,
  AllowlistsDeleteRequestSchema,
  AllowlistsDeleteResponseSchema,
  AllowlistsListRequestSchema,
  AllowlistsListResponseSchema,
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { AllowlistsModel } from './model'

export const allowlists = new Elysia()
  .model({
    AllowlistsAddRequest: AllowlistsAddRequestSchema,
    AllowlistsAddResponse: AllowlistsAddResponseSchema,
    AllowlistsDeleteRequest: AllowlistsDeleteRequestSchema,
    AllowlistsDeleteResponse: AllowlistsDeleteResponseSchema,
    AllowlistsListRequest: AllowlistsListRequestSchema,
    AllowlistsListResponse: AllowlistsListResponseSchema,
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/allowlists/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AllowlistsAddRequest',
    response: {
      200: 'AllowlistsAddResponse',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Allowlist'],
      summary: 'Add email to allowlist',
      description:
        'Adds an email to your email rejection allowlist. If the address is currently on your denylist, that denylist entry will be removed automatically.',
      operationId: 'allowlists/add',
    },
  })
  .post('/allowlists/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AllowlistsListRequest',
    response: { 200: 'AllowlistsListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Allowlist'],
      summary: 'List allowlist entries',
      description:
        'Retrieves your email rejection allowlist. You can provide an email address or search prefix to limit the results. Returns up to 1000 results.',
      operationId: 'allowlists/list',
    },
  })
  .post('/allowlists/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AllowlistsDeleteRequest',
    response: {
      200: 'AllowlistsDeleteResponse',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Allowlist'],
      summary: 'Remove email from allowlist',
      description: 'Removes an email address from the allowlist.',
      operationId: 'allowlists/delete',
    },
  })
