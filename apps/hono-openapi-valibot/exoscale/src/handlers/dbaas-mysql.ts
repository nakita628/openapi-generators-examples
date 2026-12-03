import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          password: v.pipe(DbaasMysqlUserPasswordSchema, v.description('New password')),
          authentication: v.pipe(
            EnumMysqlAuthenticationPluginSchema,
            v.description('Authentication method'),
          ),
        }),
      ),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          'backup-schedule': v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
          'ip-filter': v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
          'termination-protection': v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
          'mysql-settings': v.pipe(JsonSchemaMysqlSchema, v.description('MySQL-specific settings')),
          maintenance: v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
          version: v.pipe(v.string(), v.description('MySQL version')),
          plan: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
          migration: v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
          'binlog-retention-period': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(600n),
              v.maxValue(86400n),
            ),
            v.description(
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
            ),
          ),
        }),
      ),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'backup-schedule': v.optional(
          v.partial(
            v.object({
              'backup-hour': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(23n),
                  ),
                ),
                v.description(
                  'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
              'backup-minute': v.pipe(
                v.nullable(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                    v.minValue(0n),
                    v.maxValue(59n),
                  ),
                ),
                v.description(
                  'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                ),
              ),
            }),
          ),
        ),
        integrations: v.optional(
          v.pipe(
            v.array(
              v.object({
                type: v.pipe(v.literal('read_replica'), v.description('Integration type')),
                'source-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A source service')),
                ),
                'dest-service': v.optional(
                  v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
                ),
                settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
              }),
            ),
            v.description('Service integrations to be enabled when creating the service.'),
          ),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'recovery-backup-time': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'ISO time of a backup to recover from for services that support arbitrary times',
            ),
          ),
        ),
        'mysql-settings': v.optional(
          v.pipe(JsonSchemaMysqlSchema, v.description('MySQL-specific settings')),
        ),
        maintenance: v.optional(
          v.pipe(
            v.object({
              dow: v.pipe(
                v.picklist([
                  'saturday',
                  'tuesday',
                  'never',
                  'wednesday',
                  'sunday',
                  'friday',
                  'monday',
                  'thursday',
                ]),
                v.description('Day of week for installing updates'),
              ),
              time: v.pipe(
                v.pipe(v.string(), v.codePoints(8)),
                v.description('Time for installing updates, UTC'),
              ),
            }),
            v.description('Automatic maintenance settings'),
          ),
        ),
        'admin-username': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Custom username for admin user. This must be set only when a new service is being created.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('MySQL major version')),
        ),
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'admin-password': v.optional(
          v.pipe(
            DbaasMysqlUserPasswordSchema,
            v.description(
              'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
            ),
          ),
        ),
        migration: v.optional(
          v.pipe(
            v.object({
              host: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('Hostname or IP address of the server where to migrate data from'),
              ),
              port: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(65535n),
                ),
                v.description('Port number of the server where to migrate data from'),
              ),
              password: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'Password for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              ssl: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('The server where to migrate data from is secured with SSL'),
                ),
              ),
              username: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                  v.description(
                    'User name for authentication with the server where to migrate data from',
                  ),
                ),
              ),
              dbname: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
                  v.description('Database name for bootstrapping the initial connection'),
                ),
              ),
              'ignore-dbs': v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
                  v.description(
                    'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  ),
                ),
              ),
              method: v.optional(
                v.pipe(EnumMigrationMethodSchema, v.description('The migration method to be used')),
              ),
            }),
            v.description('Migrate data from existing server'),
          ),
        ),
        'binlog-retention-period': v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(600n),
              v.maxValue(86400n),
            ),
            v.description(
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
            ),
          ),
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        authentication: v.optional(
          v.pipe(EnumMysqlAuthenticationPluginSchema, v.description('Authentication option')),
        ),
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
      v.object({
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        'database-name': v.pipe(DbaasDatabaseNameSchema, v.description('Service database name')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
