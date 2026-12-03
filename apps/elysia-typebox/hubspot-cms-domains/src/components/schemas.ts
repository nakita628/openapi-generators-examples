import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'The cursor value indicating where to begin fetching the next page of results in a paginated collection',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'An optional URL for directly accessing the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description:
        'A string token used as a cursor to identify the position before the current set of results in pagination.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const DomainSchema = t.Object(
  {
    correctCname: t.String({
      example: null,
      description: 'The expected CNAME record for the domain.',
    }),
    created: t.Date({
      example: null,
      description: 'The date and time when the domain was created.',
    }),
    domain: t.String({
      example: null,
      description: 'The actual domain or sub-domain. e.g. www.hubspot.com',
    }),
    id: t.String({ example: null, description: 'The unique ID of this domain.' }),
    isResolving: t.Boolean({
      example: null,
      description: 'Whether the DNS for this domain is optimally configured for use with HubSpot.',
    }),
    isSslEnabled: t.Boolean({
      example: null,
      description: 'Indicates whether SSL is enabled for the domain.',
    }),
    isSslOnly: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is accessible only via SSL.',
    }),
    isUsedForBlogPost: t.Boolean({
      example: null,
      description: 'Whether the domain is used for CMS blog posts.',
    }),
    isUsedForEmail: t.Boolean({
      example: null,
      description: 'Whether the domain is used for CMS email web pages.',
    }),
    isUsedForKnowledge: t.Boolean({
      example: null,
      description: 'Whether the domain is used for CMS knowledge pages.',
    }),
    isUsedForLandingPage: t.Boolean({
      example: null,
      description: 'Whether the domain is used for CMS landing pages.',
    }),
    isUsedForSitePage: t.Boolean({
      example: null,
      description: 'Whether the domain is used for CMS site pages.',
    }),
    manuallyMarkedAsResolving: t.Boolean({
      example: null,
      description: 'Indicates whether the domain has been manually marked as resolving.',
    }),
    primaryBlogPost: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is the primary domain for blog posts.',
    }),
    primaryEmail: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is the primary domain for email pages.',
    }),
    primaryKnowledge: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is the primary domain for knowledge pages.',
    }),
    primaryLandingPage: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is the primary domain for landing pages.',
    }),
    primarySitePage: t.Boolean({
      example: null,
      description: 'Indicates whether the domain is the primary domain for site pages.',
    }),
    secondaryToDomain: t.String({
      example: null,
      description: 'Specifies the domain to which this domain is secondary.',
    }),
    updated: t.Date({
      example: null,
      description: 'The date and time when the domain was last updated.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalDomainSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(DomainSchema, { example: null, description: 'The results of the query.' }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The number of available results.',
    }),
  },
  { example: null },
)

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
