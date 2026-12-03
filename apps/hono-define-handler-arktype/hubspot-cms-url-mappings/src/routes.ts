import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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

export const UrlMappingSchema = type({
  cdnPurgeEmbargoTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
    ),
  contentGroupId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A 64-bit integer representing the content group associated with the URL mapping.'),
  cosObjectType: type
    .enumerated(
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
    )
    .describe(
      "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
    ),
  created: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the URL mapping was created.'),
  createdById: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier of the user who created the URL mapping.',
  ),
  deletedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the URL mapping was deleted.'),
  destination: type('string').describe(
    'The destination URL to which the routePrefix is redirected.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the URL mapping, represented as a 64-bit integer.'),
  internallyCreated: type('boolean').describe(
    'A boolean indicating if the URL mapping was created internally by the system.',
  ),
  isActive: type('boolean').describe(
    'A boolean indicating if the URL mapping is currently active.',
  ),
  isMatchFullUrl: type('boolean').describe(
    'A boolean indicating if the full URL should be matched.',
  ),
  isMatchQueryString: type('boolean').describe(
    'A boolean indicating if the query string should be matched.',
  ),
  isOnlyAfterNotFound: type('boolean').describe(
    'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
  ),
  isPattern: type('boolean').describe('A boolean indicating if the routePrefix is a pattern.'),
  isProtocolAgnostic: type('boolean').describe(
    'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
  ),
  isRegex: type('boolean').describe(
    'A boolean indicating if the routePrefix should be treated as a regular expression.',
  ),
  isTrailingSlashOptional: type('boolean').describe(
    'A boolean indicating if the trailing slash in the URL is optional.',
  ),
  label: type('string').describe('A label for the URL mapping.'),
  lastUsedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
    ),
  name: type('string').describe('The name of the URL mapping.'),
  note: type('string').describe('A string containing notes about the URL mapping.'),
  portalId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier for the HubSpot portal associated with this URL mapping.',
  ),
  precedence: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
  ),
  redirectStyle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the style of redirection used.',
  ),
  routePrefix: type('string').describe('The prefix of the URL path that is being mapped.'),
  updated: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('A Unix timestamp in milliseconds indicating when the URL mapping was last updated.'),
  updatedById: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The identifier of the user who last updated the URL mapping.',
  ),
})

export type UrlMapping = typeof UrlMappingSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'cms.url_redirects.read': '', 'cms.url_redirects.write': '', content: '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.url_redirects.read': { portal: ['public', 'private'], developer: false },
    'cms.url_redirects.write': { portal: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getUrlMappings202609UrlMappingsHandler = defineHandler({
  response: { '~standard': type(UrlMappingSchema).array()['~standard'] },
})

export const postUrlMappings202609UrlMappingsHandler = defineHandler({
  json: { '~standard': UrlMappingSchema['~standard'] },
})

export const getUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': UrlMappingSchema['~standard'] },
})

export const deleteUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})
