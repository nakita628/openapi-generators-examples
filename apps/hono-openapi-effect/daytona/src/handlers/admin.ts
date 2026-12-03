import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  SandboxClassSchema,
  UpdateOrganizationRegionQuotaSchema,
  UserSchema,
  SandboxSchema,
  RegionQuotaSchema,
  CreateRunnerResponseSchema,
  RunnerFullSchema,
  SnapshotDtoSchema,
  DockerRegistrySchema,
  AdminCreateRunnerSchema,
  CreateUserSchema,
  SendWebhookDtoSchema,
  SetSnapshotGeneralStatusDtoSchema,
  PaginatedAuditLogsSchema,
  CreateOrganizationRegionQuotaSchema,
  AdminGetWebhookStatus200ResponseSchema,
} from '../components'

export const adminHandler = new Hono()
  .get(
    '/admin/runners',
    describeRoute({
      operationId: 'adminListRunners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(RunnerFullSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all runners',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/runners',
    describeRoute({
      operationId: 'adminCreateRunner',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateRunnerResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create runner',
      tags: ['admin'],
    }),
    validator('json', Schema.toStandardSchemaV1(AdminCreateRunnerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/runners/:id',
    describeRoute({
      operationId: 'adminGetRunnerById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RunnerFullSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/runners/:id',
    describeRoute({
      operationId: 'adminDeleteRunner',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete runner',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/runners/:id/scheduling',
    describeRoute({
      operationId: 'adminUpdateRunnerScheduling',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update runner scheduling status',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    describeRoute({
      operationId: 'adminRecoverSandbox',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SandboxSchema)) },
          },
          description: 'Recovery initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Recover sandbox from error state as an admin',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      operationId: 'adminListUsers',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all users',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users',
    describeRoute({
      operationId: 'adminCreateUser',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create user',
      tags: ['admin'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/users/:id/regenerate-key-pair',
    describeRoute({
      operationId: 'adminRegenerateKeyPair',
      responses: { '201': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Regenerate user key pair',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id',
    describeRoute({
      operationId: 'adminGetUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'User details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get user by ID',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/webhooks/organizations/:organizationId/send',
    describeRoute({
      operationId: 'adminSendWebhook',
      responses: { '200': { description: 'Webhook message sent successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Send a webhook message to an organization',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SendWebhookDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    describeRoute({
      operationId: 'adminGetMessageAttempts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))),
            },
          },
          description: 'List of delivery attempts',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get delivery attempts for a webhook message',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, messageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/webhooks/status',
    describeRoute({
      operationId: 'adminGetWebhookStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminGetWebhookStatus200ResponseSchema)),
            },
          },
          description: 'Webhook service status',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get webhook service status',
      tags: ['admin'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/webhooks/organizations/:organizationId/initialize',
    describeRoute({
      operationId: 'adminInitializeWebhooks',
      responses: {
        '201': { description: 'Webhooks initialized successfully' },
        '404': { description: 'Organization not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Initialize webhooks for an organization',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    describeRoute({
      operationId: 'adminSetDefaultRegistry',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DockerRegistrySchema)),
            },
          },
          description: 'The docker registry has been set as default.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set default registry',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    describeRoute({
      operationId: 'adminCanCleanupImage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'Boolean indicating if image can be cleaned up',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if an image can be cleaned up',
      tags: ['admin'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ imageName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/snapshots/:id/general',
    describeRoute({
      operationId: 'adminSetSnapshotGeneralStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SnapshotDtoSchema)) },
          },
          description: 'Snapshot general status has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set snapshot general status',
      tags: ['admin'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SetSnapshotGeneralStatusDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    describeRoute({
      operationId: 'adminGetAllAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedAuditLogsSchema)),
            },
          },
          description: 'Paginated list of all audit logs',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get all audit logs',
      tags: ['admin'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organizations/:organizationId/quota/:regionId',
    describeRoute({
      operationId: 'adminCreateOrganizationRegionQuota',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionQuotaSchema)) },
          },
          description: 'Region quota created successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create organization region quota',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOrganizationRegionQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/organizations/:organizationId/quota/:regionId',
    describeRoute({
      operationId: 'adminUpdateOrganizationRegionQuota',
      responses: { '204': { description: 'Region quota updated successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization region quota',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationRegionQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    describeRoute({
      operationId: 'adminGetOrganizationRegionQuota',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionQuotaSchema)) },
          },
          description: 'Region quota',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization region quota',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: SandboxClassSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    describeRoute({
      operationId: 'adminDeleteOrganizationRegionQuota',
      responses: { '204': { description: 'Region quota deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete organization region quota',
      tags: ['admin'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          regionId: Schema.String,
          sandboxClass: SandboxClassSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
