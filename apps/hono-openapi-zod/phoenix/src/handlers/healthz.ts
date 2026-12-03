import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthzHandler = new Hono().get(
  '/healthz',
  describeRoute({
    summary: 'Check Healthz',
    operationId: 'check_healthz_healthz_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
