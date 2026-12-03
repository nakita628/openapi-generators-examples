import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const PublicPermissionSetSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the permission set. It is a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the permission set. It is a string.',
    jsonSchemaExamples: [null],
  }),
  requiresBillingWrite: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the permission set requires billing write access.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicPermissionSet = Schema.Schema.Type<typeof PublicPermissionSetSchema>

export const CollectionResponsePublicPermissionSetNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicPermissionSetSchema).annotate({
    description:
      'An array of PublicPermissionSet objects, each representing a specific permission set. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicPermissionSetNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicPermissionSetNoPagingSchema
>

export const PublicSeatSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional details about the seat.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the seat. This is a required string property.',
    jsonSchemaExamples: [null],
  }),
  remainingSeats: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the number of seats that are still available.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicSeat = Schema.Schema.Type<typeof PublicSeatSchema>

export const CollectionResponsePublicSeatNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicSeatSchema).annotate({
    description:
      'An array of PublicSeat objects, each representing a seat with its associated properties.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicSeatNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicSeatNoPagingSchema
>

export const PublicTeamSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the team, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the team, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  secondaryUserIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of users who are secondary members of the team.',
    jsonSchemaExamples: [null],
  }),
  userIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of users who are primary members of the team.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicTeam = Schema.Schema.Type<typeof PublicTeamSchema>

export const CollectionResponsePublicTeamNoPagingSchema = Schema.Struct({
  results: Schema.Array(PublicTeamSchema).annotate({
    description:
      'An array of PublicTeam objects, each representing a team with its associated properties.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicTeamNoPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicTeamNoPagingSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token that indicates the position after the last item in the current page. It is used as a cursor to fetch the next set of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the next page of results.',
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

export const PublicUserSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email address of the user. This is a required field and must be unique.',
    jsonSchemaExamples: [null],
  }),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the user, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryTeamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the primary team to which the user belongs, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  roleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a single role ID assigned to the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  roleIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of the roles assigned to the user. This is a required field.',
    jsonSchemaExamples: [null],
  }),
  seatNames: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of strings representing the names of seats assigned to the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  secondaryTeamIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of secondary teams to which the user is associated.',
      jsonSchemaExamples: [null],
    }),
  ),
  sendWelcomeEmail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether a welcome email should be sent to the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  superAdmin: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the user has super admin privileges. This is a required field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicUser = Schema.Schema.Type<typeof PublicUserSchema>

export const CollectionResponsePublicUserForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicUserSchema).annotate({
    description:
      'An array of PublicUser objects representing the users returned in the current page.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicUserForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicUserForwardPagingSchema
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
        'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further context.',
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

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category, providing a general classification of the error.',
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
        'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets. It is formatted as a UUID.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'Further information about the error, represented as an array of ErrorDetail objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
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

export const PublicUserUpdateSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryTeamId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for the user's primary team. It is a string value.",
      jsonSchemaExamples: [null],
    }),
  ),
  roleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for the user's role. It is a string value.",
      jsonSchemaExamples: [null],
    }),
  ),
  seatNames: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of seat names associated with the user. Each item in the array is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  secondaryTeamIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicUserUpdate = Schema.Schema.Type<typeof PublicUserUpdateSchema>

export const UserProvisionRequestSchema = Schema.Struct({
  email: Schema.String.annotate({
    description:
      'The email address of the user being provisioned. This is a required field and must be unique.',
    jsonSchemaExamples: [null],
  }),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryTeamId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the primary team to which the user belongs.',
      jsonSchemaExamples: [null],
    }),
  ),
  roleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identifier for the role assigned to the user.',
      jsonSchemaExamples: [null],
    }),
  ),
  seatNames: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of seat names assigned to the user, representing different permissions or access levels.',
      jsonSchemaExamples: [null],
    }),
  ),
  secondaryTeamIds: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of identifiers for secondary teams to which the user is associated.',
      jsonSchemaExamples: [null],
    }),
  ),
  sendWelcomeEmail: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether a welcome email should be sent to the user upon provisioning. This is a required field.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type UserProvisionRequest = Schema.Schema.Type<typeof UserProvisionRequestSchema>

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
  response: Schema.toStandardSchemaV1(CollectionResponsePublicUserForwardPagingSchema),
})

export const postSettingsUsers202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(UserProvisionRequestSchema),
  response: Schema.toStandardSchemaV1(PublicUserSchema),
})

export const getSettingsUsers202609RolesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponsePublicPermissionSetNoPagingSchema),
})

export const getSettingsUsers202609SeatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponsePublicSeatNoPagingSchema),
})

export const getSettingsUsers202609TeamsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CollectionResponsePublicTeamNoPagingSchema),
})

export const getSettingsUsers202609UserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idProperty: Schema.optionalKey(
        Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicUserSchema),
})

export const putSettingsUsers202609UserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idProperty: Schema.optionalKey(
        Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PublicUserUpdateSchema),
  response: Schema.toStandardSchemaV1(PublicUserSchema),
})

export const deleteSettingsUsers202609UserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ userId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idProperty: Schema.optionalKey(
        Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
})
