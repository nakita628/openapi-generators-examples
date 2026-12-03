import { Elysia } from 'elysia'
import {
  CreateAccountRequestSchema,
  CreateAccountResponseSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  PayoutScheduleResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { CreateaccountModel } from './model'

export const createaccount = new Elysia()
  .model({
    CreateAccountRequest: CreateAccountRequestSchema,
    CreateAccountResponse: CreateAccountResponseSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    PayoutScheduleResponse: PayoutScheduleResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/createAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAccountRequest',
    response: {
      200: 'CreateAccountResponse',
      202: 'CreateAccountResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Create an account',
      description:
        'Creates an account under an account holder. An account holder can have [multiple accounts](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#create-additional-accounts).',
      operationId: 'post-createAccount',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
