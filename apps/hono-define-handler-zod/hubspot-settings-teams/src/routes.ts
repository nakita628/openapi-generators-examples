import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TeamMemberAssignmentSchema = z
  .object({
    type: z
      .enum(['DEFAULT', 'EXTRA'])
      .meta({
        description:
          "The type of team member assignment. It is a string and can be either 'DEFAULT' or 'EXTRA'.",
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description:
          'The unique identifier for the user being assigned to the team. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TeamMemberAssignment = z.infer<typeof TeamMemberAssignmentSchema>

export const BatchInputTeamMemberAssignmentSchema = z
  .object({
    inputs: z
      .array(TeamMemberAssignmentSchema)
      .meta({
        description:
          "An array of team member assignments, where each item specifies the details of a team member to be assigned. Each item is of type 'TeamMemberAssignment'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputTeamMemberAssignment = z.infer<typeof BatchInputTeamMemberAssignmentSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail.', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string representing the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects providing further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs that contain documentation or recommended remediation steps for the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const TeamMemberResponseSchema = z
  .object({
    type: z
      .enum(['DEFAULT', 'EXTRA'])
      .meta({
        description:
          "The type of membership the user has in the team. Valid values are 'DEFAULT' and 'EXTRA'.",
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description: 'The unique identifier for the user, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TeamMemberResponse = z.infer<typeof TeamMemberResponseSchema>

export const BatchResponseTeamMemberResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs providing additional information about the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(TeamMemberResponseSchema)
      .meta({
        description:
          'An array of TeamMemberResponse objects representing the results of the batch operation.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseTeamMemberResponse = z.infer<typeof BatchResponseTeamMemberResponseSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token representing the cursor position after the last successfully read resource. This is used to fetch the next set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides the direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const CollectionResponseTeamMemberResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(TeamMemberResponseSchema)
      .meta({
        description:
          'An array of team member responses, each represented by a TeamMemberResponse object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseTeamMemberResponseForwardPaging = z.infer<
  typeof CollectionResponseTeamMemberResponseForwardPagingSchema
>

export const TeamResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the team, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the team, represented as a string.', examples: [null] }),
    parentTeamId: z
      .string()
      .meta({
        description:
          'The unique identifier of the parent team, if applicable, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type TeamResponse = z.infer<typeof TeamResponseSchema>

export const CollectionResponseTeamResponseForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(TeamResponseSchema)
      .meta({
        description: 'An array of team responses, each representing a team object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseTeamResponseForwardPaging = z.infer<
  typeof CollectionResponseTeamResponseForwardPagingSchema
>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing context about the error condition. It includes additional properties where each is an array of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request, formatted as a UUID. This should be included with any error reports or support tickets.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing documentation about the error or recommended remediation steps. It is an object with string properties.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more detailed information about the error. It is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const TeamCreateRequestSchema = z
  .object({
    members: z
      .array(TeamMemberAssignmentSchema)
      .meta({
        description:
          'An array of team members to be assigned to the new team. Each member is represented by a TeamMemberAssignment object. This is a required field.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the team to be created. This is a required field and must be a string.',
        examples: [null],
      }),
    parentTeamId: z
      .string()
      .meta({
        description:
          'The unique identifier of the parent team, if the new team is a sub-team. This is an optional field and must be a string if provided.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type TeamCreateRequest = z.infer<typeof TeamCreateRequestSchema>

export const TeamUpdateRequestSchema = z
  .object({
    name: z
      .object({})
      .meta({ description: 'An object representing the new name for the team.', examples: [null] }),
    parentTeamId: z
      .object({})
      .meta({
        description:
          'An object representing the ID of the parent team to which this team will be associated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type TeamUpdateRequest = z.infer<typeof TeamUpdateRequestSchema>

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
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseTeamResponseForwardPagingSchema,
})

export const postSettingsTeams202609Handler = defineHandler({
  json: TeamCreateRequestSchema,
  response: TeamResponseSchema,
})

export const getSettingsTeams202609TeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
  response: TeamResponseSchema,
})

export const deleteSettingsTeams202609TeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
})

export const patchSettingsTeams202609TeamIdHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
  json: TeamUpdateRequestSchema,
  response: TeamResponseSchema,
})

export const getSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseTeamMemberResponseForwardPagingSchema,
})

export const postSettingsTeams202609TeamIdMembersHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
  json: TeamMemberAssignmentSchema,
  response: TeamMemberResponseSchema,
})

export const postSettingsTeams202609TeamIdMembersBatchHandler = defineHandler({
  param: z.object({ teamId: z.string().meta({ examples: [null] }) }),
  json: BatchInputTeamMemberAssignmentSchema,
  response: BatchResponseTeamMemberResponseSchema,
})

export const deleteSettingsTeams202609TeamIdMembersUserIdHandler = defineHandler({
  param: z.object({
    teamId: z.string().meta({ examples: [null] }),
    userId: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    type: z
      .enum(['DEFAULT', 'EXTRA'])
      .default('DEFAULT')
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})
