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

export const CmsAuditLoggingExportFiltersSchema = Type.Object(
  {
    objectType: Type.Array(Type.String({ examples: [null] }), {
      description:
        "An array of strings representing the types of objects to filter by during the export. Valid object types include 'BLOG', 'BLOG_POST', 'LANDING_PAGE', 'WEBSITE_PAGE', 'TEMPLATE', 'MODULE', 'GLOBAL_MODULE', 'SERVERLESS_FUNCTION', 'DOMAIN', 'URL_MAPPING', 'EMAIL', 'CONTENT_SETTINGS', 'HUBDB_TABLE', 'KNOWLEDGE_BASE_ARTICLE', 'KNOWLEDGE_BASE', 'THEME', 'CSS', 'JS', 'CTA', 'FILE', 'WEB_INTERACTIVE', 'PODCAST', 'CASE_STUDY', and 'QUOTE'.",
      examples: [null],
    }),
  },
  { ref: 'CmsAuditLoggingExportFilters', examples: [null] },
)

export type CmsAuditLoggingExportFilters = Static<typeof CmsAuditLoggingExportFiltersSchema>

export const CmsAuditLoggingExportSettingsSchema = Type.Object(
  {
    email: Type.String({
      description:
        'A string specifying the email address to which notifications about the export should be sent.',
      examples: [null],
    }),
    filters: Type.Optional(CmsAuditLoggingExportFiltersSchema),
    format: Type.Union([Type.Literal('CSV'), Type.Literal('XLS'), Type.Literal('XLSX')], {
      description:
        "A string specifying the format of the export file. Valid values include 'XLS', 'XLSX', and 'CSV'.",
      examples: [null],
    }),
    partition: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer used for partitioning the export data, if applicable.',
        examples: [null],
      }),
    ),
    portalId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the ID of the portal from which the audit logs are being exported.',
      examples: [null],
    }),
    recipientUserIds: Type.Array(
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [null] }),
      {
        description:
          'An array of integers specifying the IDs of users who should receive the exported file.',
        examples: [null],
      },
    ),
    shouldMarkExportFileAsSensitive: Type.Boolean({
      description: 'A boolean indicating whether the export file should be marked as sensitive.',
      examples: [null],
    }),
    type: Type.String({
      description: 'A string indicating the type of export being performed.',
      examples: [null],
    }),
    userId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer representing the ID of the user initiating the export.',
        examples: [null],
      }),
    ),
    userTimeZone: Type.Optional(
      Type.String({
        description: 'A string representing the time zone of the user initiating the export.',
        examples: [null],
      }),
    ),
  },
  { ref: 'CmsAuditLoggingExportSettings', examples: [null] },
)

export type CmsAuditLoggingExportSettings = Static<typeof CmsAuditLoggingExportSettingsSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'Cursor token representing the boundary timestamp after which to fetch the next page of results. Pass this value as the after query parameter to retrieve later audit logs.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'Pre-constructed URL that can be used to directly fetch the next page of results without manually building the query.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'Pre-constructed URL that can be used to directly fetch the previous page of results without manually building the query.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'Cursor token representing the boundary timestamp before which to fetch the previous page of results. Pass this value as the before query parameter to retrieve earlier audit logs.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const PublicAuditLogSchema = Type.Object(
  {
    event: Type.Union(
      [
        Type.Literal('CREATED'),
        Type.Literal('DELETED'),
        Type.Literal('PUBLISHED'),
        Type.Literal('RESTORE'),
        Type.Literal('UNPUBLISHED'),
        Type.Literal('UPDATED'),
      ],
      {
        description:
          'The type of event that took place (CREATED, UPDATED, PUBLISHED, DELETED, UNPUBLISHED).',
        examples: [null],
      },
    ),
    fullName: Type.String({
      description: 'The name of the user who caused the event.',
      examples: [null],
    }),
    meta: Type.Object(
      {},
      {
        description:
          'Supplementary metadata associated with the audit log entry. It provides additional context about the audited event (ex: rows deleted/updated for a HubDB event, the specific fields that were changed for a Content Settings event).',
        examples: [null],
      },
    ),
    objectId: Type.String({ description: 'The ID of the object.', examples: [null] }),
    objectName: Type.String({
      description: 'The internal name of the object in HubSpot.',
      examples: [null],
    }),
    objectType: Type.Union(
      [
        Type.Literal('BLOG'),
        Type.Literal('BLOG_POST'),
        Type.Literal('CASE_STUDY'),
        Type.Literal('CONTENT_SETTINGS'),
        Type.Literal('CSS'),
        Type.Literal('CTA'),
        Type.Literal('DOMAIN'),
        Type.Literal('EMAIL'),
        Type.Literal('FILE'),
        Type.Literal('GLOBAL_MODULE'),
        Type.Literal('HUBDB_TABLE'),
        Type.Literal('JS'),
        Type.Literal('KNOWLEDGE_BASE'),
        Type.Literal('KNOWLEDGE_BASE_ARTICLE'),
        Type.Literal('LANDING_PAGE'),
        Type.Literal('MODULE'),
        Type.Literal('PODCAST'),
        Type.Literal('QUOTE'),
        Type.Literal('SERVERLESS_FUNCTION'),
        Type.Literal('TEMPLATE'),
        Type.Literal('THEME'),
        Type.Literal('URL_MAPPING'),
        Type.Literal('WEB_INTERACTIVE'),
        Type.Literal('WEBSITE_PAGE'),
      ],
      {
        description: 'The type of the object (BLOG, LANDING_PAGE, DOMAIN, HUBDB_TABLE etc.)',
        examples: [null],
      },
    ),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The timestamp at which the event occurred.',
      examples: [null],
    }),
    userId: Type.String({
      description: 'The ID of the user who caused the event.',
      examples: [null],
    }),
  },
  { ref: 'PublicAuditLog', examples: [null] },
)

export type PublicAuditLog = Static<typeof PublicAuditLogSchema>

export const CollectionResponsePublicAuditLogSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(PublicAuditLogSchema, {
      description:
        'An array of PublicAuditLog objects, each representing a single audit log entry.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicAuditLog', examples: [null] },
)

export type CollectionResponsePublicAuditLog = Static<typeof CollectionResponsePublicAuditLogSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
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
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
