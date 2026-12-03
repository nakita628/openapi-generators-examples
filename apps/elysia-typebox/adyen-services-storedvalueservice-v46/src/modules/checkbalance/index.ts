import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
} from '../../components/schemas'
import { CheckbalanceModel } from './model'

export const checkbalance = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueBalanceCheckRequest: StoredValueBalanceCheckRequestSchema,
    StoredValueBalanceCheckResponse: StoredValueBalanceCheckResponseSchema,
  })
  .post('/checkBalance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueBalanceCheckRequest',
    response: {
      200: 'StoredValueBalanceCheckResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Checks the balance.',
      description: 'Checks the balance of the provided payment method.',
      operationId: 'post-checkBalance',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
