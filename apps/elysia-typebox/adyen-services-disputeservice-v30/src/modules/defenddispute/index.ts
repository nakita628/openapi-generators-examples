import { Elysia } from 'elysia'
import {
  DefendDisputeRequestSchema,
  DefendDisputeResponseSchema,
  DisputeServiceResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DefenddisputeModel } from './model'

export const defenddispute = new Elysia()
  .model({
    DefendDisputeRequest: DefendDisputeRequestSchema,
    DefendDisputeResponse: DefendDisputeResponseSchema,
    DisputeServiceResult: DisputeServiceResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/defendDispute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DefendDisputeRequest',
    response: {
      200: 'DefendDisputeResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Defend a dispute',
      description: 'Defends a specific dispute.',
      operationId: 'post-defendDispute',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
