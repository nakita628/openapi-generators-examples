import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const occupantsHandler = new Hono()
  .get(
    '/occupants/addresses.:outputFormat',
    describeRoute({
      description:
        'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
      responses: {
        '200': {
          description:
            'A list of matching occupants, sites, and their physical locations. Response document will contain one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#about-query-representation" target="_blank">About Query Representation</a> and one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a> for each matching occupant.',
        },
      },
      summary: 'Geocode an address and identify site occupants',
      tags: ['occupants'],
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
        tags: z.string().exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        interpolation: z.enum(['adaptive', 'linear', 'none']).default('adaptive').exactOptional(),
        echo: z.stringbool().default(false).exactOptional(),
        brief: z.stringbool().default(false).exactOptional(),
        autoComplete: z.stringbool().default(false).exactOptional(),
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        matchPrecision: z.string().default('OCCUPANT').exactOptional(),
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
  .get(
    '/occupants/near.:outputFormat',
    describeRoute({
      description: 'Represents occupants near a given point in order of closest to farthest',
      responses: {
        '200': {
          description:
            'A list of selected occupants that are near a given point in order of closest to farther. Each occupant is returned as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites near to a geographic point',
      tags: ['occupants'],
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
        point: z.string(),
        tags: z.string().exactOptional(),
        maxDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
        brief: z.stringbool().default(false).exactOptional(),
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the closest occupant to a given point',
      responses: {
        '200': {
          description:
            'The nearest occupant in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of the site nearest to a geographic point',
      tags: ['occupants'],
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
        point: z.string(),
        maxDistance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        tags: z.string().exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        brief: z.stringbool().default(false).exactOptional(),
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/within.:outputFormat',
    describeRoute({
      description: 'Represents all occupants within a given area',
      responses: {
        '200': {
          description:
            'A list of selected occupants within the given area. Each occupant is returned in a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites in a geographic area',
      tags: ['occupants'],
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
        bbox: z.string(),
        tags: z.string().exactOptional(),
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(200)
          .exactOptional(),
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
        brief: z.stringbool().default(false).exactOptional(),
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/:occupantID.:outputFormat',
    describeRoute({
      description: 'Represents an individual occupant',
      responses: {
        '200': {
          description:
            'The occupant with the requested occupantID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Get an occupant (of a site) by its unique ID',
      tags: ['occupants'],
    }),
    validator(
      'param',
      z.object({
        occupantID: z.string(),
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
      }),
    ),
    validator(
      'query',
      z.object({
        outputSRS: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        brief: z.stringbool().default(false).exactOptional(),
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
