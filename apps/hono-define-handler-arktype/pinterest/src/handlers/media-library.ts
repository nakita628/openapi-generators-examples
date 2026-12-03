import { Hono } from 'hono'
import {
  getMediaLibraryBusinessesBusinessIdAssetsHandler,
  postMediaLibraryBusinessesBusinessIdAssetsHandler,
  deleteMediaLibraryBusinessesBusinessIdAssetsHandler,
  patchMediaLibraryBusinessesBusinessIdAssetsHandler,
  getMediaLibraryBusinessesBusinessIdAssetsAssetIdHandler,
} from '../routes'

export const mediaLibraryHandler = new Hono()
  .get(
    '/media_library/businesses/:business_id/assets',
    getMediaLibraryBusinessesBusinessIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/media_library/businesses/:business_id/assets',
    postMediaLibraryBusinessesBusinessIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/media_library/businesses/:business_id/assets',
    deleteMediaLibraryBusinessesBusinessIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/media_library/businesses/:business_id/assets',
    patchMediaLibraryBusinessesBusinessIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/media_library/businesses/:business_id/assets/:asset_id',
    getMediaLibraryBusinessesBusinessIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
