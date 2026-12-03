import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  sValidator(
    'param',
    v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
