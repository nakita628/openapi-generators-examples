import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sitesRouter = t.router({
  getSitesNearOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'maxDistance?': 'number.integer',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'setBack?': 'number.integer',
        'brief?': 'boolean',
        'excludeUnits?': 'boolean',
        'onlyCivic?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesNearestOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'maxDistance?': 'number.integer',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'setBack?': 'number.integer',
        'brief?': 'boolean',
        'excludeUnits?': 'boolean',
        'onlyCivic?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesWithinOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        bbox: 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'setBack?': 'number.integer',
        'brief?': 'boolean',
        'excludeUnits?': 'boolean',
        'onlyCivic?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDOutputFormat: t.procedure
    .input(
      type({
        siteID: 'string',
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'brief?': 'boolean',
        'setBack?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSitesSiteIDSubsitesOutputFormat: t.procedure
    .input(
      type({
        siteID: 'string',
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'brief?': 'boolean',
        'setBack?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
