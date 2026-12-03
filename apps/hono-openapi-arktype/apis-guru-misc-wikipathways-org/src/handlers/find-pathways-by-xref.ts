import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const findPathwaysByXrefHandler = new Hono().get(
  '/findPathwaysByXref',
  describeRoute({
    description: 'findPathwaysByXref',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Search'],
  }),
  validator(
    'query',
    type({
      ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'codes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
