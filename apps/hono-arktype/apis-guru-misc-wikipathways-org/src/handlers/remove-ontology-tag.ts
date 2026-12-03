import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const removeOntologyTagHandler = new Hono().get(
  '/removeOntologyTag',
  sValidator(
    'query',
    type({
      pwId: 'string',
      termId: 'string',
      auth: 'string',
      user: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
