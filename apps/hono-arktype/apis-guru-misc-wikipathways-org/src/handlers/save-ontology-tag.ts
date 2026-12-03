import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const saveOntologyTagHandler = new Hono().get(
  '/saveOntologyTag',
  sValidator(
    'query',
    type({
      pwId: 'string',
      term: 'string',
      termId: 'string',
      auth: 'string',
      user: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
