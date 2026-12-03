import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statusHandler = new Hono().post(
  '/status/401',
  describeRoute({
    summary: 'Forced invalid authentication',
    description:
      'This endpoint requires an authentication header but making any request to it will forcefully return a 401 status code for invalid auth.',
    tags: ['Other'],
    responses: { '401': { description: 'Unauthorized' } },
    security: [{ apiKey_header: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
