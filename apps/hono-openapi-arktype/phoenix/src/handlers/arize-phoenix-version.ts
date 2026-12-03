import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const arizePhoenixVersionHandler = new Hono().get(
  '/arize_phoenix_version',
  describeRoute({
    summary: 'Version',
    operationId: 'version_arize_phoenix_version_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
