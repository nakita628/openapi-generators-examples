import { Elysia } from 'elysia'
import {
  AuthenticationErrorSchema,
  CombinedSubmissionActionSchema,
  ErrorSchema,
  InvalidRequestSchema,
} from '../../components/schemas'
import { CombinedSubmissionsV2Model } from './model'

export const combinedSubmissionsV2 = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    CombinedSubmissionAction: CombinedSubmissionActionSchema,
    Error: ErrorSchema,
    InvalidRequest: InvalidRequestSchema,
  })
  .post('/combined_submissions?v=2', ({ body }) => { throw new Error('Not implemented') }, {
    body: CombinedSubmissionsV2Model.combinePdfsBody,
    response: {
      201: CombinedSubmissionsV2Model.combinePdfsResponse201,
      400: 'Error',
      401: 'AuthenticationError',
      422: 'InvalidRequest',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Merge submission PDFs, template PDFs, or custom files',
      operationId: 'combinePdfs',
      security: [{ api_token_basic: [] }],
    },
  })
