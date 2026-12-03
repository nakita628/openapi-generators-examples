import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getUserByOrcidHandler = new Hono().get(
  '/getUserByOrcid',
  describeRoute({
    description: 'getUserByOrcid',
    responses: { '200': { description: 'everything ok' } },
    tags: ['User management', 'All functions'],
  }),
  validator(
    'query',
    v.object({
      orcid: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
