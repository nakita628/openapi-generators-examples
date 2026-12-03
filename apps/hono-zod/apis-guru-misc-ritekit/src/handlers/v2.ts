import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  sValidator('query', z.object({ post: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
