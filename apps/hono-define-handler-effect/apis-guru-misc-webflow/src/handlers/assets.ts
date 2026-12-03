import { Hono } from 'hono'
import {
  getAssetsHandler,
  postAssetsHandler,
  optionsAssetsHandler,
  getAssetsAssetIdHandler,
  deleteAssetsAssetIdHandler,
  optionsAssetsAssetIdHandler,
  patchAssetsAssetIdHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .get(
    '/assets',
    getAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets',
    postAssetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/assets',
    optionsAssetsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId',
    getAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:assetId',
    deleteAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/assets/:assetId',
    optionsAssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/assets/:assetId',
    patchAssetsAssetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
