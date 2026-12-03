import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const mapHandler = new Hono()
  .get(
    '/map/:versionNumber/copyrights.:format',
    describeRoute({
      description:
        'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for the whole world.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '304': { description: '<b>Not Modified</b>' },
        '400': {
          description:
            '<b>Malformed request</b>: malformed syntax. Possible causes include:\n  - requested syntax is not available',
        },
        '403': { description: '<b>Forbidden</b>: Supplied API key is not valid for this request' },
        '410': { description: '<b>Gone</b>: Request for unsupported format' },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom Copyrights\nAPI service',
        },
      },
      summary: 'Copyrights whole world',
      tags: ['Copyrights'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
      }),
    ),
    validator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/caption.:format',
    describeRoute({
      description: 'This API returns copyright captions for the map service.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '304': { description: '<b>Not Modified</b>' },
        '400': {
          description:
            '<b>Malformed request</b>: malformed syntax. Possible causes include:\n  - requested syntax is not available',
        },
        '403': { description: '<b>Forbidden</b>: Supplied API key is not valid for this request' },
        '410': { description: '<b>Gone</b>: Request for unsupported format' },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom Copyrights\nAPI service',
        },
      },
      summary: 'Captions',
      tags: ['Copyrights'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
      }),
    ),
    validator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:minLon/:minLat/:maxLon/:maxLat.:format',
    describeRoute({
      description:
        'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for a specific bounding box.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '304': { description: '<b>Not Modified</b>' },
        '400': {
          description:
            '<b>Malformed request</b>: malformed syntax. Possible causes include:\n  - requested syntax is not available',
        },
        '401': {
          description:
            '<b>Bad request</b>: Parameters out of range. Possible causes include:\n  - minLon n is out of range [-180,180]: the requested minimum longitude coordinate is out of possible range\n  - minLat n is out of range [-90,90]: the requested minimum latitude coordinate is out of possible range\n  - maxLon n is out of range [-180,180]: the requested maximum longitude coordinate is out of possible range\n  - maxLat n is out of range [-90,90]: the requested minimum latitude coordinate is out of possible range',
        },
        '403': { description: '<b>Forbidden</b>: Supplied API key is not valid for this request' },
        '410': { description: '<b>Gone</b>: Request for unsupported format' },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom Copyrights\nAPI service',
        },
      },
      summary: 'Copyrights bounding box',
      tags: ['Copyrights'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        minLon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        minLat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        maxLon: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        maxLat: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/copyrights/:zoom/:X/:Y.:format',
    describeRoute({
      description:
        'The Copyrights API returns copyright information for\nthe Maps API Raster Tile Service in JSON, JSONP, or XML format.\nThis call returns copyright information for the a specific map tile.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '304': { description: '<b>Not Modified</b>' },
        '400': {
          description:
            '<b>Malformed request</b>: malformed syntax. Possible causes include:\n  - requested syntax is not available',
        },
        '401': {
          description:
            '<b>Bad request</b>: Parameters out of range. Possible causes include:\n  - zoom n is out of range 0 <= zoom < 19: the requested zoom level is out of the possible range\n  - x n is out of range [0,m]: the requested x coordinate is out of the possible range (the value of m will vary depending on zoom level)\n  - y n is out of range [0,m]: the requested y coordinate is out of the possible range (the value of m will vary depending on zoom level)',
        },
        '403': { description: '<b>Forbidden</b>: Supplied API key is not valid for this request' },
        '410': { description: '<b>Gone</b>: Request for unsupported format' },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom Copyrights\nAPI service',
        },
      },
      summary: 'Copyrights tile',
      tags: ['Copyrights'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        format: z.enum(['json', 'jsonp', 'xml']).default('xml'),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
            z.literal(15),
            z.literal(16),
            z.literal(17),
            z.literal(18),
          ]),
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator('query', z.object({ callback: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/staticimage',
    describeRoute({
      description:
        'The Static Image service renders a rectangular raster image\nin the style, size, and zoom level specified. The image can be requested\nusing either a center point plus width and height or a bounding box.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '400': {
          description:
            '<b>Bad Request</b>: Received by the interface, but there is an error\nin the request, such as:\n  - one or more of the required parameters is missing\n  - unsupported or unrecognized parameter value\n  - two or more mutually exclusive parameters are used in the same query (e.g. mixing center/width/height and bbox.)\n  - minimum latitude is greater than maximum latitude in a bbox call\n  - layer containing alpha channel is requested in format not supporting the alpha channel\nThis code is returned if the required parameters of the request were\nmalformed. A detailed exception explanation is returned in a\nresponse in form of Service Exception Report.',
        },
        '403': {
          description:
            '<b>Forbidden</b>:\n  - supplied API key is not valid for the request\n  - the requested view is not available in the country where the request was sent from',
        },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the Static Map\nService.',
        },
        '503': { description: '<b>Service currently unavailable.</b>' },
      },
      summary: 'Static Image',
      tags: ['Raster'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        layer: z.enum(['basic', 'hybrid', 'labels']).default('basic').exactOptional(),
        style: z.enum(['main', 'night']).default('main').exactOptional(),
        format: z.enum(['png', 'jpg', 'jpeg']).default('png').exactOptional(),
        zoom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([
              z.literal(0),
              z.literal(1),
              z.literal(2),
              z.literal(3),
              z.literal(4),
              z.literal(5),
              z.literal(6),
              z.literal(7),
              z.literal(8),
              z.literal(9),
              z.literal(10),
              z.literal(11),
              z.literal(12),
              z.literal(13),
              z.literal(14),
              z.literal(15),
              z.literal(16),
              z.literal(17),
              z.literal(18),
              z.literal(19),
              z.literal(20),
              z.literal(21),
              z.literal(22),
            ]),
          )
          .default(12)
          .exactOptional(),
        center: z
          .string()
          .regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/)
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(8192),
          )
          .default(512)
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(8192),
          )
          .default(512)
          .exactOptional(),
        bbox: z
          .string()
          .regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.pbf',
    describeRoute({
      description:
        'The Maps API Vector Service delivers vector tiles, which are representations of square sections of map data.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '400': {
          description:
            '<b>Bad request</b>: Usually the result of malformed syntax:\n  - the given combination of layer, style, and query parameters is not supported\n  - zoom n is out of range 0 <= zoom <= 22: the requested zoom level is out of the possible range\n  - x n is out of range [0,m]: the requested x coordinate is out of the possible range (the value of m will vary depending on zoom level)\n  - y n is out of range [0,m]: the requested y coordinate is out of the possible range (the value of m will vary depending on zoom level)\n  - the requested view is not supported',
        },
        '403': {
          description:
            '<b>Forbidden</b>: \n  - the supplied API key is not valid for this request\n  - the requested view is not available in your country',
        },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom\nMaps API Vector Tile service',
        },
        '503': { description: '<b>Service currently unavailable</b>.' },
      },
      summary: 'Tile',
      tags: ['Vector'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.literal('main'),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
            z.literal(15),
            z.literal(16),
            z.literal(17),
            z.literal(18),
            z.literal(19),
            z.literal(20),
            z.literal(21),
            z.literal(22),
          ]),
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        view: z.enum(['Unified', 'IL', 'IN']).exactOptional(),
        language: z.string().default('NGT').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/tile/:layer/:style/:zoom/:X/:Y.:format',
    describeRoute({
      description:
        'The Maps API Raster Service delivers raster tiles, which are representations of square sections of map data.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '302': { description: '<b>Found</b>: URL redirection' },
        '400': {
          description:
            '<b>Bad request</b>: Usually the result of malformed syntax:\n  - the given combination of layer, style, and query parameters is not supported\n  - zoom n is out of range 0 <= zoom < 19: the requested zoom level is out of the possible range\n  - x n is out of range [0,m]: the requested x coordinate is out of the possible range (the value of m will vary depending on zoom level)\n  - y n is out of range [0,m]: the requested y coordinate is out of the possible range (the value of m will vary depending on zoom level)\n  - the requested view is not supported',
        },
        '403': {
          description:
            '<b>Forbidden</b>:\n  - the supplied API key is not valid for this request\n  - the requested view is not available in the country where the request was sent from',
        },
        '410': { description: '<b>Gone</b>: Request for unsupported format' },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom\nMaps API Raster Tile service',
        },
      },
      summary: 'Tile',
      tags: ['Raster'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        layer: z.enum(['basic', 'hybrid', 'labels']),
        style: z.enum(['main', 'night']),
        zoom: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
            z.literal(14),
            z.literal(15),
            z.literal(16),
            z.literal(17),
            z.literal(18),
            z.literal(19),
            z.literal(20),
            z.literal(21),
            z.literal(22),
          ]),
        ),
        X: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['jpg', 'png']),
      }),
    ),
    validator(
      'query',
      z.object({
        tileSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(256), z.literal(512)]),
          )
          .default(256)
          .exactOptional(),
        view: z.enum(['Unified', 'IN']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms/',
    describeRoute({
      description:
        'The GetMap call implements the Web Map Service 1.1.1 standard\nto access TomTom raster map tiles. This service is described\nin the response to the GetCapabilities API call.',
      operationId: 'GetMap',
      responses: {
        '200': { description: '<b>OK</b>' },
        '202': {
          description:
            '<b>Accepted</b>: Received by the interface, but there is a WMS exception in\nprocessing it. Possible causes include:\n  - one or more required parameters is missing\n  - unsupported or unrecognized parameter value\n  - malformed bounding box requested\n  - invalid map dimensions requested\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThis code is returned if the parameters of the request were malformed.\nThe response includes a detailed explanation in the Service Exception Report.',
        },
        '401': {
          description: '<b>Unauthorized</b>: Supplied API key is not valid for the request',
        },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom WMS\nservice',
        },
      },
      summary: 'GetMap',
      tags: ['WMS / WMTS'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        request: z.literal('GetMap'),
        srs: z.enum(['EPSG:3857', 'EPSG:4326']),
        bbox: z.string().regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/),
        width: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        height: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        format: z.enum(['image/jpeg', 'image/png']),
        layers: z.literal('basic'),
        styles: z.literal('').exactOptional(),
        service: z.literal('WMS').exactOptional(),
        version: z.literal('1.1.1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wms//',
    describeRoute({
      description:
        "The GetCapabilities call is part of TomTom's implementation of version 1.1.1\nthe Web Map Service (WMS). It provides descriptions of the other calls\nthat are available in the implementation.",
      operationId: 'GetCapabilities',
      responses: {
        '200': { description: '<b>OK</b>' },
        '202': {
          description:
            '<b>Accepted</b>: Received by the interface, but there is a WMS exception in\nprocessing it. Possible causes include:\n  - one or more required parameters is missing\n  - unsupported or unrecognized parameter value\n  - malformed bounding box requested\n  - invalid map dimensions requested\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThis code is returned if the parameters of the request were malformed.\nThe response includes a detailed explanation in the Service Exception Report.',
        },
        '401': {
          description: '<b>Unauthorized</b>: Supplied API key is not valid for the request',
        },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom WMS\nservice',
        },
      },
      summary: 'GetCapabilities',
      tags: ['WMS / WMTS'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        service: z.literal('WMS'),
        request: z.literal('GetCapabilities'),
        version: z.literal('1.1.1').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/map/:versionNumber/wmts/:key/:wmtsVersion/WMTSCapabilities.xml',
    describeRoute({
      description:
        'The WMTS GetCapabilities call implements version 1.0.0 of\nthe <a href="http://www.opengeospatial.org/standards/wmts">Web Map Tile Service</a>\n(WMTS) standard. It returns metadata that allows compatible calling systems to construct\ncalls to TomTom\'s raster map tile service. See the\n<a href="/maps-api/maps-api-documentation-raster/wmts">documentation</a>\nfor more information on WMTS.',
      responses: {
        '200': { description: '<b>OK</b>' },
        '400': { description: '<b>Bad request</b>: Probably malformed syntax' },
        '401': {
          description: '<b>Unauthorized</b>: Supplied API key is not valid for this request',
        },
        '500': {
          description:
            '<b>Internal Server Error</b>: There is a problem with the TomTom WMTS service',
        },
      },
      security: [],
      summary: 'WMTS',
      tags: ['WMS / WMTS'],
    }),
    validator(
      'param',
      z.object({
        versionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.literal(1),
        ),
        key: z.string(),
        wmtsVersion: z.literal('1.0.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
