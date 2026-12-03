import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import {
  CondensedProjectDataSchema,
  AuthForbiddenResponse,
  AuthUnauthorizedResponse,
} from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'getProject',
    summary: 'Get metadata about the current project',
    description: 'Returns project data for the API key.',
    tags: ['Projects'],
    responses: {
      '200': {
        description: 'Project data',
        content: { 'application/json': { schema: resolver(CondensedProjectDataSchema) } },
      },
      '401': AuthUnauthorizedResponse,
      '403': AuthForbiddenResponse,
    },
    security: [{ apiKey: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
