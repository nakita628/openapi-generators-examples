import { Hono } from 'hono'
import { getRelatedTagsTagHandler } from '../routes'

export const relatedTagsHandler = new Hono().get(
  '/related_tags/:tag',
  getRelatedTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
