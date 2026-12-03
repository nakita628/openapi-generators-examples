import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  JsonSchemaMysqlSchema,
  DbaasServiceMysqlSchema,
  EnumMysqlAuthenticationPluginSchema,
  DbaasMysqlDatabaseNameSchema,
  OperationSchema,
  DbaasUserMysqlSecretsSchema,
  DbaasServiceNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasDatabaseNameSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
} from '../components'

export const dbaasMysqlHandler = new Hono()
  .put(
    '/dbaas-mysql/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS mysql user',
      operationId: 'reset-dbaas-mysql-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      z.object({
        password: DbaasMysqlUserPasswordSchema.meta({
          description: 'New password',
        }).exactOptional(),
        authentication: EnumMysqlAuthenticationPluginSchema.meta({
          description: 'Authentication method',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-mysql/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServiceMysqlSchema) } },
        },
      },
      description: 'Get a DBaaS MySQL service',
      summary: 'Get a DBaaS MySQL service',
      operationId: 'get-dbaas-service-mysql',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Update a DBaaS MySQL service',
      summary: 'Update a DBaaS MySQL service',
      operationId: 'update-dbaas-service-mysql',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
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
        'mysql-settings': JsonSchemaMysqlSchema.meta({
          description: 'MySQL-specific settings',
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
        version: z.string().meta({ description: 'MySQL version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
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
        'binlog-retention-period': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(600n).max(86400n))
          .meta({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS MySQL service',
      summary: 'Create a DBaaS MySQL service',
      operationId: 'create-dbaas-service-mysql',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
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
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'recovery-backup-time': z
          .string()
          .min(1)
          .meta({
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          })
          .exactOptional(),
        'mysql-settings': JsonSchemaMysqlSchema.meta({
          description: 'MySQL-specific settings',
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
        version: z.string().min(1).meta({ description: 'MySQL major version' }).exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'admin-password': DbaasMysqlUserPasswordSchema.meta({
          description:
            'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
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
        'binlog-retention-period': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(600n).max(86400n))
          .meta({
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a MySQL service',
      operationId: 'delete-dbaas-service-mysql',
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS MySQL user',
      operationId: 'create-dbaas-mysql-user',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        username: DbaasUserUsernameSchema.meta({ description: 'Username' }),
        authentication: EnumMysqlAuthenticationPluginSchema.meta({
          description: 'Authentication option',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:service-name/database/:database-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS MySQL database',
      operationId: 'delete-dbaas-mysql-database',
    }),
    validator(
      'param',
      z.object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasMysqlDatabaseNameSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate MySQL maintenance update',
      operationId: 'start-dbaas-mysql-maintenance',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-mysql/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserMysqlSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS MySQL user',
      operationId: 'reveal-dbaas-mysql-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name/enable/writes',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary:
        'Temporarily enable writes for MySQL services in read-only mode due to filled up storage',
      operationId: 'enable-dbaas-mysql-writes',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:name/migration/stop',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Stop a DBaaS MySQL migration',
      operationId: 'stop-dbaas-mysql-migration',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a DBaaS MySQL user',
      operationId: 'delete-dbaas-mysql-user',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:service-name/database',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a DBaaS MySQL database',
      operationId: 'create-dbaas-mysql-database',
    }),
    validator('param', z.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        'database-name': DbaasDatabaseNameSchema.meta({ description: 'Service database name' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
