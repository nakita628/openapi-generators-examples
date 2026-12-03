import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const occupantsRouter = t.router({
  getOccupantsAddressesOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        'addressString?': 'string',
        'tags?': 'string',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'maxResults?': 'number.integer',
        'interpolation?': "'adaptive' | 'linear' | 'none'",
        'echo?': 'boolean',
        'brief?': 'boolean',
        'autoComplete?': 'boolean',
        'setBack?': 'number.integer',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'minScore?': 'number.integer',
        'matchPrecision?': 'string',
        'matchPrecisionNot?': 'string',
        'siteName?': 'string',
        'unitDesignator?':
          "'APT' | 'BLDG' | 'BSMT' | 'FLR' | 'LOBBY' | 'LWR' | 'PAD' | 'PH' | 'REAR' | 'RM' | 'SIDE' | 'SITE' | 'SUITE' | 'TH' | 'UNIT' | 'UPPR'",
        'unitNumber?': 'string',
        'unitNumberSuffix?': 'string',
        'civicNumber?': 'string',
        'civicNumberSuffix?': 'string',
        'streetName?': 'string',
        'streetType?': 'string',
        'streetDirection?': "'N' | 'S' | 'E' | 'W' | 'O' | 'NE' | 'NO' | 'NW' | 'SE' | 'SO' | 'SW'",
        'streetQualifier?': 'string',
        'localityName?': 'string',
        'provinceCode?': 'string',
        'localities?': 'string',
        'notLocalities?': 'string',
        'bbox?': 'string',
        'centre?': 'string',
        'maxDistance?': 'number',
        'extrapolate?': 'boolean',
        'parcelPoint?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsNearOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'tags?': 'string',
        'maxDistance?': 'number.integer',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'brief?': 'boolean',
        'setBack?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsNearestOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        point: 'string',
        'maxDistance?': 'number.integer',
        'tags?': 'string',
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
  getOccupantsWithinOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        bbox: 'string',
        'tags?': 'string',
        'outputSRS?': '4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911',
        'maxResults?': 'number.integer',
        'locationDescriptor?':
          "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
        'brief?': 'boolean',
        'setBack?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOccupantsOccupantIDOutputFormat: t.procedure
    .input(
      type({
        occupantID: 'string',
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
