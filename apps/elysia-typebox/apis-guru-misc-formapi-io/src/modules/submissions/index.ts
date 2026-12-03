import { Elysia } from 'elysia'
import {
  AuthenticationErrorSchema,
  ErrorSchema,
  SubmissionSchema,
  SubmissionActionSchema,
  SubmissionDataRequestSchema,
} from '../../components/schemas'
import { SubmissionsModel } from './model'

export const submissions = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    Error: ErrorSchema,
    Submission: SubmissionSchema,
    SubmissionAction: SubmissionActionSchema,
    SubmissionDataRequest: SubmissionDataRequestSchema,
  })
  .get('/submissions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubmissionsModel.listSubmissionsQuery,
    response: {
      200: SubmissionsModel.listSubmissionsResponse200,
      400: 'Error',
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'List all submissions',
      operationId: 'listSubmissions',
      security: [{ api_token_basic: [] }],
    },
  })
  .post('/submissions/batches', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubmissionsModel.batchGeneratePdfsBody,
    response: {
      200: SubmissionsModel.batchGeneratePdfsResponse200,
      201: SubmissionsModel.batchGeneratePdfsResponse201,
      400: 'Error',
      401: 'AuthenticationError',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Generates multiple PDFs',
      operationId: 'batchGeneratePdfs',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/submissions/batches/:submission_batch_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubmissionsModel.getSubmissionBatchParams,
    query: SubmissionsModel.getSubmissionBatchQuery,
    response: {
      200: SubmissionsModel.getSubmissionBatchResponse200,
      401: 'AuthenticationError',
      404: 'Error',
    },
    detail: {
      tags: ['PDF'],
      summary: 'Check the status of a submission batch job',
      operationId: 'getSubmissionBatch',
      security: [{ api_token_basic: [] }],
    },
  })
  .get('/submissions/:submission_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubmissionsModel.getSubmissionParams,
    query: SubmissionsModel.getSubmissionQuery,
    response: { 200: 'Submission', 401: 'AuthenticationError', 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'Check the status of a PDF',
      operationId: 'getSubmission',
      security: [{ api_token_basic: [] }],
    },
  })
  .delete('/submissions/:submission_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubmissionsModel.expireSubmissionParams,
    response: { 200: 'Submission', 401: 'AuthenticationError', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['PDF'],
      summary: 'Expire a PDF submission',
      operationId: 'expireSubmission',
      security: [{ api_token_basic: [] }],
    },
  })
