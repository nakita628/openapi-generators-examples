import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const geomarksRouter = t.router({
  postGeomarksCopy: t.procedure
    .input(
      type({
        geomarkUrl: 'string',
        'resultFormat?':
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'allowOverlap?': 'false | true',
        'callback?': 'string',
        'redirectUrl?': 'string',
        'failureRedirectUrl?': 'string',
        'bufferMetres?': 'number.integer',
        'bufferJoin?': "'ROUND' | 'MITRE' | 'BEVEL'",
        'bufferCap?': "'ROUND' | 'SQUARE' | 'FLAT'",
        'bufferMitreLimit?': 'number.integer',
        'bufferSegments?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeomarksNew: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGeomarksGeomarkIdFileFormatExtension: t.procedure
    .input(
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'srid?': '4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdBoundingBoxFileFormatExtension: t.procedure
    .input(
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'srid?': '4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdFeatureFileFormatExtension: t.procedure
    .input(
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'srid?': '4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPartsFileFormatExtension: t.procedure
    .input(
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'srid?': '4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeomarksGeomarkIdPointFileFormatExtension: t.procedure
    .input(
      type({
        geomarkId: 'string',
        fileFormatExtension:
          "'json' | 'xml' | 'kml' | 'kmz' | 'shp' | 'shpz' | 'geojson' | 'gml' | 'gpkg' | 'wkt'",
        'srid?': '4326 | 3005 | 3857 | 26907 | 26908 | 26909 | 26910 | 26911',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
