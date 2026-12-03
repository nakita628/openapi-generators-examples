import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const pingHandler = new Hono().get(
  '/ping',
  describeRoute({
    summary: "Tell the backend you're an active viewer",
    operationId: 'Ping',
    tags: ['Internal', 'Video'],
    responses: { '200': { description: 'Added as an active viewer' } },
  }),
  (c) => { throw new Error('Not implemented') },
)
