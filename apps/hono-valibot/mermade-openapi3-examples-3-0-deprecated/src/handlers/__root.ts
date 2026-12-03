import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().get(
  '/',
  sValidator(
    'query',
    v.partial(v.object({ test: v.pipe(v.string(), v.metadata({ deprecated: true })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
