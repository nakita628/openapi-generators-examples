import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(v.partial(v.object({ data: JobCompactSchema }))) },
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
  validator('param', v.object({ job_gid: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        opt_pretty: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        opt_fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
