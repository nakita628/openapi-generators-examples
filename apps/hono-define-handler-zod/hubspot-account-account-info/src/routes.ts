import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiUsageSchema = z
  .object({
    collectedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the usage data was collected, in ISO 8601 format.',
        examples: [null],
      }),
    currentUsage: z
      .int32()
      .meta({
        description: 'An integer indicating the current usage count of the API resource.',
        examples: [null],
      }),
    fetchStatus: z
      .enum(['CACHED', 'FAILURE', 'NOTFOUND', 'SUCCESS', 'TIMEOUT'])
      .meta({
        description:
          "The status of the data fetch operation. Valid values include 'SUCCESS', 'TIMEOUT', 'FAILURE', 'CACHED', and 'NOTFOUND'.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the API resource being tracked.', examples: [null] }),
    resetsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the usage limit will reset, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    usageLimit: z
      .int32()
      .meta({
        description: 'An integer representing the maximum allowable usage for the API resource.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ApiUsage = z.infer<typeof ApiUsageSchema>

export const CollectionResponseApiUsageNoPagingSchema = z
  .object({
    results: z
      .array(ApiUsageSchema)
      .meta({
        description:
          'An array of API usage records, each detailing the usage metrics for a specific API. Each record includes information such as the name of the API, usage limits, current usage, and the status of the data fetch.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseApiUsageNoPaging = z.infer<
  typeof CollectionResponseApiUsageNoPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'The status code associated with the error detail. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object where each key is a string and each value is an array of strings.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          'The name of the field or parameter in which the error was found. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing context about the error condition. It maps property names to arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, represented as a UUID. Include this value with any error reports or support tickets.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps. Each value is a string.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PortalInformationResponseSeptember2026Schema = z
  .object({
    accountType: z
      .enum(['APP_DEVELOPER', 'DEVELOPER_TEST', 'SANDBOX', 'STANDARD'])
      .meta({
        description:
          "The type of account associated with the portal. Valid values include 'STANDARD', 'DEVELOPER_TEST', 'SANDBOX', and 'APP_DEVELOPER'.",
        examples: [null],
      }),
    additionalCurrencies: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of additional currencies supported by the portal, each represented as a string.',
        examples: [null],
      }),
    companyCurrency: z
      .string()
      .meta({
        description: 'The primary currency used by the company, represented as a string.',
        examples: [null],
      }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the portal was created, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      })
      .exactOptional(),
    dataHostingLocation: z
      .string()
      .meta({
        description: "The location where the portal's data is hosted, represented as a string.",
        examples: [null],
      }),
    portalId: z
      .int32()
      .meta({
        description: 'The unique identifier for the HubSpot portal, represented as an integer.',
        examples: [null],
      }),
    portalName: z
      .string()
      .meta({ description: 'The name of the portal, represented as a string.', examples: [null] })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description: 'The time zone setting of the portal, represented as a string.',
        examples: [null],
      }),
    uiDomain: z
      .string()
      .meta({
        description: "The domain used for the portal's user interface, represented as a string.",
        examples: [null],
      }),
    utcOffset: z
      .string()
      .meta({
        description: "The UTC offset of the portal's time zone, represented as a string.",
        examples: [null],
      }),
    utcOffsetMilliseconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "The UTC offset of the portal's time zone in milliseconds, represented as an integer.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PortalInformationResponseSeptember2026 = z.infer<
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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAccountInfo202609ApiUsageDailyPrivateAppsHandler = defineHandler({
  response: CollectionResponseApiUsageNoPagingSchema,
})

export const getAccountInfo202609DetailsHandler = defineHandler({
  response: PortalInformationResponseSeptember2026Schema,
})
