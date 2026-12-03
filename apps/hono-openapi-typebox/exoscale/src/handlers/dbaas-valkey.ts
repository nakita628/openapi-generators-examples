import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const dbaasValkeyHandler = new Hono()
  .post(
    '/dbaas-valkey/:name/migration/stop',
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
      summary: 'Stop a DBaaS Valkey migration',
      operationId: 'stop-dbaas-valkey-migration',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Valkey user',
      operationId: 'reset-dbaas-valkey-user-password',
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
  .put(
    '/dbaas-valkey/:service-name/user/:username',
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
      summary: 'Update access control for one DBaaS Valkey service user',
      operationId: 'update-dbaas-valkey-user-access-control',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ 'access-control': Type.Optional(DbaasValkeyUserAccessControlSchema) }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete a DBaaS Valkey user',
      operationId: 'delete-dbaas-valkey-user',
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
    '/dbaas-valkey/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasServiceValkeySchema)) },
          },
        },
      },
      description: 'Get a DBaaS Valkey service',
      summary: '',
      operationId: 'get-dbaas-service-valkey',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Update a DBaaS Valkey service',
      summary: '',
      operationId: 'update-dbaas-service-valkey',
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
          'ip-filter': Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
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
          version: Type.Optional(
            Type.String({ minLength: 1, description: 'Valkey major version' }),
          ),
          'valkey-settings': Type.Optional(JsonSchemaValkeySchema),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: 'Create a DBaaS Valkey service',
      summary: 'Create a DBaaS Valkey service',
      operationId: 'create-dbaas-service-valkey',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'valkey-settings': Type.Optional(JsonSchemaValkeySchema),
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
          'fork-from-service': Type.Optional(DbaasServiceNameSchema),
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
          version: Type.Optional(
            Type.String({ minLength: 1, description: 'Valkey major version' }),
          ),
          'recovery-backup-name': Type.Optional(
            Type.String({
              minLength: 1,
              description:
                'Name of a backup to recover from for services that support backup names',
            }),
          ),
          plan: Type.String({ minLength: 1, maxLength: 128, description: 'Subscription plan' }),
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
    '/dbaas-valkey/:name',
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
      summary: 'Delete a Valkey service',
      operationId: 'delete-dbaas-service-valkey',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Initiate Valkey maintenance update',
      operationId: 'start-dbaas-valkey-maintenance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: DbaasServiceNameSchema }))),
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
              schema: resolver(toStandardSchemaV1(DbaasUserValkeySecretsSchema)),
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
      toStandardSchemaV1(
        Type.Object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(DbaasValkeyUsersSchema)) },
          },
        },
      },
      description: null,
      summary: 'List DBaaS Valkey users with ACL configuration',
      operationId: 'list-dbaas-valkey-users',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a DBaaS Valkey user',
      operationId: 'create-dbaas-valkey-user',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'service-name': DbaasServiceNameSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: DbaasUserUsernameSchema,
          'access-control': Type.Optional(DbaasValkeyUserAccessControlSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
