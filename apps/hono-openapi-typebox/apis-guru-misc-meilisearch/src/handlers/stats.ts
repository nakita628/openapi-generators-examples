import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    description: 'Global stats',
    operationId: 'globalStats',
    responses: { '200': { description: '' } },
    summary: 'Global stats',
    tags: ['Stats'],
  }),
  (c) => { throw new Error('Not implemented') },
)
