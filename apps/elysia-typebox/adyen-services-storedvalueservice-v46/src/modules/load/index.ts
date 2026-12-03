import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueLoadRequestSchema,
  StoredValueLoadResponseSchema,
} from '../../components/schemas'
import { LoadModel } from './model'

export const load = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueLoadRequest: StoredValueLoadRequestSchema,
    StoredValueLoadResponse: StoredValueLoadResponseSchema,
  })
  .post('/load', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueLoadRequest',
    response: {
      200: 'StoredValueLoadResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Loads the payment method.',
      description: 'Loads the payment method with the specified funds.',
      operationId: 'post-load',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
