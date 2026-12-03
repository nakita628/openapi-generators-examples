import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  sValidator('param', type({ tag: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
