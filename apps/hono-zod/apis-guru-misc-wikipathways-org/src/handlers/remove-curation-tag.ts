import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      tagName: z.string(),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
