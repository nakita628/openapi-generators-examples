import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      outputFormat: z
        .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
        .default('json'),
    }),
  ),
  validator(
    'query',
    z.object({
      addressString: z.string().exactOptional(),
      locationDescriptor: z
        .enum([
          'any',
          'accessPoint',
          'frontDoorPoint',
          'parcelPoint',
          'rooftopPoint',
          'routingPoint',
        ])
        .default('any')
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      interpolation: z.enum(['adaptive', 'linear', 'none']).default('adaptive').exactOptional(),
      echo: z.stringbool().default(true).exactOptional(),
      brief: z.stringbool().default(false).exactOptional(),
      autoComplete: z.stringbool().default(false).exactOptional(),
      setBack: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      outputSRS: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(4326),
            z.literal(4269),
            z.literal(3005),
            z.literal(26907),
            z.literal(26908),
            z.literal(26909),
            z.literal(26910),
            z.literal(26911),
          ]),
        )
        .default(4326)
        .exactOptional(),
      minScore: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      matchPrecision: z.string().exactOptional(),
      matchPrecisionNot: z.string().exactOptional(),
      siteName: z.string().exactOptional(),
      unitDesignator: z
        .enum([
          'APT',
          'BLDG',
          'BSMT',
          'FLR',
          'LOBBY',
          'LWR',
          'PAD',
          'PH',
          'REAR',
          'RM',
          'SIDE',
          'SITE',
          'SUITE',
          'TH',
          'UNIT',
          'UPPR',
        ])
        .exactOptional(),
      unitNumber: z.string().exactOptional(),
      unitNumberSuffix: z.string().exactOptional(),
      civicNumber: z.string().exactOptional(),
      civicNumberSuffix: z.string().exactOptional(),
      streetName: z.string().exactOptional(),
      streetType: z.string().exactOptional(),
      streetDirection: z
        .enum(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW'])
        .exactOptional(),
      streetQualifier: z.string().exactOptional(),
      localityName: z.string().exactOptional(),
      provinceCode: z.string().default('BC').exactOptional(),
      localities: z.string().exactOptional(),
      notLocalities: z.string().exactOptional(),
      bbox: z.string().exactOptional(),
      centre: z.string().exactOptional(),
      maxDistance: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      extrapolate: z.stringbool().exactOptional(),
      parcelPoint: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
