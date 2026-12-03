import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ service: DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'target-version': DbaasPgTargetVersionsSchema.annotate({
            description: 'Target version for upgrade',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/connection-pool',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: DbaasPgPoolNameSchema.annotate({ description: 'Connection pool name' }),
          'database-name': DbaasDatabaseNameSchema.annotate({
            description: 'Service database name',
          }),
          mode: Schema.optionalKey(
            EnumPgPoolModeSchema.annotate({ description: 'PGBouncer pool mode' }),
          ),
          size: Schema.optionalKey(
            DbaasPgPoolSizeSchema.annotate({
              description: "Size of PGBouncer's PostgreSQL side connection pool",
            }),
          ),
          username: Schema.optionalKey(
            DbaasPgPoolUsernameSchema.annotate({ description: 'Pool username' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/database/:database-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'database-name': DbaasPgDatabaseNameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name/migration/stop',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/user',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
          'allow-replication': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/database',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'database-name': DbaasDatabaseNameSchema.annotate({
            description: 'Service database name',
          }),
          'lc-collate': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'Default string sort order (LC_COLLATE) for PostgreSQL database',
            }),
          ),
          'lc-ctype': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/user/:username',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/allow-replication',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'allow-replication': Schema.optionalKey(Schema.Boolean) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name/maintenance/start',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'connection-pool-name': DbaasPgPoolNameSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'database-name': Schema.optionalKey(
            DbaasDatabaseNameSchema.annotate({ description: 'Service database name' }),
          ),
          mode: Schema.optionalKey(
            EnumPgPoolModeSchema.annotate({ description: 'PGBouncer pool mode' }),
          ),
          size: Schema.optionalKey(
            DbaasPgPoolSizeSchema.annotate({
              description: "Size of PGBouncer's PostgreSQL side connection pool",
            }),
          ),
          username: Schema.optionalKey(
            DbaasPgPoolUsernameSchema.annotate({ description: 'Pool username' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'connection-pool-name': DbaasPgPoolNameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:service-name/user/:username/password/reveal',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'pgbouncer-settings': Schema.optionalKey(
            JsonSchemaPgbouncerSchema.annotate({
              description: 'PGBouncer connection pooling settings',
            }),
          ),
          'backup-schedule': Schema.optionalKey(
            Schema.Struct({
              'backup-hour': Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(23n),
                    ),
                ).annotate({
                  description:
                    'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                }),
              ),
              'backup-minute': Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(59n),
                    ),
                ).annotate({
                  description:
                    'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                }),
              ),
            }),
          ),
          variant: Schema.optionalKey(
            EnumPgVariantSchema.annotate({
              description:
                'Variant of the PostgreSQL service, may affect the features that are exposed by default',
            }),
          ),
          'timescaledb-settings': Schema.optionalKey(
            JsonSchemaTimescaledbSchema.annotate({
              description: 'TimescaleDB extension configuration values',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'pgaudit-settings': Schema.optionalKey(
            JsonSchemaPgauditSchema.annotate({ description: 'PGAudit settings' }),
          ),
          'synchronous-replication': Schema.optionalKey(
            EnumPgSynchronousReplicationSchema.annotate({
              description:
                'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
            }),
          ),
          'pglookout-settings': Schema.optionalKey(
            JsonSchemaPglookoutSchema.annotate({ description: 'PGLookout settings' }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ description: 'Version' })),
          plan: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'Subscription plan' }),
          ),
          'work-mem': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({
                description:
                  'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
              }),
          ),
          'shared-buffers-percentage': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(20n),
                Schema.isLessThanOrEqualToBigInt(60n),
              )
              .annotate({
                description:
                  'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
              }),
          ),
          'pg-settings': Schema.optionalKey(
            JsonSchemaPgSchema.annotate({ description: 'PostgreSQL-specific settings' }),
          ),
          migration: Schema.optionalKey(
            Schema.Struct({
              host: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
              port: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(65535n),
                )
                .annotate({ description: 'Port number of the server where to migrate data from' }),
              password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    'Password for authentication with the server where to migrate data from',
                }),
              ),
              ssl: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The server where to migrate data from is secured with SSL',
                }),
              ),
              username: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    'User name for authentication with the server where to migrate data from',
                }),
              ),
              dbname: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 63, {
                    expected: 'a string of at most 63 characters',
                  }),
                ).annotate({
                  description: 'Database name for bootstrapping the initial connection',
                }),
              ),
              'ignore-dbs': Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ).annotate({
                  description:
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                }),
              ),
              method: Schema.optionalKey(
                EnumMigrationMethodSchema.annotate({
                  description: 'The migration method to be used',
                }),
              ),
            }).annotate({ description: 'Migrate data from existing server' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'pgbouncer-settings': Schema.optionalKey(
            JsonSchemaPgbouncerSchema.annotate({
              description: 'PGBouncer connection pooling settings',
            }),
          ),
          'backup-schedule': Schema.optionalKey(
            Schema.Struct({
              'backup-hour': Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(23n),
                    ),
                ).annotate({
                  description:
                    'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                }),
              ),
              'backup-minute': Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                      Schema.isLessThanOrEqualToBigInt(59n),
                    ),
                ).annotate({
                  description:
                    'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                }),
              ),
            }),
          ),
          variant: Schema.optionalKey(
            EnumPgVariantSchema.annotate({
              description:
                'Variant of the PostgreSQL service, may affect the features that are exposed by default',
            }),
          ),
          integrations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literal('read_replica').annotate({ description: 'Integration type' }),
                'source-service': Schema.optionalKey(
                  DbaasServiceNameSchema.annotate({ description: 'A source service' }),
                ),
                'dest-service': Schema.optionalKey(
                  DbaasServiceNameSchema.annotate({ description: 'A destination service' }),
                ),
                settings: Schema.optionalKey(
                  Schema.Struct({}).annotate({ description: 'Integration settings' }),
                ),
              }),
            ).annotate({
              description: 'Service integrations to be enabled when creating the service.',
            }),
          ),
          'timescaledb-settings': Schema.optionalKey(
            JsonSchemaTimescaledbSchema.annotate({
              description: 'TimescaleDB extension configuration values',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'pgaudit-settings': Schema.optionalKey(
            JsonSchemaPgauditSchema.annotate({ description: 'PGAudit settings' }),
          ),
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
          ),
          'synchronous-replication': Schema.optionalKey(
            EnumPgSynchronousReplicationSchema.annotate({
              description:
                'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
            }),
          ),
          'recovery-backup-time': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'ISO time of a backup to recover from for services that support arbitrary times',
            }),
          ),
          'pglookout-settings': Schema.optionalKey(
            JsonSchemaPglookoutSchema.annotate({ description: 'PGLookout settings' }),
          ),
          maintenance: Schema.optionalKey(
            Schema.Struct({
              dow: Schema.Literals([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ]).annotate({ description: 'Day of week for installing updates' }),
              time: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 8, {
                  expected: 'a string of 8 characters',
                }),
              ).annotate({ description: 'Time for installing updates, UTC' }),
            }).annotate({ description: 'Automatic maintenance settings' }),
          ),
          'admin-username': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Custom username for admin user. This must be set only when a new service is being created.',
            }),
          ),
          version: Schema.optionalKey(
            DbaasPgTargetVersionsSchema.annotate({ description: 'PostgreSQL major version' }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'work-mem': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(1024n),
              )
              .annotate({
                description:
                  'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
              }),
          ),
          'shared-buffers-percentage': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(20n),
                Schema.isLessThanOrEqualToBigInt(60n),
              )
              .annotate({
                description:
                  'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
              }),
          ),
          'pg-settings': Schema.optionalKey(
            JsonSchemaPgSchema.annotate({ description: 'PostgreSQL-specific settings' }),
          ),
          'admin-password': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description:
                'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
            }),
          ),
          migration: Schema.optionalKey(
            Schema.Struct({
              host: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
              port: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(1n),
                  Schema.isLessThanOrEqualToBigInt(65535n),
                )
                .annotate({ description: 'Port number of the server where to migrate data from' }),
              password: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    'Password for authentication with the server where to migrate data from',
                }),
              ),
              ssl: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The server where to migrate data from is secured with SSL',
                }),
              ),
              username: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ).annotate({
                  description:
                    'User name for authentication with the server where to migrate data from',
                }),
              ),
              dbname: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 63, {
                    expected: 'a string of at most 63 characters',
                  }),
                ).annotate({
                  description: 'Database name for bootstrapping the initial connection',
                }),
              ),
              'ignore-dbs': Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ).annotate({
                  description:
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                }),
              ),
              method: Schema.optionalKey(
                EnumMigrationMethodSchema.annotate({
                  description: 'The migration method to be used',
                }),
              ),
            }).annotate({ description: 'Migrate data from existing server' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/password/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'New password' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
