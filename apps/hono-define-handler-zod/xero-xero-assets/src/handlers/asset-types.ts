import { Hono } from 'hono'
import { getAssetTypesHandler, postAssetTypesHandler } from '../routes'

export const assetTypesHandler = new Hono()
  .get(
    '/AssetTypes',
    getAssetTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/AssetTypes',
    postAssetTypesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
