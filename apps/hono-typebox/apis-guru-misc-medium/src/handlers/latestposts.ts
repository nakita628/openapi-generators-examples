import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const latestpostsHandler = new Hono().get(
  '/latestposts/:topic_slug',
  tbValidator(
    'param',
    Type.Object({ topic_slug: Type.String({ examples: ['artificial-intelligence'] }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
