import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cookiesFormNonExplodedHandler = new Hono().get(
  '/cookies#formNonExploded',
  sValidator(
    'cookie',
    type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'name?': 'string', 'description?': 'string' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
