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

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    describeRoute({
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      responses: {
        '200': { description: 'If the geomark was created via a web service call.' },
        '302': {
          description:
            'If the geomark was created and a redirectUrl was specified then the response will redirect to the redirectUrl with the query string parameters geomarkId and geomarkUrl of the created geomark.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)',
        },
        '400': {
          description:
            "**Couldn't create Geomark.**\n\nPossible reasons:\n\n* No Polygon, Multi-Polygon, or folder(set) of Polygons provided.\n* A point or line was provided without a buffer width.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)",
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary:
        'Create a new geomark by copying the geometries from one or more existing geomarks from the current server.',
      tags: ['create'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          geomarkUrl: Type.String(),
          resultFormat: Type.Optional(
            Type.Union([
              Type.Literal('json'),
              Type.Literal('xml'),
              Type.Literal('kml'),
              Type.Literal('kmz'),
              Type.Literal('shp'),
              Type.Literal('shpz'),
              Type.Literal('geojson'),
              Type.Literal('gml'),
              Type.Literal('gpkg'),
              Type.Literal('wkt'),
            ]),
          ),
          allowOverlap: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], { default: false }),
          ),
          callback: Type.Optional(Type.String()),
          redirectUrl: Type.Optional(Type.String()),
          failureRedirectUrl: Type.Optional(Type.String()),
          bufferMetres: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bufferJoin: Type.Optional(
            Type.Union([Type.Literal('ROUND'), Type.Literal('MITRE'), Type.Literal('BEVEL')], {
              default: 'ROUND',
            }),
          ),
          bufferCap: Type.Optional(
            Type.Union([Type.Literal('ROUND'), Type.Literal('SQUARE'), Type.Literal('FLAT')], {
              default: 'ROUND',
            }),
          ),
          bufferMitreLimit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bufferSegments: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    describeRoute({
      description:
        "Create a new geomark from the geometries read from the 'body' parameter or file.",
      responses: {
        '200': { description: 'If the geomark was created via a web service call.' },
        '302': {
          description:
            'If the geomark was created and a redirectUrl was specified then the response will redirect to the redirectUrl with the query string parameters geomarkId and geomarkUrl of the created geomark.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)',
        },
        '400': {
          description:
            "**Couldn't create Geomark.**\n\nPossible reasons:\n\n* No Polygon, Multi-Polygon, or folder(set) of Polygons provided.\n* A point or line was provided without a buffer width.\n\nAdditional reasons for this status code can be found in the [Geomark Web Service Developer Guide](https://apps.gov.bc.ca/pub/geomark/docs/rest-api/)",
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Create a new geomark',
      tags: ['create'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          allowOverlap: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'When multiple=true select this option to allow overlapping geometries',
              default: false,
            }),
          ),
          body: Type.Optional(
            Type.String({
              description:
                'The binary or character content representing the geometry or geometries',
            }),
          ),
          bufferCap: Type.Optional(
            Type.Union([Type.Literal('ROUND'), Type.Literal('SQUARE'), Type.Literal('FLAT')], {
              description:
                'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
              default: 'ROUND',
            }),
          ),
          bufferJoin: Type.Optional(
            Type.Union([Type.Literal('ROUND'), Type.Literal('MITRE'), Type.Literal('BEVEL')], {
              description:
                'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
              default: 'ROUND',
            }),
          ),
          bufferMetres: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bufferMitreLimit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          bufferSegments: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          callback: Type.Optional(
            Type.String({
              description:
                'The callback function a JSON result format would be wrapped in to support Ajax requests.',
            }),
          ),
          failureRedirectUrl: Type.Optional(
            Type.String({
              description:
                'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
            }),
          ),
          format: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('xml'),
                Type.Literal('kml'),
                Type.Literal('kmz'),
                Type.Literal('shp'),
                Type.Literal('shpz'),
                Type.Literal('geojson'),
                Type.Literal('gml'),
                Type.Literal('gpkg'),
                Type.Literal('wkt'),
              ],
              { description: 'The file format name extension of the input geometry.' },
            ),
          ),
          multiple: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description:
                'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
              default: false,
            }),
          ),
          redirectUrl: Type.Optional(
            Type.String({
              description:
                'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
            }),
          ),
          resultFormat: Type.Optional(
            Type.Union(
              [
                Type.Literal('json'),
                Type.Literal('xml'),
                Type.Literal('kml'),
                Type.Literal('kmz'),
                Type.Literal('shp'),
                Type.Literal('shpz'),
                Type.Literal('geojson'),
                Type.Literal('gml'),
                Type.Literal('gpkg'),
                Type.Literal('wkt'),
              ],
              {
                description: 'The file format the geomark info resource should be returned using.',
              },
            ),
          ),
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              {
                description:
                  'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
                default: 4326,
              },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    describeRoute({
      description:
        'The attribution can be downloaded as a info file format. The download files can then be processed by a client application to access the geomark info fields and to get the URLs to the geometry download resources.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get information about a particular geomark',
      tags: ['info'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          geomarkId: Type.String(),
          fileFormatExtension: Type.Union([
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('kml'),
            Type.Literal('kmz'),
            Type.Literal('shp'),
            Type.Literal('shpz'),
            Type.Literal('geojson'),
            Type.Literal('gml'),
            Type.Literal('gpkg'),
            Type.Literal('wkt'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    describeRoute({
      description:
        'The source geomarks can be specified by with the geomarkUrl parameter.  Repeat the parameter if sourcing from multiple geomarks',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Gets the bounding box of the geomark',
      tags: ['boundingBox'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          geomarkId: Type.String(),
          fileFormatExtension: Type.Union([
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('kml'),
            Type.Literal('kmz'),
            Type.Literal('shp'),
            Type.Literal('shpz'),
            Type.Literal('geojson'),
            Type.Literal('gml'),
            Type.Literal('gpkg'),
            Type.Literal('wkt'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    describeRoute({
      description:
        'The geomark feature resource returns a single spatial feature with either a single (Point, LineString, Polygon) or multi-part geometry (MultiPoint, MultiLineString, MultiPolygon) and the geomark attribution.  The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get the feature and attribution of the geomark',
      tags: ['feature'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          geomarkId: Type.String(),
          fileFormatExtension: Type.Union([
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('kml'),
            Type.Literal('kmz'),
            Type.Literal('shp'),
            Type.Literal('shpz'),
            Type.Literal('geojson'),
            Type.Literal('gml'),
            Type.Literal('gpkg'),
            Type.Literal('wkt'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    describeRoute({
      description:
        "The geomark parts resource returns a one or more spatial features. One for each part of the Geomark's geomerty. Each part contains a single (Point, LineString, Polygon) geometry and the geomark attribution.",
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Get the individual geometries within a multi-part geometry',
      tags: ['parts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          geomarkId: Type.String(),
          fileFormatExtension: Type.Union([
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('kml'),
            Type.Literal('kmz'),
            Type.Literal('shp'),
            Type.Literal('shpz'),
            Type.Literal('geojson'),
            Type.Literal('gml'),
            Type.Literal('gpkg'),
            Type.Literal('wkt'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    describeRoute({
      description:
        'The geomark point resource returns a single spatial feature with a single Point and the geomark attribution.  The point geometry will be created from the first geometry part of the Geomark. Point geomarks will return the first Point part in the geomark.  LineString geomarks will return the first coordinate of the first LineString part in the geomark. Polygon geomarks will return the centroid or another point inside the first Polygon part in the geomark. The geometry and attribution can be downloaded as a spatial download file format in a supported coordinate system. The download files can then be used in a desktop GIS application (e.g. ArcMap), Google Earth or a web mapping application.',
      responses: {
        '200': {
          description:
            'The geomark will be returned in the body of the HTTP response encoded in the requested [file format](https://apps.gov.bc.ca/pub/geomark/docs/fileFormats.html).',
        },
        '400': {
          description:
            '**Coordinate system with srid = <srid> is not supported.**\n\nCheck the list of supported [coordinate systems](https://apps.gov.bc.ca/pub/geomark/docs/coordinateSystems.html).',
        },
        '404': {
          description:
            '**The geomark <geomarkId> could not be found.**\n\nCheck for extra characters on the end of the URL. The geomark may have expired and been deleted.',
        },
        '500': { description: '**Internal Server Error**' },
      },
      summary: 'Gets a single spatial point representative of the geomark.',
      tags: ['point'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          geomarkId: Type.String(),
          fileFormatExtension: Type.Union([
            Type.Literal('json'),
            Type.Literal('xml'),
            Type.Literal('kml'),
            Type.Literal('kmz'),
            Type.Literal('shp'),
            Type.Literal('shpz'),
            Type.Literal('geojson'),
            Type.Literal('gml'),
            Type.Literal('gpkg'),
            Type.Literal('wkt'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          srid: Type.Optional(
            Type.Union(
              [
                Type.Literal(4326),
                Type.Literal(3005),
                Type.Literal(3857),
                Type.Literal(26907),
                Type.Literal(26908),
                Type.Literal(26909),
                Type.Literal(26910),
                Type.Literal(26911),
              ],
              { default: 4326 },
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
