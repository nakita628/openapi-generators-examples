import { t, type UnwrapSchema } from 'elysia'
import { PostgresWithCursorSchema } from '../../components/schemas'

export const PostgresModel = {
  listPostgresQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    region: t.Optional(
      t.Array(
        t.UnionEnum(['frankfurt', 'oregon', 'ohio', 'singapore', 'virginia'], {
          description: 'Defaults to "oregon"',
          default: 'oregon',
        }),
      ),
    ),
    suspended: t.Optional(
      t.Array(t.UnionEnum(['suspended', 'not_suspended'], { default: undefined })),
    ),
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    updatedBefore: t.Optional(t.Date()),
    updatedAfter: t.Optional(t.Date()),
    ownerId: t.Optional(t.Array(t.String())),
    environmentId: t.Optional(t.Array(t.String())),
    includeReplicas: t.Optional(t.Boolean({ default: true })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listPostgresResponse200: t.Array(PostgresWithCursorSchema),
  retrievePostgresParams: t.Object({ postgresId: t.String() }),
  deletePostgresParams: t.Object({ postgresId: t.String() }),
  updatePostgresParams: t.Object({ postgresId: t.String() }),
  retrievePostgresConnectionInfoParams: t.Object({ postgresId: t.String() }),
  retrievePostgresRecoveryInfoParams: t.Object({ postgresId: t.String() }),
  retrievePostgresRecoveryInfoResponse200: t.Object({
    recoveryStatus: t.UnionEnum(['AVAILABLE', 'BACKUP_NOT_READY', 'NOT_AVAILABLE'], {
      description: 'Availability of point-in-time recovery.',
      default: undefined,
    }),
    startsAt: t.Optional(t.Date()),
  }),
  recoverPostgresParams: t.Object({ postgresId: t.String() }),
  recoverPostgresBody: t.Object({
    restoreName: t.Optional(t.String({ description: 'Name of the new database.' })),
    restoreTime: t.Optional(
      t.Date({
        description:
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
      }),
    ),
    datadogApiKey: t.Optional(
      t.String({
        description:
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
      }),
    ),
    datadogSite: t.Optional(
      t.String({
        description:
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
      }),
    ),
    plan: t.Optional(
      t.String({
        description:
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
      }),
    ),
    environmentId: t.Optional(
      t.String({
        description:
          'The environment to create the new database in. Defaults to the environment of the original database.',
      }),
    ),
  }),
  suspendPostgresParams: t.Object({ postgresId: t.String() }),
  resumePostgresParams: t.Object({ postgresId: t.String() }),
  restartPostgresParams: t.Object({ postgresId: t.String() }),
  failoverPostgresParams: t.Object({ postgresId: t.String() }),
  listPostgresExportParams: t.Object({ postgresId: t.String() }),
  listPostgresExportResponse200: t.Array(
    t.Object({
      id: t.String(),
      createdAt: t.Date(),
      url: t.Optional(t.String({ description: 'URL to download the Postgres export' })),
    }),
  ),
  createPostgresExportParams: t.Object({ postgresId: t.String() }),
  listPostgresUsersParams: t.Object({ postgresId: t.String() }),
  listPostgresUsersResponse200: t.Array(
    t.Object({
      username: t.Optional(t.String()),
      default: t.Optional(t.Boolean()),
      createdAt: t.Optional(t.String()),
      openConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  createPostgresUserParams: t.Object({ postgresId: t.String() }),
  createPostgresUserBody: t.Object({
    username: t.String({ description: 'Name of the new user.' }),
  }),
  deletePostgresUserParams: t.Object({ postgresId: t.String(), username: t.String() }),
  listPostgresProcessesParams: t.Object({ postgresId: t.String() }),
  listPostgresProcessesResponse200: t.Object({
    processes: t.Array(
      t.Object(
        {
          pid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          databaseName: t.Optional(t.String()),
          username: t.Optional(t.String()),
          applicationName: t.Optional(t.String()),
          clientAddr: t.Optional(t.String()),
          backendStart: t.Optional(t.Date()),
          queryStart: t.Optional(t.Date()),
          state: t.Optional(t.String()),
          waitEvent: t.Optional(t.String()),
          waitEventType: t.Optional(t.String()),
          query: t.Optional(t.String()),
          duration: t.Optional(t.Number({ description: 'Duration of the query, in seconds.' })),
          isLeader: t.Optional(
            t.Boolean({
              description:
                'Whether this process is running against the primary instance of a highly available database.',
            }),
          ),
        },
        { description: 'A single live process from pg_stat_activity.' },
      ),
    ),
  }),
  listPostgresTopQueriesParams: t.Object({ postgresId: t.String() }),
  listPostgresTopQueriesResponse200: t.Object({
    topQueries: t.Array(
      t.Object(
        {
          queryId: t.Optional(t.String()),
          query: t.Optional(t.String()),
          calls: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          totalTimeMs: t.Optional(t.Number()),
          minTimeMs: t.Optional(t.Number()),
          maxTimeMs: t.Optional(t.Number()),
          meanTimeMs: t.Optional(t.Number()),
          stddevTimeMs: t.Optional(t.Number()),
          rows: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          sharedBlocksHit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          sharedBlocksRead: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          sharedBlocksDirtied: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          sharedBlocksWritten: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          localBlocksHit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          localBlocksRead: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          localBlocksDirtied: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          localBlocksWritten: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tempBlocksRead: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          tempBlocksWritten: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'A single query from pg_stat_statements.' },
      ),
    ),
  }),
  listPostgresSizesParams: t.Object({ postgresId: t.String() }),
  listPostgresSizesResponse200: t.Object({
    sizes: t.Array(
      t.Object(
        {
          Database: t.Optional(t.String()),
          Schema: t.Optional(t.String()),
          Table: t.Optional(t.String()),
          Index: t.Optional(t.String()),
          Bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'The size of an index, table, or database.' },
      ),
    ),
  }),
  listPostgresTableScansParams: t.Object({ postgresId: t.String() }),
  listPostgresTableScansResponse200: t.Object({
    tableScans: t.Array(
      t.Object(
        {
          Database: t.Optional(t.String()),
          Schema: t.Optional(t.String()),
          Table: t.Optional(t.String()),
          Scans: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        },
        { description: 'The number of sequential scans performed against a table.' },
      ),
    ),
  }),
} as const

export type PostgresModel = {
  [k in keyof typeof PostgresModel]: UnwrapSchema<(typeof PostgresModel)[k]>
}
