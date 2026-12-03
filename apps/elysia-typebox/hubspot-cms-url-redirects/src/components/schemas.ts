import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'The cursor value indicating where to begin fetching the next page of results in a paginated collection.',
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

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const UrlMappingSchema = t.Object(
  {
    created: t.Date({
      example: null,
      description: 'The date and time when the URL mapping was initially created.',
    }),
    destination: t.String({
      example: null,
      description:
        'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
    }),
    id: t.String({ example: null, description: 'The unique ID of this URL redirect.' }),
    isMatchFullUrl: t.Boolean({
      example: null,
      description:
        'Whether the `routePrefix` should match on the entire URL, including the domain.',
    }),
    isMatchQueryString: t.Boolean({
      example: null,
      description:
        'Whether the `routePrefix` should match on the entire URL path, including the query string.',
    }),
    isOnlyAfterNotFound: t.Boolean({
      example: null,
      description:
        "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
    }),
    isPattern: t.Boolean({
      example: null,
      description: 'Whether the `routePrefix` should match based on pattern.',
    }),
    isProtocolAgnostic: t.Boolean({
      example: null,
      description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
    }),
    isTrailingSlashOptional: t.Boolean({
      example: null,
      description: 'Whether a trailing slash will be ignored.',
    }),
    precedence: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
    }),
    redirectStyle: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
    }),
    routePrefix: t.String({
      example: null,
      description: 'The target incoming URL, path, or pattern to match for redirection.',
    }),
    updated: t.Date({
      example: null,
      description: 'The date and time when the URL mapping was last modified.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalUrlMappingForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(UrlMappingSchema, {
      example: null,
      description: 'An array of UrlMapping objects, each representing a specific URL mapping.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of URL mappings available.',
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

export const UrlMappingCreateRequestBodySchema = t.Object(
  {
    destination: t.String({
      example: null,
      description:
        'The destination URL, where the target URL should be redirected if it matches the `routePrefix`.',
    }),
    isMatchFullUrl: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Whether the `routePrefix` should match on the entire URL, including the domain.',
      }),
    ),
    isMatchQueryString: t.Optional(
      t.Boolean({
        example: null,
        description:
          'Whether the `routePrefix` should match on the entire URL path, including the query string.',
      }),
    ),
    isOnlyAfterNotFound: t.Optional(
      t.Boolean({
        example: null,
        description:
          "Whether the URL redirect mapping should apply only if a live page on the URL isn't found. If False, the URL redirect mapping will take precedence over any existing page.",
      }),
    ),
    isPattern: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether the `routePrefix` should match based on pattern.',
      }),
    ),
    isProtocolAgnostic: t.Optional(
      t.Boolean({
        example: null,
        description: 'Whether the `routePrefix` should match both HTTP and HTTPS protocols.',
      }),
    ),
    isTrailingSlashOptional: t.Optional(
      t.Boolean({ example: null, description: 'Whether a trailing slash will be ignored.' }),
    ),
    precedence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Used to prioritize URL redirection. If a given URL matches more than one redirect, the one with the **lower** precedence will be used.',
      }),
    ),
    redirectStyle: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The type of redirect to create. Options include: 301 (permanent), 302 (temporary), or 305 (proxy). Find more details [here](https://knowledge.hubspot.com/cos-general/how-to-redirect-a-hubspot-page).',
    }),
    routePrefix: t.String({
      example: null,
      description: 'The target incoming URL, path, or pattern to match for redirection.',
    }),
  },
  { example: null },
)
