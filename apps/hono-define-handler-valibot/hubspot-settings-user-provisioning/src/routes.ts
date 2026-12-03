import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PublicPermissionSetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the permission set. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the permission set. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    requiresBillingWrite: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the permission set requires billing write access.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicPermissionSet = v.InferOutput<typeof PublicPermissionSetSchema>

export const CollectionResponsePublicPermissionSetNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicPermissionSetSchema),
      v.description(
        'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicPermissionSetNoPaging = v.InferOutput<
  typeof CollectionResponsePublicPermissionSetNoPagingSchema
>

export const PublicSeatSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A string providing additional details about the seat.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the seat. This is a required string property.'),
      v.metadata({ examples: [null] }),
    ),
    remainingSeats: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the number of seats that are still available.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicSeat = v.InferOutput<typeof PublicSeatSchema>

export const CollectionResponsePublicSeatNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicSeatSchema),
      v.description(
        'An array of PublicSeat objects, each representing a seat with its associated properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicSeatNoPaging = v.InferOutput<
  typeof CollectionResponsePublicSeatNoPagingSchema
>

export const PublicTeamSchema = v.pipe(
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
    secondaryUserIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the IDs of users who are secondary members of the team.',
      ),
      v.metadata({ examples: [null] }),
    ),
    userIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the IDs of users who are primary members of the team.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicTeam = v.InferOutput<typeof PublicTeamSchema>

export const CollectionResponsePublicTeamNoPagingSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicTeamSchema),
      v.description(
        'An array of PublicTeam objects, each representing a team with its associated properties.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicTeamNoPaging = v.InferOutput<
  typeof CollectionResponsePublicTeamNoPagingSchema
>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a direct link to the next page of results.'),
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

export const PublicUserSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address of the user. This is a required field and must be unique.'),
      v.metadata({ examples: [null] }),
    ),
    firstName: v.optional(
      v.pipe(
        v.string(),
        v.description('The first name of the user, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the user, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    lastName: v.optional(
      v.pipe(
        v.string(),
        v.description('The last name of the user, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    primaryTeamId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the primary team to which the user belongs, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    roleId: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a single role ID assigned to the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    roleIds: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
    seatNames: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the names of seats assigned to the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    secondaryTeamIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of secondary teams to which the user is associated.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sendWelcomeEmail: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether a welcome email should be sent to the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    superAdmin: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the user has super admin privileges. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicUser = v.InferOutput<typeof PublicUserSchema>

export const CollectionResponsePublicUserForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicUserSchema),
      v.description(
        'An array of PublicUser objects representing the users returned in the current page.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicUserForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicUserForwardPagingSchema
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
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category, providing a general classification of the error.'),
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
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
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
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'Further information about the error, represented as an array of ErrorDetail objects.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate.',
      ),
      v.metadata({ examples: ['An error occurred'] }),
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

export const PublicUserUpdateSchema = v.pipe(
  v.partial(
    v.object({
      firstName: v.pipe(
        v.string(),
        v.description('The first name of the user. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      lastName: v.pipe(
        v.string(),
        v.description('The last name of the user. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      primaryTeamId: v.pipe(
        v.string(),
        v.description("The identifier for the user's primary team. It is a string value."),
        v.metadata({ examples: [null] }),
      ),
      roleId: v.pipe(
        v.string(),
        v.description("The identifier for the user's role. It is a string value."),
        v.metadata({ examples: [null] }),
      ),
      seatNames: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of seat names associated with the user. Each item in the array is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      secondaryTeamIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type PublicUserUpdate = v.InferOutput<typeof PublicUserUpdateSchema>

export const UserProvisionRequestSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description(
        'The email address of the user being provisioned. This is a required field and must be unique.',
      ),
      v.metadata({ examples: [null] }),
    ),
    firstName: v.optional(
      v.pipe(
        v.string(),
        v.description('The first name of the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    lastName: v.optional(
      v.pipe(
        v.string(),
        v.description('The last name of the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    primaryTeamId: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier for the primary team to which the user belongs.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    roleId: v.optional(
      v.pipe(
        v.string(),
        v.description('The identifier for the role assigned to the user.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    seatNames: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of seat names assigned to the user, representing different permissions or access levels.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    secondaryTeamIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of identifiers for secondary teams to which the user is associated.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    sendWelcomeEmail: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type UserProvisionRequest = v.InferOutput<typeof UserProvisionRequestSchema>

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
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
    }),
  ),
  response: PublicUserSchema,
})

export const putSettingsUsers202609UserIdHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
    }),
  ),
  json: PublicUserUpdateSchema,
  response: PublicUserSchema,
})

export const deleteSettingsUsers202609UserIdHandler = defineHandler({
  param: v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
    }),
  ),
})
