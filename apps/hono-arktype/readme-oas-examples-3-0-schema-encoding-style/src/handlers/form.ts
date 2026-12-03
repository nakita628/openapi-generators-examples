import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const formHandler = new Hono().put(
  '/form/primitive',
  sValidator(
    'form',
    type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
