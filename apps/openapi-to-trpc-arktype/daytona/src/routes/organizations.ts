import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOrganizationSchema,
  GpuTypeSchema,
  OrganizationInvitationSchema,
  OrganizationRoleSchema,
  OrganizationSchema,
  OrganizationUsageOverviewSchema,
  OrganizationUserSchema,
  OtelConfigSchema,
  SandboxClassSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsInvitations: t.procedure
    .output(type(OrganizationInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsInvitationsCount: t.procedure.output(type('number')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizationsInvitationsInvitationIdAccept: t.procedure
    .input(type({ invitationId: 'string' }))
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsInvitationsInvitationIdDecline: t.procedure
    .input(type({ invitationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizations: t.procedure.output(type(OrganizationSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOrganizations: t.procedure
    .input(CreateOrganizationSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdDefaultRegion: t.procedure
    .input(
      type({
        organizationId: 'string',
        defaultRegionId: type('string').describe(
          'The ID of the default region for the organization',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationId: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsage: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OrganizationUsageOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuota: t.procedure
    .input(
      type({
        organizationId: 'string',
        maxCpuPerSandbox: 'number | null',
        maxMemoryPerSandbox: 'number | null',
        maxDiskPerSandbox: 'number | null',
        snapshotQuota: 'number | null',
        maxSnapshotSize: 'number | null',
        volumeQuota: 'number | null',
        authenticatedRateLimit: 'number | null',
        sandboxCreateRateLimit: 'number | null',
        sandboxLifecycleRateLimit: 'number | null',
        authenticatedRateLimitTtlSeconds: 'number | null',
        sandboxCreateRateLimitTtlSeconds: 'number | null',
        sandboxLifecycleRateLimitTtlSeconds: 'number | null',
        snapshotDeactivationTimeoutMinutes: type('number | null').describe(
          'Time in minutes before an unused snapshot is deactivated',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationsOrganizationIdQuotaRegionId: t.procedure
    .input(
      type({
        organizationId: 'string',
        regionId: 'string',
        'sandboxClass?': SandboxClassSchema,
        totalCpuQuota: 'number | null',
        totalMemoryQuota: 'number | null',
        totalDiskQuota: 'number | null',
        totalGpuQuota: 'number | null',
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': 'number | null',
        'maxMemoryPerSandbox?': 'number | null',
        'maxDiskPerSandbox?': 'number | null',
        'maxDiskPerNonEphemeralSandbox?': 'number | null',
        'maxCpuPerGpuSandbox?': 'number | null',
        'maxMemoryPerGpuSandbox?': 'number | null',
        'maxDiskPerGpuSandbox?': 'number | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdLeave: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSuspend: t.procedure
    .input(
      type({
        organizationId: 'string',
        reason: type('string').describe('Suspension reason'),
        until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Suspension until'),
        'suspensionCleanupGracePeriodHours?': type('number >= 0').describe(
          'Suspension cleanup grace period hours',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUnsuspend: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOtelConfigBySandboxAuthTokenAuthToken: t.procedure
    .input(type({ authToken: 'string' }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(OtelConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(
      type({
        organizationId: 'string',
        endpoint: type('string').describe('Endpoint'),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe('Headers'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdOtelConfig: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgress: t.procedure
    .input(
      type({
        organizationId: 'string',
        sandboxDefaultLimitedNetworkEgress: type('boolean').describe(
          'Sandbox default limited network egress',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdExperimentalConfig: t.procedure
    .input(type({ organizationId: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdRoles: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(type(OrganizationRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdRoles: t.procedure
    .input(
      type({
        organizationId: 'string',
        name: type('string').describe('The name of the role'),
        description: type('string').describe('The description of the role'),
        permissions: type(
          "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
        )
          .array()
          .describe('The list of permissions assigned to the role'),
      }),
    )
    .output(OrganizationRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(
      type({
        organizationId: 'string',
        roleId: 'string',
        name: type('string').describe('The name of the role'),
        description: type('string').describe('The description of the role'),
        permissions: type(
          "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
        )
          .array()
          .describe('The list of permissions assigned to the role'),
      }),
    )
    .output(OrganizationRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdRolesRoleId: t.procedure
    .input(type({ organizationId: 'string', roleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdUsers: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(type(OrganizationUserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdUsersUserIdAccess: t.procedure
    .input(
      type({
        organizationId: 'string',
        userId: 'string',
        role: type("'owner' | 'member'").describe('Organization member role'),
        assignedRoleIds: type('string[]').describe('Array of assigned role IDs'),
      }),
    )
    .output(OrganizationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrganizationIdUsersUserId: t.procedure
    .input(type({ organizationId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrganizationIdInvitations: t.procedure
    .input(type({ organizationId: 'string' }))
    .output(type(OrganizationInvitationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitations: t.procedure
    .input(
      type({
        organizationId: 'string',
        email: type('string').describe('Email address of the invitee'),
        role: type("'owner' | 'member'").describe('Organization member role for the invitee'),
        assignedRoleIds: type('string[]').describe('Array of assigned role IDs for the invitee'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the invitation'),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationsOrganizationIdInvitationsInvitationId: t.procedure
    .input(
      type({
        organizationId: 'string',
        invitationId: 'string',
        role: type("'owner' | 'member'").describe('Organization member role'),
        assignedRoleIds: type('string[]').describe('Array of role IDs'),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Expiration date of the invitation'),
      }),
    )
    .output(OrganizationInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrganizationIdInvitationsInvitationIdCancel: t.procedure
    .input(type({ organizationId: 'string', invitationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
