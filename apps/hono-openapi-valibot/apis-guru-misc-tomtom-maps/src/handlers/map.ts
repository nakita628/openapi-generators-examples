import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
      }),
    ),
    validator('query', v.partial(v.object({ callback: v.string() }))),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
      }),
    ),
    validator('query', v.partial(v.object({ callback: v.string() }))),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        minLon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        minLat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        maxLon: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        maxLat: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ callback: v.string() }))),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        format: v.optional(v.picklist(['json', 'jsonp', 'xml']), 'xml'),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ callback: v.string() }))),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        layer: v.optional(v.picklist(['basic', 'hybrid', 'labels']), 'basic'),
        style: v.optional(v.picklist(['main', 'night']), 'main'),
        format: v.optional(v.picklist(['png', 'jpg', 'jpeg']), 'png'),
        zoom: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
                ],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
                v.literal(16),
                v.literal(17),
                v.literal(18),
                v.literal(19),
                v.literal(20),
                v.literal(21),
                v.literal(22),
              ]),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        center: v.optional(v.pipe(v.string(), v.regex(/^-*\d+\.*\d*, *-*\d+\.*\d*$/))),
        width: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(8192),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        height: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 8192 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(8192),
            ),
            '512',
          ),
          v.metadata({ default: 512 }),
        ),
        bbox: v.optional(v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/))),
        view: v.optional(v.picklist(['Unified', 'IN'])),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.literal('main'),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            ],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
            v.literal(19),
            v.literal(20),
            v.literal(21),
            v.literal(22),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        view: v.optional(v.picklist(['Unified', 'IL', 'IN'])),
        language: v.optional(v.string(), 'NGT'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        layer: v.picklist(['basic', 'hybrid', 'labels']),
        style: v.picklist(['main', 'night']),
        zoom: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
            ],
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
            v.literal(14),
            v.literal(15),
            v.literal(16),
            v.literal(17),
            v.literal(18),
            v.literal(19),
            v.literal(20),
            v.literal(21),
            v.literal(22),
          ]),
        ),
        X: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        Y: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['jpg', 'png']),
      }),
    ),
    validator(
      'query',
      v.object({
        tileSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [256, 512] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(256), v.literal(512)]),
            ),
            '256',
          ),
          v.metadata({ default: 256 }),
        ),
        view: v.optional(v.picklist(['Unified', 'IN'])),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        request: v.literal('GetMap'),
        srs: v.picklist(['EPSG:3857', 'EPSG:4326']),
        bbox: v.pipe(v.string(), v.regex(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
        width: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        height: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        format: v.picklist(['image/jpeg', 'image/png']),
        layers: v.literal('basic'),
        styles: v.optional(v.literal('')),
        service: v.optional(v.literal('WMS')),
        version: v.literal('1.1.1'),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        service: v.literal('WMS'),
        request: v.literal('GetCapabilities'),
        version: v.optional(v.literal('1.1.1')),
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
      v.object({
        versionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [1] }),
          v.transform((input) => Number(input)),
          v.literal(1),
        ),
        key: v.string(),
        wmtsVersion: v.literal('1.0.0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
