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

export const TeamMemberAssignmentSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('DEFAULT'), Type.Literal('EXTRA')], {
      description:
        "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
      examples: [null],
    }),
    userId: Type.String({
      description: 'The unique identifier for the user being assigned to the team. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'TeamMemberAssignment', examples: [null] },
)

export type TeamMemberAssignment = Static<typeof TeamMemberAssignmentSchema>

export const BatchInputTeamMemberAssignmentSchema = Type.Object(
  {
    inputs: Type.Array(TeamMemberAssignmentSchema, {
      description:
        "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
      examples: [null],
    }),
  },
  { ref: 'BatchInputTeamMemberAssignment', examples: [null] },
)

export type BatchInputTeamMemberAssignment = Static<typeof BatchInputTeamMemberAssignmentSchema>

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
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string representing the category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string indicating the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const TeamMemberResponseSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('DEFAULT'), Type.Literal('EXTRA')], {
      description:
        "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
      examples: [null],
    }),
    userId: Type.String({
      description: 'The unique identifier for the user, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'TeamMemberResponse', examples: [null] },
)

export type TeamMemberResponse = Static<typeof TeamMemberResponseSchema>

export const BatchResponseTeamMemberResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs providing additional information about the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(TeamMemberResponseSchema, {
      description:
        'An array of TeamMemberResponse objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseTeamMemberResponse', examples: [null] },
)

export type BatchResponseTeamMemberResponse = Static<typeof BatchResponseTeamMemberResponseSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides the direct link to the next page of results.',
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

export const CollectionResponseTeamMemberResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(TeamMemberResponseSchema, {
      description:
        'An array of team member responses, each represented by a TeamMemberResponse object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseTeamMemberResponseForwardPaging', examples: [null] },
)

export type CollectionResponseTeamMemberResponseForwardPaging = Static<
  typeof CollectionResponseTeamMemberResponseForwardPagingSchema
>

export const TeamResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the team, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the team, represented as a string.',
      examples: [null],
    }),
    parentTeamId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the parent team, if applicable, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'TeamResponse', examples: [null] },
)

export type TeamResponse = Static<typeof TeamResponseSchema>

export const CollectionResponseTeamResponseForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(TeamResponseSchema, {
      description: 'An array of team responses, each representing a team object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseTeamResponseForwardPaging', examples: [null] },
)

export type CollectionResponseTeamResponseForwardPaging = Static<
  typeof CollectionResponseTeamResponseForwardPagingSchema
>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more detailed information about the error. It is a string.',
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

export const TeamCreateRequestSchema = Type.Object(
  {
    members: Type.Array(TeamMemberAssignmentSchema, {
      description:
        'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
      examples: [null],
    }),
    name: Type.String({
      description:
        'The name of the team to be created. This is a required field and must be a string.',
      examples: [null],
    }),
    parentTeamId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
        examples: [null],
      }),
    ),
  },
  { ref: 'TeamCreateRequest', examples: [null] },
)

export type TeamCreateRequest = Static<typeof TeamCreateRequestSchema>

export const TeamUpdateRequestSchema = Type.Object(
  {
    name: Type.Object(
      {},
      { description: 'An object representing the new name for the team.', examples: [null] },
    ),
    parentTeamId: Type.Object(
      {},
      {
        description:
          'An object representing the ID of the parent team to which this team will be associated.',
        examples: [null],
      },
    ),
  },
  { ref: 'TeamUpdateRequest', examples: [null] },
)

export type TeamUpdateRequest = Static<typeof TeamUpdateRequestSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
