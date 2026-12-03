import { Hono } from 'hono'
import {
  postAssetsAssetIdAssociateHandler,
  getAssetsHandler,
  postAssetsHandler,
  getAssetsAssetIdHandler,
  putAssetsAssetIdHandler,
  deleteAssetsAssetIdHandler,
  getAssetsAssetIdPropertiesPropertyIdHandler,
  putAssetsAssetIdPropertiesPropertyIdHandler,
  postAssetsAssetIdDisassociateHandler,
  getAssetsAssetIdPropertiesHandler,
  getAssetsAssetIdAssetRelationshipsTraversalTypeHandler,
  getAssetsAssetIdHierarchiesHandler,
} from '../routes'

export const assetsHandler = new Hono()
  .post(
    '/assets/:assetId/associate',
    postAssetsAssetIdAssociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets',
    getAssetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets',
    postAssetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId',
    getAssetsAssetIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/:assetId',
    putAssetsAssetIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/assets/:assetId',
    deleteAssetsAssetIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId/properties/:propertyId',
    getAssetsAssetIdPropertiesPropertyIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/assets/:assetId/properties/:propertyId',
    putAssetsAssetIdPropertiesPropertyIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/assets/:assetId/disassociate',
    postAssetsAssetIdDisassociateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId/properties',
    getAssetsAssetIdPropertiesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/assets/:assetId/assetRelationships#traversalType',
    getAssetsAssetIdAssetRelationshipsTraversalTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/assets/:assetId/hierarchies',
    getAssetsAssetIdHierarchiesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
