import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const addressesOutputFormatHandler = new Hono().get(
  '/addresses.:outputFormat',
  describeRoute({
    description:
      'Represents the set of geocoded and standardized sites and intersections whose address best matches a given query address.',
    responses: {
      '200': {
        description:
          'A list of matching sites or intersections and their physical locations. See <a href=\'https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#resource-representations-in-http-responses\' target="_blank">addresses response</a>',
      },
    },
    summary: 'Geocode an address',
    tags: ['sites', 'intersections'],
  }),
  validator(
    'param',
    type({ outputFormat: "'json' | 'geojson' | 'xhtml' | 'kml' | 'gml' | 'csv' | 'shpz'" }),
  ),
  validator(
    'query',
    type({
      'addressString?': 'string',
      'locationDescriptor?':
        "'any' | 'accessPoint' | 'frontDoorPoint' | 'parcelPoint' | 'rooftopPoint' | 'routingPoint'",
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'interpolation?': "'adaptive' | 'linear' | 'none'",
      'echo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'brief?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'autoComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'setBack?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'outputSRS?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('4326 | 4269 | 3005 | 26907 | 26908 | 26909 | 26910 | 26911'),
      'minScore?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'maxDistance?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'extrapolate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'parcelPoint?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
