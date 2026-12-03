import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DbaasPgPoolSizeSchema,
  JsonSchemaPgauditSchema,
  JsonSchemaPgSchema,
  DbaasPgDatabaseNameSchema,
  DbaasPgTargetVersionsSchema,
  JsonSchemaPgbouncerSchema,
  DbaasUserPasswordSchema,
  DbaasPgPoolNameSchema,
  JsonSchemaPglookoutSchema,
  EnumPgPoolModeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasServiceNameSchema,
  JsonSchemaTimescaledbSchema,
  DbaasDatabaseNameSchema,
  DbaasUserUsernameSchema,
  EnumPgSynchronousReplicationSchema,
  EnumMigrationMethodSchema,
  EnumPgVariantSchema,
} from '../components'

export const dbaasPostgresHandler = new Hono()
  .post(
    '/dbaas-postgres/:service/upgrade-check',
    sValidator('param', type({ service: DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'target-version': DbaasPgTargetVersionsSchema.describe('Target version for upgrade'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/connection-pool',
    sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        name: DbaasPgPoolNameSchema.describe('Connection pool name'),
        'database-name': DbaasDatabaseNameSchema.describe('Service database name'),
        'mode?': EnumPgPoolModeSchema.describe('PGBouncer pool mode'),
        'size?': DbaasPgPoolSizeSchema.describe(
          "Size of PGBouncer's PostgreSQL side connection pool",
        ),
        'username?': DbaasPgPoolUsernameSchema.describe('Pool username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/database/:database-name',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, 'database-name': DbaasPgDatabaseNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name/migration/stop',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/user',
    sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        username: DbaasUserUsernameSchema.describe('Username'),
        'allow-replication?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/database',
    sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'database-name': DbaasDatabaseNameSchema.describe('Service database name'),
        'lc-collate?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default string sort order (LC_COLLATE) for PostgreSQL database'),
        'lc-ctype?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Default character classification (LC_CTYPE) for PostgreSQL database'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/user/:username',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/allow-replication',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator('json', type({ 'allow-replication?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name/maintenance/start',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    sValidator(
      'param',
      type({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    ),
    sValidator(
      'json',
      type({
        'database-name?': DbaasDatabaseNameSchema.describe('Service database name'),
        'mode?': EnumPgPoolModeSchema.describe('PGBouncer pool mode'),
        'size?': DbaasPgPoolSizeSchema.describe(
          "Size of PGBouncer's PostgreSQL side connection pool",
        ),
        'username?': DbaasPgPoolUsernameSchema.describe('Pool username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    sValidator(
      'param',
      type({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'pgbouncer-settings?': JsonSchemaPgbouncerSchema.describe(
          'PGBouncer connection pooling settings',
        ),
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'variant?': EnumPgVariantSchema.describe(
          'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        ),
        'timescaledb-settings?': JsonSchemaTimescaledbSchema.describe(
          'TimescaleDB extension configuration values',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'pgaudit-settings?': JsonSchemaPgauditSchema.describe('PGAudit settings'),
        'synchronous-replication?': EnumPgSynchronousReplicationSchema.describe(
          'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        ),
        'pglookout-settings?': JsonSchemaPglookoutSchema.describe('PGLookout settings'),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'version?': type('string').describe('Version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'work-mem?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        'shared-buffers-percentage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
          .describe(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        'pg-settings?': JsonSchemaPgSchema.describe('PostgreSQL-specific settings'),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name',
    sValidator('param', type({ name: DbaasServiceNameSchema })),
    sValidator(
      'json',
      type({
        'pgbouncer-settings?': JsonSchemaPgbouncerSchema.describe(
          'PGBouncer connection pooling settings',
        ),
        'backup-schedule?': type({
          'backup-hour?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 23n || ctx.mustBe('at most 23')),
          )
            .or('null')
            .describe(
              'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
          'backup-minute?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
              .narrow((data, ctx) => data <= 59n || ctx.mustBe('at most 59')),
          )
            .or('null')
            .describe(
              'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
            ),
        }),
        'variant?': EnumPgVariantSchema.describe(
          'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        ),
        'integrations?': type(
          type({
            type: type("'read_replica'").describe('Integration type'),
            'source-service?': DbaasServiceNameSchema.describe('A source service'),
            'dest-service?': DbaasServiceNameSchema.describe('A destination service'),
            'settings?': type({}).describe('Integration settings'),
          }),
        )
          .array()
          .describe('Service integrations to be enabled when creating the service.'),
        'timescaledb-settings?': JsonSchemaTimescaledbSchema.describe(
          'TimescaleDB extension configuration values',
        ),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'pgaudit-settings?': JsonSchemaPgauditSchema.describe('PGAudit settings'),
        'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
        'synchronous-replication?': EnumPgSynchronousReplicationSchema.describe(
          'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        ),
        'recovery-backup-time?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        'pglookout-settings?': JsonSchemaPglookoutSchema.describe('PGLookout settings'),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'admin-username?': type('string')
          .and(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Custom username for admin user. This must be set only when a new service is being created.',
          ),
        'version?': DbaasPgTargetVersionsSchema.describe('PostgreSQL major version'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'work-mem?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1024n || ctx.mustBe('at most 1024'))
          .describe(
            'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          ),
        'shared-buffers-percentage?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 20n || ctx.mustBe('at least 20'))
          .narrow((data, ctx) => data <= 60n || ctx.mustBe('at most 60'))
          .describe(
            'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          ),
        'pg-settings?': JsonSchemaPgSchema.describe('PostgreSQL-specific settings'),
        'admin-password?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
          ),
        'migration?': type({
          host: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Hostname or IP address of the server where to migrate data from'),
          port: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
            .describe('Port number of the server where to migrate data from'),
          'password?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Password for authentication with the server where to migrate data from'),
          'ssl?': type('boolean').describe(
            'The server where to migrate data from is secured with SSL',
          ),
          'username?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('User name for authentication with the server where to migrate data from'),
          'dbname?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
            .describe('Database name for bootstrapping the initial connection'),
          'ignore-dbs?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            )
            .describe(
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            ),
          'method?': EnumMigrationMethodSchema.describe('The migration method to be used'),
        }).describe('Migrate data from existing server'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/dbaas-postgres/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/dbaas-postgres/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    sValidator('json', type({ 'password?': DbaasUserPasswordSchema.describe('New password') })),
    (c) => { throw new Error('Not implemented') },
  )
