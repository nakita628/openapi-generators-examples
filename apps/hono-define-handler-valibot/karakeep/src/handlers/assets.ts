import { Hono } from 'hono'
import {
  postAssetsHandler,
  getAssetsAssetIdHandler,
  getAssetsAssetIdSignedUrlHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .post(
    '/assets',
    postAssetsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId',
    getAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId/signed-url',
    getAssetsAssetIdSignedUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
