import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationRoleSchema,
  OrganizationInvitationSchema,
  CreateOrganizationSchema,
  OtelConfigSchema,
  OrganizationSchema,
  UpdateOrganizationDefaultRegionSchema,
  OrganizationUsageOverviewSchema,
  UpdateOrganizationQuotaSchema,
  UpdateOrganizationRegionQuotaSchema,
  OrganizationSuspensionSchema,
  OrganizationSandboxDefaultLimitedNetworkEgressSchema,
  CreateOrganizationRoleSchema,
  UpdateOrganizationRoleSchema,
  OrganizationUserSchema,
  UpdateOrganizationMemberAccessSchema,
  CreateOrganizationInvitationSchema,
  UpdateOrganizationInvitationSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/invitations',
    describeRoute({
      operationId: 'listOrganizationInvitationsForAuthenticatedUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)),
              ),
            },
          },
          description: 'List of organization invitations',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List organization invitations for authenticated user',
      tags: ['organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/invitations/count',
    describeRoute({
      operationId: 'getOrganizationInvitationsCountForAuthenticatedUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
          },
          description: 'Count of organization invitations',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get count of organization invitations for authenticated user',
      tags: ['organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/accept',
    describeRoute({
      operationId: 'acceptOrganizationInvitation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitationSchema)),
            },
          },
          description: 'Organization invitation accepted successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Accept organization invitation',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    describeRoute({
      operationId: 'declineOrganizationInvitation',
      responses: { '200': { description: 'Organization invitation declined successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Decline organization invitation',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations',
    describeRoute({
      operationId: 'listOrganizations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema))),
            },
          },
          description: 'List of organizations',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List organizations',
      tags: ['organizations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    describeRoute({
      operationId: 'createOrganization',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization created successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create organization',
      tags: ['organizations'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateOrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/default-region',
    describeRoute({
      operationId: 'setOrganizationDefaultRegion',
      responses: { '204': { description: 'Default region set successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Set default region for organization',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationDefaultRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    describeRoute({
      operationId: 'getOrganization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrganizationSchema)) },
          },
          description: 'Organization details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization by ID',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    describeRoute({
      operationId: 'deleteOrganization',
      responses: { '204': { description: 'Organization deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete organization',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    describeRoute({
      operationId: 'getOrganizationUsageOverview',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationUsageOverviewSchema)),
            },
          },
          description: 'Current usage overview',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization current usage overview',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    describeRoute({
      operationId: 'updateOrganizationQuota',
      responses: { '204': { description: 'Organization quota updated successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization quota',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    describeRoute({
      operationId: 'updateOrganizationRegionQuota',
      responses: { '204': { description: 'Region quota updated successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization region quota',
      tags: ['organizations'],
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
  .post(
    '/organizations/:organizationId/leave',
    describeRoute({
      operationId: 'leaveOrganization',
      responses: { '204': { description: 'Organization left successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Leave organization',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    describeRoute({
      operationId: 'suspendOrganization',
      responses: { '204': { description: 'Organization suspended successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Suspend organization',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OrganizationSuspensionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    describeRoute({
      operationId: 'unsuspendOrganization',
      responses: { '204': { description: 'Organization unsuspended successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Unsuspend organization',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    describeRoute({
      operationId: 'getOrganizationOtelConfigBySandboxAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OtelConfigSchema)) },
          },
          description: 'OTEL Config',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization OTEL config by sandbox auth token',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    describeRoute({
      operationId: 'getOrganizationOtelConfig',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OtelConfigSchema)) },
          },
          description: 'OTEL Config',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get organization OTEL config by organization ID',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    describeRoute({
      operationId: 'updateOrganizationOtelConfig',
      responses: { '204': { description: 'OpenTelemetry configuration updated successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization OpenTelemetry configuration',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OtelConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    describeRoute({
      operationId: 'deleteOrganizationOtelConfig',
      responses: { '204': { description: 'OpenTelemetry configuration deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete organization OpenTelemetry configuration',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    describeRoute({
      operationId: 'updateSandboxDefaultLimitedNetworkEgress',
      responses: {
        '204': { description: 'Sandbox default limited network egress updated successfully' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update sandbox default limited network egress',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    describeRoute({
      operationId: 'updateExperimentalConfig',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update experimental configuration',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          jsonSchemaExamples: [
            { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    describeRoute({
      operationId: 'listOrganizationRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationRoleSchema))),
            },
          },
          description: 'List of organization roles',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List organization roles',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    describeRoute({
      operationId: 'createOrganizationRole',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationRoleSchema)),
            },
          },
          description: 'Organization role created successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create organization role',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateOrganizationRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    describeRoute({
      operationId: 'updateOrganizationRole',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationRoleSchema)),
            },
          },
          description: 'Role updated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization role',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    describeRoute({
      operationId: 'deleteOrganizationRole',
      responses: { '204': { description: 'Organization role deleted successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete organization role',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    describeRoute({
      operationId: 'listOrganizationMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(OrganizationUserSchema))),
            },
          },
          description: 'List of organization members',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List organization members',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    describeRoute({
      operationId: 'updateAccessForOrganizationMember',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationUserSchema)),
            },
          },
          description: 'Access updated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update access for organization member',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationMemberAccessSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    describeRoute({
      operationId: 'deleteOrganizationMember',
      responses: { '204': { description: 'User removed from organization successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete organization member',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    describeRoute({
      operationId: 'listOrganizationInvitations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)),
              ),
            },
          },
          description: 'List of pending organization invitations',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List pending organization invitations',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    describeRoute({
      operationId: 'createOrganizationInvitation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitationSchema)),
            },
          },
          description: 'Organization invitation created successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create organization invitation',
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CreateOrganizationInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    describeRoute({
      operationId: 'updateOrganizationInvitation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganizationInvitationSchema)),
            },
          },
          description: 'Organization invitation updated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Update organization invitation',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOrganizationInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    describeRoute({
      operationId: 'cancelOrganizationInvitation',
      responses: { '204': { description: 'Organization invitation cancelled successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Cancel organization invitation',
      tags: ['organizations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
