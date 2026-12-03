import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      timestamp: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
