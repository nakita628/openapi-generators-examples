import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  AttemptErrorCodesSchema,
  AttemptStatusSchema,
  AttemptTriggerSchema,
  EventAttemptSchema,
  EventAttemptPaginatedResultSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
} from '../../components/schemas'
import { AttemptsModel } from './model'

export const attempts = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    AttemptErrorCodes: AttemptErrorCodesSchema,
    AttemptStatus: AttemptStatusSchema,
    AttemptTrigger: AttemptTriggerSchema,
    EventAttempt: EventAttemptSchema,
    EventAttemptPaginatedResult: EventAttemptPaginatedResultSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
  })
  .get('/attempts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttemptsModel.getAttemptsQuery,
    response: {
      200: 'EventAttemptPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: { tags: ['Attempts'], summary: 'Get attempts', operationId: 'getAttempts' },
  })
  .get('/attempts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AttemptsModel.getAttemptParams,
    response: { 200: 'EventAttempt', 404: 'APIErrorResponse' },
    detail: { tags: ['Attempts'], summary: 'Get a single attempt', operationId: 'getAttempt' },
  })
