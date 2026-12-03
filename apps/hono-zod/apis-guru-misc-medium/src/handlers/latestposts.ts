import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  sValidator(
    'param',
    z.object({ topic_slug: z.string().meta({ examples: ['artificial-intelligence'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
