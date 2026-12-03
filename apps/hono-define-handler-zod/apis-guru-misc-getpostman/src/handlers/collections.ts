import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsHandler,
  postCollectionsForkCollectionUidHandler,
  postCollectionsMergeHandler,
  getCollectionsCollectionUidHandler,
  putCollectionsCollectionUidHandler,
  deleteCollectionsCollectionUidHandler,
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
  .post(
    '/collections/fork/:collection_uid',
    postCollectionsForkCollectionUidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/merge',
    postCollectionsMergeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection_uid',
    getCollectionsCollectionUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection_uid',
    putCollectionsCollectionUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection_uid',
    deleteCollectionsCollectionUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
