import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  describeRoute({
    description: 'listPathways',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      organism: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
