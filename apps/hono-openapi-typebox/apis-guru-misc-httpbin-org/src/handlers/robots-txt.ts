import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const robotsTxtHandler = new Hono().get(
  '/robots.txt',
  describeRoute({
    responses: { '200': { description: 'Robots file' } },
    summary: 'Returns some robots.txt rules.',
    tags: ['Response formats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
