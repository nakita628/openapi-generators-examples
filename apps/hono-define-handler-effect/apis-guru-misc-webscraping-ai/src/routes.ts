import { defineHandler } from 'hono/factory'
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
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const ErrorSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error description' })),
})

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
})

export type PageError = Schema.Schema.Type<typeof PageErrorSchema>

export const SelectedAreasSchema = Schema.Array(Schema.String).annotate({
  description: 'Array of elements matched by selectors',
})

export type SelectedAreas = Schema.Schema.Type<typeof SelectedAreasSchema>

export const CountryParamsSchema = Schema.Literals([
  'us',
  'gb',
  'de',
  'it',
  'fr',
  'ca',
  'es',
  'ru',
  'jp',
  'kr',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('us')))
export const DeviceParamsSchema = Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('desktop')),
)
export const ErrorOn404ParamsSchema = Schema.String.check(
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
export const ErrorOnRedirectParamsSchema = Schema.String.check(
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
export const HeadersParamsSchema = Schema.Record(Schema.String, Schema.String)
export const JsParamsSchema = Schema.String.check(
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
export const JsTimeoutParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(2000)))
export const PostUrlParamsSchema = Schema.String
export const ProxyParamsSchema = Schema.Literals(['datacenter', 'residential']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
)
export const TimeoutParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000)))
export const UrlParamsSchema = Schema.String

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: Schema.Unknown },
    'application/x-www-form-urlencoded': { schema: Schema.Unknown },
    'application/xml': { schema: Schema.Unknown },
    'text/plain': { schema: Schema.String },
  },
  description: 'Request body to pass to the target page',
}

export const _400Response = {
  content: {
    'application/json': { example: { message: 'Invalid CSS selector' }, schema: ErrorSchema },
  },
  description: 'Parameters validation error',
}
export const _402Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: "Billing issue, probably you've ran out of credits",
}
export const _403Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Wrong API key',
}
export const _429Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Too many concurrent requests',
}
export const _500Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Unexpected error, try again or contact support@webscraping.ai',
}
export const _502Response = {
  content: {
    'application/json': {
      example: { status_code: 500, status_message: 'Some website error' },
      schema: PageErrorSchema,
    },
  },
  description: 'Non-2xx and non-404 HTTP status code on the target page',
}
export const _504Response = {
  content: { 'application/json': { example: { message: 'Some error' }, schema: ErrorSchema } },
  description: 'Timeout error, try increasing timeout parameter value',
}

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String,
      headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      js: Schema.String.check(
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
      js_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      proxy: Schema.Literals(['datacenter', 'residential']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
      ),
      country: Schema.Literals(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('us')),
      ),
      device: Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desktop')),
      ),
      error_on_404: Schema.String.check(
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
      error_on_redirect: Schema.String.check(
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
    }),
  ),
})

export const getSelectedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selector: Schema.optionalKey(Schema.String),
      url: Schema.String,
      headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      js: Schema.String.check(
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
      js_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      proxy: Schema.Literals(['datacenter', 'residential']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
      ),
      country: Schema.Literals(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('us')),
      ),
      device: Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desktop')),
      ),
      error_on_404: Schema.String.check(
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
      error_on_redirect: Schema.String.check(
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
    }),
  ),
})

export const getSelectedMultipleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      selectors: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      url: Schema.String,
      headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      js: Schema.String.check(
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
      js_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      proxy: Schema.Literals(['datacenter', 'residential']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
      ),
      country: Schema.Literals(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('us')),
      ),
      device: Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desktop')),
      ),
      error_on_404: Schema.String.check(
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
      error_on_redirect: Schema.String.check(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SelectedAreasSchema),
})
