import { type } from 'arktype'

export const BtmRightParamsSchema = type('string')
export const CountryCodeParamsSchema = type('string')
export const CountrySecondarySubdivisionParamsSchema = type('string')
export const CountrySetParamsSchema = type('string')
export const CountrySubdivisionParamsSchema = type('string')
export const CountryTertiarySubdivisionParamsSchema = type('string')
export const CrossStreetParamsSchema = type('string')
export const ExtParamsSchema = type("'json' | 'jsonp' | 'js' | 'xml'")
export const ExtendedPostalCodesForParamsSchema = type('string')
export const IdxSetParamsSchema = type('string')
export const LanguageParamsSchema = type('string')
export const LatParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 100')
export const LonParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const MaxFuzzyLevelParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 4')
export const MinFuzzyLevelParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 4')
export const MunicipalityParamsSchema = type('string')
export const MunicipalitySubdivisionParamsSchema = type('string')
export const OfsParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer <= 1900')
export const PositionParamsSchema = type('string')
export const PostalCodeParamsSchema = type('string')
export const RadiusParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const RoutingTimeoutParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const StoreResultParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const StreetNameParamsSchema = type('string')
export const StreetNumberParamsSchema = type('string')
export const TopLeftParamsSchema = type('string')
export const TypeaheadParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const VersionNumberParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('2')
export const ViewParamsSchema = type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'")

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
