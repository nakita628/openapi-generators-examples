import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const CmsAuditLoggingExportFiltersSchema = Schema.Struct({
  objectType: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      "An array of strings representing the types of objects to filter by during the export. Valid object types include 'BLOG', 'BLOG_POST', 'LANDING_PAGE', 'WEBSITE_PAGE', 'TEMPLATE', 'MODULE', 'GLOBAL_MODULE', 'SERVERLESS_FUNCTION', 'DOMAIN', 'URL_MAPPING', 'EMAIL', 'CONTENT_SETTINGS', 'HUBDB_TABLE', 'KNOWLEDGE_BASE_ARTICLE', 'KNOWLEDGE_BASE', 'THEME', 'CSS', 'JS', 'CTA', 'FILE', 'WEB_INTERACTIVE', 'PODCAST', 'CASE_STUDY', and 'QUOTE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CmsAuditLoggingExportFilters = Schema.Schema.Type<
  typeof CmsAuditLoggingExportFiltersSchema
>

export const CmsAuditLoggingExportSettingsSchema = Schema.Struct({
  email: Schema.String.annotate({
    description:
      'A string specifying the email address to which notifications about the export should be sent.',
    jsonSchemaExamples: [null],
  }),
  filters: Schema.optionalKey(CmsAuditLoggingExportFiltersSchema),
  format: Schema.Literals(['CSV', 'XLS', 'XLSX']).annotate({
    description:
      "A string specifying the format of the export file. Valid values include 'XLS', 'XLSX', and 'CSV'.",
    jsonSchemaExamples: [null],
  }),
  partition: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer used for partitioning the export data, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the ID of the portal from which the audit logs are being exported.',
    jsonSchemaExamples: [null],
  }),
  recipientUserIds: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers specifying the IDs of users who should receive the exported file.',
    jsonSchemaExamples: [null],
  }),
  shouldMarkExportFileAsSensitive: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the export file should be marked as sensitive.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'A string indicating the type of export being performed.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user initiating the export.',
      jsonSchemaExamples: [null],
    }),
  ),
  userTimeZone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the time zone of the user initiating the export.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CmsAuditLoggingExportSettings = Schema.Schema.Type<
  typeof CmsAuditLoggingExportSettingsSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'Cursor token representing the boundary timestamp after which to fetch the next page of results. Pass this value as the after query parameter to retrieve later audit logs.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pre-constructed URL that can be used to directly fetch the next page of results without manually building the query.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'Pre-constructed URL that can be used to directly fetch the previous page of results without manually building the query.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Cursor token representing the boundary timestamp before which to fetch the previous page of results. Pass this value as the before query parameter to retrieve earlier audit logs.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PublicAuditLogSchema = Schema.Struct({
  event: Schema.Literals([
    'CREATED',
    'DELETED',
    'PUBLISHED',
    'RESTORE',
    'UNPUBLISHED',
    'UPDATED',
  ]).annotate({
    description:
      'The type of event that took place (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
    jsonSchemaExamples: [null],
  }),
  fullName: Schema.String.annotate({
    description: 'The name of the user who caused the event.',
    jsonSchemaExamples: [null],
  }),
  meta: Schema.Struct({}).annotate({
    description:
      'Supplementary metadata associated with the audit log entry. It provides additional context about the audited event (ex: rows deleted/updated for a HubDB event, the specific fields that were changed for a Content Settings event).',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.String.annotate({
    description: 'The ID of the object.',
    jsonSchemaExamples: [null],
  }),
  objectName: Schema.String.annotate({
    description: 'The internal name of the object in HubSpot.',
    jsonSchemaExamples: [null],
  }),
  objectType: Schema.Literals([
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
  ]).annotate({
    description: 'The type of the object (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp at which the event occurred.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The ID of the user who caused the event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicAuditLog = Schema.Schema.Type<typeof PublicAuditLogSchema>

export const CollectionResponsePublicAuditLogSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(PublicAuditLogSchema).annotate({
    description: 'An array of PublicAuditLog objects, each representing a single audit log entry.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicAuditLog = Schema.Schema.Type<
  typeof CollectionResponsePublicAuditLogSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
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
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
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

export type Error = Schema.Schema.Type<typeof ErrorSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      before: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      eventType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      objectId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      objectType: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      userId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicAuditLogSchema),
})

export const postCmsAuditLogs202609ExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CmsAuditLoggingExportSettingsSchema),
})
