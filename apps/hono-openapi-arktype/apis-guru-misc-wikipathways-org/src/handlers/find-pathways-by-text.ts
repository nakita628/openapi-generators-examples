import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  describeRoute({
    description: 'findPathwaysByText',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    type({
      query: 'string',
      'species?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
