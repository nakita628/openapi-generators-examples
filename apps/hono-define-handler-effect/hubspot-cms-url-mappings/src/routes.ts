import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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

export const UrlMappingSchema = Schema.Struct({
  cdnPurgeEmbargoTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
      jsonSchemaExamples: [null],
    }),
  contentGroupId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A 64-bit integer representing the content group associated with the URL mapping.',
      jsonSchemaExamples: [null],
    }),
  cosObjectType: Schema.Literals([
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
  ]).annotate({
    description:
      "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
    jsonSchemaExamples: [null],
  }),
  created: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was created.',
      jsonSchemaExamples: [null],
    }),
  createdById: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The identifier of the user who created the URL mapping.',
    jsonSchemaExamples: [null],
  }),
  deletedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'A Unix timestamp in milliseconds indicating when the URL mapping was deleted.',
      jsonSchemaExamples: [null],
    }),
  destination: Schema.String.annotate({
    description: 'The destination URL to which the routePrefix is redirected.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The unique identifier for the URL mapping, represented as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
  internallyCreated: Schema.Boolean.annotate({
    description: 'A boolean indicating if the URL mapping was created internally by the system.',
    jsonSchemaExamples: [null],
  }),
  isActive: Schema.Boolean.annotate({
    description: 'A boolean indicating if the URL mapping is currently active.',
    jsonSchemaExamples: [null],
  }),
  isMatchFullUrl: Schema.Boolean.annotate({
    description: 'A boolean indicating if the full URL should be matched.',
    jsonSchemaExamples: [null],
  }),
  isMatchQueryString: Schema.Boolean.annotate({
    description: 'A boolean indicating if the query string should be matched.',
    jsonSchemaExamples: [null],
  }),
  isOnlyAfterNotFound: Schema.Boolean.annotate({
    description:
      'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
    jsonSchemaExamples: [null],
  }),
  isPattern: Schema.Boolean.annotate({
    description: 'A boolean indicating if the routePrefix is a pattern.',
    jsonSchemaExamples: [null],
  }),
  isProtocolAgnostic: Schema.Boolean.annotate({
    description: 'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
    jsonSchemaExamples: [null],
  }),
  isRegex: Schema.Boolean.annotate({
    description:
      'A boolean indicating if the routePrefix should be treated as a regular expression.',
    jsonSchemaExamples: [null],
  }),
  isTrailingSlashOptional: Schema.Boolean.annotate({
    description: 'A boolean indicating if the trailing slash in the URL is optional.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A label for the URL mapping.',
    jsonSchemaExamples: [null],
  }),
  lastUsedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
      jsonSchemaExamples: [null],
    }),
  name: Schema.String.annotate({
    description: 'The name of the URL mapping.',
    jsonSchemaExamples: [null],
  }),
  note: Schema.String.annotate({
    description: 'A string containing notes about the URL mapping.',
    jsonSchemaExamples: [null],
  }),
  portalId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The identifier for the HubSpot portal associated with this URL mapping.',
    jsonSchemaExamples: [null],
  }),
  precedence: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
    jsonSchemaExamples: [null],
  }),
  redirectStyle: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the style of redirection used.',
    jsonSchemaExamples: [null],
  }),
  routePrefix: Schema.String.annotate({
    description: 'The prefix of the URL path that is being mapped.',
    jsonSchemaExamples: [null],
  }),
  updated: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'A Unix timestamp in milliseconds indicating when the URL mapping was last updated.',
      jsonSchemaExamples: [null],
    }),
  updatedById: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The identifier of the user who last updated the URL mapping.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type UrlMapping = Schema.Schema.Type<typeof UrlMappingSchema>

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
  response: Schema.toStandardSchemaV1(
    Schema.Array(UrlMappingSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
})

export const postUrlMappings202609UrlMappingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UrlMappingSchema),
})

export const getUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(UrlMappingSchema),
})

export const deleteUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
