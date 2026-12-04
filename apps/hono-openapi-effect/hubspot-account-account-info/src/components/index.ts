import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const ApiUsageSchema = Schema.Struct({
  collectedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the usage data was collected, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  currentUsage: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the current usage count of the API resource.',
    jsonSchemaExamples: [null],
  }),
  fetchStatus: Schema.Literals(['CACHED', 'FAILURE', 'NOTFOUND', 'SUCCESS', 'TIMEOUT']).annotate({
    description:
      "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the API resource being tracked.',
    jsonSchemaExamples: [null],
  }),
  resetsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the usage limit will reset, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  usageLimit: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the maximum allowable usage for the API resource.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ApiUsage' })

export type ApiUsage = Schema.Schema.Type<typeof ApiUsageSchema>

export const CollectionResponseApiUsageNoPagingSchema = Schema.Struct({
  results: Schema.Array(ApiUsageSchema).annotate({
    description:
      'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'CollectionResponseApiUsageNoPaging' })

export type CollectionResponseApiUsageNoPaging = Schema.Schema.Type<
  typeof CollectionResponseApiUsageNoPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field or parameter in which the error was found. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'ErrorDetail' })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'An object containing context about the error condition. It maps property names to arrays of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array providing further information about the error, with each item being an ErrorDetail object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    jsonSchemaExamples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PortalInformationResponseSeptember2026Schema = Schema.Struct({
  accountType: Schema.Literals(['APP_DEVELOPER', 'DEVELOPER_TEST', 'SANDBOX', 'STANDARD']).annotate(
    {
      description:
        "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
      jsonSchemaExamples: [null],
    },
  ),
  additionalCurrencies: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of additional currencies supported by the portal, each represented as a string.',
    jsonSchemaExamples: [null],
  }),
  companyCurrency: Schema.String.annotate({
    description: 'The primary currency used by the company, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
        jsonSchemaExamples: [null],
      }),
  ),
  dataHostingLocation: Schema.String.annotate({
    description: "The location where the portal's data is hosted, represented as a string.",
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the HubSpot portal, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  portalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the portal, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  timeZone: Schema.String.annotate({
    description: 'The time zone setting of the portal, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  uiDomain: Schema.String.annotate({
    description: "The domain used for the portal's user interface, represented as a string.",
    jsonSchemaExamples: [null],
  }),
  utcOffset: Schema.String.annotate({
    description: "The UTC offset of the portal's time zone, represented as a string.",
    jsonSchemaExamples: [null],
  }),
  utcOffsetMilliseconds: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PortalInformationResponseSeptember2026' })

export type PortalInformationResponseSeptember2026 = Schema.Schema.Type<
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
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)), example: null } },
}
