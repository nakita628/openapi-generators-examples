import { Elysia, t } from 'elysia'
import {
  CollectionSchema,
  CollectionsSchema,
  ConformanceSchema,
  DataTypeSchema,
  ExtentSchema,
  LandingPageSchema,
  LayerSchema,
  LinkSchema,
  SpatialExtentSchema,
  StyleDescriptionSchema,
  StylesSchema,
  TileMatrixSchema,
  TileMatrixLimitsSchema,
  TileMatrixSetSchema,
  TileMatrixSetItemSchema,
  TileMatrixSetsSchema,
  TileSetSchema,
  TileSetItemSchema,
  TileSetsSchema,
} from '../../components/schemas'
import { OgcModel } from './model'

export const ogc = new Elysia()
  .model({
    Collection: CollectionSchema,
    Collections: CollectionsSchema,
    Conformance: ConformanceSchema,
    DataType: DataTypeSchema,
    Extent: ExtentSchema,
    LandingPage: LandingPageSchema,
    Layer: LayerSchema,
    Link: LinkSchema,
    SpatialExtent: SpatialExtentSchema,
    StyleDescription: StyleDescriptionSchema,
    Styles: StylesSchema,
    TileMatrix: TileMatrixSchema,
    TileMatrixLimits: TileMatrixLimitsSchema,
    TileMatrixSet: TileMatrixSetSchema,
    TileMatrixSetItem: TileMatrixSetItemSchema,
    TileMatrixSets: TileMatrixSetsSchema,
    TileSet: TileSetSchema,
    TileSetItem: TileSetItemSchema,
    TileSets: TileSetsSchema,
  })
  .get('/ogc', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LandingPage' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The OGC API landing page, at `/ogc` and `/ogc/`.',
      operationId: 'getLandingPage',
    },
  })
  .get('/ogc/api', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary:
        "The OGC API part of Martin's `OpenAPI` 3.1 definition, as JSON or, for clients preferring HTML, as a page showing it.",
      operationId: 'getAPI',
    },
  })
  .get('/ogc/collections', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Collections' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'Every tile source on a tile matrix set with an OGC definition, as a collection.',
      operationId: 'getCollectionsList',
    },
  })
  .get('/ogc/collections/:collection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.getCollectionParams,
    response: { 200: 'Collection', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'One collection.',
      operationId: 'getCollection',
    },
  })
  .get('/ogc/collections/:collection_id/map', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcCollectionGetMapParams,
    query: OgcModel.ogcCollectionGetMapQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'A raster collection rendered as a map.',
      operationId: 'ogc.collection.getMap',
    },
  })
  .get('/ogc/collections/:collection_id/tiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcCollectionVectorGetTileSetsListParams,
    response: { 200: 'TileSets', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The tilesets of one collection, one per tile matrix set it is served on.',
      operationId: 'ogc.collection.vector.getTileSetsList',
    },
  })
  .get('/ogc/collections/:collection_id/tiles/:tile_matrix_set_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcCollectionVectorGetTileSetParams,
    response: { 200: 'TileSet', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The metadata of one tileset, with the template of its tile URLs.',
      operationId: 'ogc.collection.vector.getTileSet',
    },
  })
  .get(
    '/ogc/collections/:collection_id/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OgcModel.ogcCollectionVectorGetTileParams,
      response: { 200: t.Void(), 204: t.Void(), 304: t.Void(), 404: t.Void(), 406: t.Void() },
      detail: {
        tags: ['crate::srv::ogcapi'],
        summary:
          'One tile of a collection, answered as the `/{source_ids}/{z}/{x}/{y}` route answers it.',
        operationId: 'ogc.collection.vector.getTile',
      },
    },
  )
  .get('/ogc/conformance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Conformance' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The conformance classes the OGC API implements.',
      operationId: 'getConformance',
    },
  })
  .get('/ogc/map', ({ query }) => { throw new Error('Not implemented') }, {
    query: OgcModel.ogcDatasetGetMapQuery,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary:
        'The collections of the dataset drawn as one map, in the order `collections` names them.',
      operationId: 'ogc.dataset.getMap',
    },
  })
  .get('/ogc/map/tiles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TileSets' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tilesets of all collections drawn together.',
      operationId: 'ogc.dataset.map.getTileSetsList',
    },
  })
  .get('/ogc/map/tiles/:tile_matrix_set_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetMapGetTileSetParams,
    response: { 200: 'TileSet', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tileset of all collections drawn together, on `WebMercatorQuad`.',
      operationId: 'ogc.dataset.map.getTileSet',
    },
  })
  .get('/ogc/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetMapGetTileParams,
    response: { 200: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'A map tile of all collections drawn together.',
      operationId: 'ogc.dataset.map.getTile',
    },
  })
  .get('/ogc/styles', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Styles' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'Every style Martin serves.',
      operationId: 'ogc.dataset.getStyles',
    },
  })
  .get('/ogc/styles/:style_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetGetStyleParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['crate::srv'],
      description: 'Alias of `/style/{style_id}`, as OGC API - Styles.',
      operationId: 'ogc.dataset.getStyle',
    },
  })
  .get('/ogc/styles/:style_id/map', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetStyleGetMapParams,
    query: OgcModel.ogcDatasetStyleGetMapQuery,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'A style rendered as a map.',
      operationId: 'ogc.dataset.style.getMap',
    },
  })
  .get('/ogc/styles/:style_id/map/tiles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetStyleMapGetTileSetsListParams,
    response: { 200: 'TileSets', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tilesets of a style.',
      operationId: 'ogc.dataset.style.map.getTileSetsList',
    },
  })
  .get('/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.ogcDatasetStyleMapGetTileSetParams,
    response: { 200: 'TileSet', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The map tileset of a style on `WebMercatorQuad`.',
      operationId: 'ogc.dataset.style.map.getTileSet',
    },
  })
  .get(
    '/ogc/styles/:style_id/map/tiles/:tile_matrix_set_id/:tile_matrix/:tile_row/:tile_col',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: OgcModel.ogcDatasetStyleMapGetTileParams,
      response: { 200: t.Void(), 404: t.Void(), 406: t.Void() },
      detail: {
        tags: ['crate::srv::ogcapi'],
        summary: 'A map tile of a style.',
        operationId: 'ogc.dataset.style.map.getTile',
      },
    },
  )
  .get('/ogc/tileMatrixSets', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TileMatrixSets' },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The tile matrix sets of the served sources.',
      operationId: 'getTileMatrixSetsList',
    },
  })
  .get('/ogc/tileMatrixSets/:tile_matrix_set_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OgcModel.getTileMatrixSetParams,
    response: { 200: 'TileMatrixSet', 404: t.Void() },
    detail: {
      tags: ['crate::srv::ogcapi'],
      summary: 'The definition of one tile matrix set.',
      operationId: 'getTileMatrixSet',
    },
  })
