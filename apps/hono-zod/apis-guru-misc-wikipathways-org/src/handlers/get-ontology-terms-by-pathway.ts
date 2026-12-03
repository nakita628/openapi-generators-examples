import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getOntologyTermsByPathwayHandler = new Hono().get(
  '/getOntologyTermsByPathway',
  sValidator(
    'query',
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
