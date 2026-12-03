import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPathwaysByParentOntologyTermHandler = new Hono().get(
  '/getPathwaysByParentOntologyTerm',
  sValidator(
    'query',
    type({ term: 'string', 'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'" }),
  ),
  (c) => { throw new Error('Not implemented') },
)
