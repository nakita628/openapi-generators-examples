import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BtmRightParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CountryCodeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CountrySecondarySubdivisionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const CountrySetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CountrySubdivisionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CountryTertiarySubdivisionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const CrossStreetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExtParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'jsonp', 'js', 'xml'])),
)
export const ExtendedPostalCodesForParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IdxSetParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LanguageParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LatParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
  ),
)
export const LonParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const MaxFuzzyLevelParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
  ),
)
export const MinFuzzyLevelParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(4))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const MunicipalityParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MunicipalitySubdivisionParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const OfsParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1900))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const PositionParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PostalCodeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const RadiusParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const RoutingTimeoutParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(4000))),
  ),
)
export const StoreResultParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const StreetNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const StreetNumberParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TopLeftParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const TypeaheadParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
  ),
)
export const VersionNumberParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .pipe(Schema.decodeTo(Schema.Literal(2))),
  ),
)
export const ViewParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['Unified', 'IN', 'PK', 'IL', 'MA']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('Unified')),
    ),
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
