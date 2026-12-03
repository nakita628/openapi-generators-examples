import { Elysia, t } from 'elysia'
import { GeometriesModel } from './model'

export const geometries = new Elysia()
  .get('/geometries/geometry', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GeometriesModel.FetchGeometriesQuery,
    headers: GeometriesModel.FetchGeometriesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Geometries API'],
      summary: 'Fetch Geometries',
      description: 'Fetch location GeoJSON',
      operationId: 'FetchGeometries',
    },
  })
  .get('/geometries/regions/intersecting/:latitude/:longitude', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GeometriesModel.FetchAdministrativeRegionsusingLatLngParams,
    headers: GeometriesModel.FetchAdministrativeRegionsusingLatLngHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Geometries API'],
      summary: 'Fetch Administrative Regions using Lat/Lng',
      description:
        'For given latitude and longitude, find intersecting administrative regions. Region polygons are simplified for web mapping.',
      operationId: 'FetchAdministrativeRegionsusingLat/Lng',
    },
  })
