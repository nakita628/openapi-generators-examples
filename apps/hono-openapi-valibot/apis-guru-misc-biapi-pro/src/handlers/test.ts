import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const testHandler = new Hono()
  .post(
    '/test/sync',
    describeRoute({
      description: 'It can be used to test receiving data on your webhooks.<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Test synchronization on a random connection.',
      tags: ['Administration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/test/webhooks',
    describeRoute({
      description: 'It can be used to test receiving data on your webhooks.<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Test synchronization on a random connection.',
      tags: ['Administration'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
