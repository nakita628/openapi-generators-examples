import { Type, Codec, type Static } from 'typebox'

export const AccountSchema = Type.Object({
  remaining_api_calls: Type.Optional(Type.Integer({ description: 'Remaining API calls quota' })),
  remaining_concurrency: Type.Optional(
    Type.Integer({ description: 'Remaining concurrent requests' }),
  ),
  resets_at: Type.Optional(
    Type.Integer({ description: 'Next billing cycle start time (UNIX timestamp)' }),
  ),
})

export type Account = Static<typeof AccountSchema>

export const ErrorSchema = Type.Object({
  message: Type.Optional(Type.String({ description: 'Error description' })),
})

export type Error = Static<typeof ErrorSchema>

export const PageErrorSchema = Type.Object({
  status_code: Type.Optional(
    Type.Integer({ description: 'Response HTTP status code (403, 500, etc)' }),
  ),
  status_message: Type.Optional(Type.String({ description: 'Response HTTP status message' })),
})

export type PageError = Static<typeof PageErrorSchema>

export const SelectedAreasSchema = Type.Array(Type.String(), {
  description: 'Array of elements matched by selectors',
})

export type SelectedAreas = Static<typeof SelectedAreasSchema>

export const CountryParamsSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('us'),
      Type.Literal('gb'),
      Type.Literal('de'),
      Type.Literal('it'),
      Type.Literal('fr'),
      Type.Literal('ca'),
      Type.Literal('es'),
      Type.Literal('ru'),
      Type.Literal('jp'),
      Type.Literal('kr'),
    ],
    { default: 'us' },
  ),
)
export const DeviceParamsSchema = Type.Optional(
  Type.Union([Type.Literal('desktop'), Type.Literal('mobile'), Type.Literal('tablet')], {
    default: 'desktop',
  }),
)
export const ErrorOn404ParamsSchema = Type.Optional(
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
export const ErrorOnRedirectParamsSchema = Type.Optional(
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
export const HeadersParamsSchema = Type.Record(Type.String(), Type.String())
export const JsParamsSchema = Type.Optional(
  Codec(
    Type.String({
      pattern:
        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      default: 'true',
    }),
  )
    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
    .Encode((value) => (value ? 'true' : 'false')),
)
export const JsTimeoutParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '2000' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 20000,
      () => 'must be <= 20000',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const PostUrlParamsSchema = Type.String()
export const ProxyParamsSchema = Type.Optional(
  Type.Union([Type.Literal('datacenter'), Type.Literal('residential')], { default: 'datacenter' }),
)
export const TimeoutParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
      (value) => Number(value) <= 30000,
      () => 'must be <= 30000',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const UrlParamsSchema = Type.String()

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: Type.Any() },
    'application/x-www-form-urlencoded': { schema: Type.Any() },
    'application/xml': { schema: Type.Any() },
    'text/plain': { schema: Type.String() },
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
