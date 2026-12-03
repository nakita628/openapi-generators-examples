import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getColoredPathwayHandler = new Hono().get(
  '/getColoredPathway',
  describeRoute({
    description: 'getColoredPathwayGet a colored image version of the pathway.',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'Download'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      revision: 'string',
      graphId: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      color: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      fileType: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
