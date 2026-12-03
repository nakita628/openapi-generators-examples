import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  describeRoute({
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['History', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      timestamp: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
