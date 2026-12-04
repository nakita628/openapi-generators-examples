import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ApiUsageSchema = Type.Object(
  {
    collectedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the usage data was collected, in ISO 8601 format.',
      examples: [null],
    }),
    currentUsage: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer indicating the current usage count of the API resource.',
      examples: [null],
    }),
    fetchStatus: Type.Union(
      [
        Type.Literal('CACHED'),
        Type.Literal('FAILURE'),
        Type.Literal('NOTFOUND'),
        Type.Literal('SUCCESS'),
        Type.Literal('TIMEOUT'),
      ],
      {
        description:
          "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
        examples: [null],
      },
    ),
    name: Type.String({
      description: 'The name of the API resource being tracked.',
      examples: [null],
    }),
    resetsAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the usage limit will reset, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    usageLimit: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the maximum allowable usage for the API resource.',
      examples: [null],
    }),
  },
  { ref: 'ApiUsage', examples: [null] },
)

export type ApiUsage = Static<typeof ApiUsageSchema>

export const CollectionResponseApiUsageNoPagingSchema = Type.Object(
  {
    results: Type.Array(ApiUsageSchema, {
      description:
        'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseApiUsageNoPaging', examples: [null] },
)

export type CollectionResponseApiUsageNoPaging = Static<
  typeof CollectionResponseApiUsageNoPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail. It is a string.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. It is a string.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object containing context about the error condition. It maps property names to arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const PortalInformationResponseSeptember2026Schema = Type.Object(
  {
    accountType: Type.Union(
      [
        Type.Literal('APP_DEVELOPER'),
        Type.Literal('DEVELOPER_TEST'),
        Type.Literal('SANDBOX'),
        Type.Literal('STANDARD'),
      ],
      {
        description:
          "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
        examples: [null],
      },
    ),
    additionalCurrencies: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of additional currencies supported by the portal, each represented as a string.',
      examples: [null],
    }),
    companyCurrency: Type.String({
      description: 'The primary currency used by the company, represented as a string.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    ),
    dataHostingLocation: Type.String({
      description: "The location where the portal's data is hosted, represented as a string.",
      examples: [null],
    }),
    portalId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The unique identifier for the HubSpot portal, represented as an integer.',
      examples: [null],
    }),
    portalName: Type.Optional(
      Type.String({
        description: 'The name of the portal, represented as a string.',
        examples: [null],
      }),
    ),
    timeZone: Type.String({
      description: 'The time zone setting of the portal, represented as a string.',
      examples: [null],
    }),
    uiDomain: Type.String({
      description: "The domain used for the portal's user interface, represented as a string.",
      examples: [null],
    }),
    utcOffset: Type.String({
      description: "The UTC offset of the portal's time zone, represented as a string.",
      examples: [null],
    }),
    utcOffsetMilliseconds: Type.Integer({
      description:
        "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
      examples: [null],
    }),
  },
  { ref: 'PortalInformationResponseSeptember2026', examples: [null] },
)

export type PortalInformationResponseSeptember2026 = Static<
  typeof PortalInformationResponseSeptember2026Schema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'account-info.security.read': '', 'account.audit_logs.read': '', oauth: '' },
    },
  },
  'x-hubspot-app-availability': {
    'account-info.security.read': { portal: ['public', 'private'], developer: false },
    'account.audit_logs.read': { user: ['public'], developer: false },
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
