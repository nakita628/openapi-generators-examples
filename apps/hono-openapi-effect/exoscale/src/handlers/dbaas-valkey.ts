import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DbaasUserValkeySecretsSchema,
  DbaasValkeyUserAccessControlSchema,
  JsonSchemaValkeySchema,
  DbaasUserPasswordSchema,
  OperationSchema,
  DbaasServiceNameSchema,
  DbaasValkeyUsersSchema,
  DbaasServiceValkeySchema,
  DbaasUserUsernameSchema,
  EnumMigrationMethodSchema,
} from '../components'

export const dbaasValkeyHandler = new Hono()
  .post(
    '/dbaas-valkey/:name/migration/stop',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Stop a DBaaS Valkey migration',
      operationId: 'stop-dbaas-valkey-migration',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-valkey/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Valkey user',
      operationId: 'reset-dbaas-valkey-user-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    validator(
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
  .put(
    '/dbaas-valkey/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Update access control for one DBaaS Valkey service user',
      operationId: 'update-dbaas-valkey-user-access-control',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          username: DbaasUserUsernameSchema,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'access-control': Schema.optionalKey(DbaasValkeyUserAccessControlSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-valkey/:service-name/user/:username',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Valkey user',
      operationId: 'delete-dbaas-valkey-user',
    }),
    validator(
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
    '/dbaas-valkey/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasServiceValkeySchema)),
            },
          },
        },
      },
      description: 'Get a DBaaS Valkey service',
      summary: '',
      operationId: 'get-dbaas-service-valkey',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-valkey/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS Valkey service',
      summary: '',
      operationId: 'update-dbaas-service-valkey',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Valkey major version' }),
          ),
          'valkey-settings': Schema.optionalKey(
            JsonSchemaValkeySchema.annotate({ description: 'Valkey.conf settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-valkey/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS Valkey service',
      summary: 'Create a DBaaS Valkey service',
      operationId: 'create-dbaas-service-valkey',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'valkey-settings': Schema.optionalKey(
            JsonSchemaValkeySchema.annotate({ description: 'Valkey.conf settings' }),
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
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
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
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Valkey major version' }),
          ),
          'recovery-backup-name': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'Name of a backup to recover from for services that support backup names',
            }),
          ),
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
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
    '/dbaas-valkey/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a Valkey service',
      operationId: 'delete-dbaas-service-valkey',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-valkey/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate Valkey maintenance update',
      operationId: 'start-dbaas-valkey-maintenance',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-valkey/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserValkeySecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Valkey user',
      operationId: 'reveal-dbaas-valkey-user-password',
    }),
    validator(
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
    '/dbaas-valkey/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasValkeyUsersSchema)),
            },
          },
        },
      },
      description: null,
      summary: 'List DBaaS Valkey users with ACL configuration',
      operationId: 'list-dbaas-valkey-users',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-valkey/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS Valkey user',
      operationId: 'create-dbaas-valkey-user',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: DbaasUserUsernameSchema.annotate({ description: 'Username' }),
          'access-control': Schema.optionalKey(DbaasValkeyUserAccessControlSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
