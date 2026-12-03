import { Elysia } from 'elysia'
import {
  AuthenticationErrorSchema,
  CombinedSubmissionActionSchema,
  ErrorSchema,
  InvalidRequestSchema,
} from '../../components/schemas'
import { CombinedSubmissionsModel } from './model'

export const combinedSubmissions = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    CombinedSubmissionAction: CombinedSubmissionActionSchema,
    Error: ErrorSchema,
    InvalidRequest: InvalidRequestSchema,
  })
  .get('/combined_submissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: CombinedSubmissionsModel.listCombinedSubmissionsQuery,
    response: {
      200: CombinedSubmissionsModel.listCombinedSubmissionsResponse200,
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Get a list of all combined submissions',
      operationId: 'listCombinedSubmissions',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/combined_submissions', ({ body }) => { throw new Error('Not implemented') }, {
    body: CombinedSubmissionsModel.combineSubmissionsBody,
    response: {
      201: CombinedSubmissionsModel.combineSubmissionsResponse201,
      400: 'Error',
      401: 'AuthenticationError',
      422: 'InvalidRequest',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Merge generated PDFs together',
      operationId: 'combineSubmissions',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/combined_submissions/:combined_submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CombinedSubmissionsModel.getCombinedSubmissionParams,
    response: {
      200: CombinedSubmissionsModel.getCombinedSubmissionResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Check the status of a combined submission (merged PDFs)',
      operationId: 'getCombinedSubmission',
      security: [{ api_token_basic: [] }],
    },
  })
  .delete('/combined_submissions/:combined_submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CombinedSubmissionsModel.expireCombinedSubmissionParams,
    response: {
      200: CombinedSubmissionsModel.expireCombinedSubmissionResponse200,
      401: 'AuthenticationError',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Expire a combined submission',
      operationId: 'expireCombinedSubmission',
      security: [{ api_token_basic: [] }],
    },
  })
