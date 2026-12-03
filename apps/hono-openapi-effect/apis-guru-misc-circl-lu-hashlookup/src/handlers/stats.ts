import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statsHandler = new Hono().get(
  '/stats/top',
  describeRoute({
    description: 'Return the top 100 of most queried values.',
    operationId: 'get_stattop',
    responses: {
      '200': { description: 'Success' },
      '400': { description: 'Public statistics not enabled' },
    },
    tags: ['default'],
  }),
  (c) => { throw new Error('Not implemented') },
)
