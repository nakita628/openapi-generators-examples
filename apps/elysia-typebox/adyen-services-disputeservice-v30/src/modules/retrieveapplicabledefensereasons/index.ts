import { Elysia } from 'elysia'
import {
  DefenseDocumentTypeSchema,
  DefenseReasonSchema,
  DefenseReasonsRequestSchema,
  DefenseReasonsResponseSchema,
  DisputeServiceResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { RetrieveapplicabledefensereasonsModel } from './model'

export const retrieveapplicabledefensereasons = new Elysia()
  .model({
    DefenseDocumentType: DefenseDocumentTypeSchema,
    DefenseReason: DefenseReasonSchema,
    DefenseReasonsRequest: DefenseReasonsRequestSchema,
    DefenseReasonsResponse: DefenseReasonsResponseSchema,
    DisputeServiceResult: DisputeServiceResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/retrieveApplicableDefenseReasons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DefenseReasonsRequest',
    response: {
      200: 'DefenseReasonsResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get applicable defense reasons',
      description: 'Returns a list of all applicable defense reasons to defend a specific dispute.',
      operationId: 'post-retrieveApplicableDefenseReasons',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
