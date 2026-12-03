import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthcheckHandler = new Hono().get(
  '/healthcheck',
  describeRoute({
    operationId: 'healthCheck',
    security: [],
    tags: ['healthCheck'],
    description: 'check that the API server is up and running',
    responses: { '204': { description: 'NoContent' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
