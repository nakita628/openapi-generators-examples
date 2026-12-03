import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const docsHandler = new Hono().get(
  '/docs',
  describeRoute({
    summary: 'Redirect To Mintlify',
    operationId: 'redirect_to_mintlify',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
