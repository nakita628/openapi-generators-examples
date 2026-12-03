import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  PayoutScheduleResponseSchema,
  ServiceErrorSchema,
  UpdateAccountRequestSchema,
  UpdateAccountResponseSchema,
  UpdatePayoutScheduleRequestSchema,
} from '../../components/schemas'
import { UpdateaccountModel } from './model'

export const updateaccount = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    PayoutScheduleResponse: PayoutScheduleResponseSchema,
    ServiceError: ServiceErrorSchema,
    UpdateAccountRequest: UpdateAccountRequestSchema,
    UpdateAccountResponse: UpdateAccountResponseSchema,
    UpdatePayoutScheduleRequest: UpdatePayoutScheduleRequestSchema,
  })
  .post('/updateAccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateAccountRequest',
    response: {
      200: 'UpdateAccountResponse',
      202: 'UpdateAccountResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Update an account',
      description: 'Updates the description or payout schedule of an account.',
      operationId: 'post-updateAccount',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
