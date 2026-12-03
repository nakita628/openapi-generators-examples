import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const TeamMemberAssignmentSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['DEFAULT', 'EXTRA']),
      v.description(
        "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.string(),
      v.description(
        'The unique identifier for the user being assigned to the team. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type TeamMemberAssignment = v.InferOutput<typeof TeamMemberAssignmentSchema>

export const BatchInputTeamMemberAssignmentSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(TeamMemberAssignmentSchema),
      v.description(
        "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputTeamMemberAssignment = v.InferOutput<
  typeof BatchInputTeamMemberAssignmentSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        ),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string representing the category of the error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects providing further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string that uniquely identifies the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message describing the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string indicating the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific details about the error category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const TeamMemberResponseSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['DEFAULT', 'EXTRA']),
      v.description(
        "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.string(),
      v.description('The unique identifier for the user, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type TeamMemberResponse = v.InferOutput<typeof TeamMemberResponseSchema>

export const BatchResponseTeamMemberResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch operation was completed, in ISO 8601 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs providing additional information about the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(TeamMemberResponseSchema),
      v.description(
        'An array of TeamMemberResponse objects representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch operation started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseTeamMemberResponse = v.InferOutput<
  typeof BatchResponseTeamMemberResponseSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides the direct link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const CollectionResponseTeamMemberResponseForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(TeamMemberResponseSchema),
      v.description(
        'An array of team member responses, each represented by a TeamMemberResponse object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseTeamMemberResponseForwardPaging = v.InferOutput<
  typeof CollectionResponseTeamMemberResponseForwardPagingSchema
>

export const TeamResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the team, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the team, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    parentTeamId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the parent team, if applicable, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type TeamResponse = v.InferOutput<typeof TeamResponseSchema>

export const CollectionResponseTeamResponseForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(TeamResponseSchema),
      v.description('An array of team responses, each representing a team object.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseTeamResponseForwardPaging = v.InferOutput<
  typeof CollectionResponseTeamResponseForwardPagingSchema
>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
        ),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more detailed information about the error. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const TeamCreateRequestSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.array(TeamMemberAssignmentSchema),
      v.description(
        'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the team to be created. This is a required field and must be a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parentTeamId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type TeamCreateRequest = v.InferOutput<typeof TeamCreateRequestSchema>

export const TeamUpdateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing the new name for the team.'),
      v.metadata({ examples: [null] }),
    ),
    parentTeamId: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing the ID of the parent team to which this team will be associated.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type TeamUpdateRequest = v.InferOutput<typeof TeamUpdateRequestSchema>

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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseTeamResponseForwardPagingSchema,
})

export const postSettingsTeams202609Handler = defineHandler({
  json: TeamCreateRequestSchema,
  response: TeamResponseSchema,
})

export const getSettingsTeams202609TeamIdHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: TeamResponseSchema,
})

export const deleteSettingsTeams202609TeamIdHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const patchSettingsTeams202609TeamIdHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: TeamUpdateRequestSchema,
  response: TeamResponseSchema,
})

export const getSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseTeamMemberResponseForwardPagingSchema,
})

export const postSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: TeamMemberAssignmentSchema,
  response: TeamMemberResponseSchema,
})

export const postSettingsTeams202609TeamIdMembersBatchHandler = defineHandler({
  param: v.object({ teamId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputTeamMemberAssignmentSchema,
  response: BatchResponseTeamMemberResponseSchema,
})

export const deleteSettingsTeams202609TeamIdMembersUserIdHandler = defineHandler({
  param: v.object({
    teamId: v.pipe(v.string(), v.metadata({ examples: [null] })),
    userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.object({
    type: v.pipe(
      v.optional(v.picklist(['DEFAULT', 'EXTRA']), 'DEFAULT'),
      v.metadata({ examples: [null] }),
    ),
  }),
})
