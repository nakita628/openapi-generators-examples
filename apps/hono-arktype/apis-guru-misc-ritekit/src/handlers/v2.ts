import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v2Handler = new Hono().get(
  '/v2/instagram/hashtags-cleaner',
  sValidator('query', type({ post: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
