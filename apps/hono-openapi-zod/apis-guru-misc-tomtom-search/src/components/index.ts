import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BtmRightParamsSchema = resolver(z.string())
export const CountryCodeParamsSchema = resolver(z.string())
export const CountrySecondarySubdivisionParamsSchema = resolver(z.string())
export const CountrySetParamsSchema = resolver(z.string())
export const CountrySubdivisionParamsSchema = resolver(z.string())
export const CountryTertiarySubdivisionParamsSchema = resolver(z.string())
export const CrossStreetParamsSchema = resolver(z.string())
export const ExtParamsSchema = resolver(z.enum(['json', 'jsonp', 'js', 'xml']))
export const ExtendedPostalCodesForParamsSchema = resolver(z.string())
export const IdxSetParamsSchema = resolver(z.string())
export const LanguageParamsSchema = resolver(z.string())
export const LatParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(100),
    )
    .default(10),
)
export const LonParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const MaxFuzzyLevelParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(4),
    )
    .default(2),
)
export const MinFuzzyLevelParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(4),
    )
    .default(1),
)
export const MunicipalityParamsSchema = resolver(z.string())
export const MunicipalitySubdivisionParamsSchema = resolver(z.string())
export const OfsParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(1900),
    )
    .default(0),
)
export const PositionParamsSchema = resolver(z.string())
export const PostalCodeParamsSchema = resolver(z.string())
export const RadiusParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const RoutingTimeoutParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(4000),
)
export const StoreResultParamsSchema = resolver(z.stringbool().default(false))
export const StreetNameParamsSchema = resolver(z.string())
export const StreetNumberParamsSchema = resolver(z.string())
export const TopLeftParamsSchema = resolver(z.string())
export const TypeaheadParamsSchema = resolver(z.stringbool().default(false))
export const VersionNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.literal(2),
  ),
)
export const ViewParamsSchema = resolver(
  z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified'),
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
