import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(DbaasServiceClickhouseSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Get a DBaaS ClickHouse service',
      operationId: 'get-dbaas-service-clickhouse',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-clickhouse/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Update a DBaaS ClickHouse service',
      operationId: 'update-dbaas-service-clickhouse',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse service',
      operationId: 'create-dbaas-service-clickhouse',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('ClickHouse major version'),
        'ip-filter?': type('string[]').describe(
          "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
        ),
        'clickhouse-settings?': JsonSchemaClickhouseSchema.describe('ClickHouse-specific settings'),
        'fork-from-service?': DbaasServiceNameSchema.describe('Service to fork from'),
        'recovery-backup-name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('Name of a backup to recover from for services that support backup names'),
      }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Delete a ClickHouse service',
      operationId: 'delete-dbaas-service-clickhouse',
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/role',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasClickhouseRolesSchema) } },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse roles',
      operationId: 'list-dbaas-clickhouse-roles',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-clickhouse/:service-name/role/:role-uuid',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Delete a DBaaS ClickHouse role',
      operationId: 'delete-dbaas-clickhouse-role',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, 'role-uuid': 'string.uuid' }),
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
          content: { 'application/json': { schema: resolver(DbaasUserClickhouseSecretsSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Reset the credentials of a DBaaS ClickHouse user',
      operationId: 'reset-dbaas-clickhouse-user-password',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator('json', type({ 'password?': DbaasUserPasswordSchema.describe('New password') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/acl-config',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasClickhouseAclConfigSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      operationId: 'get-dbaas-clickhouse-acl-config',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-clickhouse/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasClickhouseUsersSchema) } },
        },
      },
      description: null,
      summary: '[BETA] List DBaaS ClickHouse users',
      operationId: 'list-dbaas-clickhouse-users',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-clickhouse/:service-name/user',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserClickhouseSecretsSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse user',
      operationId: 'create-dbaas-clickhouse-user',
    }),
    validator('param', type({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        username: DbaasUserUsernameSchema.describe('Username'),
        'password?': DbaasUserPasswordSchema.describe('Password'),
        'roles?': type(DbaasClickhouseUserRoleInputSchema)
          .array()
          .describe('ClickHouse roles to grant to the user'),
      }),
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
          content: { 'application/json': { schema: resolver(DbaasUserClickhouseSecretsSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Reveal the secrets of a DBaaS ClickHouse user',
      operationId: 'reveal-dbaas-clickhouse-user-password',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Delete a DBaaS ClickHouse user',
      operationId: 'delete-dbaas-clickhouse-user',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, 'user-uuid': 'string.uuid' }),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Initiate ClickHouse maintenance update',
      operationId: 'start-dbaas-clickhouse-maintenance',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
