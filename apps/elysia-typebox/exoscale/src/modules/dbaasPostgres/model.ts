import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasDatabaseNameSchema,
  DbaasPgPoolNameSchema,
  DbaasPgPoolSizeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasPgTargetVersionsSchema,
  DbaasServiceNameSchema,
  DbaasUserPasswordSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
  EnumPgPoolModeSchema,
  EnumPgSynchronousReplicationSchema,
  EnumPgVariantSchema,
  JsonSchemaPgSchema,
  JsonSchemaPgauditSchema,
  JsonSchemaPgbouncerSchema,
  JsonSchemaPglookoutSchema,
  JsonSchemaTimescaledbSchema,
} from '../../components/schemas'

export const DbaasPostgresModel = {
  createDbaasPgUpgradeCheckParams: t.Object({ service: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasPgUpgradeCheckBody: t.Object({ 'target-version': DbaasPgTargetVersionsSchema }),
  createDbaasPgConnectionPoolParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasPgConnectionPoolBody: t.Object({
    name: DbaasPgPoolNameSchema,
    'database-name': DbaasDatabaseNameSchema,
    mode: t.Optional(EnumPgPoolModeSchema),
    size: t.Optional(DbaasPgPoolSizeSchema),
    username: t.Optional(DbaasPgPoolUsernameSchema),
  }),
  deleteDbaasPgDatabaseParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'database-name': t.String({ minLength: 1, maxLength: 63 }),
  }),
  stopDbaasPgMigrationParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasPostgresUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasPostgresUserBody: t.Object({
    username: DbaasUserUsernameSchema,
    'allow-replication': t.Optional(t.Boolean()),
  }),
  createDbaasPgDatabaseParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasPgDatabaseBody: t.Object({
    'database-name': DbaasDatabaseNameSchema,
    'lc-collate': t.Optional(
      t.String({
        maxLength: 128,
        description: 'Default string sort order (LC_COLLATE) for PostgreSQL database',
      }),
    ),
    'lc-ctype': t.Optional(
      t.String({
        maxLength: 128,
        description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
      }),
    ),
  }),
  deleteDbaasPostgresUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  updateDbaasPostgresAllowReplicationParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  updateDbaasPostgresAllowReplicationBody: t.Object({
    'allow-replication': t.Optional(t.Boolean()),
  }),
  startDbaasPgMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasPgConnectionPoolParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'connection-pool-name': t.String({ minLength: 1, maxLength: 63 }),
  }),
  updateDbaasPgConnectionPoolBody: t.Object({
    'database-name': t.Optional(DbaasDatabaseNameSchema),
    mode: t.Optional(EnumPgPoolModeSchema),
    size: t.Optional(DbaasPgPoolSizeSchema),
    username: t.Optional(DbaasPgPoolUsernameSchema),
  }),
  deleteDbaasPgConnectionPoolParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'connection-pool-name': t.String({ minLength: 1, maxLength: 63 }),
  }),
  revealDbaasPostgresUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  getDbaasServicePgParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServicePgParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServicePgBody: t.Object({
    'pgbouncer-settings': t.Optional(JsonSchemaPgbouncerSchema),
    'backup-schedule': t.Optional(
      t.Object({
        'backup-hour': t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 23,
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
            t.Null(),
          ]),
        ),
        'backup-minute': t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 59,
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    variant: t.Optional(EnumPgVariantSchema),
    'timescaledb-settings': t.Optional(JsonSchemaTimescaledbSchema),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'pgaudit-settings': t.Optional(JsonSchemaPgauditSchema),
    'synchronous-replication': t.Optional(EnumPgSynchronousReplicationSchema),
    'pglookout-settings': t.Optional(JsonSchemaPglookoutSchema),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    version: t.Optional(t.String({ description: 'Version' })),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
    'work-mem': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 1024,
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      }),
    ),
    'shared-buffers-percentage': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 20,
        maximum: 60,
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      }),
    ),
    'pg-settings': t.Optional(JsonSchemaPgSchema),
    migration: t.Optional(
      t.Object(
        {
          host: t.String({
            minLength: 1,
            maxLength: 255,
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 65535,
            description: 'Port number of the server where to migrate data from',
          }),
          password: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: t.Optional(
            t.Boolean({ description: 'The server where to migrate data from is secured with SSL' }),
          ),
          username: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 63,
              description: 'Database name for bootstrapping the initial connection',
            }),
          ),
          'ignore-dbs': t.Optional(
            t.String({
              minLength: 1,
              maxLength: 2048,
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: t.Optional(EnumMigrationMethodSchema),
        },
        { description: 'Migrate data from existing server' },
      ),
    ),
  }),
  createDbaasServicePgParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServicePgBody: t.Object({
    'pgbouncer-settings': t.Optional(JsonSchemaPgbouncerSchema),
    'backup-schedule': t.Optional(
      t.Object({
        'backup-hour': t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 23,
              description:
                'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
            t.Null(),
          ]),
        ),
        'backup-minute': t.Optional(
          t.Union([
            t.Integer({
              format: 'int64',
              minimum: 0,
              maximum: 59,
              description:
                'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    variant: t.Optional(EnumPgVariantSchema),
    integrations: t.Optional(
      t.Array(
        t.Object({
          type: t.Literal('read_replica', { description: 'Integration type' }),
          'source-service': t.Optional(DbaasServiceNameSchema),
          'dest-service': t.Optional(DbaasServiceNameSchema),
          settings: t.Optional(t.Object({}, { description: 'Integration settings' })),
        }),
        { description: 'Service integrations to be enabled when creating the service.' },
      ),
    ),
    'timescaledb-settings': t.Optional(JsonSchemaTimescaledbSchema),
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'pgaudit-settings': t.Optional(JsonSchemaPgauditSchema),
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    'synchronous-replication': t.Optional(EnumPgSynchronousReplicationSchema),
    'recovery-backup-time': t.Optional(
      t.String({
        minLength: 1,
        description:
          'ISO time of a backup to recover from for services that support arbitrary times',
      }),
    ),
    'pglookout-settings': t.Optional(JsonSchemaPglookoutSchema),
    maintenance: t.Optional(
      t.Object(
        {
          dow: t.UnionEnum(
            ['saturday', 'tuesday', 'never', 'wednesday', 'sunday', 'friday', 'monday', 'thursday'],
            { description: 'Day of week for installing updates', default: undefined },
          ),
          time: t.String({
            minLength: 8,
            maxLength: 8,
            description: 'Time for installing updates, UTC',
          }),
        },
        { description: 'Automatic maintenance settings' },
      ),
    ),
    'admin-username': t.Optional(
      t.String({
        pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
        minLength: 1,
        maxLength: 64,
        description:
          'Custom username for admin user. This must be set only when a new service is being created.',
      }),
    ),
    version: t.Optional(DbaasPgTargetVersionsSchema),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    'work-mem': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 1,
        maximum: 1024,
        description:
          'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
      }),
    ),
    'shared-buffers-percentage': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 20,
        maximum: 60,
        description:
          'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
      }),
    ),
    'pg-settings': t.Optional(JsonSchemaPgSchema),
    'admin-password': t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 8,
        maxLength: 256,
        description:
          'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
      }),
    ),
    migration: t.Optional(
      t.Object(
        {
          host: t.String({
            minLength: 1,
            maxLength: 255,
            description: 'Hostname or IP address of the server where to migrate data from',
          }),
          port: t.Integer({
            format: 'int64',
            minimum: 1,
            maximum: 65535,
            description: 'Port number of the server where to migrate data from',
          }),
          password: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description: 'Password for authentication with the server where to migrate data from',
            }),
          ),
          ssl: t.Optional(
            t.Boolean({ description: 'The server where to migrate data from is secured with SSL' }),
          ),
          username: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 255,
              description:
                'User name for authentication with the server where to migrate data from',
            }),
          ),
          dbname: t.Optional(
            t.String({
              minLength: 1,
              maxLength: 63,
              description: 'Database name for bootstrapping the initial connection',
            }),
          ),
          'ignore-dbs': t.Optional(
            t.String({
              minLength: 1,
              maxLength: 2048,
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
          method: t.Optional(EnumMigrationMethodSchema),
        },
        { description: 'Migrate data from existing server' },
      ),
    ),
  }),
  deleteDbaasServicePgParams: t.Object({ name: t.String() }),
  resetDbaasPostgresUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasPostgresUserPasswordBody: t.Object({ password: t.Optional(DbaasUserPasswordSchema) }),
} as const

export type DbaasPostgresModel = {
  [k in keyof typeof DbaasPostgresModel]: UnwrapSchema<(typeof DbaasPostgresModel)[k]>
}
