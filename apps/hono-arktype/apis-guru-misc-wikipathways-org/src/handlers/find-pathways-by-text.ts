import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const findPathwaysByTextHandler = new Hono().get(
  '/findPathwaysByText',
  sValidator(
    'query',
    type({
      query: 'string',
      'species?': 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
