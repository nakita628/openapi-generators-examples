import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const listOrganismsHandler = new Hono().get(
  '/listOrganisms',
  describeRoute({
    description: 'listOrganisms',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Organism list', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
