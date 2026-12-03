import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          minLon: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          minLat: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          maxLon: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          maxLat: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          format: Schema.Literals(['json', 'jsonp', 'xml']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('xml')),
          ),
          zoom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]),
              ),
            ),
          X: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          Y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          layer: Schema.Literals(['basic', 'hybrid', 'labels']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('basic')),
          ),
          style: Schema.Literals(['main', 'night']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('main')),
          ),
          format: Schema.Literals(['png', 'jpg', 'jpeg']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('png')),
          ),
          zoom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
                ]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(12))),
          center: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-*\d+\.*\d*, *-*\d+\.*\d*$/)),
          ),
          width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(8192),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(512))),
          height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(8192),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(512))),
          bbox: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)),
          ),
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IN'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          layer: Schema.Literals(['basic', 'hybrid', 'labels']),
          style: Schema.Literal('main'),
          zoom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
                ]),
              ),
            ),
          X: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          Y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IL', 'IN'])),
          language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('NGT'))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          layer: Schema.Literals(['basic', 'hybrid', 'labels']),
          style: Schema.Literals(['main', 'night']),
          zoom: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(
              Schema.decodeTo(
                Schema.Literals([
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
                ]),
              ),
            ),
          X: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          Y: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          format: Schema.Literals(['jpg', 'png']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tileSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([256, 512])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(256))),
          view: Schema.optionalKey(Schema.Literals(['Unified', 'IN'])),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          request: Schema.Literal('GetMap'),
          srs: Schema.Literals(['EPSG:3857', 'EPSG:4326']),
          bbox: Schema.String.check(Schema.isPattern(/^(-*\d+\.*\d*, *){3}(-*\d+\.*\d*)$/)),
          width: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          height: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          format: Schema.Literals(['image/jpeg', 'image/png']),
          layers: Schema.Literal('basic'),
          styles: Schema.optionalKey(Schema.Literal('')),
          service: Schema.optionalKey(Schema.Literal('WMS')),
          version: Schema.Literal('1.1.1'),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service: Schema.Literal('WMS'),
          request: Schema.Literal('GetCapabilities'),
          version: Schema.optionalKey(Schema.Literal('1.1.1')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literal(1))),
          key: Schema.String,
          wmtsVersion: Schema.Literal('1.0.0'),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
