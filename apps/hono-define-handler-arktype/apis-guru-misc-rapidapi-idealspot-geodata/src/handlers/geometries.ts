import { Hono } from 'hono'
import {
  getGeometriesGeometryHandler,
  getGeometriesRegionsIntersectingLatitudeLongitudeHandler,
} from '../routes'

export const geometriesHandler = new Hono()
  .get(
    '/geometries/geometry',
    getGeometriesGeometryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/geometries/regions/intersecting/:latitude/:longitude',
    getGeometriesRegionsIntersectingLatitudeLongitudeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
