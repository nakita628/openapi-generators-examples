import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  sValidator('param', type({ topic_slug: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
