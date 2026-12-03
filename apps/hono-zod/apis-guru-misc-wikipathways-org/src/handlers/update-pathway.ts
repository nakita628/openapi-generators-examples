import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const updatePathwayHandler = new Hono().get(
  '/updatePathway',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      description: z.string(),
      gpml: z.string(),
      revision: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth: z.string(),
      username: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
