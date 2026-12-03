import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  describeRoute({
    description: 'getPathwayHistoryGet the revision history of a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['History', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      timestamp: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
