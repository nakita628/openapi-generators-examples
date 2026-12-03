import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    tbValidator(
      'form',
      Type.Object({
        allowOverlap: Type.Optional(
          Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'When multiple=true select this option to allow overlapping geometries',
            default: false,
          }),
        ),
        body: Type.Optional(
          Type.String({
            description: 'The binary or character content representing the geometry or geometries',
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
            { description: 'The file format the geomark info resource should be returned using.' },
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    tbValidator(
      'param',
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
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
