import { t } from 'elysia'

export const ApiUsageSchema = t.Object(
  {
    collectedAt: t.Date({
      example: null,
      description: 'The date and time when the usage data was collected, in ISO 8601 format.',
    }),
    currentUsage: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the current usage count of the API resource.',
    }),
    fetchStatus: t.UnionEnum(['CACHED', 'FAILURE', 'NOTFOUND', 'SUCCESS', 'TIMEOUT'], {
      example: null,
      description:
        "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
      default: undefined,
    }),
    name: t.String({ example: null, description: 'The name of the API resource being tracked.' }),
    resetsAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the usage limit will reset, in ISO 8601 format.',
      }),
    ),
    usageLimit: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the maximum allowable usage for the API resource.',
    }),
  },
  { example: null },
)

export const CollectionResponseApiUsageNoPagingSchema = t.Object(
  {
    results: t.Array(ApiUsageSchema, {
      example: null,
      description:
        'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description: 'The status code associated with the error detail. It is a string.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. It is a string.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object containing context about the error condition. It maps property names to arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PortalInformationResponseSeptember2026Schema = t.Object(
  {
    accountType: t.UnionEnum(['APP_DEVELOPER', 'DEVELOPER_TEST', 'SANDBOX', 'STANDARD'], {
      example: null,
      description:
        "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
      default: undefined,
    }),
    additionalCurrencies: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of additional currencies supported by the portal, each represented as a string.',
    }),
    companyCurrency: t.String({
      example: null,
      description: 'The primary currency used by the company, represented as a string.',
    }),
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
      }),
    ),
    dataHostingLocation: t.String({
      example: null,
      description: "The location where the portal's data is hosted, represented as a string.",
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier for the HubSpot portal, represented as an integer.',
    }),
    portalName: t.Optional(
      t.String({ example: null, description: 'The name of the portal, represented as a string.' }),
    ),
    timeZone: t.String({
      example: null,
      description: 'The time zone setting of the portal, represented as a string.',
    }),
    uiDomain: t.String({
      example: null,
      description: "The domain used for the portal's user interface, represented as a string.",
    }),
    utcOffset: t.String({
      example: null,
      description: "The UTC offset of the portal's time zone, represented as a string.",
    }),
    utcOffsetMilliseconds: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
    }),
  },
  { example: null },
)
