import { Elysia } from 'elysia'
import {
  CloseAccountRequestSchema,
  CloseAccountResponseSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CloseaccountModel } from './model'

export const closeaccount = new Elysia()
  .model({
    CloseAccountRequest: CloseAccountRequestSchema,
    CloseAccountResponse: CloseAccountResponseSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/closeAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CloseAccountRequest',
    response: {
      200: 'CloseAccountResponse',
      202: 'CloseAccountResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Close an account',
      description:
        'Closes an account. If an account is closed, you cannot process transactions, pay out its funds, or reopen it. If payments are made to a closed account, the payments are sent to your liable account.',
      operationId: 'post-closeAccount',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
