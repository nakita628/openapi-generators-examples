import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xmlHandler = new Hono().get(
  '/xml',
  describeRoute({
    responses: { '200': { description: 'An XML document.' } },
    summary: 'Returns a simple XML document.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
