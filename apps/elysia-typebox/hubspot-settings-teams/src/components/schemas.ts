import { t } from 'elysia'

export const TeamMemberAssignmentSchema = t.Object(
  {
    type: t.UnionEnum(['DEFAULT', 'EXTRA'], {
      example: null,
      description:
        "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
      default: undefined,
    }),
    userId: t.String({
      example: null,
      description: 'The unique identifier for the user being assigned to the team. It is a string.',
    }),
  },
  { example: null },
)

export const BatchInputTeamMemberAssignmentSchema = t.Object(
  {
    inputs: t.Array(TeamMemberAssignmentSchema, {
      example: null,
      description:
        "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail.' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string representing the category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies the error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const TeamMemberResponseSchema = t.Object(
  {
    type: t.UnionEnum(['DEFAULT', 'EXTRA'], {
      example: null,
      description:
        "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
      default: undefined,
    }),
    userId: t.String({
      example: null,
      description: 'The unique identifier for the user, represented as a string.',
    }),
  },
  { example: null },
)

export const BatchResponseTeamMemberResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs providing additional information about the batch operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(TeamMemberResponseSchema, {
      example: null,
      description:
        'An array of TeamMemberResponse objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides the direct link to the next page of results.',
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

export const CollectionResponseTeamMemberResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(TeamMemberResponseSchema, {
      example: null,
      description:
        'An array of team member responses, each represented by a TeamMemberResponse object.',
    }),
  },
  { example: null },
)

export const TeamResponseSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the team, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the team, represented as a string.',
    }),
    parentTeamId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the parent team, if applicable, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseTeamResponseForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(TeamResponseSchema, {
      example: null,
      description: 'An array of team responses, each representing a team object.',
    }),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more detailed information about the error. It is a string.',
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

export const TeamCreateRequestSchema = t.Object(
  {
    members: t.Array(TeamMemberAssignmentSchema, {
      example: null,
      description:
        'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
    }),
    name: t.String({
      example: null,
      description:
        'The name of the team to be created. This is a required field and must be a string.',
    }),
    parentTeamId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
      }),
    ),
  },
  { example: null },
)

export const TeamUpdateRequestSchema = t.Object(
  {
    name: t.Object(
      {},
      { example: null, description: 'An object representing the new name for the team.' },
    ),
    parentTeamId: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing the ID of the parent team to which this team will be associated.',
      },
    ),
  },
  { example: null },
)
