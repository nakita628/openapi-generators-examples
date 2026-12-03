import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description: 'Info about the hashlookup database',
    operationId: 'get_info',
    responses: { '200': { description: 'Success' } },
    tags: ['default'],
  }),
  (c) => { throw new Error('Not implemented') },
)
