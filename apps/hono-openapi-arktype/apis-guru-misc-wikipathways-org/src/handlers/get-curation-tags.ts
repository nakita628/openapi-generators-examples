import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getCurationTagsHandler = new Hono().get(
  '/getCurationTags',
  describeRoute({
    description:
      'getCurationTagsGet all curation tags for the given tag name. Use this method if you want to find all pathways that are tagged with a specific curation tag.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Pathway information', 'Curation tags'],
  }),
  validator(
    'query',
    type({ pwId: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
