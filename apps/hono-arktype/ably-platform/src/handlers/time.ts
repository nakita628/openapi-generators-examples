import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const timeHandler = new Hono().get(
  '/time',
  sValidator('query', type({ 'format?': "'json' | 'jsonp' | 'msgpack' | 'html'" })),
  sValidator('header', type({ 'x-ably-version?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
