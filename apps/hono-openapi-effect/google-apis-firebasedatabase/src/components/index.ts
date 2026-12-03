import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const DatabaseInstanceSchema = Schema.Struct({
  databaseUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Output Only. The globally unique hostname of the database.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['LIFECYCLE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED']).annotate({
      description: "Output only. The database's lifecycle state. Read-only.",
      readOnly: true,
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'DATABASE_INSTANCE_TYPE_UNSPECIFIED',
      'DEFAULT_DATABASE',
      'USER_DATABASE',
    ]).annotate({
      description:
        'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
    }),
  ),
})
  .annotate({
    description:
      'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
  })
  .annotate({ identifier: 'DatabaseInstance' })

export type DatabaseInstance = Schema.Schema.Type<typeof DatabaseInstanceSchema>

export const DisableDatabaseInstanceRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request sent to the DisableDatabaseInstance method.' })
  .annotate({ identifier: 'DisableDatabaseInstanceRequest' })

export type DisableDatabaseInstanceRequest = Schema.Schema.Type<
  typeof DisableDatabaseInstanceRequestSchema
>

export const ListDatabaseInstancesResponseSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(DatabaseInstanceSchema).annotate({
      description: 'List of each DatabaseInstance that is in the parent Firebase project.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
    }),
  ),
})
  .annotate({ description: 'The response from the ListDatabaseInstances method.' })
  .annotate({ identifier: 'ListDatabaseInstancesResponse' })

export type ListDatabaseInstancesResponse = Schema.Schema.Type<
  typeof ListDatabaseInstancesResponseSchema
>

export const ReenableDatabaseInstanceRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request sent to the ReenableDatabaseInstance method.' })
  .annotate({ identifier: 'ReenableDatabaseInstanceRequest' })

export type ReenableDatabaseInstanceRequest = Schema.Schema.Type<
  typeof ReenableDatabaseInstanceRequestSchema
>

export const UndeleteDatabaseInstanceRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request sent to UndeleteDatabaseInstance method.' })
  .annotate({ identifier: 'UndeleteDatabaseInstanceRequest' })

export type UndeleteDatabaseInstanceRequest = Schema.Schema.Type<
  typeof UndeleteDatabaseInstanceRequestSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
