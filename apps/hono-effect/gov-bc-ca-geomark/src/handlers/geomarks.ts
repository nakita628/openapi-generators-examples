import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const geomarksHandler = new Hono()
  .post(
    '/geomarks/copy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkUrl: Schema.String,
          resultFormat: Schema.optionalKey(
            Schema.Literals([
              'json',
              'xml',
              'kml',
              'kmz',
              'shp',
              'shpz',
              'geojson',
              'gml',
              'gpkg',
              'wkt',
            ]),
          ),
          allowOverlap: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([false, true])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          callback: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
          failureRedirectUrl: Schema.optionalKey(Schema.String),
          bufferMetres: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          bufferJoin: Schema.Literals(['ROUND', 'MITRE', 'BEVEL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ROUND')),
          ),
          bufferCap: Schema.Literals(['ROUND', 'SQUARE', 'FLAT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ROUND')),
          ),
          bufferMitreLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          bufferSegments: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(8))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/geomarks/new',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowOverlap: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([false, true])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'When multiple=true select this option to allow overlapping geometries',
            }),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The binary or character content representing the geometry or geometries',
            }),
          ),
          bufferCap: Schema.Literals(['ROUND', 'SQUARE', 'FLAT'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ROUND')))
            .annotate({
              description:
                'If bufferMetres is specified, The style of buffer to use at the ends of a buffered line.',
            }),
          bufferJoin: Schema.Literals(['ROUND', 'MITRE', 'BEVEL'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('ROUND')))
            .annotate({
              description:
                'If bufferMetres is specified, The style of buffer to use for joins between the line segments for lines and polygons.',
            }),
          bufferMetres: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description:
                  'The amount to buffer the geometry in metres, must only contain numerical digits (e.g 10). Leave blank and no buffer will be added to input geometries. If blank then any Point, LineString, MultiPoint and MultiLineString geometries will be ignored.',
              }),
          ),
          bufferMitreLimit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5)))
            .annotate({
              description:
                'If bufferMetres is specified, the maximum ratio of distance from the original geometry to a mitre buffer point and the buffer amount. If the ratio is greater than this a bevel will be used instead. This prevents infinite distances when the angle between the two lines at a join is small. Must be > 0.',
            }),
          bufferSegments: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(8)))
            .annotate({
              description:
                'If bufferMetres is specified, the number of line segments used in each quadrant to approximate the curve for round end-cap and join styles. Must be > 0.',
            }),
          callback: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The callback function a JSON result format would be wrapped in to support Ajax requests.',
            }),
          ),
          failureRedirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The url to redirect if the geomark could not be created. The URL will include a <fieldName>_Error parameter with the error message for the field that caused the error.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.Literals([
              'json',
              'xml',
              'kml',
              'kmz',
              'shp',
              'shpz',
              'geojson',
              'gml',
              'gpkg',
              'wkt',
            ]).annotate({ description: 'The file format name extension of the input geometry.' }),
          ),
          multiple: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([false, true])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'Boolean flag indicating if multiple geometries are to be used for the geomark (true) or only a single geometry from the first geometry (false).',
            }),
          redirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The optional external URL to redirect the user to when the geomark is created rather than showing the geomark info page. The geomarkId and geomarkUrl query string parameters will be added to the redirectUrl so that the target application gets a reference to the geomark.',
            }),
          ),
          resultFormat: Schema.optionalKey(
            Schema.Literals([
              'json',
              'xml',
              'kml',
              'kmz',
              'shp',
              'shpz',
              'geojson',
              'gml',
              'gpkg',
              'wkt',
            ]).annotate({
              description: 'The file format the geomark info resource should be returned using.',
            }),
          ),
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326)))
            .annotate({
              description:
                'The srid of the coordinate system the input geometries are in. If the file includes a coordinate system definition that will be used.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId.:fileFormatExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
            'json',
            'xml',
            'kml',
            'kmz',
            'shp',
            'shpz',
            'geojson',
            'gml',
            'gpkg',
            'wkt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/boundingBox.:fileFormatExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
            'json',
            'xml',
            'kml',
            'kmz',
            'shp',
            'shpz',
            'geojson',
            'gml',
            'gpkg',
            'wkt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/feature.:fileFormatExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
            'json',
            'xml',
            'kml',
            'kmz',
            'shp',
            'shpz',
            'geojson',
            'gml',
            'gpkg',
            'wkt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/parts.:fileFormatExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
            'json',
            'xml',
            'kml',
            'kmz',
            'shp',
            'shpz',
            'geojson',
            'gml',
            'gpkg',
            'wkt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/geomarks/:geomarkId/point.:fileFormatExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geomarkId: Schema.String,
          fileFormatExtension: Schema.Literals([
            'json',
            'xml',
            'kml',
            'kmz',
            'shp',
            'shpz',
            'geojson',
            'gml',
            'gpkg',
            'wkt',
          ]),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          srid: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                Schema.Literals([4326, 3005, 3857, 26907, 26908, 26909, 26910, 26911]),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
