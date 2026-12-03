import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  describeRoute({
    description: 'getCurationTagHistory',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'History', 'Curation tags'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      timestamp: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
