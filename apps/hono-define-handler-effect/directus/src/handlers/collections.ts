import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsHandler,
  getCollectionsIdHandler,
  deleteCollectionsIdHandler,
  patchCollectionsIdHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections',
    postCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:id',
    getCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:id',
    deleteCollectionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/collections/:id',
    patchCollectionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
