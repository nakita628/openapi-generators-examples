import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const addressesOutputFormatRouter = t.router({
  getAddressesOutputFormat: t.procedure
    .input(
      type({
        outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'",
        'addressString?': 'string',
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
})
