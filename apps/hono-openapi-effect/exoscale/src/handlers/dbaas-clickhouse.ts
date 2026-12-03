import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DbaasServiceClickhouseSchema,
  DbaasClickhouseUsersSchema,
  JsonSchemaClickhouseSchema,
  DbaasUserClickhouseSecretsSchema,
  DbaasUserPasswordSchema,
  DbaasClickhouseRolesSchema,
  OperationSchema,
  DbaasClickhouseUserRoleInputSchema,
  DbaasServiceNameSchema,
  DbaasClickhouseAclConfigSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasClickhouseHandler = new Hono()
  .get(
    '/dbaas-clickhouse/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasServiceClickhouseSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Get a DBaaS ClickHouse service',
      operationId: 'get-dbaas-service-clickhouse',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:name',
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
      summary: '[BETA] Update a DBaaS ClickHouse service',
      operationId: 'update-dbaas-service-clickhouse',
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
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'ClickHouse major version' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Schema.optionalKey(
            JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-clickhouse/:name',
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
      summary: '[BETA] Create a DBaaS ClickHouse service',
      operationId: 'create-dbaas-service-clickhouse',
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
          plan: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'Subscription plan' }),
          'termination-protection': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'ClickHouse major version' }),
          ),
          'ip-filter': Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Schema.optionalKey(
            JsonSchemaClickhouseSchema.annotate({ description: 'ClickHouse-specific settings' }),
          ),
          'fork-from-service': Schema.optionalKey(
            DbaasServiceNameSchema.annotate({ description: 'Service to fork from' }),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-clickhouse/:name',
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
      summary: '[BETA] Delete a ClickHouse service',
      operationId: 'delete-dbaas-service-clickhouse',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/role',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasClickhouseRolesSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse roles',
      operationId: 'list-dbaas-clickhouse-roles',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-clickhouse/:service-name/role/:role-uuid',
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
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      operationId: 'delete-dbaas-clickhouse-role',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'role-uuid': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Reset the credentials of a DBaaS ClickHouse user',
      operationId: 'reset-dbaas-clickhouse-user-password',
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
  .get(
    '/dbaas-clickhouse/:service-name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasClickhouseAclConfigSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      operationId: 'get-dbaas-clickhouse-acl-config',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasClickhouseUsersSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse users',
      operationId: 'list-dbaas-clickhouse-users',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'service-name': DbaasServiceNameSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-clickhouse/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse user',
      operationId: 'create-dbaas-clickhouse-user',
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
          password: Schema.optionalKey(
            DbaasUserPasswordSchema.annotate({ description: 'Password' }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(DbaasClickhouseUserRoleInputSchema).annotate({
              description: 'ClickHouse roles to grant to the user',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Reveal the secrets of a DBaaS ClickHouse user',
      operationId: 'reveal-dbaas-clickhouse-user-password',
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
  .delete(
    '/dbaas-clickhouse/:service-name/user/:user-uuid',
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
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      operationId: 'delete-dbaas-clickhouse-user',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'service-name': DbaasServiceNameSchema,
          'user-uuid': Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:name/maintenance/start',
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
      summary: '[BETA] Initiate ClickHouse maintenance update',
      operationId: 'start-dbaas-clickhouse-maintenance',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
