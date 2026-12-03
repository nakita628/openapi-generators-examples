import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  JobStatusSchema,
  JobSchema,
  PaginatedJobsSchema,
  PollJobsResponseSchema,
  UpdateJobStatusSchema,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      description:
        'Returns a paginated list of jobs for the runner, optionally filtered by status.',
      operationId: 'listJobs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedJobsSchema) } },
          description: 'List of jobs for the runner',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List jobs for the runner',
      tags: ['jobs'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 200'),
        'status?': JobStatusSchema,
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/poll',
    describeRoute({
      description:
        'Long poll endpoint for runners to fetch pending jobs. Returns immediately if jobs are available, otherwise waits up to timeout seconds.',
      operationId: 'pollJobs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PollJobsResponseSchema) } },
          description: 'List of jobs for the runner',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Long poll for jobs',
      tags: ['jobs'],
    }),
    validator(
      'query',
      type({
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:jobId',
    describeRoute({
      operationId: 'getJob',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobSchema) } },
          description: 'Job details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get job details',
      tags: ['jobs'],
    }),
    validator('param', type({ jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/:jobId/status',
    describeRoute({
      operationId: 'updateJobStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(JobSchema) } },
          description: 'Job status updated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update job status',
      tags: ['jobs'],
    }),
    validator('param', type({ jobId: 'string' })),
    validator('json', UpdateJobStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
