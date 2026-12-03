import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const warmupHandler = new Hono().get(
  '/warmup',
  describeRoute({
    responses: { '200': { description: 'Success' }, '503': { description: 'Server Error' } },
    tags: ['Warmup'],
  }),
  (c) => { throw new Error('Not implemented') },
)
