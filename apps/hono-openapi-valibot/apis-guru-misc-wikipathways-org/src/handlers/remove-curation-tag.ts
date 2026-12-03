import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  describeRoute({
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    v.object({
      pwId: v.string(),
      tagName: v.string(),
      auth: v.string(),
      username: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
