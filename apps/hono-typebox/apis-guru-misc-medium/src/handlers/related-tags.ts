import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  tbValidator('param', Type.Object({ tag: Type.String({ examples: ['blockchain'] }) })),
  (c) => { throw new Error('Not implemented') },
)
