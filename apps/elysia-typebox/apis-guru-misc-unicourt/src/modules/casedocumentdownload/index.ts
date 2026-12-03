import { Elysia } from 'elysia'
import { DocumentDownloadSchema, ExceptionSchema } from '../../components/schemas'
import { CasedocumentdownloadModel } from './model'

export const casedocumentdownload = new Elysia()
  .model({ DocumentDownload: DocumentDownloadSchema, Exception: ExceptionSchema })
  .get('/caseDocumentDownload/:caseDocumentId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CasedocumentdownloadModel.getCaseDocumentDownloadByIdParams,
    query: CasedocumentdownloadModel.getCaseDocumentDownloadByIdQuery,
    response: {
      200: CasedocumentdownloadModel.getCaseDocumentDownloadByIdResponse200,
      400: 'Exception',
      403: 'Exception',
      404: 'Exception',
      451: 'Exception',
      500: 'Exception',
    },
    detail: {
      tags: ['Case Documents API'],
      summary: 'Gets downloadable URL for a requested Document ID.',
      description: 'Gets downloadable URL for a requested Document ID.',
      operationId: 'getCaseDocumentDownloadById',
      security: [{ bearerAuth: [] }],
    },
  })
