import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  describeRoute({
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['History', 'All functions'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      timestamp: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
