import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  describeRoute({
    description: 'saveOntologyTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
  }),
  validator(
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
