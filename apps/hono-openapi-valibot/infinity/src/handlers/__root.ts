import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'Redirect',
    operationId: 'redirect__get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
