import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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

export const UrlMappingSchema = z
  .object({
    cdnPurgeEmbargoTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating the embargo time for CDN purge related to the URL mapping.',
        examples: [null],
      }),
    contentGroupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A 64-bit integer representing the content group associated with the URL mapping.',
        examples: [null],
      }),
    cosObjectType: z
      .enum([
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
      ])
      .meta({
        description:
          "A string representing the type of content object associated with the URL mapping. Valid values include various content types such as 'CONTENT', 'LAYOUT', 'FILE', etc.",
        examples: [null],
      }),
    created: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the URL mapping was created.',
        examples: [null],
      }),
    createdById: z
      .int32()
      .meta({
        description: 'The identifier of the user who created the URL mapping.',
        examples: [null],
      }),
    deletedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the URL mapping was deleted.',
        examples: [null],
      }),
    destination: z
      .string()
      .meta({
        description: 'The destination URL to which the routePrefix is redirected.',
        examples: [null],
      }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the URL mapping, represented as a 64-bit integer.',
        examples: [null],
      }),
    internallyCreated: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if the URL mapping was created internally by the system.',
        examples: [null],
      }),
    isActive: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the URL mapping is currently active.',
        examples: [null],
      }),
    isMatchFullUrl: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the full URL should be matched.',
        examples: [null],
      }),
    isMatchQueryString: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the query string should be matched.',
        examples: [null],
      }),
    isOnlyAfterNotFound: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if the mapping should only be applied after a 404 Not Found response.',
        examples: [null],
      }),
    isPattern: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the routePrefix is a pattern.',
        examples: [null],
      }),
    isProtocolAgnostic: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if the mapping should ignore the URL protocol (http/https).',
        examples: [null],
      }),
    isRegex: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if the routePrefix should be treated as a regular expression.',
        examples: [null],
      }),
    isTrailingSlashOptional: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the trailing slash in the URL is optional.',
        examples: [null],
      }),
    label: z.string().meta({ description: 'A label for the URL mapping.', examples: [null] }),
    lastUsedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating the last time the URL mapping was used.',
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the URL mapping.', examples: [null] }),
    note: z
      .string()
      .meta({ description: 'A string containing notes about the URL mapping.', examples: [null] }),
    portalId: z
      .int32()
      .meta({
        description: 'The identifier for the HubSpot portal associated with this URL mapping.',
        examples: [null],
      }),
    precedence: z
      .int32()
      .meta({
        description:
          'An integer representing the precedence of the URL mapping, used to determine order of evaluation.',
        examples: [null],
      }),
    redirectStyle: z
      .int32()
      .meta({
        description: 'An integer representing the style of redirection used.',
        examples: [null],
      }),
    routePrefix: z
      .string()
      .meta({ description: 'The prefix of the URL path that is being mapped.', examples: [null] }),
    updated: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating when the URL mapping was last updated.',
        examples: [null],
      }),
    updatedById: z
      .int32()
      .meta({
        description: 'The identifier of the user who last updated the URL mapping.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UrlMapping = z.infer<typeof UrlMappingSchema>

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
  response: z.array(UrlMappingSchema).meta({ examples: [null] }),
})

export const postUrlMappings202609UrlMappingsHandler = defineHandler({ json: UrlMappingSchema })

export const getUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: z.object({
    id: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: UrlMappingSchema,
})

export const deleteUrlMappings202609UrlMappingsIdHandler = defineHandler({
  param: z.object({
    id: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
