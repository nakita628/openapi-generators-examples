import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listPathwaysHandler = new Hono().get(
  '/listPathways',
  describeRoute({
    description: 'listPathways',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Pathway list', 'All functions'],
  }),
  validator(
    'query',
    type({ 'organism?': 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
