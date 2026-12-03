import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  sValidator('param', z.object({ tag: z.string().meta({ examples: ['blockchain'] }) })),
  (c) => { throw new Error('Not implemented') },
)
