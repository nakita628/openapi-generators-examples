import { Hono } from 'hono'
import { getTagsHandler, getTagsIdHandler } from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:id',
    getTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
