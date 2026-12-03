import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    type({
      'hypermedia?': "'yes' | 'no'",
      'content-type?': "'application/json' | 'text/html' | 'text/xml' | 'application/xml'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
