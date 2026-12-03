import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      type({
        'password?': DbaasMysqlUserPasswordSchema.describe('New password'),
        'authentication?': EnumMysqlAuthenticationPluginSchema.describe('Authentication method'),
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
    validator('param', type({ name: DbaasServiceNameSchema })),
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
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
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
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'mysql-settings?': JsonSchemaMysqlSchema.describe('MySQL-specific settings'),
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'version?': type('string').describe('MySQL version'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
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
        'binlog-retention-period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
          .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
          .describe(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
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
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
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
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
        'recovery-backup-time?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'ISO time of a backup to recover from for services that support arbitrary times',
          ),
        'mysql-settings?': JsonSchemaMysqlSchema.describe('MySQL-specific settings'),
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
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('MySQL major version'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'admin-password?': DbaasMysqlUserPasswordSchema.describe(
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
        'binlog-retention-period?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 600n || ctx.mustBe('at least 600'))
          .narrow((data, ctx) => data <= 86400n || ctx.mustBe('at most 86400'))
          .describe(
            'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          ),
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
    validator('param', type({ name: 'string' })),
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
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        username: DbaasUserUsernameSchema.describe('Username'),
        'authentication?': EnumMysqlAuthenticationPluginSchema.describe('Authentication option'),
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
      type({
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
    validator('param', type({ name: DbaasServiceNameSchema })),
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
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', type({ name: DbaasServiceNameSchema })),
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
    validator('param', type({ name: DbaasServiceNameSchema })),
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
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      type({ 'database-name': DbaasDatabaseNameSchema.describe('Service database name') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
