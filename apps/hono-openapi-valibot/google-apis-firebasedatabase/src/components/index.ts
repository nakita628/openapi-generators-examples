import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DatabaseInstanceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        databaseUrl: v.pipe(
          v.string(),
          v.description('Output only. Output Only. The globally unique hostname of the database.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
          ),
        ),
        project: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(
          v.picklist(['LIFECYCLE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED']),
          v.description("Output only. The database's lifecycle state. Read-only."),
          v.metadata({ readOnly: true }),
        ),
        type: v.pipe(
          v.picklist(['DATABASE_INSTANCE_TYPE_UNSPECIFIED', 'DEFAULT_DATABASE', 'USER_DATABASE']),
          v.description(
            'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
          ),
        ),
      }),
    ),
    v.description(
      'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
    ),
  ),
  v.metadata({ ref: 'DatabaseInstance' }),
)

export type DatabaseInstance = v.InferOutput<typeof DatabaseInstanceSchema>

export const DisableDatabaseInstanceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request sent to the DisableDatabaseInstance method.'),
  ),
  v.metadata({ ref: 'DisableDatabaseInstanceRequest' }),
)

export type DisableDatabaseInstanceRequest = v.InferOutput<
  typeof DisableDatabaseInstanceRequestSchema
>

export const ListDatabaseInstancesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        instances: v.pipe(
          v.array(DatabaseInstanceSchema),
          v.description('List of each DatabaseInstance that is in the parent Firebase project.'),
        ),
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
          ),
        ),
      }),
    ),
    v.description('The response from the ListDatabaseInstances method.'),
  ),
  v.metadata({ ref: 'ListDatabaseInstancesResponse' }),
)

export type ListDatabaseInstancesResponse = v.InferOutput<
  typeof ListDatabaseInstancesResponseSchema
>

export const ReenableDatabaseInstanceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request sent to the ReenableDatabaseInstance method.'),
  ),
  v.metadata({ ref: 'ReenableDatabaseInstanceRequest' }),
)

export type ReenableDatabaseInstanceRequest = v.InferOutput<
  typeof ReenableDatabaseInstanceRequestSchema
>

export const UndeleteDatabaseInstanceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request sent to UndeleteDatabaseInstance method.'),
  ),
  v.metadata({ ref: 'UndeleteDatabaseInstanceRequest' }),
)

export type UndeleteDatabaseInstanceRequest = v.InferOutput<
  typeof UndeleteDatabaseInstanceRequestSchema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
