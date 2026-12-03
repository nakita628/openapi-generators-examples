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
        'The cursor value indicating where to begin fetching the next page of results in a paginated collection.',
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

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const UrlMappingSchema = Type.Object(
  {
    created: Type.String({
      format: 'date-time',
      description: 'The date and time when the URL mapping was initially created.',
      examples: [null],
    }),
    destination: Type.String({
      description:
        'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
      examples: [null],
    }),
    id: Type.String({ description: 'The unique ID of this URL redirect.', examples: [null] }),
    isMatchFullUrl: Type.Boolean({
      description:
        'Whether the `routePrefix` should match on the entire URL, including the domain.',
      examples: [null],
    }),
    isMatchQueryString: Type.Boolean({
      description:
        'Whether the `routePrefix` should match on the entire URL path, including the query string.',
      examples: [null],
    }),
    isOnlyAfterNotFound: Type.Boolean({
      description:
        "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
      examples: [null],
    }),
    isPattern: Type.Boolean({
      description: 'Whether the `routePrefix` should match based on pattern.',
      examples: [null],
    }),
    isProtocolAgnostic: Type.Boolean({
      description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
      examples: [null],
    }),
    isTrailingSlashOptional: Type.Boolean({
      description: 'Whether a trailing slash will be ignored.',
      examples: [null],
    }),
    precedence: Type.Integer({
      description:
        'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
      examples: [null],
    }),
    redirectStyle: Type.Integer({
      description:
        'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
      examples: [null],
    }),
    routePrefix: Type.String({
      description: 'The target incoming URL, path, or pattern to match for redirection.',
      examples: [null],
    }),
    updated: Type.String({
      format: 'date-time',
      description: 'The date and time when the URL mapping was last modified.',
      examples: [null],
    }),
  },
  { ref: 'UrlMapping', examples: [null] },
)

export type UrlMapping = Static<typeof UrlMappingSchema>

export const CollectionResponseWithTotalUrlMappingForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(UrlMappingSchema, {
      description: 'An array of UrlMapping objects, each representing a specific URL mapping.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'The total number of URL mappings available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalUrlMappingForwardPaging', examples: [null] },
)

export type CollectionResponseWithTotalUrlMappingForwardPaging = Static<
  typeof CollectionResponseWithTotalUrlMappingForwardPagingSchema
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

export const UrlMappingCreateRequestBodySchema = Type.Object(
  {
    destination: Type.String({
      description:
        'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
      examples: [null],
    }),
    isMatchFullUrl: Type.Optional(
      Type.Boolean({
        description:
          'Whether the `routePrefix` should match on the entire URL, including the domain.',
        examples: [null],
      }),
    ),
    isMatchQueryString: Type.Optional(
      Type.Boolean({
        description:
          'Whether the `routePrefix` should match on the entire URL path, including the query string.',
        examples: [null],
      }),
    ),
    isOnlyAfterNotFound: Type.Optional(
      Type.Boolean({
        description:
          "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
        examples: [null],
      }),
    ),
    isPattern: Type.Optional(
      Type.Boolean({
        description: 'Whether the `routePrefix` should match based on pattern.',
        examples: [null],
      }),
    ),
    isProtocolAgnostic: Type.Optional(
      Type.Boolean({
        description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
        examples: [null],
      }),
    ),
    isTrailingSlashOptional: Type.Optional(
      Type.Boolean({ description: 'Whether a trailing slash will be ignored.', examples: [null] }),
    ),
    precedence: Type.Optional(
      Type.Integer({
        description:
          'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
        examples: [null],
      }),
    ),
    redirectStyle: Type.Integer({
      description:
        'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
      examples: [null],
    }),
    routePrefix: Type.String({
      description: 'The target incoming URL, path, or pattern to match for redirection.',
      examples: [null],
    }),
  },
  { ref: 'UrlMappingCreateRequestBody', examples: [null] },
)

export type UrlMappingCreateRequestBody = Static<typeof UrlMappingCreateRequestBodySchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
