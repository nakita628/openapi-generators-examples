import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const gzipHandler = new Hono().get(
  '/gzip',
  describeRoute({
    responses: { '200': { description: 'GZip-encoded data.' } },
    summary: 'Returns GZip-encoded data.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
