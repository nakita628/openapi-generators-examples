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

export const PublicPermissionSetSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the permission set. It is a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the permission set. It is a string.',
      examples: [null],
    }),
    requiresBillingWrite: Type.Boolean({
      description: 'A boolean indicating whether the permission set requires billing write access.',
      examples: [null],
    }),
  },
  { ref: 'PublicPermissionSet', examples: [null] },
)

export type PublicPermissionSet = Static<typeof PublicPermissionSetSchema>

export const CollectionResponsePublicPermissionSetNoPagingSchema = Type.Object(
  {
    results: Type.Array(PublicPermissionSetSchema, {
      description:
        'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicPermissionSetNoPaging', examples: [null] },
)

export type CollectionResponsePublicPermissionSetNoPaging = Static<
  typeof CollectionResponsePublicPermissionSetNoPagingSchema
>

export const PublicSeatSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional details about the seat.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the seat. This is a required string property.',
      examples: [null],
    }),
    remainingSeats: Type.Optional(
      Type.Integer({
        description: 'An integer indicating the number of seats that are still available.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicSeat', examples: [null] },
)

export type PublicSeat = Static<typeof PublicSeatSchema>

export const CollectionResponsePublicSeatNoPagingSchema = Type.Object(
  {
    results: Type.Array(PublicSeatSchema, {
      description:
        'An array of PublicSeat objects, each representing a seat with its associated properties.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicSeatNoPaging', examples: [null] },
)

export type CollectionResponsePublicSeatNoPaging = Static<
  typeof CollectionResponsePublicSeatNoPagingSchema
>

export const PublicTeamSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the team, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the team, represented as a string.',
      examples: [null],
    }),
    secondaryUserIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of users who are secondary members of the team.',
      examples: [null],
    }),
    userIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of users who are primary members of the team.',
      examples: [null],
    }),
  },
  { ref: 'PublicTeam', examples: [null] },
)

export type PublicTeam = Static<typeof PublicTeamSchema>

export const CollectionResponsePublicTeamNoPagingSchema = Type.Object(
  {
    results: Type.Array(PublicTeamSchema, {
      description:
        'An array of PublicTeam objects, each representing a team with its associated properties.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicTeamNoPaging', examples: [null] },
)

export type CollectionResponsePublicTeamNoPaging = Static<
  typeof CollectionResponsePublicTeamNoPagingSchema
>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the next page of results.',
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

export const PublicUserSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email address of the user. This is a required field and must be unique.',
      examples: [null],
    }),
    firstName: Type.Optional(
      Type.String({
        description: 'The first name of the user, represented as a string.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the user, represented as a string.',
      examples: [null],
    }),
    lastName: Type.Optional(
      Type.String({
        description: 'The last name of the user, represented as a string.',
        examples: [null],
      }),
    ),
    primaryTeamId: Type.Optional(
      Type.String({
        description:
          'The ID of the primary team to which the user belongs, represented as a string.',
        examples: [null],
      }),
    ),
    roleId: Type.Optional(
      Type.String({
        description: 'A string representing a single role ID assigned to the user.',
        examples: [null],
      }),
    ),
    roleIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
      examples: [null],
    }),
    seatNames: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of strings representing the names of seats assigned to the user.',
        examples: [null],
      }),
    ),
    secondaryTeamIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of secondary teams to which the user is associated.',
        examples: [null],
      }),
    ),
    sendWelcomeEmail: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether a welcome email should be sent to the user.',
        examples: [null],
      }),
    ),
    superAdmin: Type.Boolean({
      description:
        'A boolean indicating whether the user has super admin privileges. This is a required field.',
      examples: [null],
    }),
  },
  { ref: 'PublicUser', examples: [null] },
)

export type PublicUser = Static<typeof PublicUserSchema>

export const CollectionResponsePublicUserForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicUserSchema, {
      description:
        'An array of PublicUser objects representing the users returned in the current page.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicUserForwardPaging', examples: [null] },
)

export type CollectionResponsePublicUserForwardPaging = Static<
  typeof CollectionResponsePublicUserForwardPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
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
    category: Type.String({
      description: 'The error category, providing a general classification of the error.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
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

export const PublicUserUpdateSchema = Type.Object(
  {
    firstName: Type.Optional(
      Type.String({
        description: 'The first name of the user. It is a string value.',
        examples: [null],
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: 'The last name of the user. It is a string value.',
        examples: [null],
      }),
    ),
    primaryTeamId: Type.Optional(
      Type.String({
        description: "The identifier for the user's primary team. It is a string value.",
        examples: [null],
      }),
    ),
    roleId: Type.Optional(
      Type.String({
        description: "The identifier for the user's role. It is a string value.",
        examples: [null],
      }),
    ),
    seatNames: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of seat names associated with the user. Each item in the array is a string.',
        examples: [null],
      }),
    ),
    secondaryTeamIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicUserUpdate', examples: [null] },
)

export type PublicUserUpdate = Static<typeof PublicUserUpdateSchema>

export const UserProvisionRequestSchema = Type.Object(
  {
    email: Type.String({
      description:
        'The email address of the user being provisioned. This is a required field and must be unique.',
      examples: [null],
    }),
    firstName: Type.Optional(
      Type.String({ description: 'The first name of the user.', examples: [null] }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'The last name of the user.', examples: [null] }),
    ),
    primaryTeamId: Type.Optional(
      Type.String({
        description: 'The identifier for the primary team to which the user belongs.',
        examples: [null],
      }),
    ),
    roleId: Type.Optional(
      Type.String({
        description: 'The identifier for the role assigned to the user.',
        examples: [null],
      }),
    ),
    seatNames: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of seat names assigned to the user, representing different permissions or access levels.',
        examples: [null],
      }),
    ),
    secondaryTeamIds: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of identifiers for secondary teams to which the user is associated.',
        examples: [null],
      }),
    ),
    sendWelcomeEmail: Type.Boolean({
      description:
        'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
      examples: [null],
    }),
  },
  { ref: 'UserProvisionRequest', examples: [null] },
)

export type UserProvisionRequest = Static<typeof UserProvisionRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.users.read': '',
        'crm.objects.users.write': '',
        'settings.billing.write': '',
        'settings.users.read': '',
        'settings.users.teams.read': '',
        'settings.users.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.users.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.users.write': { portal: ['public', 'private'], developer: false },
    'settings.billing.write': { portal: ['public', 'private'], developer: false },
    'settings.users.read': { portal: ['public', 'private'], developer: false },
    'settings.users.teams.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'settings.users.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
