import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CmsAuditLoggingExportFiltersSchema = type({
  objectType: type('string[]').describe(
    "An array of strings representing the types of objects to filter by during the export. Valid object types include 'BLOG', 'BLOG_POST', 'LANDING_PAGE', 'WEBSITE_PAGE', 'TEMPLATE', 'MODULE', 'GLOBAL_MODULE', 'SERVERLESS_FUNCTION', 'DOMAIN', 'URL_MAPPING', 'EMAIL', 'CONTENT_SETTINGS', 'HUBDB_TABLE', 'KNOWLEDGE_BASE_ARTICLE', 'KNOWLEDGE_BASE', 'THEME', 'CSS', 'JS', 'CTA', 'FILE', 'WEB_INTERACTIVE', 'PODCAST', 'CASE_STUDY', and 'QUOTE'.",
  ),
})

export type CmsAuditLoggingExportFilters = typeof CmsAuditLoggingExportFiltersSchema.infer

export const CmsAuditLoggingExportSettingsSchema = type({
  email: type('string').describe(
    'A string specifying the email address to which notifications about the export should be sent.',
  ),
  'filters?': CmsAuditLoggingExportFiltersSchema,
  format: type("'CSV' | 'XLS' | 'XLSX'").describe(
    "A string specifying the format of the export file. Valid values include 'XLS', 'XLSX', and 'CSV'.",
  ),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer used for partitioning the export data, if applicable.',
  ),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the portal from which the audit logs are being exported.',
  ),
  recipientUserIds: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of integers specifying the IDs of users who should receive the exported file.',
    ),
  shouldMarkExportFileAsSensitive: type('boolean').describe(
    'A boolean indicating whether the export file should be marked as sensitive.',
  ),
  type: type('string').describe('A string indicating the type of export being performed.'),
  'userId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user initiating the export.',
  ),
  'userTimeZone?': type('string').describe(
    'A string representing the time zone of the user initiating the export.',
  ),
})

export type CmsAuditLoggingExportSettings = typeof CmsAuditLoggingExportSettingsSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'Cursor token representing the boundary timestamp after which to fetch the next page of results. Pass this value as the after query parameter to retrieve later audit logs.',
  ),
  'link?': type('string').describe(
    'Pre-constructed URL that can be used to directly fetch the next page of results without manually building the query.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'Pre-constructed URL that can be used to directly fetch the previous page of results without manually building the query.',
  ),
  'link?': type('string').describe(
    'Cursor token representing the boundary timestamp before which to fetch the previous page of results. Pass this value as the before query parameter to retrieve earlier audit logs.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const PublicAuditLogSchema = type({
  event: type(
    "'CREATED' | 'DELETED' | 'PUBLISHED' | 'RESTORE' | 'UNPUBLISHED' | 'UPDATED'",
  ).describe(
    'The type of event that took place (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
  ),
  fullName: type('string').describe('The name of the user who caused the event.'),
  meta: type({}).describe(
    'Supplementary metadata associated with the audit log entry. It provides additional context about the audited event (ex: rows deleted/updated for a HubDB event, the specific fields that were changed for a Content Settings event).',
  ),
  objectId: type('string').describe('The ID of the object.'),
  objectName: type('string').describe('The internal name of the object in HubSpot.'),
  objectType: type
    .enumerated(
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
    )
    .describe('The type of the object (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp at which the event occurred.'),
  userId: type('string').describe('The ID of the user who caused the event.'),
})

export type PublicAuditLog = typeof PublicAuditLogSchema.infer

export const CollectionResponsePublicAuditLogSchema = type({
  'paging?': PagingSchema,
  results: type(PublicAuditLogSchema)
    .array()
    .describe('An array of PublicAuditLog objects, each representing a single audit log entry.'),
})

export type CollectionResponsePublicAuditLog = typeof CollectionResponsePublicAuditLogSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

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
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'eventType?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'objectId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'objectType?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'userId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicAuditLogSchema['~standard'] },
})

export const postCmsAuditLogs202609ExportHandler = defineHandler({
  json: { '~standard': CmsAuditLoggingExportSettingsSchema['~standard'] },
})
