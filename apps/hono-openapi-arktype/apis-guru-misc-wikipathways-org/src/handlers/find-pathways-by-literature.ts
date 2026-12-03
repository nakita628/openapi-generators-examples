import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const findPathwaysByLiteratureHandler = new Hono().get(
  '/findPathwaysByLiterature',
  describeRoute({
    description: 'findPathwaysByLiterature',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Search', 'All functions'],
  }),
  validator(
    'query',
    type({ query: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
