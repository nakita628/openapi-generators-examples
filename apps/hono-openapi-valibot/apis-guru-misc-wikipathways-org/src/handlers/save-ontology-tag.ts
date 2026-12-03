import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  describeRoute({
    description: 'saveOntologyTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      term: v.string(),
      termId: v.string(),
      auth: v.string(),
      user: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
