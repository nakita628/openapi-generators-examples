import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const pingHandler = new Hono().get(
  '/ping',
  describeRoute({
    description:
      'Sanity check.\nThis will let the user know that the service is operational.\nAnd this path operation will:\n* show a lifesign',
    operationId: 'pong_ping_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} } },
        description: 'Successful Response',
      },
    },
    summary: 'Pong',
  }),
  (c) => { throw new Error('Not implemented') },
)
