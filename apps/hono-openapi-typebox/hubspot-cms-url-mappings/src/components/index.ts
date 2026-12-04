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

export const UrlMappingSchema = Type.Object(
  {
    cdnPurgeEmbargoTime: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
      examples: [null],
    }),
    contentGroupId: Type.Integer({
      description:
        'A 64-bit integer representing the content group associated with the URL mapping.',
      examples: [null],
    }),
    cosObjectType: Type.Union(
      [
        Type.Literal('ACCESS_GROUP_MEMBERSHIP'),
        Type.Literal('APP_PAGE'),
        Type.Literal('BLOCK'),
        Type.Literal('BLOG'),
        Type.Literal('BLOG_AUTHOR'),
        Type.Literal('BRAND_BUSINESS_UNIT'),
        Type.Literal('BRAND_SETTINGS'),
        Type.Literal('CONTACT_MEMBERSHIP'),
        Type.Literal('CONTENT'),
        Type.Literal('CONTENT_EMBED'),
        Type.Literal('CONTENT_FOLDER'),
        Type.Literal('CONTENT_GROUP'),
        Type.Literal('CRM_OBJECT'),
        Type.Literal('CRM_OBJECT_TYPE'),
        Type.Literal('CUSTOM_WIDGET'),
        Type.Literal('CUSTOMER_PORTAL'),
        Type.Literal('DATA_QUERY'),
        Type.Literal('DESIGN_FOLDER'),
        Type.Literal('DOMAIN'),
        Type.Literal('DOMAIN_SETTINGS'),
        Type.Literal('EMAIL_ADDRESS'),
        Type.Literal('EXTENSION_RESOURCE'),
        Type.Literal('FILE'),
        Type.Literal('FOLDER'),
        Type.Literal('FOLLOW_ME'),
        Type.Literal('FORM'),
        Type.Literal('GLOBAL_CONTENT'),
        Type.Literal('GLOBAL_STYLES_THEME'),
        Type.Literal('HUBDB_TABLE'),
        Type.Literal('HUBDB_TABLE_ROW'),
        Type.Literal('IMAGE'),
        Type.Literal('JS_PROJECT_COMPONENT'),
        Type.Literal('KNOWLEDGE_BASE'),
        Type.Literal('KNOWLEDGE_CATEGORY'),
        Type.Literal('KNOWLEDGE_CATEGORY_TRANSLATION'),
        Type.Literal('KNOWLEDGE_HOMEPAGE_CATEGORY'),
        Type.Literal('LAYOUT'),
        Type.Literal('LAYOUT_SECTION'),
        Type.Literal('LIST_MEMBERSHIP'),
        Type.Literal('MARKETPLACE_LISTING'),
        Type.Literal('PASSWORD_PROTECTED'),
        Type.Literal('PAYMENT'),
        Type.Literal('PERSONALIZATION_TOKEN'),
        Type.Literal('PLACEMENT'),
        Type.Literal('PROJECT'),
        Type.Literal('QUOTE_TEMPLATE'),
        Type.Literal('RAW_ASSET'),
        Type.Literal('REDIRECT_URL'),
        Type.Literal('SECTION'),
        Type.Literal('SERVERLESS_FUNCTION'),
        Type.Literal('SITE_MAP'),
        Type.Literal('SITE_MENU'),
        Type.Literal('SITE_SETTINGS'),
        Type.Literal('STAGED_CONTENT'),
        Type.Literal('SUBSCRIPTIONS_SETTINGS'),
        Type.Literal('TAG'),
        Type.Literal('THEME'),
        Type.Literal('THEME_SETTINGS'),
        Type.Literal('UNRESTRICTED_ACCESS'),
        Type.Literal('URL_MAPPING'),
        Type.Literal('VIDEO_PLAYER'),
        Type.Literal('WIDGET'),
        Type.Literal('WORKFLOW'),
      ],
      {
        description:
          "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
        examples: [null],
      },
    ),
    created: Type.Integer({
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was created.',
      examples: [null],
    }),
    createdById: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The identifier of the user who created the URL mapping.',
      examples: [null],
    }),
    deletedAt: Type.Integer({
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was deleted.',
      examples: [null],
    }),
    destination: Type.String({
      description: 'The destination URL to which the routePrefix is redirected.',
      examples: [null],
    }),
    id: Type.Integer({
      description: 'The unique identifier for the URL mapping, represented as a 64-bit integer.',
      examples: [null],
    }),
    internallyCreated: Type.Boolean({
      description: 'A boolean indicating if the URL mapping was created internally by the system.',
      examples: [null],
    }),
    isActive: Type.Boolean({
      description: 'A boolean indicating if the URL mapping is currently active.',
      examples: [null],
    }),
    isMatchFullUrl: Type.Boolean({
      description: 'A boolean indicating if the full URL should be matched.',
      examples: [null],
    }),
    isMatchQueryString: Type.Boolean({
      description: 'A boolean indicating if the query string should be matched.',
      examples: [null],
    }),
    isOnlyAfterNotFound: Type.Boolean({
      description:
        'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
      examples: [null],
    }),
    isPattern: Type.Boolean({
      description: 'A boolean indicating if the routePrefix is a pattern.',
      examples: [null],
    }),
    isProtocolAgnostic: Type.Boolean({
      description:
        'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
      examples: [null],
    }),
    isRegex: Type.Boolean({
      description:
        'A boolean indicating if the routePrefix should be treated as a regular expression.',
      examples: [null],
    }),
    isTrailingSlashOptional: Type.Boolean({
      description: 'A boolean indicating if the trailing slash in the URL is optional.',
      examples: [null],
    }),
    label: Type.String({ description: 'A label for the URL mapping.', examples: [null] }),
    lastUsedAt: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the URL mapping.', examples: [null] }),
    note: Type.String({
      description: 'A string containing notes about the URL mapping.',
      examples: [null],
    }),
    portalId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The identifier for the HubSpot portal associated with this URL mapping.',
      examples: [null],
    }),
    precedence: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
      examples: [null],
    }),
    redirectStyle: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the style of redirection used.',
      examples: [null],
    }),
    routePrefix: Type.String({
      description: 'The prefix of the URL path that is being mapped.',
      examples: [null],
    }),
    updated: Type.Integer({
      description:
        'A Unix timestamp in milliseconds indicating when the URL mapping was last updated.',
      examples: [null],
    }),
    updatedById: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The identifier of the user who last updated the URL mapping.',
      examples: [null],
    }),
  },
  { ref: 'UrlMapping', examples: [null] },
)

export type UrlMapping = Static<typeof UrlMappingSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
