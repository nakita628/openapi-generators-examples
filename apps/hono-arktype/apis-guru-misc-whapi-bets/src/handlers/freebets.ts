import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const freebetsHandler = new Hono().get(
  '/freebets',
  sValidator(
    'query',
    type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  sValidator(
    'header',
    type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
