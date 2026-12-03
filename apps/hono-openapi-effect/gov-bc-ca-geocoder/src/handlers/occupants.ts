import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const occupantsHandler = new Hono()
  .get(
    '/occupants/addresses.:outputFormat',
    describeRoute({
      description:
        'Represents the set of occupants whose addresses best match a given query address. Every occupant has an associated site which has a standardized address and a coordinate location on the Earth.',
      responses: {
        '200': {
          description:
            'A list of matching occupants, sites, and their physical locations. Response document will contain one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#about-query-representation" target="_blank">About Query Representation</a> and one <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a> for each matching occupant.',
        },
      },
      summary: 'Geocode an address and identify site occupants',
      tags: ['occupants'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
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
            Schema.String.check(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/near.:outputFormat',
    describeRoute({
      description: 'Represents occupants near a given point in order of closest to farthest',
      responses: {
        '200': {
          description:
            'A list of selected occupants that are near a given point in order of closest to farther. Each occupant is returned as a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites near to a geographic point',
      tags: ['occupants'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/nearest.:outputFormat',
    describeRoute({
      description: 'Represents the closest occupant to a given point',
      responses: {
        '200': {
          description:
            'The nearest occupant in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of the site nearest to a geographic point',
      tags: ['occupants'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/within.:outputFormat',
    describeRoute({
      description: 'Represents all occupants within a given area',
      responses: {
        '200': {
          description:
            'A list of selected occupants within the given area. Each occupant is returned in a <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Find occupants of sites in a geographic area',
      tags: ['occupants'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/occupants/:occupantID.:outputFormat',
    describeRoute({
      description: 'Represents an individual occupant',
      responses: {
        '200': {
          description:
            'The occupant with the requested occupantID in <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#site-address-representation" target="_blank">Site Address Representation</a> plus <a href="https://github.com/bcgov/ols-geocoder/blob/gh-pages/geocoder-developer-guide.md#occupant-representation" target="_blank">Occupant Representation</a>',
        },
      },
      summary: 'Get an occupant (of a site) by its unique ID',
      tags: ['occupants'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          occupantID: Schema.String,
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(
                Schema.Literals([4326, 4269, 3005, 26907, 26908, 26909, 26910, 26911]),
              ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
