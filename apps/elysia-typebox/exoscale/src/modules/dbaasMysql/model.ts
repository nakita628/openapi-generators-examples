import { t, type UnwrapSchema } from 'elysia'
import {
  DbaasDatabaseNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
  EnumMysqlAuthenticationPluginSchema,
  JsonSchemaMysqlSchema,
} from '../../components/schemas'

export const DbaasMysqlModel = {
  resetDbaasMysqlUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  resetDbaasMysqlUserPasswordBody: t.Object({
    password: t.Optional(DbaasMysqlUserPasswordSchema),
    authentication: t.Optional(EnumMysqlAuthenticationPluginSchema),
  }),
  getDbaasServiceMysqlParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceMysqlParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  updateDbaasServiceMysqlBody: t.Object({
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
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'mysql-settings': t.Optional(JsonSchemaMysqlSchema),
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
    version: t.Optional(t.String({ description: 'MySQL version' })),
    plan: t.Optional(t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' })),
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
    'binlog-retention-period': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 600,
        maximum: 86400,
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      }),
    ),
  }),
  createDbaasServiceMysqlParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  createDbaasServiceMysqlBody: t.Object({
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
    'ip-filter': t.Optional(
      t.Array(t.String(), {
        description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
      }),
    ),
    'termination-protection': t.Optional(
      t.Boolean({ description: 'Service is protected against termination and powering off' }),
    ),
    'fork-from-service': t.Optional(DbaasServiceNameSchema),
    'recovery-backup-time': t.Optional(
      t.String({
        minLength: 1,
        description:
          'ISO time of a backup to recover from for services that support arbitrary times',
      }),
    ),
    'mysql-settings': t.Optional(JsonSchemaMysqlSchema),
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
    version: t.Optional(t.String({ minLength: 1, description: 'MySQL major version' })),
    plan: t.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
    'admin-password': t.Optional(DbaasMysqlUserPasswordSchema),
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
    'binlog-retention-period': t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 600,
        maximum: 86400,
        description:
          'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
      }),
    ),
  }),
  deleteDbaasServiceMysqlParams: t.Object({ name: t.String() }),
  createDbaasMysqlUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasMysqlUserBody: t.Object({
    username: DbaasUserUsernameSchema,
    authentication: t.Optional(EnumMysqlAuthenticationPluginSchema),
  }),
  deleteDbaasMysqlDatabaseParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    'database-name': t.String({ minLength: 1, maxLength: 64 }),
  }),
  startDbaasMysqlMaintenanceParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  revealDbaasMysqlUserPasswordParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  enableDbaasMysqlWritesParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  stopDbaasMysqlMigrationParams: t.Object({ name: t.String({ minLength: 0, maxLength: 63 }) }),
  deleteDbaasMysqlUserParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
    username: t.String({ minLength: 1, maxLength: 64 }),
  }),
  createDbaasMysqlDatabaseParams: t.Object({
    'service-name': t.String({ minLength: 0, maxLength: 63 }),
  }),
  createDbaasMysqlDatabaseBody: t.Object({ 'database-name': DbaasDatabaseNameSchema }),
} as const

export type DbaasMysqlModel = {
  [k in keyof typeof DbaasMysqlModel]: UnwrapSchema<(typeof DbaasMysqlModel)[k]>
}
