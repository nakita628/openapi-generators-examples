import { Elysia } from 'elysia'
import {
  FirstDerivativeElevationGridSchema,
  RowSchema,
  SecondDerivativeElevationGridSchema,
  TerrainTileSchema,
  TileCoordinatesSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    FirstDerivativeElevationGrid: FirstDerivativeElevationGridSchema,
    Row: RowSchema,
    SecondDerivativeElevationGrid: SecondDerivativeElevationGridSchema,
    TerrainTile: TerrainTileSchema,
    TileCoordinates: TileCoordinatesSchema,
  })
  .get('/v1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.vectortileTerraintilesGetParams,
    query: V1Model.vectortileTerraintilesGetQuery,
    response: { 200: 'TerrainTile' },
    detail: {
      tags: ['terraintiles'],
      description: 'Gets a terrain tile by its tile resource name.',
      operationId: 'vectortile.terraintiles.get',
    },
  })
