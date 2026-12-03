import { Hono } from 'hono'
import {
  getDatasetIndexHandler,
  postDatasetIndexHandler,
  deleteDatasetIndexHandler,
  getDatasetInfoHandler,
  getDatasetDistinctColumnNameHandler,
  getDatasetExportIndexHandler,
  postDatasetImportIndexHandler,
  getDatasetRelatedColumnNameHandler,
  getDatasetPkHandler,
  putDatasetPkHandler,
  deleteDatasetPkHandler,
  deleteDatasetPkColumnColumnIdHandler,
  deleteDatasetPkMetricMetricIdHandler,
  putDatasetPkRefreshHandler,
  getDatasetPkRelatedObjectsHandler,
} from '../routes'

export const datasetHandler = new Hono()
  .get(
    '/dataset/',
    getDatasetIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dataset/',
    postDatasetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataset/',
    deleteDatasetIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/_info',
    getDatasetInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/distinct/:column_name',
    getDatasetDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/export/',
    getDatasetExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dataset/import/',
    postDatasetImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/related/:column_name',
    getDatasetRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/:pk',
    getDatasetPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dataset/:pk',
    putDatasetPkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataset/:pk',
    deleteDatasetPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataset/:pk/column/:column_id',
    deleteDatasetPkColumnColumnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dataset/:pk/metric/:metric_id',
    deleteDatasetPkMetricMetricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dataset/:pk/refresh',
    putDatasetPkRefreshHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dataset/:pk/related_objects',
    getDatasetPkRelatedObjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
