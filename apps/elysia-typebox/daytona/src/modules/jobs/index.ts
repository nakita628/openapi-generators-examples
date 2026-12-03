import { Elysia } from 'elysia'
import {
  JobSchema,
  JobStatusSchema,
  JobTypeSchema,
  PaginatedJobsSchema,
  PollJobsResponseSchema,
  UpdateJobStatusSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    Job: JobSchema,
    JobStatus: JobStatusSchema,
    JobType: JobTypeSchema,
    PaginatedJobs: PaginatedJobsSchema,
    PollJobsResponse: PollJobsResponseSchema,
    UpdateJobStatus: UpdateJobStatusSchema,
  })
  .get('/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.listJobsQuery,
    response: { 200: 'PaginatedJobs' },
    detail: {
      tags: ['jobs'],
      summary: 'List jobs for the runner',
      description:
        'Returns a paginated list of jobs for the runner, optionally filtered by status.',
      operationId: 'listJobs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/jobs/poll', ({ query }) => { throw new Error('Not implemented') }, {
    query: JobsModel.pollJobsQuery,
    response: { 200: 'PollJobsResponse' },
    detail: {
      tags: ['jobs'],
      summary: 'Long poll for jobs',
      description:
        'Long poll endpoint for runners to fetch pending jobs. Returns immediately if jobs are available, otherwise waits up to timeout seconds.',
      operationId: 'pollJobs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/jobs/:jobId', ({ params }) => { throw new Error('Not implemented') }, {
    params: JobsModel.getJobParams,
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      summary: 'Get job details',
      operationId: 'getJob',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/jobs/:jobId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: JobsModel.updateJobStatusParams,
    body: 'UpdateJobStatus',
    response: { 200: 'Job' },
    detail: {
      tags: ['jobs'],
      summary: 'Update job status',
      operationId: 'updateJobStatus',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
