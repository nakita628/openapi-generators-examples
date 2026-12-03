import { Elysia, t } from 'elysia'
import { ClientLogDocumentResponseDtoSchema, ProblemDetailsSchema } from '../../components/schemas'
import { ClientlogModel } from './model'

export const clientlog = new Elysia()
  .model({
    ClientLogDocumentResponseDto: ClientLogDocumentResponseDtoSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .post('/ClientLog/Document', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ClientLogDocumentResponseDto',
      401: t.Void(),
      403: 'ProblemDetails',
      413: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['System'],
      summary: 'Upload a document.',
      operationId: 'LogFile',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
