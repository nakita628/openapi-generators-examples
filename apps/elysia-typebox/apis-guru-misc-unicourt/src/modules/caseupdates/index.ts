import { Elysia } from 'elysia'
import {
  CaseUpdateListResponseSchema,
  CaseUpdatePacerOptionsResponseSchema,
  CaseUpdatePreviewSchema,
  ExceptionSchema,
} from '../../components/schemas'
import { CaseupdatesModel } from './model'

export const caseupdates = new Elysia()
  .model({
    CaseUpdateListResponse: CaseUpdateListResponseSchema,
    CaseUpdatePacerOptionsResponse: CaseUpdatePacerOptionsResponseSchema,
    CaseUpdatePreview: CaseUpdatePreviewSchema,
    Exception: ExceptionSchema,
  })
  .get('/caseUpdates', ({ query }) => { throw new Error('Not implemented') }, {
    query: CaseupdatesModel.getCaseUpdatesQuery,
    response: { 200: 'CaseUpdateListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Update API'],
      summary: 'Get Case Update  list for a requested Date.',
      description: 'Retrieve case updates for the specified date.',
      operationId: 'getCaseUpdates',
      security: [{ bearerAuth: [] }],
    },
  })
