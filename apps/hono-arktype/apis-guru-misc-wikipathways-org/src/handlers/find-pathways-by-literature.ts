import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const findPathwaysByLiteratureHandler = new Hono().get(
  '/findPathwaysByLiterature',
  sValidator(
    'query',
    type({ query: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
