import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const removeCurationTagHandler = new Hono().get(
  '/removeCurationTag',
  sValidator(
    'query',
    type({
      pwId: 'string',
      tagName: 'string',
      auth: 'string',
      username: 'string',
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
