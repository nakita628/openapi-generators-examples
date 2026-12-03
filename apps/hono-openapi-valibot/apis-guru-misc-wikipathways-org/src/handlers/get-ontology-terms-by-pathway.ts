import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getOntologyTermsByPathwayHandler = new Hono().get(
  '/getOntologyTermsByPathway',
  describeRoute({
    description: 'getOntologyTermsByPathway',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway information', 'Curation tags', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
