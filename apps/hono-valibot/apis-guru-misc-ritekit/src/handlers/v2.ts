import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  sValidator('query', v.object({ post: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
