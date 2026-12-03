import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getPathwaysByOntologyTermHandler = new Hono().get(
  '/getPathwaysByOntologyTerm',
  describeRoute({
    description: 'getPathwaysByOntologyTerm',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      term: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
