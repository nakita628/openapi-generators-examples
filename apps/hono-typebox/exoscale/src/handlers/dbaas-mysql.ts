import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  JsonSchemaMysqlSchema,
  EnumMysqlAuthenticationPluginSchema,
  DbaasMysqlDatabaseNameSchema,
  DbaasServiceNameSchema,
  DbaasMysqlUserPasswordSchema,
  DbaasDatabaseNameSchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
} from '../components'

export const dbaasMysqlHandler = new Hono()
  .put(
    '/dbaas-mysql/:service-name/user/:username/password/reset',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    tbValidator(
      'json',
      Type.Object({
        password: Type.Optional(DbaasMysqlUserPasswordSchema),
        authentication: Type.Optional(EnumMysqlAuthenticationPluginSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-mysql/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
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
        'ip-filter': Type.Optional(
          Type.Array(Type.String(), {
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          }),
        ),
        'termination-protection': Type.Optional(
          Type.Boolean({
            description: 'Service is protected against termination and powering off',
          }),
        ),
        'mysql-settings': Type.Optional(JsonSchemaMysqlSchema),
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
        version: Type.Optional(Type.String({ description: 'MySQL version' })),
        plan: Type.Optional(
          Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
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
        'binlog-retention-period': Type.Optional(
          Type.Integer({
            minimum: 600,
            maximum: 86400,
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:name',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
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
        'ip-filter': Type.Optional(
          Type.Array(Type.String(), {
            description: "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
          }),
        ),
        'termination-protection': Type.Optional(
          Type.Boolean({
            description: 'Service is protected against termination and powering off',
          }),
        ),
        'fork-from-service': Type.Optional(DbaasServiceNameSchema),
        'recovery-backup-time': Type.Optional(
          Type.String({
            minLength: 1,
            description:
              'ISO time of a backup to recover from for services that support arbitrary times',
          }),
        ),
        'mysql-settings': Type.Optional(JsonSchemaMysqlSchema),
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
        version: Type.Optional(Type.String({ minLength: 1, description: 'MySQL major version' })),
        plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
        'admin-password': Type.Optional(DbaasMysqlUserPasswordSchema),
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
        'binlog-retention-period': Type.Optional(
          Type.Integer({
            minimum: 600,
            maximum: 86400,
            description:
              'The minimum amount of time in seconds to keep binlog entries before deletion. This may be extended for services that require binlog entries for longer than the default for example if using the MySQL Debezium Kafka connector.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:service-name/user',
    tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
    tbValidator(
      'json',
      Type.Object({
        username: DbaasUserUsernameSchema,
        authentication: Type.Optional(EnumMysqlAuthenticationPluginSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:service-name/database/:database-name',
    tbValidator(
      'param',
      Type.Object({
        'service-name': DbaasServiceNameSchema,
        'database-name': DbaasMysqlDatabaseNameSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name/maintenance/start',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-mysql/:service-name/user/:username/password/reveal',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-mysql/:name/enable/writes',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:name/migration/stop',
    tbValidator('param', Type.Object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-mysql/:service-name/user/:username',
    tbValidator(
      'param',
      Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-mysql/:service-name/database',
    tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
    tbValidator('json', Type.Object({ 'database-name': DbaasDatabaseNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
