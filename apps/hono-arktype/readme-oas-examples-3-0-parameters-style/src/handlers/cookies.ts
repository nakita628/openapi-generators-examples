import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cookiesHandler = new Hono().get(
  '/cookies',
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
