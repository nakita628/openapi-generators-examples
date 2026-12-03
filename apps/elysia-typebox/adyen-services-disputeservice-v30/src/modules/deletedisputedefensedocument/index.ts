import { Elysia } from 'elysia'
import {
  DeleteDefenseDocumentRequestSchema,
  DeleteDefenseDocumentResponseSchema,
  DisputeServiceResultSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { DeletedisputedefensedocumentModel } from './model'

export const deletedisputedefensedocument = new Elysia()
  .model({
    DeleteDefenseDocumentRequest: DeleteDefenseDocumentRequestSchema,
    DeleteDefenseDocumentResponse: DeleteDefenseDocumentResponseSchema,
    DisputeServiceResult: DisputeServiceResultSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/deleteDisputeDefenseDocument', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteDefenseDocumentRequest',
    response: {
      200: 'DeleteDefenseDocumentResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Delete a defense document',
      description: 'Deletes a specific dispute defense document that was supplied earlier.',
      operationId: 'post-deleteDisputeDefenseDocument',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
