import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getPathwaysByOntologyTermHandler = new Hono().get(
  '/getPathwaysByOntologyTerm',
  sValidator(
    'query',
    z.object({
      term: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
