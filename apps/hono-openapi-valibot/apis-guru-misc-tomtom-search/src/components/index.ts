import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BtmRightParamsSchema = resolver(v.string())
export const CountryCodeParamsSchema = resolver(v.string())
export const CountrySecondarySubdivisionParamsSchema = resolver(v.string())
export const CountrySetParamsSchema = resolver(v.string())
export const CountrySubdivisionParamsSchema = resolver(v.string())
export const CountryTertiarySubdivisionParamsSchema = resolver(v.string())
export const CrossStreetParamsSchema = resolver(v.string())
export const ExtParamsSchema = resolver(v.picklist(['json', 'jsonp', 'js', 'xml']))
export const ExtendedPostalCodesForParamsSchema = resolver(v.string())
export const IdxSetParamsSchema = resolver(v.string())
export const LanguageParamsSchema = resolver(v.string())
export const LatParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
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
)
export const LonParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
)
export const MaxFuzzyLevelParamsSchema = resolver(
  v.pipe(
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
)
export const MinFuzzyLevelParamsSchema = resolver(
  v.pipe(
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
)
export const MunicipalityParamsSchema = resolver(v.string())
export const MunicipalitySubdivisionParamsSchema = resolver(v.string())
export const OfsParamsSchema = resolver(
  v.pipe(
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
)
export const PositionParamsSchema = resolver(v.string())
export const PostalCodeParamsSchema = resolver(v.string())
export const RadiusParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const RoutingTimeoutParamsSchema = resolver(
  v.pipe(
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
)
export const StoreResultParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const StreetNameParamsSchema = resolver(v.string())
export const StreetNumberParamsSchema = resolver(v.string())
export const TopLeftParamsSchema = resolver(v.string())
export const TypeaheadParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const VersionNumberParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', enum: [2] }),
    v.transform((input) => Number(input)),
    v.literal(2),
  ),
)
export const ViewParamsSchema = resolver(
  v.optional(v.picklist(['Unified', 'IN', 'PK', 'IL', 'MA']), 'Unified'),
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
