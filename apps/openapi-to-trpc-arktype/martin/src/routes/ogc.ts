import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionSchema,
  CollectionsSchema,
  ConformanceSchema,
  LandingPageSchema,
  StylesSchema,
  TileMatrixSetSchema,
  TileMatrixSetsSchema,
  TileSetSchema,
  TileSetsSchema,
} from '../components'

const t = initTRPC.create()

export const ogcRouter = t.router({
  getOgc: t.procedure.output(LandingPageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollections: t.procedure.output(CollectionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcCollectionsCollectionId: t.procedure
    .input(type({ collection_id: 'string' }))
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdMap: t.procedure
    .input(
      type({
        collection_id: 'string',
        'width?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'height?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'bbox?': 'string | null',
        'bbox-crs?': 'string | null',
        'center?': 'string | null',
        'center-crs?': 'string | null',
        'scale-denominator?': 'number | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTiles: t.procedure
    .input(type({ collection_id: 'string' }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetId: t.procedure
    .input(type({ collection_id: 'string', tile_matrix_set_id: 'string' }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcCollectionsCollectionIdTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      type({
        collection_id: 'string',
        tile_matrix_set_id: 'string',
        tile_matrix:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_row:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_col:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcConformance: t.procedure.output(ConformanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMap: t.procedure
    .input(
      type({
        'width?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'height?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'bbox?': 'string | null',
        'bbox-crs?': 'string | null',
        'center?': 'string | null',
        'center-crs?': 'string | null',
        'scale-denominator?': 'number | null',
        'collections?': 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTiles: t.procedure.output(TileSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcMapTilesTileMatrixSetId: t.procedure
    .input(type({ tile_matrix_set_id: 'string' }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      type({
        tile_matrix_set_id: 'string',
        tile_matrix:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_row:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_col:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStyles: t.procedure.output(StylesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleId: t.procedure.input(type({ style_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcStylesStyleIdMap: t.procedure
    .input(
      type({
        style_id: 'string',
        'width?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'height?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 | null',
        'bbox?': 'string | null',
        'bbox-crs?': 'string | null',
        'center?': 'string | null',
        'center-crs?': 'string | null',
        'scale-denominator?': 'number | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTiles: t.procedure
    .input(type({ style_id: 'string' }))
    .output(TileSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetId: t.procedure
    .input(type({ style_id: 'string', tile_matrix_set_id: 'string' }))
    .output(TileSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcStylesStyleIdMapTilesTileMatrixSetIdTileMatrixTileRowTileCol: t.procedure
    .input(
      type({
        style_id: 'string',
        tile_matrix_set_id: 'string',
        tile_matrix:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_row:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        tile_col:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOgcTileMatrixSets: t.procedure.output(TileMatrixSetsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOgcTileMatrixSetsTileMatrixSetId: t.procedure
    .input(type({ tile_matrix_set_id: 'string' }))
    .output(TileMatrixSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
