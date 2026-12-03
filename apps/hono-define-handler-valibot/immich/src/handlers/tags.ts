import { Hono } from 'hono'
import {
  getTagsHandler,
  putTagsHandler,
  postTagsHandler,
  putTagsAssetsHandler,
  getTagsIdHandler,
  putTagsIdHandler,
  deleteTagsIdHandler,
  putTagsIdAssetsHandler,
  deleteTagsIdAssetsHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    getTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags',
    putTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags',
    postTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/assets',
    putTagsAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tags/:id',
    getTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:id',
    putTagsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:id',
    deleteTagsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tags/:id/assets',
    putTagsIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tags/:id/assets',
    deleteTagsIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
