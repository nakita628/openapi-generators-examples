import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  PortfolioCompactSchema,
  ProjectCompactSchema,
  ProjectTemplateCompactSchema,
  ResourceExportCompactSchema,
  TaskCompactSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    PortfolioCompact: PortfolioCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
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
      description:
        '<b>Required scope: </b><code>jobs:read</code>\n\nReturns the full record for a job.',
      operationId: 'getJob',
      security: [{ personalAccessToken: [] }, { oauth2: ['jobs:read'] }],
    },
  })
