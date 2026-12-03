import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'json',
    type({
      'defaults?': type({
        'body?': type({ '[string]': 'unknown' }),
        'headers?': type({ '[string]': 'unknown' }),
        'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
        'path?': type('string').and(/^\//),
      }),
      requests: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          path: type('string').and(/^\//),
        }),
      ).array(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
