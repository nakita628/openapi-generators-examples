import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BuildStatusSchema, ErrorResponse } from '../components'

export const accountIdHandler = new Hono().get(
  '/:account_id/builds/status',
  describeRoute({
    operationId: 'getAccountBuildStatus',
    summary: "Get a team's build status",
    description:
      "Returns the team's counts of active, concurrency-pending, and enqueued builds, and its build minutes usage.",
    tags: ['build'],
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(type(BuildStatusSchema).array()) } },
      },
      default: ErrorResponse,
    },
  }),
  validator('param', type({ account_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
