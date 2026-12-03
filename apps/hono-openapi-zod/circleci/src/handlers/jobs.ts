import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetJobResponseSchema,
  _401InvalidTokenResponse,
  _404EntityNotFoundResponse,
  _429RateLimitExceededResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
} from '../components'

export const jobsHandler = new Hono()
  .post(
    '/jobs/:job-id/cancel',
    describeRoute({
      summary: 'Cancel job by job ID',
      description: 'Cancel job with a given job ID.',
      tags: ['Job'],
      operationId: 'cancelJobByJobID',
      responses: {
        '200': {
          description: 'Job cancelled successfully.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request error.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized error.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden error.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        '404': {
          description: 'Job not found error.',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({ message: z.string().meta({ description: 'A human-readable message' }) })
                  .meta({ description: 'message response' }),
              ),
            },
          },
        },
        default: {
          content: {
            'application/json': {
              schema: resolver(z.object({ message: z.string().exactOptional() })),
            },
          },
          description: 'Error response.',
        },
      },
    }),
    validator('param', z.object({ 'job-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/jobs/:job_id',
    describeRoute({
      operationId: 'getJob',
      summary: 'Get a job',
      description:
        "**CircleCI Server:** This endpoint is not available on CircleCI Server. To get job details on Server, use `GET /project/{project-slug}/job/{job-number}`.\n\nGets a job's metadata by its unique ID, including its name, job number, type, status, and associated resource IDs.",
      tags: ['Job'],
      responses: {
        '200': {
          description: 'Job fetched successfully',
          content: { 'application/json': { schema: resolver(GetJobResponseSchema) } },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '401': _401InvalidTokenResponse,
        '404': _404EntityNotFoundResponse,
        '429': _429RateLimitExceededResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', z.object({ job_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
