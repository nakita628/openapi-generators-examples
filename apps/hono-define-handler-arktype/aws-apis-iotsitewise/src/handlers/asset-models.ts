import { Hono } from 'hono'
import {
  getAssetModelsHandler,
  postAssetModelsHandler,
  getAssetModelsAssetModelIdHandler,
  putAssetModelsAssetModelIdHandler,
  deleteAssetModelsAssetModelIdHandler,
  getAssetModelsAssetModelIdPropertiesHandler,
} from '../routes'

export const assetModelsHandler = new Hono()
  .get(
    '/asset-models',
    getAssetModelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/asset-models',
    postAssetModelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset-models/:assetModelId',
    getAssetModelsAssetModelIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/asset-models/:assetModelId',
    putAssetModelsAssetModelIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/asset-models/:assetModelId',
    deleteAssetModelsAssetModelIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/asset-models/:assetModelId/properties',
    getAssetModelsAssetModelIdPropertiesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
