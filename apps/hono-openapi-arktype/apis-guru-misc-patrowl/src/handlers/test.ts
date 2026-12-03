import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const testHandler = new Hono().get(
  '/test',
  describeRoute({
    description: 'Return test page',
    operationId: 'getTestPage',
    responses: { '200': { description: 'successful operation' } },
    summary: 'Test page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)
