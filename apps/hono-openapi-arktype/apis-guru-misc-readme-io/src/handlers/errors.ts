import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const errorsHandler = new Hono().get(
  '/errors',
  describeRoute({
    description: 'Returns with all of the error page types for this project',
    operationId: 'getErrors',
    responses: { '200': { description: 'An array of the errors' } },
    security: [{ apiKey: [] }],
    summary: 'Get errors',
    tags: ['Errors'],
  }),
  (c) => { throw new Error('Not implemented') },
)
