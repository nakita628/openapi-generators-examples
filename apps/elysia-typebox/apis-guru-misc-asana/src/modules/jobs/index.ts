import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  ErrorSchema,
  ErrorResponseSchema,
  JobCompactSchema,
  ProjectCompactSchema,
  ProjectTemplateCompactSchema,
  TaskCompactSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    JobCompact: JobCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    TaskCompact: TaskCompactSchema,
  })
  .get('/jobs/:job_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobParams,
    query: JobsModel.getJobQuery,
    response: {
      200: JobsModel.getJobResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Jobs'],
      summary: 'Get a job by id',
      description: 'Returns the full record for a job.',
      operationId: 'getJob',
    },
  })
