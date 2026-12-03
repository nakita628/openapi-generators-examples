import { Hono } from 'hono'
import { getTagsHandler, postTagsHandler, deleteTagsIdHandler } from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:id',
    deleteTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
