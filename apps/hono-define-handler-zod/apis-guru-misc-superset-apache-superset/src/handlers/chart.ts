import { Hono } from 'hono'
import {
  getChartIndexHandler,
  postChartIndexHandler,
  deleteChartIndexHandler,
  getChartInfoHandler,
  postChartDataHandler,
  getChartDataCacheKeyHandler,
  getChartExportIndexHandler,
  getChartFavoriteStatusIndexHandler,
  postChartImportIndexHandler,
  getChartRelatedColumnNameHandler,
  getChartPkHandler,
  putChartPkHandler,
  deleteChartPkHandler,
  getChartPkCacheScreenshotIndexHandler,
  getChartPkDataIndexHandler,
  getChartPkScreenshotDigestIndexHandler,
  getChartPkThumbnailDigestIndexHandler,
} from '../routes'

export const chartHandler = new Hono()
  .get(
    '/chart/',
    getChartIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chart/',
    postChartIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chart/',
    deleteChartIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/_info',
    getChartInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chart/data',
    postChartDataHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/data/:cache_key',
    getChartDataCacheKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/export/',
    getChartExportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/favorite_status/',
    getChartFavoriteStatusIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chart/import/',
    postChartImportIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/related/:column_name',
    getChartRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/:pk',
    getChartPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/chart/:pk',
    putChartPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/chart/:pk',
    deleteChartPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/:pk/cache_screenshot/',
    getChartPkCacheScreenshotIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/:pk/data/',
    getChartPkDataIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/:pk/screenshot/:digest/',
    getChartPkScreenshotDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chart/:pk/thumbnail/:digest/',
    getChartPkThumbnailDigestIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
