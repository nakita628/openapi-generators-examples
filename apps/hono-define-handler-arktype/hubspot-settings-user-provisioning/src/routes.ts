import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PublicPermissionSetSchema = type({
  id: type('string').describe('The unique identifier for the permission set. It is a string.'),
  name: type('string').describe('The name of the permission set. It is a string.'),
  requiresBillingWrite: type('boolean').describe(
    'A boolean indicating whether the permission set requires billing write access.',
  ),
})

export type PublicPermissionSet = typeof PublicPermissionSetSchema.infer

export const CollectionResponsePublicPermissionSetNoPagingSchema = type({
  results: type(PublicPermissionSetSchema)
    .array()
    .describe(
      'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
    ),
})

export type CollectionResponsePublicPermissionSetNoPaging =
  typeof CollectionResponsePublicPermissionSetNoPagingSchema.infer

export const PublicSeatSchema = type({
  'description?': type('string').describe('A string providing additional details about the seat.'),
  name: type('string').describe('The name of the seat. This is a required string property.'),
  'remainingSeats?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the number of seats that are still available.',
  ),
})

export type PublicSeat = typeof PublicSeatSchema.infer

export const CollectionResponsePublicSeatNoPagingSchema = type({
  results: type(PublicSeatSchema)
    .array()
    .describe(
      'An array of PublicSeat objects, each representing a seat with its associated properties.',
    ),
})

export type CollectionResponsePublicSeatNoPaging =
  typeof CollectionResponsePublicSeatNoPagingSchema.infer

export const PublicTeamSchema = type({
  id: type('string').describe('The unique identifier for the team, represented as a string.'),
  name: type('string').describe('The name of the team, represented as a string.'),
  secondaryUserIds: type('string[]').describe(
    'An array of strings representing the IDs of users who are secondary members of the team.',
  ),
  userIds: type('string[]').describe(
    'An array of strings representing the IDs of users who are primary members of the team.',
  ),
})

export type PublicTeam = typeof PublicTeamSchema.infer

export const CollectionResponsePublicTeamNoPagingSchema = type({
  results: type(PublicTeamSchema)
    .array()
    .describe(
      'An array of PublicTeam objects, each representing a team with its associated properties.',
    ),
})

export type CollectionResponsePublicTeamNoPaging =
  typeof CollectionResponsePublicTeamNoPagingSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const PublicUserSchema = type({
  email: type('string').describe(
    'The email address of the user. This is a required field and must be unique.',
  ),
  'firstName?': type('string').describe('The first name of the user, represented as a string.'),
  id: type('string').describe('The unique identifier for the user, represented as a string.'),
  'lastName?': type('string').describe('The last name of the user, represented as a string.'),
  'primaryTeamId?': type('string').describe(
    'The ID of the primary team to which the user belongs, represented as a string.',
  ),
  'roleId?': type('string').describe(
    'A string representing a single role ID assigned to the user.',
  ),
  roleIds: type('string[]').describe(
    'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
  ),
  'seatNames?': type('string[]').describe(
    'An array of strings representing the names of seats assigned to the user.',
  ),
  'secondaryTeamIds?': type('string[]').describe(
    'An array of strings representing the IDs of secondary teams to which the user is associated.',
  ),
  'sendWelcomeEmail?': type('boolean').describe(
    'A boolean indicating whether a welcome email should be sent to the user.',
  ),
  superAdmin: type('boolean').describe(
    'A boolean indicating whether the user has super admin privileges. This is a required field.',
  ),
})

export type PublicUser = typeof PublicUserSchema.infer

export const CollectionResponsePublicUserForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicUserSchema)
    .array()
    .describe(
      'An array of PublicUser objects representing the users returned in the current page.',
    ),
})

export type CollectionResponsePublicUserForwardPaging =
  typeof CollectionResponsePublicUserForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe(
    'The error category, providing a general classification of the error.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'Further information about the error, represented as an array of ErrorDetail objects.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicUserUpdateSchema = type({
  'firstName?': type('string').describe('The first name of the user. It is a string value.'),
  'lastName?': type('string').describe('The last name of the user. It is a string value.'),
  'primaryTeamId?': type('string').describe(
    "The identifier for the user's primary team. It is a string value.",
  ),
  'roleId?': type('string').describe("The identifier for the user's role. It is a string value."),
  'seatNames?': type('string[]').describe(
    'An array of seat names associated with the user. Each item in the array is a string.',
  ),
  'secondaryTeamIds?': type('string[]').describe(
    "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
  ),
})

export type PublicUserUpdate = typeof PublicUserUpdateSchema.infer

export const UserProvisionRequestSchema = type({
  email: type('string').describe(
    'The email address of the user being provisioned. This is a required field and must be unique.',
  ),
  'firstName?': type('string').describe('The first name of the user.'),
  'lastName?': type('string').describe('The last name of the user.'),
  'primaryTeamId?': type('string').describe(
    'The identifier for the primary team to which the user belongs.',
  ),
  'roleId?': type('string').describe('The identifier for the role assigned to the user.'),
  'seatNames?': type('string[]').describe(
    'An array of seat names assigned to the user, representing different permissions or access levels.',
  ),
  'secondaryTeamIds?': type('string[]').describe(
    'An array of identifiers for secondary teams to which the user is associated.',
  ),
  sendWelcomeEmail: type('boolean').describe(
    'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
  ),
})

export type UserProvisionRequest = typeof UserProvisionRequestSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getSettingsUsers202609Handler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicUserForwardPagingSchema['~standard'] },
})

export const postSettingsUsers202609Handler = defineHandler({
  json: { '~standard': UserProvisionRequestSchema['~standard'] },
  response: { '~standard': PublicUserSchema['~standard'] },
})

export const getSettingsUsers202609RolesHandler = defineHandler({
  response: { '~standard': CollectionResponsePublicPermissionSetNoPagingSchema['~standard'] },
})

export const getSettingsUsers202609SeatsHandler = defineHandler({
  response: { '~standard': CollectionResponsePublicSeatNoPagingSchema['~standard'] },
})

export const getSettingsUsers202609TeamsHandler = defineHandler({
  response: { '~standard': CollectionResponsePublicTeamNoPagingSchema['~standard'] },
})

export const getSettingsUsers202609UserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })['~standard'] },
  response: { '~standard': PublicUserSchema['~standard'] },
})

export const putSettingsUsers202609UserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })['~standard'] },
  json: { '~standard': PublicUserUpdateSchema['~standard'] },
  response: { '~standard': PublicUserSchema['~standard'] },
})

export const deleteSettingsUsers202609UserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'idProperty?': "'EMAIL' | 'USER_ID'" })['~standard'] },
})
