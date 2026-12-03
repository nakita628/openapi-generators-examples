import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const deflateHandler = new Hono().get(
  '/deflate',
  describeRoute({
    responses: { '200': { description: 'Defalte-encoded data.' } },
    summary: 'Returns Deflate-encoded data.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
