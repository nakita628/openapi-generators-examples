import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  JobCompactSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const jobsHandler = new Hono().get(
  '/jobs/:job_gid',
  describeRoute({
    description: 'Returns the full record for a job.',
    operationId: 'getJob',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ data: JobCompactSchema.exactOptional() })),
          },
        },
        description: 'Successfully retrieved Job.',
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '500': InternalServerErrorResponse,
    },
    summary: 'Get a job by id',
    tags: ['Jobs'],
  }),
  validator('param', z.object({ job_gid: z.string() })),
  validator(
    'query',
    z.object({
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
