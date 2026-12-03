import { Elysia } from 'elysia'
import {
  AmountSchema,
  ServiceErrorSchema,
  StoredValueBalanceMergeRequestSchema,
  StoredValueBalanceMergeResponseSchema,
} from '../../components/schemas'
import { MergebalanceModel } from './model'

export const mergebalance = new Elysia()
  .model({
    Amount: AmountSchema,
    ServiceError: ServiceErrorSchema,
    StoredValueBalanceMergeRequest: StoredValueBalanceMergeRequestSchema,
    StoredValueBalanceMergeResponse: StoredValueBalanceMergeResponseSchema,
  })
  .post('/mergeBalance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'StoredValueBalanceMergeRequest',
    response: {
      200: 'StoredValueBalanceMergeResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Merge the balance of two cards.',
      description:
        'Increases the balance of the paymentmethod by the full amount left on the source paymentmethod',
      operationId: 'post-mergeBalance',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
