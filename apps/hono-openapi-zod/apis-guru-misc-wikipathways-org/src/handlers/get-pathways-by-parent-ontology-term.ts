import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  describeRoute({
    description: 'getPathwaysByParentOntologyTerm',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    z.object({
      term: z.string(),
      format: z.enum(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']).default('xml').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
