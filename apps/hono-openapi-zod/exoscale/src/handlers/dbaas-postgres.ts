import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  DbaasServicePgSchema,
  DbaasTaskSchema,
  OperationSchema,
  EnumPgPoolModeSchema,
  DbaasPgPoolUsernameSchema,
  DbaasServiceNameSchema,
  DbaasUserPostgresSecretsSchema,
  JsonSchemaTimescaledbSchema,
  DbaasPostgresUsersSchema,
  DbaasDatabaseNameSchema,
  DbaasUserUsernameSchema,
  EnumPgSynchronousReplicationSchema,
  EnumMigrationMethodSchema,
  EnumPgVariantSchema,
} from '../components'

export const dbaasPostgresHandler = new Hono()
  .post(
    '/dbaas-postgres/:service/upgrade-check',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasTaskSchema) } },
        },
      },
      description: 'Check whether you can upgrade Postgres service to a newer version',
      summary: '',
      operationId: 'create-dbaas-pg-upgrade-check',
    }),
    validator('param', z.object({ service: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'target-version': DbaasPgTargetVersionsSchema.meta({
          description: 'Target version for upgrade',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/connection-pool',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a DBaaS PostgreSQL connection pool',
      operationId: 'create-dbaas-pg-connection-pool',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        name: DbaasPgPoolNameSchema.meta({ description: 'Connection pool name' }),
        'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
        mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
        size: DbaasPgPoolSizeSchema.meta({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }).exactOptional(),
        username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/database/:database-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Postgres database',
      operationId: 'delete-dbaas-pg-database',
    }),
    validator(
      'param',
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasPgDatabaseNameSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name/migration/stop',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Stop a DBaaS PostgreSQL migration',
      operationId: 'stop-dbaas-pg-migration',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS Postgres user',
      operationId: 'create-dbaas-postgres-user',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        'allow-replication': z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/database',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS Postgres database',
      operationId: 'create-dbaas-pg-database',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
        'lc-collate': z
          .string()
          .max(128)
          .meta({ description: 'Default string sort order (LC_COLLATE) for PostgreSQL database' })
          .exactOptional(),
        'lc-ctype': z
          .string()
          .max(128)
          .meta({
            description: 'Default character classification (LC_CTYPE) for PostgreSQL database',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Postgres user',
      operationId: 'delete-dbaas-postgres-user',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/allow-replication',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasPostgresUsersSchema) } },
        },
      },
      description: null,
      summary: 'Update access control for one service user',
      operationId: 'update-dbaas-postgres-allow-replication',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator('json', z.object({ 'allow-replication': z.boolean().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate PostgreSQL maintenance update',
      operationId: 'start-dbaas-pg-maintenance',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a DBaaS PostgreSQL connection pool',
      operationId: 'update-dbaas-pg-connection-pool',
    }),
    validator(
      'param',
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    ),
    validator(
      'json',
      z.object({
        'database-name': DbaasDatabaseNameSchema.meta({
          description: 'Service database name',
        }).exactOptional(),
        mode: EnumPgPoolModeSchema.meta({ description: 'PGBouncer pool mode' }).exactOptional(),
        size: DbaasPgPoolSizeSchema.meta({
          description: "Size of PGBouncer's PostgreSQL side connection pool",
        }).exactOptional(),
        username: DbaasPgPoolUsernameSchema.meta({ description: 'Pool username' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a DBaaS PostgreSQL connection pool',
      operationId: 'delete-dbaas-pg-connection-pool',
    }),
    validator(
      'param',
      z.object({
        'service-name': DbaasServiceNameSchema,
        'connection-pool-name': DbaasPgPoolNameSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserPostgresSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Postgres user',
      operationId: 'reveal-dbaas-postgres-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-postgres/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServicePgSchema) } },
        },
      },
      description: 'Get a DBaaS PostgreSQL service',
      summary: 'Get a DBaaS PostgreSQL service',
      operationId: 'get-dbaas-service-pg',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Update a DBaaS PostgreSQL service',
      summary: 'Update a DBaaS PostgreSQL service',
      operationId: 'update-dbaas-service-pg',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
          description: 'PGBouncer connection pooling settings',
        }).exactOptional(),
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        variant: EnumPgVariantSchema.meta({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }).exactOptional(),
        'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
          description: 'TimescaleDB extension configuration values',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'pgaudit-settings': JsonSchemaPgauditSchema.meta({
          description: 'PGAudit settings',
        }).exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }).exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.meta({
          description: 'PGLookout settings',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        version: z.string().meta({ description: 'Version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'work-mem': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          })
          .exactOptional(),
        'shared-buffers-percentage': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(60n))
          .meta({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          })
          .exactOptional(),
        'pg-settings': JsonSchemaPgSchema.meta({
          description: 'PostgreSQL-specific settings',
        }).exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS PostgreSQL service',
      operationId: 'create-dbaas-service-pg',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'pgbouncer-settings': JsonSchemaPgbouncerSchema.meta({
          description: 'PGBouncer connection pooling settings',
        }).exactOptional(),
        'backup-schedule': z
          .object({
            'backup-hour': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(23n))
              .nullable()
              .meta({
                description:
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
            'backup-minute': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().nonnegative().max(59n))
              .nullable()
              .meta({
                description:
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        variant: EnumPgVariantSchema.meta({
          description:
            'Variant of the PostgreSQL service, may affect the features that are exposed by default',
        }).exactOptional(),
        integrations: z
          .array(
            z.object({
              type: z.literal('read_replica').meta({ description: 'Integration type' }),
              'source-service': DbaasServiceNameSchema.meta({
                description: 'A source service',
              }).exactOptional(),
              'dest-service': DbaasServiceNameSchema.meta({
                description: 'A destination service',
              }).exactOptional(),
              settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
            }),
          )
          .meta({ description: 'Service integrations to be enabled when creating the service.' })
          .exactOptional(),
        'timescaledb-settings': JsonSchemaTimescaledbSchema.meta({
          description: 'TimescaleDB extension configuration values',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          })
          .exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'pgaudit-settings': JsonSchemaPgauditSchema.meta({
          description: 'PGAudit settings',
        }).exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'synchronous-replication': EnumPgSynchronousReplicationSchema.meta({
          description:
            'Synchronous replication type. Note that the service plan also needs to support synchronous replication.',
        }).exactOptional(),
        'recovery-backup-time': z
          .string()
          .min(1)
          .meta({
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          })
          .exactOptional(),
        'pglookout-settings': JsonSchemaPglookoutSchema.meta({
          description: 'PGLookout settings',
        }).exactOptional(),
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        'admin-username': z
          .string()
          .regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Custom username for admin user. This must be set only when a new service is being created.',
          })
          .exactOptional(),
        version: DbaasPgTargetVersionsSchema.meta({
          description: 'PostgreSQL major version',
        }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'work-mem': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1024n))
          .meta({
            description:
              'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
          })
          .exactOptional(),
        'shared-buffers-percentage': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(20n).max(60n))
          .meta({
            description:
              'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
          })
          .exactOptional(),
        'pg-settings': JsonSchemaPgSchema.meta({
          description: 'PostgreSQL-specific settings',
        }).exactOptional(),
        'admin-password': z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(8)
          .max(256)
          .meta({
            description:
              'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
          })
          .exactOptional(),
        migration: z
          .object({
            host: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description: 'Hostname or IP address of the server where to migrate data from',
              }),
            port: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(65535n))
              .meta({ description: 'Port number of the server where to migrate data from' }),
            password: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'Password for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            ssl: z
              .boolean()
              .meta({ description: 'The server where to migrate data from is secured with SSL' })
              .exactOptional(),
            username: z
              .string()
              .min(1)
              .max(255)
              .meta({
                description:
                  'User name for authentication with the server where to migrate data from',
              })
              .exactOptional(),
            dbname: z
              .string()
              .min(1)
              .max(63)
              .meta({ description: 'Database name for bootstrapping the initial connection' })
              .exactOptional(),
            'ignore-dbs': z
              .string()
              .min(1)
              .max(2048)
              .meta({
                description:
                  'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
              })
              .exactOptional(),
            method: EnumMigrationMethodSchema.meta({
              description: 'The migration method to be used',
            }).exactOptional(),
          })
          .meta({ description: 'Migrate data from existing server' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-postgres/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Postgres service',
      operationId: 'delete-dbaas-service-pg',
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Postgres user',
      operationId: 'reset-dbaas-postgres-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
