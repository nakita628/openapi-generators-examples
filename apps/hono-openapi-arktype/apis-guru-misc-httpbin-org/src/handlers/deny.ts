import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const denyHandler = new Hono().get(
  '/deny',
  describeRoute({
    responses: { '200': { description: 'Denied message' } },
    summary: 'Returns page denied by robots.txt rules.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
