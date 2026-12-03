import { Elysia } from 'elysia'
import {
  ServiceErrorSchema,
  SubjectErasureByPspReferenceRequestSchema,
  SubjectErasureResponseSchema,
} from '../../components/schemas'
import { RequestsubjecterasureModel } from './model'

export const requestsubjecterasure = new Elysia()
  .model({
    ServiceError: ServiceErrorSchema,
    SubjectErasureByPspReferenceRequest: SubjectErasureByPspReferenceRequestSchema,
    SubjectErasureResponse: SubjectErasureResponseSchema,
  })
  .post('/requestSubjectErasure', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubjectErasureByPspReferenceRequest',
    response: {
      200: 'SubjectErasureResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Submit a Subject Erasure Request.',
      description: 'Sends the PSP reference containing the shopper data that should be deleted.',
      operationId: 'post-requestSubjectErasure',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
