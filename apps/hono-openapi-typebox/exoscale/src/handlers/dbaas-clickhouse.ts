import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(DbaasServiceClickhouseSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Get a DBaaS ClickHouse service',
      operationId: 'get-dbaas-service-clickhouse',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Update a DBaaS ClickHouse service',
      operationId: 'update-dbaas-service-clickhouse',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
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
          plan: Type.Optional(
            Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          ),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          version: Type.Optional(
            Type.String({ minLength: 1, description: 'ClickHouse major version' }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Type.Optional(JsonSchemaClickhouseSchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse service',
      operationId: 'create-dbaas-service-clickhouse',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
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
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
          'termination-protection': Type.Optional(
            Type.Boolean({
              description: 'Service is protected against termination and powering off',
            }),
          ),
          version: Type.Optional(
            Type.String({ minLength: 1, description: 'ClickHouse major version' }),
          ),
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            }),
          ),
          'clickhouse-settings': Type.Optional(JsonSchemaClickhouseSchema),
          'fork-from-service': Type.Optional(DbaasServiceNameSchema),
          'recovery-backup-name': Type.Optional(
            Type.String({
              minLength: 1,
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Delete a ClickHouse service',
      operationId: 'delete-dbaas-service-clickhouse',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(DbaasClickhouseRolesSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse roles',
      operationId: 'list-dbaas-clickhouse-roles',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      operationId: 'delete-dbaas-clickhouse-role',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'service-name': DbaasServiceNameSchema,
          'role-uuid': Type.String({ format: 'uuid' }),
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
              schema: resolver(toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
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
  .get(
    '/dbaas-clickhouse/:service-name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbaasClickhouseAclConfigSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      operationId: 'get-dbaas-clickhouse-acl-config',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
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
              schema: resolver(toStandardSchemaV1(DbaasClickhouseUsersSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse users',
      operationId: 'list-dbaas-clickhouse-users',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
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
              schema: resolver(toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
            },
          },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse user',
      operationId: 'create-dbaas-clickhouse-user',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: DbaasUserUsernameSchema,
          password: Type.Optional(DbaasUserPasswordSchema),
          roles: Type.Optional(
            Type.Array(DbaasClickhouseUserRoleInputSchema, {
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
              schema: resolver(toStandardSchemaV1(DbaasUserClickhouseSecretsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      operationId: 'delete-dbaas-clickhouse-user',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          'service-name': DbaasServiceNameSchema,
          'user-uuid': Type.String({ format: 'uuid' }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: '[BETA] Initiate ClickHouse maintenance update',
      operationId: 'start-dbaas-clickhouse-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
