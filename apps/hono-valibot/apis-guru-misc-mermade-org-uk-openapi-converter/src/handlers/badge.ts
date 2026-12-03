import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const badgeHandler = new Hono().get(
  '/badge',
  sValidator('query', v.object({ url: v.pipe(v.string(), v.url()) })),
  (c) => { throw new Error('Not implemented') },
)
