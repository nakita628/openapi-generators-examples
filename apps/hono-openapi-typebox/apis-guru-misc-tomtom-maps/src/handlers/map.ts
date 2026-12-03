import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
              default: 'xml',
            }),
          ),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
              default: 'xml',
            }),
          ),
          minLon: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          minLat: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          maxLon: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          maxLat: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          format: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('jsonp'), Type.Literal('xml')], {
              default: 'xml',
            }),
          ),
          zoom: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
            Type.Literal(11),
            Type.Literal(12),
            Type.Literal(13),
            Type.Literal(14),
            Type.Literal(15),
            Type.Literal(16),
            Type.Literal(17),
            Type.Literal(18),
          ]),
          X: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Y: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ callback: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ versionNumber: Type.Literal(1) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          layer: Type.Optional(
            Type.Union([Type.Literal('basic'), Type.Literal('hybrid'), Type.Literal('labels')], {
              default: 'basic',
            }),
          ),
          style: Type.Optional(
            Type.Union([Type.Literal('main'), Type.Literal('night')], { default: 'main' }),
          ),
          format: Type.Optional(
            Type.Union([Type.Literal('png'), Type.Literal('jpg'), Type.Literal('jpeg')], {
              default: 'png',
            }),
          ),
          zoom: Type.Optional(
            Type.Union(
              [
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(6),
                Type.Literal(7),
                Type.Literal(8),
                Type.Literal(9),
                Type.Literal(10),
                Type.Literal(11),
                Type.Literal(12),
                Type.Literal(13),
                Type.Literal(14),
                Type.Literal(15),
                Type.Literal(16),
                Type.Literal(17),
                Type.Literal(18),
                Type.Literal(19),
                Type.Literal(20),
                Type.Literal(21),
                Type.Literal(22),
              ],
              { default: 12 },
            ),
          ),
          center: Type.Optional(Type.String({ pattern: '^-*\\d+\\.*\\d*, *-*\\d+\\.*\\d*$' })),
          width: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '512' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 8192,
                () => 'must be <= 8192',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          height: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '512' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 8192,
                () => 'must be <= 8192',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bbox: Type.Optional(Type.String({ pattern: '^(-*\\d+\\.*\\d*,){3}(-*\\d+\\.*\\d*)$' })),
          view: Type.Optional(Type.Union([Type.Literal('Unified'), Type.Literal('IN')])),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          layer: Type.Union([
            Type.Literal('basic'),
            Type.Literal('hybrid'),
            Type.Literal('labels'),
          ]),
          style: Type.Literal('main'),
          zoom: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
            Type.Literal(11),
            Type.Literal(12),
            Type.Literal(13),
            Type.Literal(14),
            Type.Literal(15),
            Type.Literal(16),
            Type.Literal(17),
            Type.Literal(18),
            Type.Literal(19),
            Type.Literal(20),
            Type.Literal(21),
            Type.Literal(22),
          ]),
          X: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Y: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          view: Type.Optional(
            Type.Union([Type.Literal('Unified'), Type.Literal('IL'), Type.Literal('IN')]),
          ),
          language: Type.Optional(Type.String({ default: 'NGT' })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          layer: Type.Union([
            Type.Literal('basic'),
            Type.Literal('hybrid'),
            Type.Literal('labels'),
          ]),
          style: Type.Union([Type.Literal('main'), Type.Literal('night')]),
          zoom: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
            Type.Literal(10),
            Type.Literal(11),
            Type.Literal(12),
            Type.Literal(13),
            Type.Literal(14),
            Type.Literal(15),
            Type.Literal(16),
            Type.Literal(17),
            Type.Literal(18),
            Type.Literal(19),
            Type.Literal(20),
            Type.Literal(21),
            Type.Literal(22),
          ]),
          X: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          Y: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('jpg'), Type.Literal('png')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tileSize: Type.Optional(
            Type.Union([Type.Literal(256), Type.Literal(512)], { default: 256 }),
          ),
          view: Type.Optional(Type.Union([Type.Literal('Unified'), Type.Literal('IN')])),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ versionNumber: Type.Literal(1) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          request: Type.Literal('GetMap'),
          srs: Type.Union([Type.Literal('EPSG:3857'), Type.Literal('EPSG:4326')]),
          bbox: Type.String({ pattern: '^(-*\\d+\\.*\\d*, *){3}(-*\\d+\\.*\\d*)$' }),
          width: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          height: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('image/jpeg'), Type.Literal('image/png')]),
          layers: Type.Literal('basic'),
          styles: Type.Optional(Type.Literal('')),
          service: Type.Optional(Type.Literal('WMS')),
          version: Type.Literal('1.1.1'),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ versionNumber: Type.Literal(1) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          service: Type.Literal('WMS'),
          request: Type.Literal('GetCapabilities'),
          version: Type.Optional(Type.Literal('1.1.1')),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          versionNumber: Type.Literal(1),
          key: Type.String(),
          wmtsVersion: Type.Literal('1.0.0'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
