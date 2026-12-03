import * as z from 'zod'

export const BtmRightParamsSchema = z.string()
export const CountryCodeParamsSchema = z.string()
export const CountrySecondarySubdivisionParamsSchema = z.string()
export const CountrySetParamsSchema = z.string()
export const CountrySubdivisionParamsSchema = z.string()
export const CountryTertiarySubdivisionParamsSchema = z.string()
export const CrossStreetParamsSchema = z.string()
export const ExtParamsSchema = z.enum(['json', 'jsonp', 'js', 'xml'])
export const ExtendedPostalCodesForParamsSchema = z.string()
export const IdxSetParamsSchema = z.string()
export const LanguageParamsSchema = z.string()
export const LatParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(100),
  )
  .default(10)
export const LonParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const MaxFuzzyLevelParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(4),
  )
  .default(2)
export const MinFuzzyLevelParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(4),
  )
  .default(1)
export const MunicipalityParamsSchema = z.string()
export const MunicipalitySubdivisionParamsSchema = z.string()
export const OfsParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().max(1900),
  )
  .default(0)
export const PositionParamsSchema = z.string()
export const PostalCodeParamsSchema = z.string()
export const RadiusParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const RoutingTimeoutParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(4000)
export const StoreResultParamsSchema = z.stringbool().default(false)
export const StreetNameParamsSchema = z.string()
export const StreetNumberParamsSchema = z.string()
export const TopLeftParamsSchema = z.string()
export const TypeaheadParamsSchema = z.stringbool().default(false)
export const VersionNumberParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.literal(2),
)
export const ViewParamsSchema = z.enum(['Unified', 'IN', 'PK', 'IL', 'MA']).default('Unified')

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
