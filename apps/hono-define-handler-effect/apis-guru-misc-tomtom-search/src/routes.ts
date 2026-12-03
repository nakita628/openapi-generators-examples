import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BtmRightParamsSchema = Schema.String
export const CountryCodeParamsSchema = Schema.String
export const CountrySecondarySubdivisionParamsSchema = Schema.String
export const CountrySetParamsSchema = Schema.String
export const CountrySubdivisionParamsSchema = Schema.String
export const CountryTertiarySubdivisionParamsSchema = Schema.String
export const CrossStreetParamsSchema = Schema.String
export const ExtParamsSchema = Schema.Literals(['json', 'jsonp', 'js', 'xml'])
export const ExtendedPostalCodesForParamsSchema = Schema.String
export const IdxSetParamsSchema = Schema.String
export const LanguageParamsSchema = Schema.String
export const LatParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const LonParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const MaxFuzzyLevelParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(2)))
export const MinFuzzyLevelParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const MunicipalityParamsSchema = Schema.String
export const MunicipalitySubdivisionParamsSchema = Schema.String
export const OfsParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const PositionParamsSchema = Schema.String
export const PostalCodeParamsSchema = Schema.String
export const RadiusParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const RoutingTimeoutParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(4000)))
export const StoreResultParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const StreetNameParamsSchema = Schema.String
export const StreetNumberParamsSchema = Schema.String
export const TopLeftParamsSchema = Schema.String
export const TypeaheadParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const VersionNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.decodeTo(Schema.Literal(2)))
export const ViewParamsSchema = Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('Unified')),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const _200Response = {
  description: 'OK: the search successfully returned zero or more results.',
}
export const _400Response = {
  description: 'Bad Request: one or more parameters were incorrectly specified.',
}
export const _403Response = {
  description:
    'Forbidden: possible causes include:\n  - Service requires SSL\n  - Not authorized\n  - Rate or volume limit exceeded\n  - Unknown referer',
}
export const _405Response = {
  description:
    'Method Not Allowed: the HTTP method (GET, POST, etc) is not supported for this request.',
}
export const _404596Response = {
  description: 'Not Found: the HTTP request method (GET, POST, etc) or path is incorrect.',
}
export const _5XxResponse = {
  description: 'An error occurred while processing the request. Please try again later.',
}

export const getSearchVersionNumberAdditionalDataExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      ext: Schema.Literal('json'),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      geometries: Schema.String,
      geometriesZoom: Schema.optionalKey(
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
          .pipe(
            Schema.decodeTo(
              Schema.Literals([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
              ]),
            ),
          ),
      ),
    }),
  ),
})

export const getSearchVersionNumberCSCategoryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      category: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      idxSet: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberCategorySearchQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberGeocodeQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      storeResult: Schema.String.check(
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
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberGeometryFilterExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ geometryList: Schema.String, poiList: Schema.String }),
  ),
})

export const postSearchVersionNumberGeometryFilterExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      geometryList: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            position: Schema.optionalKey(Schema.String),
            radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            vertices: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      poiList: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({ freeformAddress: Schema.optionalKey(Schema.String) }),
            ),
            poi: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
            position: Schema.optionalKey(
              Schema.Struct({
                lat: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
                lon: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          geometryList: [
            { position: '40.80558,-73.96548', radius: 100, type: 'CIRCLE' },
            {
              type: 'POLYGON',
              vertices: [
                '37.7524152343544,-122.43576049804686',
                '37.70660472542312,-122.43301391601562',
                '37.712059855877314,-122.36434936523438',
                '37.75350561243041,-122.37396240234374',
              ],
            },
          ],
          poiList: [
            {
              address: { freeformAddress: '2880 Broadway, New York, NY 10025' },
              poi: { name: "S Restaurant Tom's" },
              position: { lat: 40.80558, lon: -73.96548 },
            },
          ],
        },
      ],
    }),
  ),
})

export const getSearchVersionNumberGeometrySearchQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      geometryList: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      idxSet: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postSearchVersionNumberGeometrySearchQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      idxSet: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      geometryList: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            position: Schema.optionalKey(Schema.String),
            radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            type: Schema.optionalKey(Schema.String),
            vertices: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          geometryList: [
            {
              type: 'POLYGON',
              vertices: [
                '37.7524152343544,-122.43576049804686',
                '37.70660472542312,-122.43301391601562',
                '37.712059855877314,-122.36434936523438',
                '37.75350561243041,-122.37396240234374',
              ],
            },
            { position: '37.71205,-121.36434', radius: 6000, type: 'CIRCLE' },
            { position: '37.31205,-121.36434', radius: 1000, type: 'CIRCLE' },
          ],
        },
      ],
    }),
  ),
})

export const getSearchVersionNumberNearbySearchExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lat: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      lon: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      minFuzzyLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      maxFuzzyLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      idxSet: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberPoiSearchQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberReverseGeocodeCrossStreetPositionExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      position: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      spatialKeys: Schema.String.check(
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
      heading: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
      language: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSearchVersionNumberReverseGeocodePositionExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      position: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      spatialKeys: Schema.String.check(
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
      returnSpeedLimit: Schema.String.check(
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
      heading: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
      number: Schema.optionalKey(Schema.String),
      returnRoadUse: Schema.String.check(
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
      roadUse: Schema.optionalKey(Schema.String),
      callback: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('cb'))),
    }),
  ),
})

export const getSearchVersionNumberRoutedFilterPositionHeadingExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      position: Schema.String,
      heading: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      poiList: Schema.String,
      routingTimeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4000))),
    }),
  ),
})

export const postSearchVersionNumberRoutedFilterPositionHeadingExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      position: Schema.String,
      heading: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      routingTimeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4000))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      poiList: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            address: Schema.optionalKey(
              Schema.Struct({ freeformAddress: Schema.optionalKey(Schema.String) }),
            ),
            poi: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
            position: Schema.optionalKey(
              Schema.Struct({
                lat: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
                lon: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          poiList: [
            {
              address: { freeformAddress: '9500 Gilman Dr, San Diego, CA 92037' },
              poi: { name: 'University of California San Diego' },
              position: { lat: 32.87349, lon: -117.2378 },
            },
            {
              address: { freeformAddress: '7220 Trade St, San Diego, CA 92121' },
              poi: { name: 'Cleaire Advanced Emission Controls' },
              position: { lat: 37.83274, lon: -122.27631 },
            },
          ],
        },
      ],
    }),
  ),
})

export const getSearchVersionNumberRoutedSearchQueryPositionHeadingExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      position: Schema.String,
      heading: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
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
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      multiplier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      routingTimeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4000))),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      idxSet: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSearchVersionNumberSQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      idxSet: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const getSearchVersionNumberSearchQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      typeahead: Schema.String.check(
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      countrySet: Schema.optionalKey(Schema.String),
      lat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      lon: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      radius: Schema.optionalKey(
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
      topLeft: Schema.optionalKey(Schema.String),
      btmRight: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
      minFuzzyLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      maxFuzzyLevel: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      idxSet: Schema.optionalKey(Schema.String),
      view: Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('Unified')),
      ),
    }),
  ),
})

export const postSearchVersionNumberSearchAlongRouteQueryExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      query: Schema.String,
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      maxDetourTime: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(3600)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      route: Schema.optionalKey(
        Schema.Struct({
          points: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                lat: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
                lon: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          route: {
            points: [
              { lat: 37.7524152343544, lon: -122.43576049804686 },
              { lat: 37.70660472542312, lon: -122.43301391601562 },
              { lat: 37.712059855877314, lon: -122.36434936523438 },
              { lat: 37.75350561243041, lon: -122.37396240234374 },
            ],
          },
        },
      ],
    }),
  ),
})

export const getSearchVersionNumberStructuredGeocodeExtHandler = defineHandler({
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
        .pipe(Schema.decodeTo(Schema.Literal(2))),
      ext: Schema.Literals(['json', 'jsonp', 'js', 'xml']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.String,
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ofs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      streetNumber: Schema.optionalKey(Schema.String),
      streetName: Schema.optionalKey(Schema.String),
      crossStreet: Schema.optionalKey(Schema.String),
      municipality: Schema.optionalKey(Schema.String),
      municipalitySubdivision: Schema.optionalKey(Schema.String),
      countryTertiarySubdivision: Schema.optionalKey(Schema.String),
      countrySecondarySubdivision: Schema.optionalKey(Schema.String),
      countrySubdivision: Schema.optionalKey(Schema.String),
      postalCode: Schema.optionalKey(Schema.String),
      language: Schema.optionalKey(Schema.String),
      extendedPostalCodesFor: Schema.optionalKey(Schema.String),
    }),
  ),
})
