import { t } from 'elysia'

export const DatabaseInstanceSchema = t.Object(
  {
    databaseUrl: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Output Only. The globally unique hostname of the database.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
      }),
    ),
    project: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['LIFECYCLE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED'], {
        description: "Output only. The database's lifecycle state. Read-only.",
        readOnly: true,
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['DATABASE_INSTANCE_TYPE_UNSPECIFIED', 'DEFAULT_DATABASE', 'USER_DATABASE'], {
        description:
          'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
  },
)

export const DisableDatabaseInstanceRequestSchema = t.Object(
  {},
  { description: 'The request sent to the DisableDatabaseInstance method.' },
)

export const ListDatabaseInstancesResponseSchema = t.Object(
  {
    instances: t.Optional(
      t.Array(DatabaseInstanceSchema, {
        description: 'List of each DatabaseInstance that is in the parent Firebase project.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
      }),
    ),
  },
  { description: 'The response from the ListDatabaseInstances method.' },
)

export const ReenableDatabaseInstanceRequestSchema = t.Object(
  {},
  { description: 'The request sent to the ReenableDatabaseInstance method.' },
)

export const UndeleteDatabaseInstanceRequestSchema = t.Object(
  {},
  { description: 'The request sent to UndeleteDatabaseInstance method.' },
)
