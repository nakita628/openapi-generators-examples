import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BtmRightParamsSchema = v.string()
export const CountryCodeParamsSchema = v.string()
export const CountrySecondarySubdivisionParamsSchema = v.string()
export const CountrySetParamsSchema = v.string()
export const CountrySubdivisionParamsSchema = v.string()
export const CountryTertiarySubdivisionParamsSchema = v.string()
export const CrossStreetParamsSchema = v.string()
export const ExtParamsSchema = v.picklist(['json', 'jsonp', 'js', 'xml'])
export const ExtendedPostalCodesForParamsSchema = v.string()
export const IdxSetParamsSchema = v.string()
export const LanguageParamsSchema = v.string()
export const LatParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const LonParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)
export const MaxFuzzyLevelParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(4),
    ),
    '2',
  ),
  v.metadata({ default: 2 }),
)
export const MinFuzzyLevelParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(4),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const MunicipalityParamsSchema = v.string()
export const MunicipalitySubdivisionParamsSchema = v.string()
export const OfsParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 1900 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(1900),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const PositionParamsSchema = v.string()
export const PostalCodeParamsSchema = v.string()
export const RadiusParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const RoutingTimeoutParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '4000',
  ),
  v.metadata({ default: 4000 }),
)
export const StoreResultParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const StreetNameParamsSchema = v.string()
export const StreetNumberParamsSchema = v.string()
export const TopLeftParamsSchema = v.string()
export const TypeaheadParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  'false',
)
export const VersionNumberParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', enum: [2] }),
  v.transform((input) => Number(input)),
  v.literal(2),
)
export const ViewParamsSchema = v.optional(
  v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']),
  'Unified',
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
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    ext: v.literal('json'),
  }),
  query: v.object({
    geometries: v.string(),
    geometriesZoom: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22],
        }),
        v.transform((input) => Number(input)),
        v.union([
          v.literal(0),
          v.literal(1),
          v.literal(2),
          v.literal(3),
          v.literal(4),
          v.literal(5),
          v.literal(6),
          v.literal(7),
          v.literal(8),
          v.literal(9),
          v.literal(10),
          v.literal(11),
          v.literal(12),
          v.literal(13),
          v.literal(14),
          v.literal(15),
          v.literal(16),
          v.literal(17),
          v.literal(18),
          v.literal(19),
          v.literal(20),
          v.literal(21),
          v.literal(22),
        ]),
      ),
    ),
  }),
})

export const getSearchVersionNumberCSCategoryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    category: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    idxSet: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberCategorySearchQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberGeocodeQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    storeResult: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberGeometryFilterExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({ geometryList: v.string(), poiList: v.string() }),
})

export const postSearchVersionNumberGeometryFilterExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        geometryList: v.array(
          v.partial(
            v.object({
              position: v.string(),
              radius: v.pipe(v.number(), v.integer()),
              type: v.string(),
              vertices: v.array(v.string()),
            }),
          ),
        ),
        poiList: v.array(
          v.partial(
            v.object({
              address: v.partial(v.object({ freeformAddress: v.string() })),
              poi: v.partial(v.object({ name: v.string() })),
              position: v.partial(
                v.object({
                  lat: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  lon: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    geometryList: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    idxSet: v.optional(v.string()),
  }),
})

export const postSearchVersionNumberGeometrySearchQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    idxSet: v.optional(v.string()),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        geometryList: v.array(
          v.partial(
            v.object({
              position: v.string(),
              radius: v.pipe(v.number(), v.integer()),
              type: v.string(),
              vertices: v.array(v.string()),
            }),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    lat: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    lon: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    radius: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 50000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(50000),
        ),
        '10000',
      ),
      v.metadata({ default: 10000 }),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    minFuzzyLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxFuzzyLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    idxSet: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberPoiSearchQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberReverseGeocodeCrossStreetPositionExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    position: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    spatialKeys: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    heading: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10000',
      ),
      v.metadata({ default: 10000 }),
    ),
    language: v.optional(v.string()),
  }),
})

export const getSearchVersionNumberReverseGeocodePositionExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    position: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    spatialKeys: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    returnSpeedLimit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    heading: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10000',
      ),
      v.metadata({ default: 10000 }),
    ),
    number: v.optional(v.string()),
    returnRoadUse: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    roadUse: v.optional(v.string()),
    callback: v.optional(v.string(), 'cb'),
  }),
})

export const getSearchVersionNumberRoutedFilterPositionHeadingExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    position: v.string(),
    heading: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    poiList: v.string(),
    routingTimeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '4000',
      ),
      v.metadata({ default: 4000 }),
    ),
  }),
})

export const postSearchVersionNumberRoutedFilterPositionHeadingExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    position: v.string(),
    heading: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    routingTimeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '4000',
      ),
      v.metadata({ default: 4000 }),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        poiList: v.array(
          v.partial(
            v.object({
              address: v.partial(v.object({ freeformAddress: v.string() })),
              poi: v.partial(v.object({ name: v.string() })),
              position: v.partial(
                v.object({
                  lat: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  lon: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    position: v.string(),
    heading: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({
        type: 'number',
        minimum: -3.4028234663852886e38,
        maximum: 3.4028234663852886e38,
      }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    multiplier: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    routingTimeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '4000',
      ),
      v.metadata({ default: 4000 }),
    ),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    idxSet: v.optional(v.string()),
  }),
})

export const getSearchVersionNumberSQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    idxSet: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const getSearchVersionNumberSearchQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    typeahead: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    countrySet: v.optional(v.string()),
    lat: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    lon: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    radius: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    topLeft: v.optional(v.string()),
    btmRight: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
    minFuzzyLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    maxFuzzyLevel: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(4),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    idxSet: v.optional(v.string()),
    view: v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
  }),
})

export const postSearchVersionNumberSearchAlongRouteQueryExtHandler = defineHandler({
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    query: v.string(),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    maxDetourTime: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', maximum: 3600 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.maxValue(3600),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  json: v.pipe(
    v.partial(
      v.object({
        route: v.partial(
          v.object({
            points: v.array(
              v.partial(
                v.object({
                  lat: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  lon: v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    v.metadata({
      examples: [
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
  param: v.object({
    versionNumber: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', enum: [2] }),
      v.transform((input) => Number(input)),
      v.literal(2),
    ),
    ext: v.picklist(['json', 'jsonp', 'js', 'xml']),
  }),
  query: v.object({
    countryCode: v.string(),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ofs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1900 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1900),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    streetNumber: v.optional(v.string()),
    streetName: v.optional(v.string()),
    crossStreet: v.optional(v.string()),
    municipality: v.optional(v.string()),
    municipalitySubdivision: v.optional(v.string()),
    countryTertiarySubdivision: v.optional(v.string()),
    countrySecondarySubdivision: v.optional(v.string()),
    countrySubdivision: v.optional(v.string()),
    postalCode: v.optional(v.string()),
    language: v.optional(v.string()),
    extendedPostalCodesFor: v.optional(v.string()),
  }),
})
