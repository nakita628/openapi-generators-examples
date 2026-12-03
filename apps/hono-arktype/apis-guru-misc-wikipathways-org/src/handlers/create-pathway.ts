import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const createPathwayHandler = new Hono().post(
  '/createPathway',
  sValidator(
    'query',
    type({
      gpml: 'string',
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
