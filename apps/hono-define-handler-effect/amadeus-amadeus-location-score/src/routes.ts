import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const Error400Schema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
          }),
        ),
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          }),
        ),
        source: Schema.optionalKey(
          Schema.Struct({
            example: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A sample input to guide the user when resolving this issue',
              }),
            ),
            parameter: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The key of the URI path or query parameter that caused the error',
              }),
            ),
            pointer: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
              }),
            ),
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          }),
        ),
      }).annotate({ description: 'The Error Definition' }),
    ),
  ),
}).annotate({ description: 'A set of errors' })

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error500Schema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'A machine-readable error code from the Amadeus Canned Messages table, that will enable the API Consumers code to handle this type of error',
          }),
        ),
        detail: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
          }),
        ),
        source: Schema.optionalKey(
          Schema.Struct({
            example: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A sample input to guide the user when resolving this issue',
              }),
            ),
            parameter: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The key of the URI path or query parameter that caused the error',
              }),
            ),
            pointer: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
              }),
            ),
          }),
        ),
        status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The [HTTP status code](https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml) of this response. This is present only in terminal errors which cause an unsuccessful response. In the case of multiple errors, they must all have the same status.',
          }),
        ),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
          }),
        ),
      }).annotate({ description: 'The Error Definition' }),
    ),
  ),
}).annotate({ description: 'A set of errors' })

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const MetaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      )
      .annotate({ description: 'Total number of object(s) retrieved' }),
  ),
  links: Schema.optionalKey(
    Schema.Struct({
      self: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'Link to the same page.',
        }),
      ),
    }).annotate({ description: 'Links related to the returned object(s)' }),
  ),
}).annotate({ description: 'Meta information about the returned object(s) in "data"' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const WarningSchema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'A machine-readable error code from the Canned Messages table, that will enable the API Consumers code to handle this type of error',
  }),
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An easy-to-read explanation specific to this occurrence of the problem. It should give the API consumer an idea of what went wrong and how to recover from it. Like the title, this field’s value can be localized.',
    }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      example: Schema.optionalKey(
        Schema.String.annotate({
          description: 'A sample input to guide the user when resolving this issu',
        }),
      ),
      parameter: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key of the URI path or query parameter that caused the error',
        }),
      ),
      pointer: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A JSON Pointer [RFC6901] to the associated entity in the request body that caused this error',
        }),
      ),
    }).annotate({ description: 'The Warning Source Definition' }),
  ),
  title: Schema.String.annotate({
    description:
      'An error title from the Canned Messages table with a 1:1 correspondence to the error code. This may be localized',
  }),
}).annotate({ description: 'The Warning Definition' })

export type Warning = Schema.Schema.Type<typeof WarningSchema>

export const CategoryRatedAreasSchema = Schema.Struct({
  ...Schema.Struct({
    categoryScores: Schema.optionalKey(
      Schema.Struct({
        nightLife: Schema.optionalKey(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'score of nigh life possibility from 0 (nothing to do at night) to 100 (many night activities to enjoy)',
              }),
            ),
          }).annotate({ description: 'night life category' }),
        ),
        restaurant: Schema.optionalKey(
          Schema.Struct({
            overall: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'score of eating possibility from 0 (no place to eat) to 100 (many restaurants to enjoy)',
              }),
            ),
            vegetarian: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'score of vegetatian eating possibility from 0 (no place to eat vegetatian) to 100 (many restaurants to enjoy)',
              }),
            ),
          }).annotate({ description: 'restaurant category' }),
        ),
        shopping: Schema.optionalKey(
          Schema.Struct({
            luxury: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'score of luxury shopping possibility from 0 (no luxury shop) to 100 (many luxury shops to enjoy)',
              }),
            ),
            overall: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'score of shopping possibility from 0 (no shop) to 100 (many shops to enjoy)',
              }),
            ),
          }).annotate({ description: 'shopping category' }),
        ),
        sight: Schema.optionalKey(
          Schema.Struct({
            beachAndPark: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'score of outdoor activity possibility from 0 (no outdoor spaces) to 100 (many parks or beaches to enjoy)',
              }),
            ),
            historical: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'score of historical discovery possibility from 0 (no historical site) to 100 (many historical site to enjoy)',
              }),
            ),
            overall: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'score of sight seeing possibility from 0 (nothing to see) to 100 (many sceneries to enjoy)',
              }),
            ),
          }).annotate({ description: 'sight category' }),
        ),
      }).annotate({ description: 'category scoring of the location' }),
    ),
    geoCode: Schema.optionalKey(
      Schema.Struct({
        latitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
          ).annotate({
            description:
              'Latitude of the position expressed in decimal degrees (WSG 84), e.g. 6.244203. A positive value denotes northern hemisphere or the equator, and a negative value denotes southern hemisphere. The number of digits to represent the precision of the coordinate.',
            jsonSchemaExamples: [48.85837],
          }),
        ),
        longitude: Schema.optionalKey(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            Schema.isGreaterThanOrEqualTo(-180),
            Schema.isLessThanOrEqualTo(180),
          ).annotate({
            description:
              'Longitude of the position expressed in decimal degrees (WSG 84), e.g. -75.581211. A positive value denotes east longitude or the prime meridian, and a negative value denotes west longitude.  The number of digits to represent the precision of the coordinate.',
            jsonSchemaExamples: [2.294481],
          }),
        ),
      }).annotate({
        description:
          'Geographic coordinates describing the position of any location on the surface of Earth',
      }),
    ),
    radius: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'Radius of the area in meters' }),
    ),
  }).fields,
  ...Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Type of the manipulatd resource',
        jsonSchemaExamples: ['PNR'],
      }),
    ),
  }).annotate({ description: 'Identification of a specific version of a resource  ' }).fields,
}).annotate({ description: '' })

export type CategoryRatedAreas = Schema.Schema.Type<typeof CategoryRatedAreasSchema>

export const getLocationAnalyticsCategoryRatedAreasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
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
      longitude: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(CategoryRatedAreasSchema)),
      meta: Schema.optionalKey(MetaSchema),
      warnings: Schema.optionalKey(Schema.Array(WarningSchema)),
    }),
  ),
})
