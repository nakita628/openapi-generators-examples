import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  PaginationResponseSchema,
  RestoreJobListSchema,
  RestoreJobModelSchema,
} from '../../components/schemas'
import { RestoreJobsModel } from './model'

export const restoreJobs = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    PaginationResponse: PaginationResponseSchema,
    RestoreJobList: RestoreJobListSchema,
    RestoreJobModel: RestoreJobModelSchema,
  })
  .get('/restore-jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestoreJobsModel.list_restore_jobsQuery,
    response: { 200: 'RestoreJobList', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'List restore jobs',
      description: 'List all restore jobs for a project.',
      operationId: 'list_restore_jobs',
    },
  })
  .get('/restore-jobs/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RestoreJobsModel.describe_restore_jobParams,
    response: {
      200: 'RestoreJobModel',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Manage Indexes'],
      summary: 'Describe a restore job',
      description: 'Get a description of a restore job.',
      operationId: 'describe_restore_job',
    },
  })
