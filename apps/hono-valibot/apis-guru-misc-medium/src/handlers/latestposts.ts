import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  sValidator(
    'param',
    v.object({
      topic_slug: v.pipe(v.string(), v.metadata({ examples: ['artificial-intelligence'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
