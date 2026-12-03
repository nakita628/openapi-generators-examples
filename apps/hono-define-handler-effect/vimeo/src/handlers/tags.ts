import { Hono } from 'hono'
import { getTagsWordHandler, getTagsWordVideosHandler } from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags/:word',
    getTagsWordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:word/videos',
    getTagsWordVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
