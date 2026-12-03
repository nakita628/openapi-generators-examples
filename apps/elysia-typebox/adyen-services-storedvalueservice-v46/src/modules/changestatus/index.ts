import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueStatusChangeRequestSchema,
  StoredValueStatusChangeResponseSchema,
} from '../../components/schemas'
import { ChangestatusModel } from './model'

export const changestatus = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueStatusChangeRequest: StoredValueStatusChangeRequestSchema,
    StoredValueStatusChangeResponse: StoredValueStatusChangeResponseSchema,
  })
  .post('/changeStatus', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueStatusChangeRequest',
    response: {
      200: 'StoredValueStatusChangeResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Changes the status of the payment method.',
      description: 'Changes the status of the provided payment method to the specified status.',
      operationId: 'post-changeStatus',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
