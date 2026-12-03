import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getXrefListHandler = new Hono().get(
  '/getXrefList',
  describeRoute({
    description: 'getXrefList',
    responses: { '200': { description: 'everything ok' } },
    tags: ['Download', 'All functions'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      code: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
