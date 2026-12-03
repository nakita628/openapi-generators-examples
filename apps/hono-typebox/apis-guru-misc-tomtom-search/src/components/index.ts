import { Type, Codec } from 'typebox'

export const BtmRightParamsSchema = Type.String()
export const CountryCodeParamsSchema = Type.String()
export const CountrySecondarySubdivisionParamsSchema = Type.String()
export const CountrySetParamsSchema = Type.String()
export const CountrySubdivisionParamsSchema = Type.String()
export const CountryTertiarySubdivisionParamsSchema = Type.String()
export const CrossStreetParamsSchema = Type.String()
export const ExtParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('jsonp'),
  Type.Literal('js'),
  Type.Literal('xml'),
])
export const ExtendedPostalCodesForParamsSchema = Type.String()
export const IdxSetParamsSchema = Type.String()
export const LanguageParamsSchema = Type.String()
export const LatParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
    (value) => Number.isFinite(Number(value)),
    () => 'must be a finite number',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const LimitParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) <= 100,
      () => 'must be <= 100',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const LonParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
    (value) => Number.isFinite(Number(value)),
    () => 'must be a finite number',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const MaxFuzzyLevelParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 4,
      () => 'must be <= 4',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const MinFuzzyLevelParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 4,
      () => 'must be <= 4',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const MunicipalityParamsSchema = Type.String()
export const MunicipalitySubdivisionParamsSchema = Type.String()
export const OfsParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
      (value) => Number(value) <= 1900,
      () => 'must be <= 1900',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const PositionParamsSchema = Type.String()
export const PostalCodeParamsSchema = Type.String()
export const RadiusParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
    (value) => Number.isSafeInteger(Number(value)),
    () => 'must be a safe integer',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const RoutingTimeoutParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4000' }),
      (value) => Number.isSafeInteger(Number(value)),
      () => 'must be a safe integer',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const StoreResultParamsSchema = Type.Optional(
  Codec(
    Type.String({
      pattern:
        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      default: 'false',
    }),
  )
    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
    .Encode((value) => (value ? 'true' : 'false')),
)
export const StreetNameParamsSchema = Type.String()
export const StreetNumberParamsSchema = Type.String()
export const TopLeftParamsSchema = Type.String()
export const TypeaheadParamsSchema = Type.Optional(
  Codec(
    Type.String({
      pattern:
        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      default: 'false',
    }),
  )
    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
    .Encode((value) => (value ? 'true' : 'false')),
)
export const VersionNumberParamsSchema = Type.Literal(2)
export const ViewParamsSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Unified'),
      Type.Literal('IN'),
      Type.Literal('PK'),
      Type.Literal('IL'),
      Type.Literal('MA'),
    ],
    { default: 'Unified' },
  ),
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
