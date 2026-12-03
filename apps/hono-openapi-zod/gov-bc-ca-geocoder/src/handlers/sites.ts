import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const sitesHandler = new Hono()
  .get(
    '/sites/near.:outputFormat',
    describeRoute({
      description: 'Represents sites near a given point in the order of closest to farthest',
      responses: {
        '200': {
          description:
            'A list of selected sites that are near a given point in order of closest to farther. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
        },
      },
      summary: 'Find sites near to a geographic point',
      tags: ['sites'],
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
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        brief: z.stringbool().default(false).exactOptional(),
        excludeUnits: z.stringbool().default(false).exactOptional(),
        onlyCivic: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the site nearest a given point',
      responses: {
        '200': {
          description:
            'The nearest site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
        },
      },
      summary: 'Find the site nearest to a geographic point',
      tags: ['sites'],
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
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        brief: z.stringbool().default(false).exactOptional(),
        excludeUnits: z.stringbool().default(false).exactOptional(),
        onlyCivic: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/within.:outputFormat',
    describeRoute({
      description: 'Represents sites within a given area',
      responses: {
        '200': {
          description:
            'A list of selected sites within a given area. Each site in the response document is structured as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
        },
      },
      summary: 'Find sites in a geographic area',
      tags: ['sites'],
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
        setBack: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        brief: z.stringbool().default(false).exactOptional(),
        excludeUnits: z.stringbool().default(false).exactOptional(),
        onlyCivic: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sites/:siteID.:outputFormat',
    describeRoute({
      description: 'Represents an individual site',
      responses: {
        '200': {
          description:
            'The site with the requested siteID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
        },
      },
      summary: 'Get a site by its unique ID',
      tags: ['sites'],
    }),
    validator(
      'param',
      z.object({
        siteID: z.string(),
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
  .get(
    '/sites/:siteID/subsites.:outputFormat',
    describeRoute({
      description: 'Represents all subsites of a given site',
      responses: {
        '200': {
          description:
            'Returns all subsites of a given site in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a>',
        },
      },
      summary: 'Represents all subsites of a given site',
      tags: ['sites'],
    }),
    validator(
      'param',
      z.object({
        siteID: z.string(),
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
