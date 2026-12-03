import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Object(
  {
    remaining_api_calls: Type.Optional(Type.Integer({ description: 'Remaining API calls quota' })),
    remaining_concurrency: Type.Optional(
      Type.Integer({ description: 'Remaining concurrent requests' }),
    ),
    resets_at: Type.Optional(
      Type.Integer({ description: 'Next billing cycle start time (UNIX timestamp)' }),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const ErrorSchema = Type.Object(
  { message: Type.Optional(Type.String({ description: 'Error description' })) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PageErrorSchema = Type.Object(
  {
    status_code: Type.Optional(
      Type.Integer({ description: 'Response HTTP status code (403, 500, etc)' }),
    ),
    status_message: Type.Optional(Type.String({ description: 'Response HTTP status message' })),
  },
  { ref: 'PageError' },
)

export type PageError = Static<typeof PageErrorSchema>

export const SelectedAreasSchema = Type.Array(Type.String(), {
  ref: 'SelectedAreas',
  description: 'Array of elements matched by selectors',
})

export type SelectedAreas = Static<typeof SelectedAreasSchema>

export const CountryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
    ),
  ),
)
export const DeviceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('desktop'), Type.Literal('mobile'), Type.Literal('tablet')], {
        default: 'desktop',
      }),
    ),
  ),
)
export const ErrorOn404ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ErrorOnRedirectParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const HeadersParamsSchema = resolver(
  toStandardSchemaV1(Type.Record(Type.String(), Type.String())),
)
export const JsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const JsTimeoutParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
    ),
  ),
)
export const PostUrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProxyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('datacenter'), Type.Literal('residential')], {
        default: 'datacenter',
      }),
    ),
  ),
)
export const TimeoutParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
    ),
  ),
)
export const UrlParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const BodyRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) },
    'application/x-www-form-urlencoded': { schema: resolver(toStandardSchemaV1(Type.Any())) },
    'application/xml': { schema: resolver(toStandardSchemaV1(Type.Any())) },
    'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) },
  },
  description: 'Request body to pass to the target page',
}

export const _400Response = {
  content: {
    'application/json': {
      example: { message: 'Invalid CSS selector' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Parameters validation error',
}
export const _402Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: "Billing issue, probably you've ran out of credits",
}
export const _403Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Wrong API key',
}
export const _429Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Too many concurrent requests',
}
export const _500Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Unexpected error, try again or contact support@webscraping.ai',
}
export const _502Response = {
  content: {
    'application/json': {
      example: { status_code: 500, status_message: 'Some website error' },
      schema: resolver(toStandardSchemaV1(PageErrorSchema)),
    },
  },
  description: 'Non-2xx and non-404 HTTP status code on the target page',
}
export const _504Response = {
  content: {
    'application/json': {
      example: { message: 'Some error' },
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
    },
  },
  description: 'Timeout error, try increasing timeout parameter value',
}
