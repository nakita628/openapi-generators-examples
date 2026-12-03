import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getCurationTagsByNameHandler = new Hono().get(
  '/getCurationTagsByName',
  describeRoute({
    description:
      'getCurationTagsByNameGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Pathway list', 'Curation tags'],
  }),
  validator(
    'query',
    v.object({
      tagName: v.string(),
      format: v.optional(v.picklist(['json', 'xml', 'html', 'dump', 'jpg', 'pdf']), 'xml'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
