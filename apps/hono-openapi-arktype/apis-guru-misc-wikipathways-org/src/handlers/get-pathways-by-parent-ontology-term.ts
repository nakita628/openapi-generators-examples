import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  describeRoute({
    description: 'getPathwaysByParentOntologyTerm',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    type({ term: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
