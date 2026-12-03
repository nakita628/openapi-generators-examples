import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      timestamp: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
