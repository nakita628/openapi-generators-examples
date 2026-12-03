import { t } from 'elysia'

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

export const UrlMappingSchema = t.Object(
  {
    cdnPurgeEmbargoTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
    }),
    contentGroupId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A 64-bit integer representing the content group associated with the URL mapping.',
    }),
    cosObjectType: t.UnionEnum(
      [
        'ACCESS_GROUP_MEMBERSHIP',
        'APP_PAGE',
        'BLOCK',
        'BLOG',
        'BLOG_AUTHOR',
        'BRAND_BUSINESS_UNIT',
        'BRAND_SETTINGS',
        'CONTACT_MEMBERSHIP',
        'CONTENT',
        'CONTENT_EMBED',
        'CONTENT_FOLDER',
        'CONTENT_GROUP',
        'CRM_OBJECT',
        'CRM_OBJECT_TYPE',
        'CUSTOM_WIDGET',
        'CUSTOMER_PORTAL',
        'DATA_QUERY',
        'DESIGN_FOLDER',
        'DOMAIN',
        'DOMAIN_SETTINGS',
        'EMAIL_ADDRESS',
        'EXTENSION_RESOURCE',
        'FILE',
        'FOLDER',
        'FOLLOW_ME',
        'FORM',
        'GLOBAL_CONTENT',
        'GLOBAL_STYLES_THEME',
        'HUBDB_TABLE',
        'HUBDB_TABLE_ROW',
        'IMAGE',
        'JS_PROJECT_COMPONENT',
        'KNOWLEDGE_BASE',
        'KNOWLEDGE_CATEGORY',
        'KNOWLEDGE_CATEGORY_TRANSLATION',
        'KNOWLEDGE_HOMEPAGE_CATEGORY',
        'LAYOUT',
        'LAYOUT_SECTION',
        'LIST_MEMBERSHIP',
        'MARKETPLACE_LISTING',
        'PASSWORD_PROTECTED',
        'PAYMENT',
        'PERSONALIZATION_TOKEN',
        'PLACEMENT',
        'PROJECT',
        'QUOTE_TEMPLATE',
        'RAW_ASSET',
        'REDIRECT_URL',
        'SECTION',
        'SERVERLESS_FUNCTION',
        'SITE_MAP',
        'SITE_MENU',
        'SITE_SETTINGS',
        'STAGED_CONTENT',
        'SUBSCRIPTIONS_SETTINGS',
        'TAG',
        'THEME',
        'THEME_SETTINGS',
        'UNRESTRICTED_ACCESS',
        'URL_MAPPING',
        'VIDEO_PLAYER',
        'WIDGET',
        'WORKFLOW',
      ],
      {
        example: null,
        description:
          "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
        default: undefined,
      },
    ),
    created: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was created.',
    }),
    createdById: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The identifier of the user who created the URL mapping.',
    }),
    deletedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was deleted.',
    }),
    destination: t.String({
      example: null,
      description: 'The destination URL to which the routePrefix is redirected.',
    }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the URL mapping, represented as a 64-bit integer.',
    }),
    internallyCreated: t.Boolean({
      example: null,
      description: 'A boolean indicating if the URL mapping was created internally by the system.',
    }),
    isActive: t.Boolean({
      example: null,
      description: 'A boolean indicating if the URL mapping is currently active.',
    }),
    isMatchFullUrl: t.Boolean({
      example: null,
      description: 'A boolean indicating if the full URL should be matched.',
    }),
    isMatchQueryString: t.Boolean({
      example: null,
      description: 'A boolean indicating if the query string should be matched.',
    }),
    isOnlyAfterNotFound: t.Boolean({
      example: null,
      description:
        'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
    }),
    isPattern: t.Boolean({
      example: null,
      description: 'A boolean indicating if the routePrefix is a pattern.',
    }),
    isProtocolAgnostic: t.Boolean({
      example: null,
      description:
        'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
    }),
    isRegex: t.Boolean({
      example: null,
      description:
        'A boolean indicating if the routePrefix should be treated as a regular expression.',
    }),
    isTrailingSlashOptional: t.Boolean({
      example: null,
      description: 'A boolean indicating if the trailing slash in the URL is optional.',
    }),
    label: t.String({ example: null, description: 'A label for the URL mapping.' }),
    lastUsedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
    }),
    name: t.String({ example: null, description: 'The name of the URL mapping.' }),
    note: t.String({
      example: null,
      description: 'A string containing notes about the URL mapping.',
    }),
    portalId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The identifier for the HubSpot portal associated with this URL mapping.',
    }),
    precedence: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
    }),
    redirectStyle: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the style of redirection used.',
    }),
    routePrefix: t.String({
      example: null,
      description: 'The prefix of the URL path that is being mapped.',
    }),
    updated: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating when the URL mapping was last updated.',
    }),
    updatedById: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The identifier of the user who last updated the URL mapping.',
    }),
  },
  { example: null },
)
