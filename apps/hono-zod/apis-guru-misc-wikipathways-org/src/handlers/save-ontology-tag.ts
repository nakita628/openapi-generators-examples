import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      term: z.string(),
      termId: z.string(),
      auth: z.string(),
      user: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
