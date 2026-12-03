import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'The cursor value indicating where to begin fetching the next page of results in a paginated collection',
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

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to identify the position before the current set of results in pagination.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const DomainSchema = z
  .object({
    correctCname: z
      .string()
      .meta({ description: 'The expected CNAME record for the domain.', examples: [null] }),
    created: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the domain was created.', examples: [null] }),
    domain: z
      .string()
      .meta({
        description: 'The actual domain or sub-domain. e.g. www.hubspot.com',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique ID of this domain.', examples: [null] }),
    isResolving: z
      .boolean()
      .meta({
        description:
          'Whether the DNS for this domain is optimally configured for use with HubSpot.',
        examples: [null],
      }),
    isSslEnabled: z
      .boolean()
      .meta({ description: 'Indicates whether SSL is enabled for the domain.', examples: [null] }),
    isSslOnly: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is accessible only via SSL.',
        examples: [null],
      }),
    isUsedForBlogPost: z
      .boolean()
      .meta({ description: 'Whether the domain is used for CMS blog posts.', examples: [null] }),
    isUsedForEmail: z
      .boolean()
      .meta({
        description: 'Whether the domain is used for CMS email web pages.',
        examples: [null],
      }),
    isUsedForKnowledge: z
      .boolean()
      .meta({
        description: 'Whether the domain is used for CMS knowledge pages.',
        examples: [null],
      }),
    isUsedForLandingPage: z
      .boolean()
      .meta({ description: 'Whether the domain is used for CMS landing pages.', examples: [null] }),
    isUsedForSitePage: z
      .boolean()
      .meta({ description: 'Whether the domain is used for CMS site pages.', examples: [null] }),
    manuallyMarkedAsResolving: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain has been manually marked as resolving.',
        examples: [null],
      }),
    primaryBlogPost: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is the primary domain for blog posts.',
        examples: [null],
      }),
    primaryEmail: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is the primary domain for email pages.',
        examples: [null],
      }),
    primaryKnowledge: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is the primary domain for knowledge pages.',
        examples: [null],
      }),
    primaryLandingPage: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is the primary domain for landing pages.',
        examples: [null],
      }),
    primarySitePage: z
      .boolean()
      .meta({
        description: 'Indicates whether the domain is the primary domain for site pages.',
        examples: [null],
      }),
    secondaryToDomain: z
      .string()
      .meta({
        description: 'Specifies the domain to which this domain is secondary.',
        examples: [null],
      }),
    updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the domain was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Domain = z.infer<typeof DomainSchema>

export const CollectionResponseWithTotalDomainSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(DomainSchema)
      .meta({ description: 'The results of the query.', examples: [null] }),
    total: z.int32().meta({ description: 'The number of available results.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalDomain = z.infer<
  typeof CollectionResponseWithTotalDomainSchema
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

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.domains.read': '',
        'cms.domains.write': '',
        'cms.knowledge_base.settings.read': '',
        'cms.knowledge_base.settings.write': '',
        content: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.domains.read': { portal: ['public', 'private'], developer: true },
    'cms.domains.write': { portal: ['public', 'private'], developer: false },
    'cms.knowledge_base.settings.read': { portal: ['public', 'private'], developer: false },
    'cms.knowledge_base.settings.write': { portal: ['public', 'private'], developer: false },
    content: { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsDomains202609Handler = defineHandler({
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
  response: CollectionResponseWithTotalDomainSchema,
})

export const getCmsDomains202609DomainIdHandler = defineHandler({
  param: z.object({ domainId: z.string().meta({ examples: [null] }) }),
  response: DomainSchema,
})
