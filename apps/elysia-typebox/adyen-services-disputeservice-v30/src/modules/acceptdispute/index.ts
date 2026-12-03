import { Elysia } from 'elysia'
import {
  AcceptDisputeRequestSchema,
  AcceptDisputeResponseSchema,
  DisputeServiceResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { AcceptdisputeModel } from './model'

export const acceptdispute = new Elysia()
  .model({
    AcceptDisputeRequest: AcceptDisputeRequestSchema,
    AcceptDisputeResponse: AcceptDisputeResponseSchema,
    DisputeServiceResult: DisputeServiceResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/acceptDispute', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AcceptDisputeRequest',
    response: {
      200: 'AcceptDisputeResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Accept a dispute',
      description: 'Accepts a specific dispute.',
      operationId: 'post-acceptDispute',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
