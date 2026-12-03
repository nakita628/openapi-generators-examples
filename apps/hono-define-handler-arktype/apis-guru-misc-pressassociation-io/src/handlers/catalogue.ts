import { Hono } from 'hono'
import {
  getCatalogueHandler,
  getCatalogueCatalogueIdHandler,
  getCatalogueCatalogueIdAssetHandler,
  getCatalogueCatalogueIdAssetAssetIdHandler,
} from '../routes'

export const catalogueHandler = new Hono()
  .get(
    '/catalogue',
    getCatalogueHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogue/:catalogueId',
    getCatalogueCatalogueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogue/:catalogueId/asset',
    getCatalogueCatalogueIdAssetHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/catalogue/:catalogueId/asset/:assetId',
    getCatalogueCatalogueIdAssetAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
