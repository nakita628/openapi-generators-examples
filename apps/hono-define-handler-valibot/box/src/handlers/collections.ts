import { Hono } from 'hono'
import {
  getCollectionsHandler,
  getCollectionsCollectionIdItemsHandler,
  getCollectionsCollectionIdHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/items',
    getCollectionsCollectionIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id',
    getCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
