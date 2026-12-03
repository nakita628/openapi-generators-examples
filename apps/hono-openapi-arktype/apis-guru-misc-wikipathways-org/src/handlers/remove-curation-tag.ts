import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  describeRoute({
    description: 'removeCurationTagRemove a curation tag from a pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      tagName: 'string',
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
