import { t } from 'elysia'

export const CmsAuditLoggingExportFiltersSchema = t.Object(
  {
    objectType: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "An array of strings representing the types of objects to filter by during the export. Valid object types include 'BLOG', 'BLOG_POST', 'LANDING_PAGE', 'WEBSITE_PAGE', 'TEMPLATE', 'MODULE', 'GLOBAL_MODULE', 'SERVERLESS_FUNCTION', 'DOMAIN', 'URL_MAPPING', 'EMAIL', 'CONTENT_SETTINGS', 'HUBDB_TABLE', 'KNOWLEDGE_BASE_ARTICLE', 'KNOWLEDGE_BASE', 'THEME', 'CSS', 'JS', 'CTA', 'FILE', 'WEB_INTERACTIVE', 'PODCAST', 'CASE_STUDY', and 'QUOTE'.",
    }),
  },
  { example: null },
)

export const CmsAuditLoggingExportSettingsSchema = t.Object(
  {
    email: t.String({
      example: null,
      description:
        'A string specifying the email address to which notifications about the export should be sent.',
    }),
    filters: t.Optional(CmsAuditLoggingExportFiltersSchema),
    format: t.UnionEnum(['CSV', 'XLS', 'XLSX'], {
      example: null,
      description:
        "A string specifying the format of the export file. Valid values include 'XLS', 'XLSX', and 'CSV'.",
      default: undefined,
    }),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer used for partitioning the export data, if applicable.',
      }),
    ),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the ID of the portal from which the audit logs are being exported.',
    }),
    recipientUserIds: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'An array of integers specifying the IDs of users who should receive the exported file.',
      },
    ),
    shouldMarkExportFileAsSensitive: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the export file should be marked as sensitive.',
    }),
    type: t.String({
      example: null,
      description: 'A string indicating the type of export being performed.',
    }),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the user initiating the export.',
      }),
    ),
    userTimeZone: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the time zone of the user initiating the export.',
      }),
    ),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'Cursor token representing the boundary timestamp after which to fetch the next page of results. Pass this value as the after query parameter to retrieve later audit logs.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description:
          'Pre-constructed URL that can be used to directly fetch the next page of results without manually building the query.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'Pre-constructed URL that can be used to directly fetch the previous page of results without manually building the query.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description:
          'Cursor token representing the boundary timestamp before which to fetch the previous page of results. Pass this value as the before query parameter to retrieve earlier audit logs.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const PublicAuditLogSchema = t.Object(
  {
    event: t.UnionEnum(['CREATED', 'DELETED', 'PUBLISHED', 'RESTORE', 'UNPUBLISHED', 'UPDATED'], {
      example: null,
      description:
        'The type of event that took place (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
      default: undefined,
    }),
    fullName: t.String({
      example: null,
      description: 'The name of the user who caused the event.',
    }),
    meta: t.Object(
      {},
      {
        example: null,
        description:
          'Supplementary metadata associated with the audit log entry. It provides additional context about the audited event (ex: rows deleted/updated for a HubDB event, the specific fields that were changed for a Content Settings event).',
      },
    ),
    objectId: t.String({ example: null, description: 'The ID of the object.' }),
    objectName: t.String({
      example: null,
      description: 'The internal name of the object in HubSpot.',
    }),
    objectType: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description: 'The type of the object (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)',
        default: undefined,
      },
    ),
    timestamp: t.Date({ example: null, description: 'The timestamp at which the event occurred.' }),
    userId: t.String({ example: null, description: 'The ID of the user who caused the event.' }),
  },
  { example: null },
)

export const CollectionResponsePublicAuditLogSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(PublicAuditLogSchema, {
      example: null,
      description:
        'An array of PublicAuditLog objects, each representing a single audit log entry.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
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
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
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
