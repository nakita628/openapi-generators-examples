import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Returns project data for API key',
    operationId: 'getProject',
    responses: { '200': { description: 'Project data' } },
    security: [{ apiKey: [] }],
    summary: 'Get metadata about the current project',
    tags: ['Projects'],
  }),
  (c) => { throw new Error('Not implemented') },
)
