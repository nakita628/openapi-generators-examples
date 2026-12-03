import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PublicPermissionSetSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the permission set. It is a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the permission set. It is a string.', examples: [null] }),
    requiresBillingWrite: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the permission set requires billing write access.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicPermissionSet = z.infer<typeof PublicPermissionSetSchema>

export const CollectionResponsePublicPermissionSetNoPagingSchema = z
  .object({
    results: z
      .array(PublicPermissionSetSchema)
      .meta({
        description:
          'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicPermissionSetNoPaging = z.infer<
  typeof CollectionResponsePublicPermissionSetNoPagingSchema
>

export const PublicSeatSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing additional details about the seat.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the seat. This is a required string property.',
        examples: [null],
      }),
    remainingSeats: z
      .int32()
      .meta({
        description: 'An integer indicating the number of seats that are still available.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicSeat = z.infer<typeof PublicSeatSchema>

export const CollectionResponsePublicSeatNoPagingSchema = z
  .object({
    results: z
      .array(PublicSeatSchema)
      .meta({
        description:
          'An array of PublicSeat objects, each representing a seat with its associated properties.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicSeatNoPaging = z.infer<
  typeof CollectionResponsePublicSeatNoPagingSchema
>

export const PublicTeamSchema = z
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
    secondaryUserIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of users who are secondary members of the team.',
        examples: [null],
      }),
    userIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of users who are primary members of the team.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicTeam = z.infer<typeof PublicTeamSchema>

export const CollectionResponsePublicTeamNoPagingSchema = z
  .object({
    results: z
      .array(PublicTeamSchema)
      .meta({
        description:
          'An array of PublicTeam objects, each representing a team with its associated properties.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicTeamNoPaging = z.infer<
  typeof CollectionResponsePublicTeamNoPagingSchema
>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the next page of results.',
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

export const PublicUserSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The email address of the user. This is a required field and must be unique.',
        examples: [null],
      }),
    firstName: z
      .string()
      .meta({
        description: 'The first name of the user, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the user, represented as a string.',
        examples: [null],
      }),
    lastName: z
      .string()
      .meta({
        description: 'The last name of the user, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    primaryTeamId: z
      .string()
      .meta({
        description:
          'The ID of the primary team to which the user belongs, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    roleId: z
      .string()
      .meta({
        description: 'A string representing a single role ID assigned to the user.',
        examples: [null],
      })
      .exactOptional(),
    roleIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
        examples: [null],
      }),
    seatNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the names of seats assigned to the user.',
        examples: [null],
      })
      .exactOptional(),
    secondaryTeamIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of secondary teams to which the user is associated.',
        examples: [null],
      })
      .exactOptional(),
    sendWelcomeEmail: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether a welcome email should be sent to the user.',
        examples: [null],
      })
      .exactOptional(),
    superAdmin: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the user has super admin privileges. This is a required field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicUser = z.infer<typeof PublicUserSchema>

export const CollectionResponsePublicUserForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicUserSchema)
      .meta({
        description:
          'An array of PublicUser objects representing the users returned in the current page.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicUserForwardPaging = z.infer<
  typeof CollectionResponsePublicUserForwardPagingSchema
>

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
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'The error category, providing a general classification of the error.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate.',
        examples: ['An error occurred'],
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

export const PublicUserUpdateSchema = z
  .object({
    firstName: z
      .string()
      .meta({ description: 'The first name of the user. It is a string value.', examples: [null] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the user. It is a string value.', examples: [null] })
      .exactOptional(),
    primaryTeamId: z
      .string()
      .meta({
        description: "The identifier for the user's primary team. It is a string value.",
        examples: [null],
      })
      .exactOptional(),
    roleId: z
      .string()
      .meta({
        description: "The identifier for the user's role. It is a string value.",
        examples: [null],
      })
      .exactOptional(),
    seatNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of seat names associated with the user. Each item in the array is a string.',
        examples: [null],
      })
      .exactOptional(),
    secondaryTeamIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicUserUpdate = z.infer<typeof PublicUserUpdateSchema>

export const UserProvisionRequestSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'The email address of the user being provisioned. This is a required field and must be unique.',
        examples: [null],
      }),
    firstName: z
      .string()
      .meta({ description: 'The first name of the user.', examples: [null] })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the user.', examples: [null] })
      .exactOptional(),
    primaryTeamId: z
      .string()
      .meta({
        description: 'The identifier for the primary team to which the user belongs.',
        examples: [null],
      })
      .exactOptional(),
    roleId: z
      .string()
      .meta({ description: 'The identifier for the role assigned to the user.', examples: [null] })
      .exactOptional(),
    seatNames: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of seat names assigned to the user, representing different permissions or access levels.',
        examples: [null],
      })
      .exactOptional(),
    secondaryTeamIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of identifiers for secondary teams to which the user is associated.',
        examples: [null],
      })
      .exactOptional(),
    sendWelcomeEmail: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type UserProvisionRequest = z.infer<typeof UserProvisionRequestSchema>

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
  response: CollectionResponsePublicUserForwardPagingSchema,
})

export const postSettingsUsers202609Handler = defineHandler({
  json: UserProvisionRequestSchema,
  response: PublicUserSchema,
})

export const getSettingsUsers202609RolesHandler = defineHandler({
  response: CollectionResponsePublicPermissionSetNoPagingSchema,
})

export const getSettingsUsers202609SeatsHandler = defineHandler({
  response: CollectionResponsePublicSeatNoPagingSchema,
})

export const getSettingsUsers202609TeamsHandler = defineHandler({
  response: CollectionResponsePublicTeamNoPagingSchema,
})

export const getSettingsUsers202609UserIdHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    idProperty: z
      .enum(['EMAIL', 'USER_ID'])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicUserSchema,
})

export const putSettingsUsers202609UserIdHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    idProperty: z
      .enum(['EMAIL', 'USER_ID'])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: PublicUserUpdateSchema,
  response: PublicUserSchema,
})

export const deleteSettingsUsers202609UserIdHandler = defineHandler({
  param: z.object({ userId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    idProperty: z
      .enum(['EMAIL', 'USER_ID'])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
})
