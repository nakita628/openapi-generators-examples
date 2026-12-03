import { Hono } from 'hono'
import {
  postCollectionsHandler,
  postCollectionsCollectionIdItemsHandler,
  deleteCollectionsCollectionIdItemsHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    postCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Collections/:collectionId/Items',
    postCollectionsCollectionIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Collections/:collectionId/Items',
    deleteCollectionsCollectionIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
