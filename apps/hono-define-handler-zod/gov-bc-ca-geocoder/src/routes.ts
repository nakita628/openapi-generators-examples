import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAddressesOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    addressString: z.string().exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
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
})

export const getIntersectionsNearOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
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
      .default(4326),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    minDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .exactOptional(),
    maxDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getIntersectionsNearestOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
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
    minDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .exactOptional(),
    maxDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getIntersectionsWithinOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    bbox: z.string(),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    minDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(2)
      .exactOptional(),
    maxDegree: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(100)
      .exactOptional(),
  }),
})

export const getIntersectionsIntersectionIDOutputFormatHandler = defineHandler({
  param: z.object({
    intersectionID: z.string(),
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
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
  }),
})

export const getOccupantsAddressesOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    addressString: z.string().exactOptional(),
    tags: z.string().exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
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
    echo: z.stringbool().default(false).exactOptional(),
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
})

export const getOccupantsNearOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    tags: z.string().exactOptional(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getOccupantsNearestOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tags: z.string().exactOptional(),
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
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getOccupantsWithinOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    bbox: z.string(),
    tags: z.string().exactOptional(),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getOccupantsOccupantIDOutputFormatHandler = defineHandler({
  param: z.object({
    occupantID: z.string(),
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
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
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getParcelsPidsSiteIDOutputFormatHandler = defineHandler({
  param: z.object({
    siteID: z.string(),
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
})

export const getSitesNearOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    excludeUnits: z.stringbool().default(false).exactOptional(),
    onlyCivic: z.stringbool().default(false).exactOptional(),
  }),
})

export const getSitesNearestOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    point: z.string(),
    maxDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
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
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    excludeUnits: z.stringbool().default(false).exactOptional(),
    onlyCivic: z.stringbool().default(false).exactOptional(),
  }),
})

export const getSitesWithinOutputFormatHandler = defineHandler({
  param: z.object({
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
    bbox: z.string(),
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
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    excludeUnits: z.stringbool().default(false).exactOptional(),
    onlyCivic: z.stringbool().default(false).exactOptional(),
  }),
})

export const getSitesSiteIDOutputFormatHandler = defineHandler({
  param: z.object({
    siteID: z.string(),
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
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
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getSitesSiteIDSubsitesOutputFormatHandler = defineHandler({
  param: z.object({
    siteID: z.string(),
    outputFormat: z.enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).default('json'),
  }),
  query: z.object({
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
    locationDescriptor: z
      .enum(['any', 'accessPoint', 'frontDoorPoint', 'parcelPoint', 'rooftopPoint', 'routingPoint'])
      .default('any')
      .exactOptional(),
    brief: z.stringbool().default(false).exactOptional(),
    setBack: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})
