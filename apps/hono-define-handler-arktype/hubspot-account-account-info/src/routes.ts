import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiUsageSchema = type({
  collectedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the usage data was collected, in ISO 8601 format.'),
  currentUsage: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the current usage count of the API resource.',
  ),
  fetchStatus: type("'CACHED' | 'FAILURE' | 'NOTFOUND' | 'SUCCESS' | 'TIMEOUT'").describe(
    "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
  ),
  name: type('string').describe('The name of the API resource being tracked.'),
  'resetsAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the usage limit will reset, in ISO 8601 format.'),
  usageLimit: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the maximum allowable usage for the API resource.',
  ),
})

export type ApiUsage = typeof ApiUsageSchema.infer

export const CollectionResponseApiUsageNoPagingSchema = type({
  results: type(ApiUsageSchema)
    .array()
    .describe(
      'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
    ),
})

export type CollectionResponseApiUsageNoPaging =
  typeof CollectionResponseApiUsageNoPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail. It is a string.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. It is a string.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error. It is a string.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object containing context about the error condition. It maps property names to arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error, represented as a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PortalInformationResponseSeptember2026Schema = type({
  accountType: type("'APP_DEVELOPER' | 'DEVELOPER_TEST' | 'SANDBOX' | 'STANDARD'").describe(
    "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
  ),
  additionalCurrencies: type('string[]').describe(
    'An array of additional currencies supported by the portal, each represented as a string.',
  ),
  companyCurrency: type('string').describe(
    'The primary currency used by the company, represented as a string.',
  ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
    ),
  dataHostingLocation: type('string').describe(
    "The location where the portal's data is hosted, represented as a string.",
  ),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the HubSpot portal, represented as an integer.',
  ),
  'portalName?': type('string').describe('The name of the portal, represented as a string.'),
  timeZone: type('string').describe(
    'The time zone setting of the portal, represented as a string.',
  ),
  uiDomain: type('string').describe(
    "The domain used for the portal's user interface, represented as a string.",
  ),
  utcOffset: type('string').describe(
    "The UTC offset of the portal's time zone, represented as a string.",
  ),
  utcOffsetMilliseconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
    ),
})

export type PortalInformationResponseSeptember2026 =
  typeof PortalInformationResponseSeptember2026Schema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAccountInfo202609ApiUsageDailyPrivateAppsHandler = defineHandler({
  response: { '~standard': CollectionResponseApiUsageNoPagingSchema['~standard'] },
})

export const getAccountInfo202609DetailsHandler = defineHandler({
  response: { '~standard': PortalInformationResponseSeptember2026Schema['~standard'] },
})
