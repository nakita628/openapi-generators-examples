import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TeamMemberAssignmentSchema = type({
  type: type("'DEFAULT' | 'EXTRA'").describe(
    "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
  ),
  userId: type('string').describe(
    'The unique identifier for the user being assigned to the team. It is a string.',
  ),
})

export type TeamMemberAssignment = typeof TeamMemberAssignmentSchema.infer

export const BatchInputTeamMemberAssignmentSchema = type({
  inputs: type(TeamMemberAssignmentSchema)
    .array()
    .describe(
      "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
    ),
})

export type BatchInputTeamMemberAssignment = typeof BatchInputTeamMemberAssignmentSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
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

export const StandardErrorSchema = type({
  category: type('string').describe('A string representing the category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe('An array of ErrorDetail objects providing further information about the error.'),
  'id?': type('string').describe('A string that uniquely identifies the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  status: type('string').describe('A string indicating the status of the error.'),
  'subCategory?': type({}).describe(
    'An object providing more specific details about the error category.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const TeamMemberResponseSchema = type({
  type: type("'DEFAULT' | 'EXTRA'").describe(
    "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
  ),
  userId: type('string').describe('The unique identifier for the user, represented as a string.'),
})

export type TeamMemberResponse = typeof TeamMemberResponseSchema.infer

export const BatchResponseTeamMemberResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors that occurred during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs providing additional information about the batch operation.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(TeamMemberResponseSchema)
    .array()
    .describe(
      'An array of TeamMemberResponse objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseTeamMemberResponse = typeof BatchResponseTeamMemberResponseSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
  ),
  'link?': type('string').describe(
    'A string URL that provides the direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const CollectionResponseTeamMemberResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(TeamMemberResponseSchema)
    .array()
    .describe(
      'An array of team member responses, each represented by a TeamMemberResponse object.',
    ),
})

export type CollectionResponseTeamMemberResponseForwardPaging =
  typeof CollectionResponseTeamMemberResponseForwardPagingSchema.infer

export const TeamResponseSchema = type({
  id: type('string').describe('The unique identifier for the team, represented as a string.'),
  name: type('string').describe('The name of the team, represented as a string.'),
  'parentTeamId?': type('string').describe(
    'The unique identifier of the parent team, if applicable, represented as a string.',
  ),
})

export type TeamResponse = typeof TeamResponseSchema.infer

export const CollectionResponseTeamResponseForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(TeamResponseSchema)
    .array()
    .describe('An array of team responses, each representing a team object.'),
})

export type CollectionResponseTeamResponseForwardPaging =
  typeof CollectionResponseTeamResponseForwardPagingSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more detailed information about the error. It is a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const TeamCreateRequestSchema = type({
  members: type(TeamMemberAssignmentSchema)
    .array()
    .describe(
      'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
    ),
  name: type('string').describe(
    'The name of the team to be created. This is a required field and must be a string.',
  ),
  'parentTeamId?': type('string').describe(
    'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
  ),
})

export type TeamCreateRequest = typeof TeamCreateRequestSchema.infer

export const TeamUpdateRequestSchema = type({
  name: type({}).describe('An object representing the new name for the team.'),
  parentTeamId: type({}).describe(
    'An object representing the ID of the parent team to which this team will be associated.',
  ),
})

export type TeamUpdateRequest = typeof TeamUpdateRequestSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'settings.users.teams.read': '', 'settings.users.teams.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'settings.users.teams.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'settings.users.teams.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getSettingsTeams202609Handler = defineHandler({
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
  response: { '~standard': CollectionResponseTeamResponseForwardPagingSchema['~standard'] },
})

export const postSettingsTeams202609Handler = defineHandler({
  json: { '~standard': TeamCreateRequestSchema['~standard'] },
  response: { '~standard': TeamResponseSchema['~standard'] },
})

export const getSettingsTeams202609TeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  response: { '~standard': TeamResponseSchema['~standard'] },
})

export const deleteSettingsTeams202609TeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
})

export const patchSettingsTeams202609TeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': TeamUpdateRequestSchema['~standard'] },
  response: { '~standard': TeamResponseSchema['~standard'] },
})

export const getSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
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
  response: { '~standard': CollectionResponseTeamMemberResponseForwardPagingSchema['~standard'] },
})

export const postSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': TeamMemberAssignmentSchema['~standard'] },
  response: { '~standard': TeamMemberResponseSchema['~standard'] },
})

export const postSettingsTeams202609TeamIdMembersBatchHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: { '~standard': BatchInputTeamMemberAssignmentSchema['~standard'] },
  response: { '~standard': BatchResponseTeamMemberResponseSchema['~standard'] },
})

export const deleteSettingsTeams202609TeamIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string', userId: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'DEFAULT' | 'EXTRA'" })['~standard'] },
})
