import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const brotliHandler = new Hono().get(
  '/brotli',
  describeRoute({
    responses: { '200': { description: 'Brotli-encoded data.' } },
    summary: 'Returns Brotli-encoded data.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
