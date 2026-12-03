import { Type, Codec, type Static } from 'typebox'

export const DatabaseInstanceSchema = Type.Object(
  {
    databaseUrl: Type.Optional(
      Type.String({
        description: 'Output only. Output Only. The globally unique hostname of the database.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('LIFECYCLE_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('DISABLED'),
          Type.Literal('DELETED'),
        ],
        { description: "Output only. The database's lifecycle state. Read-only.", readOnly: true },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATABASE_INSTANCE_TYPE_UNSPECIFIED'),
          Type.Literal('DEFAULT_DATABASE'),
          Type.Literal('USER_DATABASE'),
        ],
        {
          description:
            'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
        },
      ),
    ),
  },
  {
    description:
      'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
  },
)

export type DatabaseInstance = Static<typeof DatabaseInstanceSchema>

export const DisableDatabaseInstanceRequestSchema = Type.Object(
  {},
  { description: 'The request sent to the DisableDatabaseInstance method.' },
)

export type DisableDatabaseInstanceRequest = Static<typeof DisableDatabaseInstanceRequestSchema>

export const ListDatabaseInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(DatabaseInstanceSchema, {
        description: 'List of each DatabaseInstance that is in the parent Firebase project.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { description: 'The response from the ListDatabaseInstances method.' },
)

export type ListDatabaseInstancesResponse = Static<typeof ListDatabaseInstancesResponseSchema>

export const ReenableDatabaseInstanceRequestSchema = Type.Object(
  {},
  { description: 'The request sent to the ReenableDatabaseInstance method.' },
)

export type ReenableDatabaseInstanceRequest = Static<typeof ReenableDatabaseInstanceRequestSchema>

export const UndeleteDatabaseInstanceRequestSchema = Type.Object(
  {},
  { description: 'The request sent to UndeleteDatabaseInstance method.' },
)

export type UndeleteDatabaseInstanceRequest = Static<typeof UndeleteDatabaseInstanceRequestSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/firebase':
          'View and administer all your Firebase data and settings',
        'https://www.googleapis.com/auth/firebase.readonly':
          'View all your Firebase data and settings',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
