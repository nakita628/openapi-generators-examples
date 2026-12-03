import { Effect, Schema, SchemaTransformation } from 'effect'

export const AcceptParamsSchema = Schema.Literals([
  'application/json',
  'text/html',
  'media/*',
]).annotate({ jsonSchemaExamples: ['application/json'] })
export const ContentTypeParamsSchema = Schema.Literals([
  'application/x-www-form-urlencoded',
  'application/json',
  'multipart/form-data',
]).annotate({ jsonSchemaExamples: ['application/json'] })
export const DefaultCssParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
  .annotate({ jsonSchemaExamples: [false] })
export const HashParamsSchema = Schema.String
export const IdParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [1] })
export const IgnorePantryParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [false] })
export const IncludeNutritionParamsSchema = Schema.String.check(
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
export const IncludeTasteParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [false] })
export const IngredientsParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['carrots,tomatoes'],
})
export const LanguageParamsSchema = Schema.Literals(['en', 'de']).annotate({
  jsonSchemaExamples: ['en'],
})
export const LimitLicenseParamsSchema = Schema.String.check(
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
  .annotate({ jsonSchemaExamples: [true] })
export const NumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
  .annotate({ jsonSchemaExamples: [10] })
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(900))
export const QueryParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['burger'] })
export const RgbParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['75,192,192'] })
export const TagsParamsSchema = Schema.String
export const UsernameParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['dsky'] })

export const ApiKeySchemeSecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
