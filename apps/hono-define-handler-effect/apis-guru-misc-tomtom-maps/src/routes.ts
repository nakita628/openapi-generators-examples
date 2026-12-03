import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const getMapVersionNumberCopyrightsFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
})

export const getMapVersionNumberCopyrightsCaptionFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
})

export const getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
})

export const getMapVersionNumberCopyrightsZoomXYFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
})

export const getMapVersionNumberStaticimageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(8192))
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(8192))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(512))),
      bbox: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(-*\d+\.*\d*,){3}(-*\d+\.*\d*)$/)),
      ),
      view: Schema.optionalKey(Schema.Literals(['Unified', 'IN'])),
    }),
  ),
})

export const getMapVersionNumberTileLayerStyleZoomXYPbfHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      view: Schema.optionalKey(Schema.Literals(['Unified', 'IL', 'IN'])),
      language: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('NGT'))),
    }),
  ),
})

export const getMapVersionNumberTileLayerStyleZoomXYFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
})

export const getMapVersionNumberWmsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
})

export const getMapVersionNumberWmsIndexHandler2 = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      service: Schema.Literal('WMS'),
      request: Schema.Literal('GetCapabilities'),
      version: Schema.optionalKey(Schema.Literal('1.1.1')),
    }),
  ),
})

export const getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXmlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
})
