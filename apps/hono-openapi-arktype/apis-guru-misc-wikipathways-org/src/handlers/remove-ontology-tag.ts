import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const removeOntologyTagHandler = new Hono().get(
  '/removeOntologyTag',
  describeRoute({
    description: 'removeOntologyTag',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Write (create/update/delete)', 'Ontology tags', 'All functions'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      termId: 'string',
      auth: 'string',
      user: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
