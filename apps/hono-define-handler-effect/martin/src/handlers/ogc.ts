import { Hono } from 'hono'
import {
  getOgcHandler,
  getOgcApiHandler,
  getOgcCollectionsHandler,
  getOgcCollectionsCollectionIdHandler,
  getOgcCollectionsCollectionIdMapHandler,
  getOgcCollectionsCollectionIdTilesHandler,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdHandler,
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColHandler,
  getOgcConformanceHandler,
  getOgcMapHandler,
  getOgcMapTilesHandler,
  getOgcMapTilesTileMatrixSetIdHandler,
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler,
  getOgcStylesHandler,
  getOgcStylesStyleIdHandler,
  getOgcStylesStyleIdMapHandler,
  getOgcStylesStyleIdMapTilesHandler,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdHandler,
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler,
  getOgcTileMatrixSetsHandler,
  getOgcTileMatrixSetsTileMatrixSetIdHandler,
} from '../routes'

export const ogcHandler = new Hono()
  .get(
    '/ogc',
    getOgcHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/api',
    getOgcApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections',
    getOgcCollectionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections/:collection_id',
    getOgcCollectionsCollectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections/:collection_id/map',
    getOgcCollectionsCollectionIdMapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections/:collection_id/tiles',
    getOgcCollectionsCollectionIdTilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id',
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileColHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ogc/conformance',
    getOgcConformanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/map',
    getOgcMapHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/map/tiles',
    getOgcMapTilesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id',
    getOgcMapTilesTileMatrixSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles',
    getOgcStylesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles/:style_id',
    getOgcStylesStyleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles/:style_id/map',
    getOgcStylesStyleIdMapHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles/:style_id/map/tiles',
    getOgcStylesStyleIdMapTilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id',
    getOgcStylesStyleIdMapTilesTileMatrixSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileColHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ogc/tileMatrixSets',
    getOgcTileMatrixSetsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ogc/tileMatrixSets/:tile_matrix_set_id',
    getOgcTileMatrixSetsTileMatrixSetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
