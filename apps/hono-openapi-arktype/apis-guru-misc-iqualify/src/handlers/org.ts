import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import {
  OrgResponseSchema,
  AccessDeniedErrorResponse,
  NotAuthorizedErrorResponse,
  ObjectNotFoundErrorResponse,
} from '../components'

export const orgHandler = new Hono().get(
  '/org',
  describeRoute({
    description: 'Returns the current organisation info.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(OrgResponseSchema) } },
        description: 'organisation summary data',
      },
      '401': NotAuthorizedErrorResponse,
      '403': AccessDeniedErrorResponse,
      '404': ObjectNotFoundErrorResponse,
    },
    summary: 'Gets the current organisation',
    tags: ['Organisation'],
  }),
  (c) => { throw new Error('Not implemented') },
)
