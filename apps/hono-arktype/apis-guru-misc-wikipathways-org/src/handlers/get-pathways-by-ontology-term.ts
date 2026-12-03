import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPathwaysByOntologyTermHandler = new Hono().get(
  '/getPathwaysByOntologyTerm',
  sValidator(
    'query',
    type({ term: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
