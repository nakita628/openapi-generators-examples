import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getCurationTagHistoryHandler = new Hono().get(
  '/getCurationTagHistory',
  describeRoute({
    description: 'getCurationTagHistory',
    responses: { '200': { description: 'everything ok' } },
    tags: ['All functions', 'History', 'Curation tags'],
  }),
  validator(
    'query',
    type({
      pwId: 'string',
      'timestamp?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
