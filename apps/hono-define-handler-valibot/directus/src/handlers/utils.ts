import { Hono } from 'hono'
import {
  postUtilsSortCollectionHandler,
  postUtilsImportHandler,
  postUtilsImportCollectionHandler,
  postUtilsExportCollectionHandler,
  postUtilsCacheClearHandler,
  getUtilsRandomStringHandler,
} from '../routes'

export const utilsHandler = new Hono()
  .post(
    '/utils/sort/:collection',
    postUtilsSortCollectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/import',
    postUtilsImportHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/import/:collection',
    postUtilsImportCollectionHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/export/:collection',
    postUtilsExportCollectionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/utils/cache/clear',
    postUtilsCacheClearHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/utils/random/string',
    getUtilsRandomStringHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
