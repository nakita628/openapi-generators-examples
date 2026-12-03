import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueVoidRequestSchema,
  StoredValueVoidResponseSchema,
} from '../../components/schemas'
import { VoidtransactionModel } from './model'

export const voidtransaction = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueVoidRequest: StoredValueVoidRequestSchema,
    StoredValueVoidResponse: StoredValueVoidResponseSchema,
  })
  .post('/voidTransaction', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueVoidRequest',
    response: {
      200: 'StoredValueVoidResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Voids a transaction.',
      description: 'Voids the referenced stored value transaction.',
      operationId: 'post-voidTransaction',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
