import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getOntologyTermsByPathwayHandler = new Hono().get(
  '/getOntologyTermsByPathway',
  describeRoute({
    description: 'getOntologyTermsByPathway',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'Curation tags', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      pwId: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
