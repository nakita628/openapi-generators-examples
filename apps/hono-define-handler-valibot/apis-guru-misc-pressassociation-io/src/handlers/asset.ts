import { Hono } from 'hono'
import {
  getAssetHandler,
  getAssetAssetIdHandler,
  getAssetAssetIdContributorHandler,
} from '../routes'

export const assetHandler = new Hono()
  .get(
    '/asset',
    getAssetHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset/:assetId',
    getAssetAssetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset/:assetId/contributor',
    getAssetAssetIdContributorHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
