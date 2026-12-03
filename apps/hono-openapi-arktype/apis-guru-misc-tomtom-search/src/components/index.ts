import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const BtmRightParamsSchema = resolver(type('string'))
export const CountryCodeParamsSchema = resolver(type('string'))
export const CountrySecondarySubdivisionParamsSchema = resolver(type('string'))
export const CountrySetParamsSchema = resolver(type('string'))
export const CountrySubdivisionParamsSchema = resolver(type('string'))
export const CountryTertiarySubdivisionParamsSchema = resolver(type('string'))
export const CrossStreetParamsSchema = resolver(type('string'))
export const ExtParamsSchema = resolver(type("'json' | 'jsonp' | 'js' | 'xml'"))
export const ExtendedPostalCodesForParamsSchema = resolver(type('string'))
export const IdxSetParamsSchema = resolver(type('string'))
export const LanguageParamsSchema = resolver(type('string'))
export const LatParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer <= 100'),
)
export const LonParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const MaxFuzzyLevelParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 4'),
)
export const MinFuzzyLevelParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 4'),
)
export const MunicipalityParamsSchema = resolver(type('string'))
export const MunicipalitySubdivisionParamsSchema = resolver(type('string'))
export const OfsParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer <= 1900'),
)
export const PositionParamsSchema = resolver(type('string'))
export const PostalCodeParamsSchema = resolver(type('string'))
export const RadiusParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const RoutingTimeoutParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const StoreResultParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const StreetNameParamsSchema = resolver(type('string'))
export const StreetNumberParamsSchema = resolver(type('string'))
export const TopLeftParamsSchema = resolver(type('string'))
export const TypeaheadParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const VersionNumberParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('2'),
)
export const ViewParamsSchema = resolver(type("'Unified' | 'IN' | 'PK' | 'IL' | 'MA'"))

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
