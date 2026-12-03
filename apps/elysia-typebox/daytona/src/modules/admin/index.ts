import { Elysia, t } from 'elysia'
import {
  AdminCreateRunnerSchema,
  AuditLogSchema,
  BuildInfoSchema,
  CreateOrganizationQuotaSchema,
  CreateOrganizationRegionQuotaSchema,
  CreateRunnerResponseSchema,
  CreateUserSchema,
  DockerRegistrySchema,
  GpuTypeSchema,
  PaginatedAuditLogsSchema,
  RegionQuotaSchema,
  RegionTypeSchema,
  RunnerClassSchema,
  RunnerFullSchema,
  RunnerStateSchema,
  SandboxSchema,
  SandboxClassSchema,
  SandboxDesiredStateSchema,
  SandboxStateSchema,
  SandboxVolumeSchema,
  SendWebhookDtoSchema,
  SetSnapshotGeneralStatusDtoSchema,
  SnapshotDtoSchema,
  SnapshotStateSchema,
  UpdateOrganizationRegionQuotaSchema,
  UserSchema,
  UserPublicKeySchema,
  WebhookEventSchema,
  AdminGetWebhookStatus200ResponseSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminCreateRunner: AdminCreateRunnerSchema,
    AuditLog: AuditLogSchema,
    BuildInfo: BuildInfoSchema,
    CreateOrganizationQuota: CreateOrganizationQuotaSchema,
    CreateOrganizationRegionQuota: CreateOrganizationRegionQuotaSchema,
    CreateRunnerResponse: CreateRunnerResponseSchema,
    CreateUser: CreateUserSchema,
    DockerRegistry: DockerRegistrySchema,
    GpuType: GpuTypeSchema,
    PaginatedAuditLogs: PaginatedAuditLogsSchema,
    RegionQuota: RegionQuotaSchema,
    RegionType: RegionTypeSchema,
    RunnerClass: RunnerClassSchema,
    RunnerFull: RunnerFullSchema,
    RunnerState: RunnerStateSchema,
    Sandbox: SandboxSchema,
    SandboxClass: SandboxClassSchema,
    SandboxDesiredState: SandboxDesiredStateSchema,
    SandboxState: SandboxStateSchema,
    SandboxVolume: SandboxVolumeSchema,
    SendWebhookDto: SendWebhookDtoSchema,
    SetSnapshotGeneralStatusDto: SetSnapshotGeneralStatusDtoSchema,
    SnapshotDto: SnapshotDtoSchema,
    SnapshotState: SnapshotStateSchema,
    UpdateOrganizationRegionQuota: UpdateOrganizationRegionQuotaSchema,
    User: UserSchema,
    UserPublicKey: UserPublicKeySchema,
    WebhookEvent: WebhookEventSchema,
    AdminGetWebhookStatus200Response: AdminGetWebhookStatus200ResponseSchema,
  })
  .get('/admin/runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminListRunnersQuery,
    response: { 200: AdminModel.adminListRunnersResponse200 },
    detail: {
      tags: ['admin'],
      summary: 'List all runners',
      operationId: 'adminListRunners',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/runners', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminCreateRunner',
    response: { 201: 'CreateRunnerResponse' },
    detail: {
      tags: ['admin'],
      summary: 'Create runner',
      operationId: 'adminCreateRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/runners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminGetRunnerByIdParams,
    response: { 200: 'RunnerFull' },
    detail: {
      tags: ['admin'],
      summary: 'Get runner by ID',
      operationId: 'adminGetRunnerById',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/admin/runners/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminDeleteRunnerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Delete runner',
      operationId: 'adminDeleteRunner',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/admin/runners/:id/scheduling', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminUpdateRunnerSchedulingParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Update runner scheduling status',
      operationId: 'adminUpdateRunnerScheduling',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/sandbox/:sandboxId/recover', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminRecoverSandboxParams,
    response: { 200: 'Sandbox' },
    detail: {
      tags: ['admin'],
      summary: 'Recover sandbox from error state as an admin',
      operationId: 'adminRecoverSandbox',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/users', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'List all users',
      operationId: 'adminListUsers',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUser',
    response: { 201: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Create user',
      operationId: 'adminCreateUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/users/:id/regenerate-key-pair', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminRegenerateKeyPairParams,
    response: { 201: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Regenerate user key pair',
      operationId: 'adminRegenerateKeyPair',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminGetUserParams,
    response: { 200: 'User' },
    detail: {
      tags: ['admin'],
      summary: 'Get user by ID',
      operationId: 'adminGetUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/webhooks/organizations/:organizationId/send', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminSendWebhookParams,
    body: 'SendWebhookDto',
    response: { 200: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Send a webhook message to an organization',
      operationId: 'adminSendWebhook',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get(
    '/admin/webhooks/organizations/:organizationId/messages/:messageId/attempts',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminGetMessageAttemptsParams,
      response: { 200: AdminModel.adminGetMessageAttemptsResponse200 },
      detail: {
        tags: ['admin'],
        summary: 'Get delivery attempts for a webhook message',
        operationId: 'adminGetMessageAttempts',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .get('/admin/webhooks/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AdminGetWebhookStatus200Response' },
    detail: {
      tags: ['admin'],
      summary: 'Get webhook service status',
      operationId: 'adminGetWebhookStatus',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/webhooks/organizations/:organizationId/initialize', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminInitializeWebhooksParams,
    response: { 201: t.Void(), 404: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Initialize webhooks for an organization',
      operationId: 'adminInitializeWebhooks',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/docker-registry/:id/set-default', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminSetDefaultRegistryParams,
    response: { 200: 'DockerRegistry' },
    detail: {
      tags: ['admin'],
      summary: 'Set default registry',
      operationId: 'adminSetDefaultRegistry',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/snapshots/can-cleanup-image', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminCanCleanupImageQuery,
    response: { 200: AdminModel.adminCanCleanupImageResponse200 },
    detail: {
      tags: ['admin'],
      summary: 'Check if an image can be cleaned up',
      operationId: 'adminCanCleanupImage',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/admin/snapshots/:id/general', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminSetSnapshotGeneralStatusParams,
    body: 'SetSnapshotGeneralStatusDto',
    response: { 200: 'SnapshotDto' },
    detail: {
      tags: ['admin'],
      summary: 'Set snapshot general status',
      operationId: 'adminSetSnapshotGeneralStatus',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/audit', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminGetAllAuditLogsQuery,
    response: { 200: 'PaginatedAuditLogs' },
    detail: {
      tags: ['admin'],
      summary: 'Get all audit logs',
      operationId: 'adminGetAllAuditLogs',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/admin/organizations/:organizationId/quota/:regionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCreateOrganizationRegionQuotaParams,
    body: 'CreateOrganizationRegionQuota',
    response: { 201: 'RegionQuota' },
    detail: {
      tags: ['admin'],
      summary: 'Create organization region quota',
      operationId: 'adminCreateOrganizationRegionQuota',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/admin/organizations/:organizationId/quota/:regionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminUpdateOrganizationRegionQuotaParams,
    body: 'UpdateOrganizationRegionQuota',
    response: { 204: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Update organization region quota',
      operationId: 'adminUpdateOrganizationRegionQuota',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/admin/organizations/:organizationId/quota/:regionId/:sandboxClass', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminGetOrganizationRegionQuotaParams,
    response: { 200: 'RegionQuota' },
    detail: {
      tags: ['admin'],
      summary: 'Get organization region quota',
      operationId: 'adminGetOrganizationRegionQuota',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete(
    '/admin/organizations/:organizationId/quota/:regionId/:sandboxClass',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: AdminModel.adminDeleteOrganizationRegionQuotaParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['admin'],
        summary: 'Delete organization region quota',
        operationId: 'adminDeleteOrganizationRegionQuota',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
