import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsHandler,
  getCollectionsCollectionNameHandler,
  deleteCollectionsCollectionNameHandler,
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
    '/collections/:collection_name',
    getCollectionsCollectionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_name',
    deleteCollectionsCollectionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
