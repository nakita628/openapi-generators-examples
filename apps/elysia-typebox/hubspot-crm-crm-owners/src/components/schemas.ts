import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used as a cursor for pagination, indicating the position after the last item on the current page.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the next page of results.',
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

export const PublicTeamSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the team, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the team, represented as a string.',
    }),
    primary: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this team is the primary team.',
    }),
  },
  { example: null },
)

export const PublicOwnerSchema = t.Object(
  {
    archived: t.Boolean({ example: null, description: 'Indicates whether the owner is archived.' }),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the owner was created.',
    }),
    email: t.Optional(t.String({ example: null, description: 'The email address of the owner.' })),
    firstName: t.Optional(t.String({ example: null, description: 'The first name of the owner.' })),
    id: t.String({ example: null, description: 'The unique identifier of the owner.' }),
    lastName: t.Optional(t.String({ example: null, description: 'The last name of the owner.' })),
    teams: t.Optional(
      t.Array(PublicTeamSchema, {
        example: null,
        description:
          'An array of teams associated with the owner, where each team is represented by a PublicTeam object.',
      }),
    ),
    type: t.UnionEnum(['PERSON', 'QUEUE'], {
      example: null,
      description: 'The type of the owner, which can be either PERSON or QUEUE.',
      default: undefined,
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the owner was last updated.',
    }),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The user ID of the owner.',
      }),
    ),
    userIdIncludingInactive: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The user ID of the owner, including inactive users.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicOwnerForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicOwnerSchema, {
      example: null,
      description:
        'An array of PublicOwner objects, each representing an individual owner with their specific details.',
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
