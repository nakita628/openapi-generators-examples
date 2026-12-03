import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPathwayHistoryHandler = new Hono().get(
  '/getPathwayHistory',
  sValidator(
    'query',
    type({
      pwId: 'string',
      timestamp: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
