import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CidrBlockAndDescriptionSchema,
  PostgresConnectionInfoSchema,
  PostgresDetailSchema,
  PostgresPOSTInputSchema,
  PostgresWithCursorSchema,
  ReadReplicasInputSchema,
  RegionSchema,
} from '../components'

const t = initTRPC.create()

export const postgresRouter = t.router({
  getPostgres: t.procedure
    .input(
      type({
        'name?': 'string[]',
        'region?': type(RegionSchema).array(),
        'suspended?': type("'suspended' | 'not_suspended'").array(),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ownerId?': 'string[]',
        'environmentId?': 'string[]',
        'includeReplicas?': 'boolean',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(PostgresWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgres: t.procedure
    .input(PostgresPOSTInputSchema)
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresId: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(PostgresDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresId: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPostgresPostgresId: t.procedure
    .input(
      type({
        postgresId: 'string',
        'name?': 'string',
        'plan?': 'unknown',
        'diskSizeGB?': type('number.integer').describe(
          'The number of gigabytes of disk space to allocate for the database',
        ),
        'enableDiskAutoscaling?': 'boolean',
        'connectionPool?': type('string').describe(
          "What connection pool to use (if any) out of 'pgbouncer' and 'none'",
        ),
        'enableHighAvailability?': 'boolean',
        'datadogAPIKey?': type('string').describe(
          'The Datadog API key for the Datadog agent to monitor the database. Pass empty string to remove. Restarts Postgres on change.',
        ),
        'datadogSite?': type('string').describe(
          "Datadog region to use for monitoring the new database. Defaults to 'US1'.",
        ),
        'ipAllowList?': type(CidrBlockAndDescriptionSchema).array(),
        'readReplicas?': ReadReplicasInputSchema,
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdConnectionInfo: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(PostgresConnectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdRecovery: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type({
        recoveryStatus: type("'AVAILABLE' | 'BACKUP_NOT_READY' | 'NOT_AVAILABLE'").describe(
          'Availability of point-in-time recovery.',
        ),
        'startsAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdRecovery: t.procedure
    .input(
      type({
        postgresId: 'string',
        'restoreName?': type('string').describe('Name of the new database.'),
        'restoreTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The point in time to restore the database to. See `/recovery-info` for restore availability',
        ),
        'datadogApiKey?': type('string').describe(
          'Datadog API key to use for monitoring the new database. Defaults to the API key of the original database. Use an empty string to prevent copying of the API key to the new database.',
        ),
        'datadogSite?': type('string').describe(
          'Datadog region code to use for monitoring the new database. Defaults to the region code of the original database. Use an empty string to prevent copying of the region code to the new database.',
        ),
        'plan?': type('string').describe(
          'The plan to use for the new database. Defaults to the same plan as the original database. Cannot be a lower tier plan than the original database.',
        ),
        'environmentId?': type('string').describe(
          'The environment to create the new database in. Defaults to the environment of the original database.',
        ),
      }),
    )
    .output(PostgresDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdSuspend: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostgresPostgresIdResume: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostgresPostgresIdRestart: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPostgresPostgresIdFailover: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostgresPostgresIdExport: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type(
        type({
          id: 'string',
          createdAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'url?': type('string').describe('URL to download the Postgres export'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdExport: t.procedure.input(type({ postgresId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPostgresPostgresIdCredentials: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type(
        type({
          'username?': 'string',
          'default?': 'boolean',
          'createdAt?': 'string',
          'openConnections?': 'number.integer',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPostgresPostgresIdCredentials: t.procedure
    .input(
      type({ postgresId: 'string', username: type('string').describe('Name of the new user.') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePostgresPostgresIdCredentialsUsername: t.procedure
    .input(type({ postgresId: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryProcesses: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type({
        processes: type(
          type({
            'pid?': 'number.integer',
            'databaseName?': 'string',
            'username?': 'string',
            'applicationName?': 'string',
            'clientAddr?': 'string',
            'backendStart?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'queryStart?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'state?': 'string',
            'waitEvent?': 'string',
            'waitEventType?': 'string',
            'query?': 'string',
            'duration?': type('number').describe('Duration of the query, in seconds.'),
            'isLeader?': type('boolean').describe(
              'Whether this process is running against the primary instance of a highly available database.',
            ),
          }).describe('A single live process from pg_stat_activity.'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTopQueries: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type({
        topQueries: type(
          type({
            'queryId?': 'string',
            'query?': 'string',
            'calls?': 'number.integer',
            'totalTimeMs?': 'number',
            'minTimeMs?': 'number',
            'maxTimeMs?': 'number',
            'meanTimeMs?': 'number',
            'stddevTimeMs?': 'number',
            'rows?': 'number.integer',
            'sharedBlocksHit?': 'number.integer',
            'sharedBlocksRead?': 'number.integer',
            'sharedBlocksDirtied?': 'number.integer',
            'sharedBlocksWritten?': 'number.integer',
            'localBlocksHit?': 'number.integer',
            'localBlocksRead?': 'number.integer',
            'localBlocksDirtied?': 'number.integer',
            'localBlocksWritten?': 'number.integer',
            'tempBlocksRead?': 'number.integer',
            'tempBlocksWritten?': 'number.integer',
          }).describe('A single query from pg_stat_statements.'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQuerySizes: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type({
        sizes: type(
          type({
            'Database?': 'string',
            'Schema?': 'string',
            'Table?': 'string',
            'Index?': 'string',
            'Bytes?': 'number.integer',
          }).describe('The size of an index, table, or database.'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPostgresPostgresIdQueryTableScans: t.procedure
    .input(type({ postgresId: 'string' }))
    .output(
      type({
        tableScans: type(
          type({
            'Database?': 'string',
            'Schema?': 'string',
            'Table?': 'string',
            'Scans?': 'number.integer',
          }).describe('The number of sequential scans performed against a table.'),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
