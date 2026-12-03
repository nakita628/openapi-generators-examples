import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const uuidHandler = new Hono().get(
  '/uuid',
  describeRoute({
    responses: { '200': { description: 'A UUID4.' } },
    summary: 'Return a UUID4.',
    tags: ['Dynamic data'],
  }),
  (c) => { throw new Error('Not implemented') },
)
