import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        status: v.optional(JobStatusSchema),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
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
      v.partial(
        v.object({
          timeout: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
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
    validator('param', v.object({ jobId: v.string() })),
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
    validator('param', v.object({ jobId: v.string() })),
    validator('json', UpdateJobStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
