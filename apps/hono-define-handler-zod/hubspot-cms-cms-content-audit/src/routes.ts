import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CmsAuditLoggingExportFiltersSchema = z
  .object({
    objectType: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of strings representing the types of objects to filter by during the export. Valid object types include 'BLOG', 'BLOG_POST', 'LANDING_PAGE', 'WEBSITE_PAGE', 'TEMPLATE', 'MODULE', 'GLOBAL_MODULE', 'SERVERLESS_FUNCTION', 'DOMAIN', 'URL_MAPPING', 'EMAIL', 'CONTENT_SETTINGS', 'HUBDB_TABLE', 'KNOWLEDGE_BASE_ARTICLE', 'KNOWLEDGE_BASE', 'THEME', 'CSS', 'JS', 'CTA', 'FILE', 'WEB_INTERACTIVE', 'PODCAST', 'CASE_STUDY', and 'QUOTE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CmsAuditLoggingExportFilters = z.infer<typeof CmsAuditLoggingExportFiltersSchema>

export const CmsAuditLoggingExportSettingsSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'A string specifying the email address to which notifications about the export should be sent.',
        examples: [null],
      }),
    filters: CmsAuditLoggingExportFiltersSchema.exactOptional(),
    format: z
      .enum(['CSV', 'XLS', 'XLSX'])
      .meta({
        description:
          "A string specifying the format of the export file. Valid values include 'XLS', 'XLSX', and 'CSV'.",
        examples: [null],
      }),
    partition: z
      .int32()
      .meta({
        description: 'An integer used for partitioning the export data, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    portalId: z
      .int32()
      .meta({
        description:
          'An integer representing the ID of the portal from which the audit logs are being exported.',
        examples: [null],
      }),
    recipientUserIds: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of integers specifying the IDs of users who should receive the exported file.',
        examples: [null],
      }),
    shouldMarkExportFileAsSensitive: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the export file should be marked as sensitive.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'A string indicating the type of export being performed.',
        examples: [null],
      }),
    userId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user initiating the export.',
        examples: [null],
      })
      .exactOptional(),
    userTimeZone: z
      .string()
      .meta({
        description: 'A string representing the time zone of the user initiating the export.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CmsAuditLoggingExportSettings = z.infer<typeof CmsAuditLoggingExportSettingsSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'Cursor token representing the boundary timestamp after which to fetch the next page of results. Pass this value as the after query parameter to retrieve later audit logs.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'Pre-constructed URL that can be used to directly fetch the next page of results without manually building the query.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'Pre-constructed URL that can be used to directly fetch the previous page of results without manually building the query.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'Cursor token representing the boundary timestamp before which to fetch the previous page of results. Pass this value as the before query parameter to retrieve earlier audit logs.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const PublicAuditLogSchema = z
  .object({
    event: z
      .enum(['CREATED', 'DELETED', 'PUBLISHED', 'RESTORE', 'UNPUBLISHED', 'UPDATED'])
      .meta({
        description:
          'The type of event that took place (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
        examples: [null],
      }),
    fullName: z
      .string()
      .meta({ description: 'The name of the user who caused the event.', examples: [null] }),
    meta: z
      .object({})
      .meta({
        description:
          'Supplementary metadata associated with the audit log entry. It provides additional context about the audited event (ex: rows deleted/updated for a HubDB event, the specific fields that were changed for a Content Settings event).',
        examples: [null],
      }),
    objectId: z.string().meta({ description: 'The ID of the object.', examples: [null] }),
    objectName: z
      .string()
      .meta({ description: 'The internal name of the object in HubSpot.', examples: [null] }),
    objectType: z
      .enum([
        'BLOG',
        'BLOG_POST',
        'CASE_STUDY',
        'CONTENT_SETTINGS',
        'CSS',
        'CTA',
        'DOMAIN',
        'EMAIL',
        'FILE',
        'GLOBAL_MODULE',
        'HUBDB_TABLE',
        'JS',
        'KNOWLEDGE_BASE',
        'KNOWLEDGE_BASE_ARTICLE',
        'LANDING_PAGE',
        'MODULE',
        'PODCAST',
        'QUOTE',
        'SERVERLESS_FUNCTION',
        'TEMPLATE',
        'THEME',
        'URL_MAPPING',
        'WEB_INTERACTIVE',
        'WEBSITE_PAGE',
      ])
      .meta({
        description: 'The type of the object (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)',
        examples: [null],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp at which the event occurred.', examples: [null] }),
    userId: z
      .string()
      .meta({ description: 'The ID of the user who caused the event.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicAuditLog = z.infer<typeof PublicAuditLogSchema>

export const CollectionResponsePublicAuditLogSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(PublicAuditLogSchema)
      .meta({
        description:
          'An array of PublicAuditLog objects, each representing a single audit log entry.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicAuditLog = z.infer<
  typeof CollectionResponsePublicAuditLogSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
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
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'cms.audit_logs.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.audit_logs.read': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsAuditLogs202609Handler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    eventType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    objectId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    objectType: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    userId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicAuditLogSchema,
})

export const postCmsAuditLogs202609ExportHandler = defineHandler({
  json: CmsAuditLoggingExportSettingsSchema,
})
