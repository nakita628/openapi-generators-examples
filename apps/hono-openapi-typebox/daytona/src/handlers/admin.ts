import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const adminHandler = new Hono()
  .get(
    '/admin/runners',
    describeRoute({
      operationId: 'adminListRunners',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(RunnerFullSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all runners',
      tags: ['admin'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ regionId: Type.Optional(Type.String()) }))),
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
              schema: resolver(toStandardSchemaV1(CreateRunnerResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create runner',
      tags: ['admin'],
    }),
    validator('json', toStandardSchemaV1(AdminCreateRunnerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/runners/:id',
    describeRoute({
      operationId: 'adminGetRunnerById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RunnerFullSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get runner by ID',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/sandbox/:sandboxId/recover',
    describeRoute({
      operationId: 'adminRecoverSandbox',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SandboxSchema)) } },
          description: 'Recovery initiated',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Recover sandbox from error state as an admin',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxId: Type.String() }))),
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
    validator('json', toStandardSchemaV1(CreateUserSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/:id',
    describeRoute({
      operationId: 'adminGetUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'User details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get user by ID',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator('json', toStandardSchemaV1(SendWebhookDtoSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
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
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), messageId: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(AdminGetWebhookStatus200ResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/docker-registry/:id/set-default',
    describeRoute({
      operationId: 'adminSetDefaultRegistry',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DockerRegistrySchema)) },
          },
          description: 'The docker registry has been set as default.',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set default registry',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/snapshots/can-cleanup-image',
    describeRoute({
      operationId: 'adminCanCleanupImage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'Boolean indicating if image can be cleaned up',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if an image can be cleaned up',
      tags: ['admin'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ imageName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/admin/snapshots/:id/general',
    describeRoute({
      operationId: 'adminSetSnapshotGeneralStatus',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnapshotDtoSchema)) },
          },
          description: 'Snapshot general status has been set',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set snapshot general status',
      tags: ['admin'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(SetSnapshotGeneralStatusDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/audit',
    describeRoute({
      operationId: 'adminGetAllAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedAuditLogsSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '100',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          from: Type.Optional(Type.String({ format: 'date-time' })),
          to: Type.Optional(Type.String({ format: 'date-time' })),
          nextToken: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(RegionQuotaSchema)) },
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
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), regionId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateOrganizationRegionQuotaSchema)),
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
      toStandardSchemaV1(Type.Object({ organizationId: Type.String(), regionId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateOrganizationRegionQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    describeRoute({
      operationId: 'adminGetOrganizationRegionQuota',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RegionQuotaSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          regionId: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          organizationId: Type.String(),
          regionId: Type.String(),
          sandboxClass: SandboxClassSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
