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

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'The cursor value indicating where to begin fetching the next page of results in a paginated collection',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'An optional URL for directly accessing the next page of results.',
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
        'A string token used as a cursor to identify the position before the current set of results in pagination.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string containing the URL link to the previous page of results.',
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

export const DomainSchema = Type.Object(
  {
    correctCname: Type.String({
      description: 'The expected CNAME record for the domain.',
      examples: [null],
    }),
    created: Type.String({
      format: 'date-time',
      description: 'The date and time when the domain was created.',
      examples: [null],
    }),
    domain: Type.String({
      description: 'The actual domain or sub-domain. e.g. www.hubspot.com',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of this domain.', examples: [null] }),
    isResolving: Type.Boolean({
      description: 'Whether the DNS for this domain is optimally configured for use with HubSpot.',
      examples: [null],
    }),
    isSslEnabled: Type.Boolean({
      description: 'Indicates whether SSL is enabled for the domain.',
      examples: [null],
    }),
    isSslOnly: Type.Boolean({
      description: 'Indicates whether the domain is accessible only via SSL.',
      examples: [null],
    }),
    isUsedForBlogPost: Type.Boolean({
      description: 'Whether the domain is used for CMS blog posts.',
      examples: [null],
    }),
    isUsedForEmail: Type.Boolean({
      description: 'Whether the domain is used for CMS email web pages.',
      examples: [null],
    }),
    isUsedForKnowledge: Type.Boolean({
      description: 'Whether the domain is used for CMS knowledge pages.',
      examples: [null],
    }),
    isUsedForLandingPage: Type.Boolean({
      description: 'Whether the domain is used for CMS landing pages.',
      examples: [null],
    }),
    isUsedForSitePage: Type.Boolean({
      description: 'Whether the domain is used for CMS site pages.',
      examples: [null],
    }),
    manuallyMarkedAsResolving: Type.Boolean({
      description: 'Indicates whether the domain has been manually marked as resolving.',
      examples: [null],
    }),
    primaryBlogPost: Type.Boolean({
      description: 'Indicates whether the domain is the primary domain for blog posts.',
      examples: [null],
    }),
    primaryEmail: Type.Boolean({
      description: 'Indicates whether the domain is the primary domain for email pages.',
      examples: [null],
    }),
    primaryKnowledge: Type.Boolean({
      description: 'Indicates whether the domain is the primary domain for knowledge pages.',
      examples: [null],
    }),
    primaryLandingPage: Type.Boolean({
      description: 'Indicates whether the domain is the primary domain for landing pages.',
      examples: [null],
    }),
    primarySitePage: Type.Boolean({
      description: 'Indicates whether the domain is the primary domain for site pages.',
      examples: [null],
    }),
    secondaryToDomain: Type.String({
      description: 'Specifies the domain to which this domain is secondary.',
      examples: [null],
    }),
    updated: Type.String({
      format: 'date-time',
      description: 'The date and time when the domain was last updated.',
      examples: [null],
    }),
  },
  { ref: 'Domain', examples: [null] },
)

export type Domain = Static<typeof DomainSchema>

export const CollectionResponseWithTotalDomainSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(DomainSchema, {
      description: 'The results of the query.',
      examples: [null],
    }),
    total: Type.Integer({ description: 'The number of available results.', examples: [null] }),
  },
  { ref: 'CollectionResponseWithTotalDomain', examples: [null] },
)

export type CollectionResponseWithTotalDomain = Static<
  typeof CollectionResponseWithTotalDomainSchema
>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
