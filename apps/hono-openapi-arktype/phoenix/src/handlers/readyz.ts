import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const readyzHandler = new Hono().get(
  '/readyz',
  describeRoute({
    summary: 'Check Readyz',
    operationId: 'check_readyz_readyz_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
