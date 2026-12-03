import { Elysia } from 'elysia'
import {
  DefenseDocumentSchema,
  DisputeServiceResultSchema,
  ServiceErrorSchema,
  SupplyDefenseDocumentRequestSchema,
  SupplyDefenseDocumentResponseSchema,
} from '../../components/schemas'
import { SupplydefensedocumentModel } from './model'

export const supplydefensedocument = new Elysia()
  .model({
    DefenseDocument: DefenseDocumentSchema,
    DisputeServiceResult: DisputeServiceResultSchema,
    ServiceError: ServiceErrorSchema,
    SupplyDefenseDocumentRequest: SupplyDefenseDocumentRequestSchema,
    SupplyDefenseDocumentResponse: SupplyDefenseDocumentResponseSchema,
  })
  .post('/supplyDefenseDocument', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupplyDefenseDocumentRequest',
    response: {
      200: 'SupplyDefenseDocumentResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Supply a defense document',
      description: 'Supplies a specific dispute defense document.',
      operationId: 'post-supplyDefenseDocument',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
