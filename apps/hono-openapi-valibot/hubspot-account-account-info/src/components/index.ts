import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiUsageSchema = v.pipe(
  v.pipe(
    v.object({
      collectedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the usage data was collected, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      currentUsage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the current usage count of the API resource.'),
        v.metadata({ examples: [null] }),
      ),
      fetchStatus: v.pipe(
        v.picklist(['CACHED', 'FAILURE', 'NOTFOUND', 'SUCCESS', 'TIMEOUT']),
        v.description(
          "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the API resource being tracked.'),
        v.metadata({ examples: [null] }),
      ),
      resetsAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the usage limit will reset, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      usageLimit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the maximum allowable usage for the API resource.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ApiUsage' }),
)

export type ApiUsage = v.InferOutput<typeof ApiUsageSchema>

export const CollectionResponseApiUsageNoPagingSchema = v.pipe(
  v.pipe(
    v.object({
      results: v.pipe(
        v.array(ApiUsageSchema),
        v.description(
          'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseApiUsageNoPaging' }),
)

export type CollectionResponseApiUsageNoPaging = v.InferOutput<
  typeof CollectionResponseApiUsageNoPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the field or parameter in which the error was found. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An object containing context about the error condition. It maps property names to arrays of strings.',
          ),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'An array providing further information about the error, with each item being an ErrorDetail object.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PortalInformationResponseSeptember2026Schema = v.pipe(
  v.pipe(
    v.object({
      accountType: v.pipe(
        v.picklist(['APP_DEVELOPER', 'DEVELOPER_TEST', 'SANDBOX', 'STANDARD']),
        v.description(
          "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      additionalCurrencies: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of additional currencies supported by the portal, each represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      companyCurrency: v.pipe(
        v.string(),
        v.description('The primary currency used by the company, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      dataHostingLocation: v.pipe(
        v.string(),
        v.description("The location where the portal's data is hosted, represented as a string."),
        v.metadata({ examples: [null] }),
      ),
      portalId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier for the HubSpot portal, represented as an integer.'),
        v.metadata({ examples: [null] }),
      ),
      portalName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the portal, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timeZone: v.pipe(
        v.string(),
        v.description('The time zone setting of the portal, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      uiDomain: v.pipe(
        v.string(),
        v.description("The domain used for the portal's user interface, represented as a string."),
        v.metadata({ examples: [null] }),
      ),
      utcOffset: v.pipe(
        v.string(),
        v.description("The UTC offset of the portal's time zone, represented as a string."),
        v.metadata({ examples: [null] }),
      ),
      utcOffsetMilliseconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PortalInformationResponseSeptember2026' }),
)

export type PortalInformationResponseSeptember2026 = v.InferOutput<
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
