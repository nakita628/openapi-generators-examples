import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const TeamMemberAssignmentSchema = Schema.Struct({
  type: Schema.Literals(['DEFAULT', 'EXTRA']).annotate({
    description:
      "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The unique identifier for the user being assigned to the team. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TeamMemberAssignment = Schema.Schema.Type<typeof TeamMemberAssignmentSchema>

export const BatchInputTeamMemberAssignmentSchema = Schema.Struct({
  inputs: Schema.Array(TeamMemberAssignmentSchema).annotate({
    description:
      "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputTeamMemberAssignment = Schema.Schema.Type<
  typeof BatchInputTeamMemberAssignmentSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string representing the category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'An array of ErrorDetail objects providing further information about the error.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that uniquely identifies the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string indicating the status of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing more specific details about the error category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const TeamMemberResponseSchema = Schema.Struct({
  type: Schema.Literals(['DEFAULT', 'EXTRA']).annotate({
    description:
      "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The unique identifier for the user, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TeamMemberResponse = Schema.Schema.Type<typeof TeamMemberResponseSchema>

export const BatchResponseTeamMemberResponseSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs providing additional information about the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(TeamMemberResponseSchema).annotate({
    description:
      'An array of TeamMemberResponse objects representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseTeamMemberResponse = Schema.Schema.Type<
  typeof BatchResponseTeamMemberResponseSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides the direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const CollectionResponseTeamMemberResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(TeamMemberResponseSchema).annotate({
    description:
      'An array of team member responses, each represented by a TeamMemberResponse object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseTeamMemberResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseTeamMemberResponseForwardPagingSchema
>

export const TeamResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the team, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the team, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  parentTeamId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the parent team, if applicable, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type TeamResponse = Schema.Schema.Type<typeof TeamResponseSchema>

export const CollectionResponseTeamResponseForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(TeamResponseSchema).annotate({
    description: 'An array of team responses, each representing a team object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseTeamResponseForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseTeamResponseForwardPagingSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array providing further information about the error, with each item being an ErrorDetail object.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more detailed information about the error. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const TeamCreateRequestSchema = Schema.Struct({
  members: Schema.Array(TeamMemberAssignmentSchema).annotate({
    description:
      'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The name of the team to be created. This is a required field and must be a string.',
    jsonSchemaExamples: [null],
  }),
  parentTeamId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type TeamCreateRequest = Schema.Schema.Type<typeof TeamCreateRequestSchema>

export const TeamUpdateRequestSchema = Schema.Struct({
  name: Schema.Struct({}).annotate({
    description: 'An object representing the new name for the team.',
    jsonSchemaExamples: [null],
  }),
  parentTeamId: Schema.Struct({}).annotate({
    description:
      'An object representing the ID of the parent team to which this team will be associated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TeamUpdateRequest = Schema.Schema.Type<typeof TeamUpdateRequestSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseTeamResponseForwardPagingSchema),
})

export const postSettingsTeams202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(TeamCreateRequestSchema),
  response: Schema.toStandardSchemaV1(TeamResponseSchema),
})

export const getSettingsTeams202609TeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(TeamResponseSchema),
})

export const deleteSettingsTeams202609TeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const patchSettingsTeams202609TeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(TeamUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(TeamResponseSchema),
})

export const getSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseTeamMemberResponseForwardPagingSchema),
})

export const postSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(TeamMemberAssignmentSchema),
  response: Schema.toStandardSchemaV1(TeamMemberResponseSchema),
})

export const postSettingsTeams202609TeamIdMembersBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputTeamMemberAssignmentSchema),
  response: Schema.toStandardSchemaV1(BatchResponseTeamMemberResponseSchema),
})

export const deleteSettingsTeams202609TeamIdMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['DEFAULT', 'EXTRA'])
        .pipe(Schema.withDecodingDefaultType(Effect.succeed('DEFAULT')))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
