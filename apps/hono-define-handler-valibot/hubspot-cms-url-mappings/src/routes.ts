import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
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
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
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
        v.description('Context about the error condition'),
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
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const UrlMappingSchema = v.pipe(
  v.object({
    cdnPurgeEmbargoTime: v.pipe(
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
        'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
      ),
      v.metadata({ examples: [null] }),
    ),
    contentGroupId: v.pipe(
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
        'A 64-bit integer representing the content group associated with the URL mapping.',
      ),
      v.metadata({ examples: [null] }),
    ),
    cosObjectType: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
      ),
      v.metadata({ examples: [null] }),
    ),
    created: v.pipe(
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
        'A Unix timestamp in milliseconds indicating when the URL mapping was created.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdById: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The identifier of the user who created the URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
    deletedAt: v.pipe(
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
        'A Unix timestamp in milliseconds indicating when the URL mapping was deleted.',
      ),
      v.metadata({ examples: [null] }),
    ),
    destination: v.pipe(
      v.string(),
      v.description('The destination URL to which the routePrefix is redirected.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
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
      v.description('The unique identifier for the URL mapping, represented as a 64-bit integer.'),
      v.metadata({ examples: [null] }),
    ),
    internallyCreated: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating if the URL mapping was created internally by the system.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isActive: v.pipe(
      v.boolean(),
      v.description('A boolean indicating if the URL mapping is currently active.'),
      v.metadata({ examples: [null] }),
    ),
    isMatchFullUrl: v.pipe(
      v.boolean(),
      v.description('A boolean indicating if the full URL should be matched.'),
      v.metadata({ examples: [null] }),
    ),
    isMatchQueryString: v.pipe(
      v.boolean(),
      v.description('A boolean indicating if the query string should be matched.'),
      v.metadata({ examples: [null] }),
    ),
    isOnlyAfterNotFound: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isPattern: v.pipe(
      v.boolean(),
      v.description('A boolean indicating if the routePrefix is a pattern.'),
      v.metadata({ examples: [null] }),
    ),
    isProtocolAgnostic: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
      ),
      v.metadata({ examples: [null] }),
    ),
    isRegex: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating if the routePrefix should be treated as a regular expression.',
      ),
      v.metadata({ examples: [null] }),
    ),
    isTrailingSlashOptional: v.pipe(
      v.boolean(),
      v.description('A boolean indicating if the trailing slash in the URL is optional.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A label for the URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
    lastUsedAt: v.pipe(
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
        'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
    note: v.pipe(
      v.string(),
      v.description('A string containing notes about the URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
    portalId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The identifier for the HubSpot portal associated with this URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
    precedence: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    redirectStyle: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the style of redirection used.'),
      v.metadata({ examples: [null] }),
    ),
    routePrefix: v.pipe(
      v.string(),
      v.description('The prefix of the URL path that is being mapped.'),
      v.metadata({ examples: [null] }),
    ),
    updated: v.pipe(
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
        'A Unix timestamp in milliseconds indicating when the URL mapping was last updated.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedById: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The identifier of the user who last updated the URL mapping.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type UrlMapping = v.InferOutput<typeof UrlMappingSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'cms.url_redirects.read': '', 'cms.url_redirects.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'cms.url_redirects.read': { portal: ['public', 'private'], developer: false },
    'cms.url_redirects.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getUrlMappings202609UrlMappingsHandler = defineHandler({
  response: v.pipe(v.array(UrlMappingSchema), v.metadata({ examples: [null] })),
})

export const postUrlMappings202609UrlMappingsHandler = defineHandler({ json: UrlMappingSchema })

export const getUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: UrlMappingSchema,
})

export const deleteUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
