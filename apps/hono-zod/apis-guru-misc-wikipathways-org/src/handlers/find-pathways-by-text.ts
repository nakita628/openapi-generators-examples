import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  sValidator(
    'query',
    z.object({
      query: z.string(),
      species: z.string().exactOptional(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
