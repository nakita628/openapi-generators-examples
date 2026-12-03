import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    responses: { '200': { description: 'Success' }, '500': { description: 'Server Error' } },
    tags: ['Health'],
  }),
  (c) => { throw new Error('Not implemented') },
)
