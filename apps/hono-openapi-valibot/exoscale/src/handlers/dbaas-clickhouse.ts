import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.partial(
        v.object({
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
          plan: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Subscription plan'),
          ),
          'termination-protection': v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
          version: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('ClickHouse major version'),
          ),
          'ip-filter': v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
          'clickhouse-settings': v.pipe(
            JsonSchemaClickhouseSchema,
            v.description('ClickHouse-specific settings'),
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
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Create a DBaaS ClickHouse service',
      operationId: 'create-dbaas-service-clickhouse',
    }),
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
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
        plan: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Subscription plan'),
        ),
        'termination-protection': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Service is protected against termination and powering off'),
          ),
        ),
        version: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ClickHouse major version')),
        ),
        'ip-filter': v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Allow incoming connections from CIDR address block, e.g. '10.20.0.0/16'",
            ),
          ),
        ),
        'clickhouse-settings': v.optional(
          v.pipe(JsonSchemaClickhouseSchema, v.description('ClickHouse-specific settings')),
        ),
        'fork-from-service': v.optional(
          v.pipe(DbaasServiceNameSchema, v.description('Service to fork from')),
        ),
        'recovery-backup-name': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              'Name of a backup to recover from for services that support backup names',
            ),
          ),
        ),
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
    validator('param', v.object({ name: v.string() })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        'role-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      v.partial(
        v.object({ password: v.pipe(DbaasUserPasswordSchema, v.description('New password')) }),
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
          content: { 'application/json': { schema: resolver(DbaasClickhouseAclConfigSchema) } },
        },
      },
      description: null,
      summary: '[BETA] Get DBaaS ClickHouse ACL configuration',
      operationId: 'get-dbaas-clickhouse-acl-config',
    }),
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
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
    validator('param', v.object({ 'service-name': DbaasServiceNameSchema })),
    validator(
      'json',
      v.object({
        username: v.pipe(DbaasUserUsernameSchema, v.description('Username')),
        password: v.optional(v.pipe(DbaasUserPasswordSchema, v.description('Password'))),
        roles: v.optional(
          v.pipe(
            v.array(DbaasClickhouseUserRoleInputSchema),
            v.description('ClickHouse roles to grant to the user'),
          ),
        ),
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
      v.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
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
      v.object({
        'service-name': DbaasServiceNameSchema,
        'user-uuid': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
    validator('param', v.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
