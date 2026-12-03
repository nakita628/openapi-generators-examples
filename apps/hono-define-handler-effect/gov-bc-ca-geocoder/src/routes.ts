import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAddressesOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      addressString: Schema.optionalKey(Schema.String),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      interpolation: Schema.Literals(['adaptive', 'linear', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('adaptive')),
      ),
      echo: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      autoComplete: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      minScore: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      matchPrecision: Schema.optionalKey(Schema.String),
      matchPrecisionNot: Schema.optionalKey(Schema.String),
      siteName: Schema.optionalKey(Schema.String),
      unitDesignator: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      unitNumber: Schema.optionalKey(Schema.String),
      unitNumberSuffix: Schema.optionalKey(Schema.String),
      civicNumber: Schema.optionalKey(Schema.String),
      civicNumberSuffix: Schema.optionalKey(Schema.String),
      streetName: Schema.optionalKey(Schema.String),
      streetType: Schema.optionalKey(Schema.String),
      streetDirection: Schema.optionalKey(
        Schema.Literals(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
      ),
      streetQualifier: Schema.optionalKey(Schema.String),
      localityName: Schema.optionalKey(Schema.String),
      provinceCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BC'))),
      localities: Schema.optionalKey(Schema.String),
      notLocalities: Schema.optionalKey(Schema.String),
      bbox: Schema.optionalKey(Schema.String),
      centre: Schema.optionalKey(Schema.String),
      maxDistance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      extrapolate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      parcelPoint: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getIntersectionsNearOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      maxDistance: Schema.optionalKey(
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
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getIntersectionsNearestOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      maxDistance: Schema.optionalKey(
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
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getIntersectionsWithinOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.String,
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      minDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      maxDegree: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
})

export const getIntersectionsIntersectionIDOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      intersectionID: Schema.String,
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
    }),
  ),
})

export const getOccupantsAddressesOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      addressString: Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(Schema.String),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      interpolation: Schema.Literals(['adaptive', 'linear', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('adaptive')),
      ),
      echo: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      autoComplete: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      minScore: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      matchPrecision: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('OCCUPANT')),
      ),
      matchPrecisionNot: Schema.optionalKey(Schema.String),
      siteName: Schema.optionalKey(Schema.String),
      unitDesignator: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      unitNumber: Schema.optionalKey(Schema.String),
      unitNumberSuffix: Schema.optionalKey(Schema.String),
      civicNumber: Schema.optionalKey(Schema.String),
      civicNumberSuffix: Schema.optionalKey(Schema.String),
      streetName: Schema.optionalKey(Schema.String),
      streetType: Schema.optionalKey(Schema.String),
      streetDirection: Schema.optionalKey(
        Schema.Literals(['N', 'S', 'E', 'W', 'O', 'NE', 'NO', 'NW', 'SE', 'SO', 'SW']),
      ),
      streetQualifier: Schema.optionalKey(Schema.String),
      localityName: Schema.optionalKey(Schema.String),
      provinceCode: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('BC'))),
      localities: Schema.optionalKey(Schema.String),
      notLocalities: Schema.optionalKey(Schema.String),
      bbox: Schema.optionalKey(Schema.String),
      centre: Schema.optionalKey(Schema.String),
      maxDistance: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      extrapolate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      parcelPoint: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOccupantsNearOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      tags: Schema.optionalKey(Schema.String),
      maxDistance: Schema.optionalKey(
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
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getOccupantsNearestOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      maxDistance: Schema.optionalKey(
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
      tags: Schema.optionalKey(Schema.String),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getOccupantsWithinOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.String,
      tags: Schema.optionalKey(Schema.String),
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getOccupantsOccupantIDOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      occupantID: Schema.String,
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getParcelsPidsSiteIDOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      siteID: Schema.String,
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
})

export const getSitesNearOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      maxDistance: Schema.optionalKey(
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
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      excludeUnits: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      onlyCivic: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getSitesNearestOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      point: Schema.String,
      maxDistance: Schema.optionalKey(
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
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      excludeUnits: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      onlyCivic: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getSitesWithinOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bbox: Schema.String,
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      excludeUnits: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      onlyCivic: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const getSitesSiteIDOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      siteID: Schema.String,
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getSitesSiteIDSubsitesOutputFormatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      siteID: Schema.String,
      outputFormat: Schema.Literals(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('json')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      outputSRS: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          Schema.decodeTo(Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911])),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4326))),
      locationDescriptor: Schema.Literals([
        'any',
        'accessPoint',
        'frontDoorPoint',
        'parcelPoint',
        'rooftopPoint',
        'routingPoint',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('any'))),
      brief: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      setBack: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})
