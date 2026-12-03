import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'The cursor value indicating where to begin fetching the next page of results in a paginated collection.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'An optional URL for directly accessing the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const UrlMappingSchema = z
  .object({
    created: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the URL mapping was initially created.',
        examples: [null],
      }),
    destination: z
      .string()
      .meta({
        description:
          'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of this URL redirect.', examples: [null] }),
    isMatchFullUrl: z
      .boolean()
      .meta({
        description:
          'Whether the `routePrefix` should match on the entire URL, including the domain.',
        examples: [null],
      }),
    isMatchQueryString: z
      .boolean()
      .meta({
        description:
          'Whether the `routePrefix` should match on the entire URL path, including the query string.',
        examples: [null],
      }),
    isOnlyAfterNotFound: z
      .boolean()
      .meta({
        description:
          "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
        examples: [null],
      }),
    isPattern: z
      .boolean()
      .meta({
        description: 'Whether the `routePrefix` should match based on pattern.',
        examples: [null],
      }),
    isProtocolAgnostic: z
      .boolean()
      .meta({
        description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
        examples: [null],
      }),
    isTrailingSlashOptional: z
      .boolean()
      .meta({ description: 'Whether a trailing slash will be ignored.', examples: [null] }),
    precedence: z
      .int32()
      .meta({
        description:
          'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
        examples: [null],
      }),
    redirectStyle: z
      .int32()
      .meta({
        description:
          'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
        examples: [null],
      }),
    routePrefix: z
      .string()
      .meta({
        description: 'The target incoming URL, path, or pattern to match for redirection.',
        examples: [null],
      }),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the URL mapping was last modified.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UrlMapping = z.infer<typeof UrlMappingSchema>

export const CollectionResponseWithTotalUrlMappingForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(UrlMappingSchema)
      .meta({
        description: 'An array of UrlMapping objects, each representing a specific URL mapping.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({ description: 'The total number of URL mappings available.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalUrlMappingForwardPaging = z.infer<
  typeof CollectionResponseWithTotalUrlMappingForwardPagingSchema
>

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

export const UrlMappingCreateRequestBodySchema = z
  .object({
    destination: z
      .string()
      .meta({
        description:
          'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
        examples: [null],
      }),
    isMatchFullUrl: z
      .boolean()
      .meta({
        description:
          'Whether the `routePrefix` should match on the entire URL, including the domain.',
        examples: [null],
      })
      .exactOptional(),
    isMatchQueryString: z
      .boolean()
      .meta({
        description:
          'Whether the `routePrefix` should match on the entire URL path, including the query string.',
        examples: [null],
      })
      .exactOptional(),
    isOnlyAfterNotFound: z
      .boolean()
      .meta({
        description:
          "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
        examples: [null],
      })
      .exactOptional(),
    isPattern: z
      .boolean()
      .meta({
        description: 'Whether the `routePrefix` should match based on pattern.',
        examples: [null],
      })
      .exactOptional(),
    isProtocolAgnostic: z
      .boolean()
      .meta({
        description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
        examples: [null],
      })
      .exactOptional(),
    isTrailingSlashOptional: z
      .boolean()
      .meta({ description: 'Whether a trailing slash will be ignored.', examples: [null] })
      .exactOptional(),
    precedence: z
      .int32()
      .meta({
        description:
          'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
        examples: [null],
      })
      .exactOptional(),
    redirectStyle: z
      .int32()
      .meta({
        description:
          'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
        examples: [null],
      }),
    routePrefix: z
      .string()
      .meta({
        description: 'The target incoming URL, path, or pattern to match for redirection.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UrlMappingCreateRequestBody = z.infer<typeof UrlMappingCreateRequestBodySchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { content: '' },
    },
  },
  'x-hubspot-app-availability': { content: { portal: ['public', 'private'], developer: false } },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsUrlRedirects202609Handler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    archived: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalUrlMappingForwardPagingSchema,
})

export const postCmsUrlRedirects202609Handler = defineHandler({
  json: UrlMappingCreateRequestBodySchema,
  response: UrlMappingSchema,
})

export const getCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const postCmsUrlRedirects202609UrlMappingsHandler = defineHandler({})

export const getCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: z.object({
    id: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const deleteCmsUrlRedirects202609UrlMappingsIdHandler = defineHandler({
  param: z.object({
    id: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})

export const getCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: z.object({ urlRedirectId: z.string().meta({ examples: [null] }) }),
  response: UrlMappingSchema,
})

export const deleteCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: z.object({ urlRedirectId: z.string().meta({ examples: [null] }) }),
})

export const patchCmsUrlRedirects202609UrlRedirectIdHandler = defineHandler({
  param: z.object({ urlRedirectId: z.string().meta({ examples: [null] }) }),
  json: UrlMappingSchema,
  response: UrlMappingSchema,
})
