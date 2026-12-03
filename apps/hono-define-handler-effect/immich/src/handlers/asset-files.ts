import { Hono } from 'hono'
import {
  getAssetFilesHandler,
  getAssetFilesIdHandler,
  deleteAssetFilesIdHandler,
  getAssetFilesIdDownloadHandler,
} from '../routes'

export const assetFilesHandler = new Hono()
  .get(
    '/asset-files',
    getAssetFilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset-files/:id',
    getAssetFilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/asset-files/:id',
    deleteAssetFilesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset-files/:id/download',
    getAssetFilesIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
