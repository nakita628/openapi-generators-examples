import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const htmlHandler = new Hono().get(
  '/html',
  describeRoute({
    responses: { '200': { description: 'An HTML page.' } },
    summary: 'Returns a simple HTML document.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
