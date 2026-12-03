import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const dbaasPostgresHandler = new Hono()
  .post(
    '/dbaas-postgres/:service/upgrade-check',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasTaskSchema)) },
          },
        },
      },
      description: 'Check whether you can upgrade Postgres service to a newer version',
      summary: '',
      operationId: 'create-dbaas-pg-upgrade-check',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ service: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ 'target-version': DbaasPgTargetVersionsSchema })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a DBaaS PostgreSQL connection pool',
      operationId: 'create-dbaas-pg-connection-pool',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: DbaasPgPoolNameSchema,
          'database-name': DbaasDatabaseNameSchema,
          mode: Type.Optional(EnumPgPoolModeSchema),
          size: Type.Optional(DbaasPgPoolSizeSchema),
          username: Type.Optional(DbaasPgPoolUsernameSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Postgres database',
      operationId: 'delete-dbaas-pg-database',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'service-name': DbaasServiceNameSchema,
          'database-name': DbaasPgDatabaseNameSchema,
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Stop a DBaaS PostgreSQL migration',
      operationId: 'stop-dbaas-pg-migration',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-postgres/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS Postgres user',
      operationId: 'create-dbaas-postgres-user',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: DbaasUserUsernameSchema,
          'allow-replication': Type.Optional(Type.Boolean()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS Postgres database',
      operationId: 'create-dbaas-pg-database',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'database-name': DbaasDatabaseNameSchema,
          'lc-collate': Type.Optional(
            Type.String({
              maxLength: 128,
              description: 'Default string sort order (LC_COLLATE) for PostgreSQL database',
            }),
          ),
          'lc-ctype': Type.Optional(
            Type.String({
              maxLength: 128,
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
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Postgres user',
      operationId: 'delete-dbaas-postgres-user',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasPostgresUsersSchema)) },
          },
        },
      },
      description: null,
      summary: 'Update access control for one service user',
      operationId: 'update-dbaas-postgres-allow-replication',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ 'allow-replication': Type.Optional(Type.Boolean()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate PostgreSQL maintenance update',
      operationId: 'start-dbaas-pg-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a DBaaS PostgreSQL connection pool',
      operationId: 'update-dbaas-pg-connection-pool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'service-name': DbaasServiceNameSchema,
          'connection-pool-name': DbaasPgPoolNameSchema,
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'database-name': Type.Optional(DbaasDatabaseNameSchema),
          mode: Type.Optional(EnumPgPoolModeSchema),
          size: Type.Optional(DbaasPgPoolSizeSchema),
          username: Type.Optional(DbaasPgPoolUsernameSchema),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a DBaaS PostgreSQL connection pool',
      operationId: 'delete-dbaas-pg-connection-pool',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'service-name': DbaasServiceNameSchema,
          'connection-pool-name': DbaasPgPoolNameSchema,
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasUserPostgresSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Postgres user',
      operationId: 'reveal-dbaas-postgres-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServicePgSchema)) },
          },
        },
      },
      description: 'Get a DBaaS PostgreSQL service',
      summary: 'Get a DBaaS PostgreSQL service',
      operationId: 'get-dbaas-service-pg',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS PostgreSQL service',
      summary: 'Update a DBaaS PostgreSQL service',
      operationId: 'update-dbaas-service-pg',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'pgbouncer-settings': Type.Optional(JsonSchemaPgbouncerSchema),
          'backup-schedule': Type.Optional(
            Type.Object({
              'backup-hour': Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 0,
                    maximum: 23,
                    description:
                      'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                  }),
                  Type.Null(),
                ]),
              ),
              'backup-minute': Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 0,
                    maximum: 59,
                    description:
                      'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
          ),
          variant: Type.Optional(EnumPgVariantSchema),
          'timescaledb-settings': Type.Optional(JsonSchemaTimescaledbSchema),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'pgaudit-settings': Type.Optional(JsonSchemaPgauditSchema),
          'synchronous-replication': Type.Optional(EnumPgSynchronousReplicationSchema),
          'pglookout-settings': Type.Optional(JsonSchemaPglookoutSchema),
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          version: Type.Optional(Type.String({ description: 'Version' })),
          plan: Type.Optional(
            Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          ),
          'work-mem': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 1024,
              description:
                'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
            }),
          ),
          'shared-buffers-percentage': Type.Optional(
            Type.Integer({
              minimum: 20,
              maximum: 60,
              description:
                'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
            }),
          ),
          'pg-settings': Type.Optional(JsonSchemaPgSchema),
          migration: Type.Optional(
            Type.Object(
              {
                host: Type.String({
                  minLength: 1,
                  maxLength: 255,
                  description: 'Hostname or IP address of the server where to migrate data from',
                }),
                port: Type.Integer({
                  minimum: 1,
                  maximum: 65535,
                  description: 'Port number of the server where to migrate data from',
                }),
                password: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 255,
                    description:
                      'Password for authentication with the server where to migrate data from',
                  }),
                ),
                ssl: Type.Optional(
                  Type.Boolean({
                    description: 'The server where to migrate data from is secured with SSL',
                  }),
                ),
                username: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 255,
                    description:
                      'User name for authentication with the server where to migrate data from',
                  }),
                ),
                dbname: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 63,
                    description: 'Database name for bootstrapping the initial connection',
                  }),
                ),
                'ignore-dbs': Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 2048,
                    description:
                      'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  }),
                ),
                method: Type.Optional(EnumMigrationMethodSchema),
              },
              { description: 'Migrate data from existing server' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS PostgreSQL service',
      operationId: 'create-dbaas-service-pg',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'pgbouncer-settings': Type.Optional(JsonSchemaPgbouncerSchema),
          'backup-schedule': Type.Optional(
            Type.Object({
              'backup-hour': Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 0,
                    maximum: 23,
                    description:
                      'The hour of day (in UTC) when backup for the service is started. New backup is only started if previous backup has already completed.',
                  }),
                  Type.Null(),
                ]),
              ),
              'backup-minute': Type.Optional(
                Type.Union([
                  Type.Integer({
                    minimum: 0,
                    maximum: 59,
                    description:
                      'The minute of an hour when backup for the service is started. New backup is only started if previous backup has already completed.',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
          ),
          variant: Type.Optional(EnumPgVariantSchema),
          integrations: Type.Optional(
            Type.Array(
              Type.Object({
                type: Type.Literal('read_replica', { description: 'Integration type' }),
                'source-service': Type.Optional(DbaasServiceNameSchema),
                'dest-service': Type.Optional(DbaasServiceNameSchema),
                settings: Type.Optional(Type.Object({}, { description: 'Integration settings' })),
              }),
              { description: 'Service integrations to be enabled when creating the service.' },
            ),
          ),
          'timescaledb-settings': Type.Optional(JsonSchemaTimescaledbSchema),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'pgaudit-settings': Type.Optional(JsonSchemaPgauditSchema),
          'fork-from-service': Type.Optional(DbaasServiceNameSchema),
          'synchronous-replication': Type.Optional(EnumPgSynchronousReplicationSchema),
          'recovery-backup-time': Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'ISO time of a backup to recover from for services that support arbitrary times',
            }),
          ),
          'pglookout-settings': Type.Optional(JsonSchemaPglookoutSchema),
          maintenance: Type.Optional(
            Type.Object(
              {
                dow: Type.Union(
                  [
                    Type.Literal('saturday'),
                    Type.Literal('tuesday'),
                    Type.Literal('never'),
                    Type.Literal('wednesday'),
                    Type.Literal('sunday'),
                    Type.Literal('friday'),
                    Type.Literal('monday'),
                    Type.Literal('thursday'),
                  ],
                  { description: 'Day of week for installing updates' },
                ),
                time: Type.String({
                  minLength: 8,
                  maxLength: 8,
                  description: 'Time for installing updates, UTC',
                }),
              },
              { description: 'Automatic maintenance settings' },
            ),
          ),
          'admin-username': Type.Optional(
            Type.String({
              pattern: '^[_A-Za-z0-9][-._A-Za-z0-9]{0,63}$',
              minLength: 1,
              maxLength: 64,
              description:
                'Custom username for admin user. This must be set only when a new service is being created.',
            }),
          ),
          version: Type.Optional(DbaasPgTargetVersionsSchema),
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          'work-mem': Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 1024,
              description:
                'Sets the maximum amount of memory to be used by a query operation (such as a sort or hash table) before writing to temporary disk files, in MB. Default is 1MB + 0.075% of total RAM (up to 32MB).',
            }),
          ),
          'shared-buffers-percentage': Type.Optional(
            Type.Integer({
              minimum: 20,
              maximum: 60,
              description:
                'Percentage of total RAM that the database server uses for shared memory buffers. Valid range is 20-60 (float), which corresponds to 20% - 60%. This setting adjusts the shared_buffers configuration value.',
            }),
          ),
          'pg-settings': Type.Optional(JsonSchemaPgSchema),
          'admin-password': Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9-_]+$',
              minLength: 8,
              maxLength: 256,
              description:
                'Custom password for admin user. Defaults to random string. This must be set only when a new service is being created.',
            }),
          ),
          migration: Type.Optional(
            Type.Object(
              {
                host: Type.String({
                  minLength: 1,
                  maxLength: 255,
                  description: 'Hostname or IP address of the server where to migrate data from',
                }),
                port: Type.Integer({
                  minimum: 1,
                  maximum: 65535,
                  description: 'Port number of the server where to migrate data from',
                }),
                password: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 255,
                    description:
                      'Password for authentication with the server where to migrate data from',
                  }),
                ),
                ssl: Type.Optional(
                  Type.Boolean({
                    description: 'The server where to migrate data from is secured with SSL',
                  }),
                ),
                username: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 255,
                    description:
                      'User name for authentication with the server where to migrate data from',
                  }),
                ),
                dbname: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 63,
                    description: 'Database name for bootstrapping the initial connection',
                  }),
                ),
                'ignore-dbs': Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 2048,
                    description:
                      'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
                  }),
                ),
                method: Type.Optional(EnumMigrationMethodSchema),
              },
              { description: 'Migrate data from existing server' },
            ),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a Postgres service',
      operationId: 'delete-dbaas-service-pg',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Postgres user',
      operationId: 'reset-dbaas-postgres-user-password',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ password: Type.Optional(DbaasUserPasswordSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
