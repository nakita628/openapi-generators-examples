import { Hono } from 'hono'
import {
  getCollectionsHandler,
  postCollectionsHandler,
  getCollectionsCollectionHandler,
  putCollectionsCollectionHandler,
  deleteCollectionsCollectionHandler,
  getCollectionsCollectionScoresHandler,
  putCollectionsCollectionScoresScoreHandler,
  deleteCollectionsCollectionScoresScoreHandler,
  postCollectionsCollectionUntrashHandler,
} from '../routes'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    getCollectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections',
    postCollectionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection',
    getCollectionsCollectionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection',
    putCollectionsCollectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection',
    deleteCollectionsCollectionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collections/:collection/scores',
    getCollectionsCollectionScoresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/collections/:collection/scores/:score',
    putCollectionsCollectionScoresScoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/collections/:collection/scores/:score',
    deleteCollectionsCollectionScoresScoreHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collections/:collection/untrash',
    postCollectionsCollectionUntrashHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
