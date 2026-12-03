import { Elysia, t } from 'elysia'
import {
  CreateOrganizationSchema,
  CreateOrganizationInvitationSchema,
  CreateOrganizationRoleSchema,
  GpuTypeSchema,
  OrganizationSchema,
  OrganizationInvitationSchema,
  OrganizationRoleSchema,
  OrganizationSandboxDefaultLimitedNetworkEgressSchema,
  OrganizationSuspensionSchema,
  OrganizationUsageOverviewSchema,
  OrganizationUserSchema,
  OtelConfigSchema,
  RegionUsageOverviewSchema,
  SandboxClassSchema,
  UpdateOrganizationDefaultRegionSchema,
  UpdateOrganizationInvitationSchema,
  UpdateOrganizationMemberAccessSchema,
  UpdateOrganizationQuotaSchema,
  UpdateOrganizationRegionQuotaSchema,
  UpdateOrganizationRoleSchema,
} from '../../components/schemas'
import { OrganizationsModel } from './model'

export const organizations = new Elysia()
  .model({
    CreateOrganization: CreateOrganizationSchema,
    CreateOrganizationInvitation: CreateOrganizationInvitationSchema,
    CreateOrganizationRole: CreateOrganizationRoleSchema,
    GpuType: GpuTypeSchema,
    Organization: OrganizationSchema,
    OrganizationInvitation: OrganizationInvitationSchema,
    OrganizationRole: OrganizationRoleSchema,
    OrganizationSandboxDefaultLimitedNetworkEgress:
      OrganizationSandboxDefaultLimitedNetworkEgressSchema,
    OrganizationSuspension: OrganizationSuspensionSchema,
    OrganizationUsageOverview: OrganizationUsageOverviewSchema,
    OrganizationUser: OrganizationUserSchema,
    OtelConfig: OtelConfigSchema,
    RegionUsageOverview: RegionUsageOverviewSchema,
    SandboxClass: SandboxClassSchema,
    UpdateOrganizationDefaultRegion: UpdateOrganizationDefaultRegionSchema,
    UpdateOrganizationInvitation: UpdateOrganizationInvitationSchema,
    UpdateOrganizationMemberAccess: UpdateOrganizationMemberAccessSchema,
    UpdateOrganizationQuota: UpdateOrganizationQuotaSchema,
    UpdateOrganizationRegionQuota: UpdateOrganizationRegionQuotaSchema,
    UpdateOrganizationRole: UpdateOrganizationRoleSchema,
  })
  .get('/organizations/invitations', () => { throw new Error('Not implemented') }, {
    response: {
      200: OrganizationsModel.listOrganizationInvitationsForAuthenticatedUserResponse200,
    },
    detail: {
      tags: ['organizations'],
      summary: 'List organization invitations for authenticated user',
      operationId: 'listOrganizationInvitationsForAuthenticatedUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/invitations/count', () => { throw new Error('Not implemented') }, {
    response: {
      200: OrganizationsModel.getOrganizationInvitationsCountForAuthenticatedUserResponse200,
    },
    detail: {
      tags: ['organizations'],
      summary: 'Get count of organization invitations for authenticated user',
      operationId: 'getOrganizationInvitationsCountForAuthenticatedUser',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/invitations/:invitationId/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.acceptOrganizationInvitationParams,
    response: { 200: 'OrganizationInvitation' },
    detail: {
      tags: ['organizations'],
      summary: 'Accept organization invitation',
      operationId: 'acceptOrganizationInvitation',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/invitations/:invitationId/decline', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.declineOrganizationInvitationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Decline organization invitation',
      operationId: 'declineOrganizationInvitation',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: OrganizationsModel.listOrganizationsResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'List organizations',
      operationId: 'listOrganizations',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrganization',
    response: { 201: 'Organization' },
    detail: {
      tags: ['organizations'],
      summary: 'Create organization',
      operationId: 'createOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/organizations/:organizationId/default-region', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.setOrganizationDefaultRegionParams,
    body: 'UpdateOrganizationDefaultRegion',
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Set default region for organization',
      operationId: 'setOrganizationDefaultRegion',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationParams,
    response: { 200: 'Organization' },
    detail: {
      tags: ['organizations'],
      summary: 'Get organization by ID',
      operationId: 'getOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/organizations/:organizationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete organization',
      operationId: 'deleteOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId/usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationUsageOverviewParams,
    response: { 200: 'OrganizationUsageOverview' },
    detail: {
      tags: ['organizations'],
      summary: 'Get organization current usage overview',
      operationId: 'getOrganizationUsageOverview',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/organizations/:organizationId/quota', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationQuotaParams,
    body: 'UpdateOrganizationQuota',
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update organization quota',
      operationId: 'updateOrganizationQuota',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .patch('/organizations/:organizationId/quota/:regionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationRegionQuotaParams,
    body: 'UpdateOrganizationRegionQuota',
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update organization region quota',
      operationId: 'updateOrganizationRegionQuota',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.leaveOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Leave organization',
      operationId: 'leaveOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/suspend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.suspendOrganizationParams,
    body: 'OrganizationSuspension',
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Suspend organization',
      operationId: 'suspendOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/unsuspend', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.unsuspendOrganizationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Unsuspend organization',
      operationId: 'unsuspendOrganization',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/otel-config/by-sandbox-auth-token/:authToken', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationOtelConfigBySandboxAuthTokenParams,
    response: { 200: 'OtelConfig' },
    detail: {
      tags: ['organizations'],
      summary: 'Get organization OTEL config by sandbox auth token',
      operationId: 'getOrganizationOtelConfigBySandboxAuthToken',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId/otel-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.getOrganizationOtelConfigParams,
    response: { 200: 'OtelConfig' },
    detail: {
      tags: ['organizations'],
      summary: 'Get organization OTEL config by organization ID',
      operationId: 'getOrganizationOtelConfig',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .put('/organizations/:organizationId/otel-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationOtelConfigParams,
    body: 'OtelConfig',
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update organization OpenTelemetry configuration',
      operationId: 'updateOrganizationOtelConfig',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/organizations/:organizationId/otel-config', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationOtelConfigParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete organization OpenTelemetry configuration',
      operationId: 'deleteOrganizationOtelConfig',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: OrganizationsModel.updateSandboxDefaultLimitedNetworkEgressParams,
      body: 'OrganizationSandboxDefaultLimitedNetworkEgress',
      response: { 204: t.Void() },
      detail: {
        tags: ['organizations'],
        summary: 'Update sandbox default limited network egress',
        operationId: 'updateSandboxDefaultLimitedNetworkEgress',
        security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      },
    },
  )
  .put('/organizations/:organizationId/experimental-config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateExperimentalConfigParams,
    body: OrganizationsModel.updateExperimentalConfigBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Update experimental configuration',
      operationId: 'updateExperimentalConfig',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationRolesParams,
    response: { 200: OrganizationsModel.listOrganizationRolesResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'List organization roles',
      operationId: 'listOrganizationRoles',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/roles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationRoleParams,
    body: 'CreateOrganizationRole',
    response: { 201: 'OrganizationRole' },
    detail: {
      tags: ['organizations'],
      summary: 'Create organization role',
      operationId: 'createOrganizationRole',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .put('/organizations/:organizationId/roles/:roleId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationRoleParams,
    body: 'UpdateOrganizationRole',
    response: { 200: 'OrganizationRole' },
    detail: {
      tags: ['organizations'],
      summary: 'Update organization role',
      operationId: 'updateOrganizationRole',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/organizations/:organizationId/roles/:roleId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationRoleParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete organization role',
      operationId: 'deleteOrganizationRole',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId/users', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationMembersParams,
    response: { 200: OrganizationsModel.listOrganizationMembersResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'List organization members',
      operationId: 'listOrganizationMembers',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/users/:userId/access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateAccessForOrganizationMemberParams,
    body: 'UpdateOrganizationMemberAccess',
    response: { 200: 'OrganizationUser' },
    detail: {
      tags: ['organizations'],
      summary: 'Update access for organization member',
      operationId: 'updateAccessForOrganizationMember',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .delete('/organizations/:organizationId/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.deleteOrganizationMemberParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Delete organization member',
      operationId: 'deleteOrganizationMember',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .get('/organizations/:organizationId/invitations', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.listOrganizationInvitationsParams,
    response: { 200: OrganizationsModel.listOrganizationInvitationsResponse200 },
    detail: {
      tags: ['organizations'],
      summary: 'List pending organization invitations',
      operationId: 'listOrganizationInvitations',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/invitations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.createOrganizationInvitationParams,
    body: 'CreateOrganizationInvitation',
    response: { 201: 'OrganizationInvitation' },
    detail: {
      tags: ['organizations'],
      summary: 'Create organization invitation',
      operationId: 'createOrganizationInvitation',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .put('/organizations/:organizationId/invitations/:invitationId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.updateOrganizationInvitationParams,
    body: 'UpdateOrganizationInvitation',
    response: { 200: 'OrganizationInvitation' },
    detail: {
      tags: ['organizations'],
      summary: 'Update organization invitation',
      operationId: 'updateOrganizationInvitation',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
  .post('/organizations/:organizationId/invitations/:invitationId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrganizationsModel.cancelOrganizationInvitationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['organizations'],
      summary: 'Cancel organization invitation',
      operationId: 'cancelOrganizationInvitation',
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
    },
  })
