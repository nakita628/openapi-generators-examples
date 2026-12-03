import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  remaining_api_calls: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Remaining API calls quota' }),
  ),
  remaining_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Remaining concurrent requests' }),
  ),
  resets_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Next billing cycle start time (UNIX timestamp)',
    }),
  ),
}).annotate({ identifier: 'Account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error description' })),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PageErrorSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Response HTTP status code (403, 500, etc)',
    }),
  ),
  status_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response HTTP status message' }),
  ),
}).annotate({ identifier: 'PageError' })

export type PageError = Schema.Schema.Type<typeof PageErrorSchema>

export const SelectedAreasSchema = Schema.Array(Schema.String)
  .annotate({ description: 'Array of elements matched by selectors' })
  .annotate({ identifier: 'SelectedAreas' })

export type SelectedAreas = Schema.Schema.Type<typeof SelectedAreasSchema>

export const CountryParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('us')),
    ),
  ),
)
export const DeviceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('desktop')),
    ),
  ),
)
export const ErrorOn404ParamsSchema = resolver(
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
export const ErrorOnRedirectParamsSchema = resolver(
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
export const HeadersParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
)
export const JsParamsSchema = resolver(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const JsTimeoutParamsSchema = resolver(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(2000))),
  ),
)
export const PostUrlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProxyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['datacenter', 'residential']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
    ),
  ),
)
export const TimeoutParamsSchema = resolver(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30000))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
  ),
)
export const UrlParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
    'application/x-www-form-urlencoded': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)),
    },
    'application/xml': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
    'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
  },
  description: 'Request body to pass to the target page',
}

export const _400Response = {
  content: {
    'application/json': {
      example: { message: 'Invalid CSS selector' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Parameters validation error',
}
export const _402Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: "Billing issue, probably you've ran out of credits",
}
export const _403Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Wrong API key',
}
export const _429Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Too many concurrent requests',
}
export const _500Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Unexpected error, try again or contact support@webscraping.ai',
}
export const _502Response = {
  content: {
    'application/json': {
      example: { status_code: 500, status_message: 'Some website error' },
      schema: resolver(Schema.toStandardSchemaV1(PageErrorSchema)),
    },
  },
  description: 'Non-2xx and non-404 HTTP status code on the target page',
}
export const _504Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Timeout error, try increasing timeout parameter value',
}
