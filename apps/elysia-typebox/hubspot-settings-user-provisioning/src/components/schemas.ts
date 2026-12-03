import { t } from 'elysia'

export const PublicPermissionSetSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the permission set. It is a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the permission set. It is a string.',
    }),
    requiresBillingWrite: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the permission set requires billing write access.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicPermissionSetNoPagingSchema = t.Object(
  {
    results: t.Array(PublicPermissionSetSchema, {
      example: null,
      description:
        'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
    }),
  },
  { example: null },
)

export const PublicSeatSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A string providing additional details about the seat.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The name of the seat. This is a required string property.',
    }),
    remainingSeats: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer indicating the number of seats that are still available.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicSeatNoPagingSchema = t.Object(
  {
    results: t.Array(PublicSeatSchema, {
      example: null,
      description:
        'An array of PublicSeat objects, each representing a seat with its associated properties.',
    }),
  },
  { example: null },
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
    secondaryUserIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of users who are secondary members of the team.',
    }),
    userIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of users who are primary members of the team.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicTeamNoPagingSchema = t.Object(
  {
    results: t.Array(PublicTeamSchema, {
      example: null,
      description:
        'An array of PublicTeam objects, each representing a team with its associated properties.',
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the next page of results.',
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

export const PublicUserSchema = t.Object(
  {
    email: t.String({
      example: null,
      description: 'The email address of the user. This is a required field and must be unique.',
    }),
    firstName: t.Optional(
      t.String({
        example: null,
        description: 'The first name of the user, represented as a string.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the user, represented as a string.',
    }),
    lastName: t.Optional(
      t.String({
        example: null,
        description: 'The last name of the user, represented as a string.',
      }),
    ),
    primaryTeamId: t.Optional(
      t.String({
        example: null,
        description:
          'The ID of the primary team to which the user belongs, represented as a string.',
      }),
    ),
    roleId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a single role ID assigned to the user.',
      }),
    ),
    roleIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
    }),
    seatNames: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of strings representing the names of seats assigned to the user.',
      }),
    ),
    secondaryTeamIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of secondary teams to which the user is associated.',
      }),
    ),
    sendWelcomeEmail: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether a welcome email should be sent to the user.',
      }),
    ),
    superAdmin: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the user has super admin privileges. This is a required field.',
    }),
  },
  { example: null },
)

export const CollectionResponsePublicUserForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicUserSchema, {
      example: null,
      description:
        'An array of PublicUser objects representing the users returned in the current page.',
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
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, providing a general classification of the error.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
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

export const PublicUserUpdateSchema = t.Object(
  {
    firstName: t.Optional(
      t.String({ example: null, description: 'The first name of the user. It is a string value.' }),
    ),
    lastName: t.Optional(
      t.String({ example: null, description: 'The last name of the user. It is a string value.' }),
    ),
    primaryTeamId: t.Optional(
      t.String({
        example: null,
        description: "The identifier for the user's primary team. It is a string value.",
      }),
    ),
    roleId: t.Optional(
      t.String({
        example: null,
        description: "The identifier for the user's role. It is a string value.",
      }),
    ),
    seatNames: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of seat names associated with the user. Each item in the array is a string.',
      }),
    ),
    secondaryTeamIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
      }),
    ),
  },
  { example: null },
)

export const UserProvisionRequestSchema = t.Object(
  {
    email: t.String({
      example: null,
      description:
        'The email address of the user being provisioned. This is a required field and must be unique.',
    }),
    firstName: t.Optional(t.String({ example: null, description: 'The first name of the user.' })),
    lastName: t.Optional(t.String({ example: null, description: 'The last name of the user.' })),
    primaryTeamId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier for the primary team to which the user belongs.',
      }),
    ),
    roleId: t.Optional(
      t.String({ example: null, description: 'The identifier for the role assigned to the user.' }),
    ),
    seatNames: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of seat names assigned to the user, representing different permissions or access levels.',
      }),
    ),
    secondaryTeamIds: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of identifiers for secondary teams to which the user is associated.',
      }),
    ),
    sendWelcomeEmail: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
    }),
  },
  { example: null },
)
