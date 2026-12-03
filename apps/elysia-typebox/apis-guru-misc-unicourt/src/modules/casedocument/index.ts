import { Elysia } from 'elysia'
import {
  CaseDocumentSchema,
  ExceptionSchema,
  PreviewDocumentSchema,
} from '../../components/schemas'
import { CasedocumentModel } from './model'

export const casedocument = new Elysia()
  .model({
    CaseDocument: CaseDocumentSchema,
    Exception: ExceptionSchema,
    PreviewDocument: PreviewDocumentSchema,
  })
  .get('/caseDocument/:caseDocumentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CasedocumentModel.getDocumentByIdParams,
    response: { 200: 'CaseDocument', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Documents API'],
      summary: 'Gets details for a requested Document ID.',
      description: 'Gets details for a requested Document ID.',
      operationId: 'getDocumentById',
      security: [{ bearerAuth: [] }],
    },
  })
