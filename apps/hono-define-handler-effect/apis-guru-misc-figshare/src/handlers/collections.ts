import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsSearchHandler,
  getCollectionsCollectionIdHandler,
  getCollectionsCollectionIdArticlesHandler,
  getCollectionsCollectionIdVersionsHandler,
  getCollectionsCollectionIdVersionsVersionIdHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/search',
    postCollectionsSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id',
    getCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/articles',
    getCollectionsCollectionIdArticlesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/versions',
    getCollectionsCollectionIdVersionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_id/versions/:version_id',
    getCollectionsCollectionIdVersionsVersionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
