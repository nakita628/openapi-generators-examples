import { type } from 'arktype'

export const AnnouncementSchema = type({
  text: type('string').describe('The announcement text'),
  'learnMoreUrl?': type('string').describe('URL to learn more about the announcement'),
})

export type AnnouncementSchema = typeof AnnouncementSchema.infer

export const PosthogConfigSchema = type({
  apiKey: type('string').describe('PostHog API key'),
  host: type('string').describe('PostHog host URL'),
})

export type PosthogConfigSchema = typeof PosthogConfigSchema.infer

export const OidcConfigSchema = type({
  issuer: type('string').describe('OIDC issuer'),
  clientId: type('string').describe('OIDC client ID'),
  audience: type('string').describe('OIDC audience'),
})

export type OidcConfigSchema = typeof OidcConfigSchema.infer

export const RateLimitEntrySchema = type({
  'ttl?': type('number').describe('Rate limit TTL in seconds'),
  'limit?': type('number').describe('Rate limit max requests'),
})

export type RateLimitEntrySchema = typeof RateLimitEntrySchema.infer

export const RateLimitConfigSchema = type({
  'failedAuth?': RateLimitEntrySchema.describe('Failed authentication rate limit'),
  'authenticated?': RateLimitEntrySchema.describe('Authenticated rate limit'),
  'sandboxCreate?': RateLimitEntrySchema.describe('Sandbox create rate limit'),
  'sandboxLifecycle?': RateLimitEntrySchema.describe('Sandbox lifecycle rate limit'),
})

export type RateLimitConfigSchema = typeof RateLimitConfigSchema.infer

export const DaytonaConfigurationSchema = type({
  version: type('string').describe('Daytona version'),
  'posthog?': PosthogConfigSchema.describe('PostHog configuration'),
  oidc: OidcConfigSchema.describe('OIDC configuration'),
  linkedAccountsEnabled: type('boolean').describe('Whether linked accounts are enabled'),
  announcements: type({ '[string]': AnnouncementSchema }).describe('System announcements'),
  'pylonAppId?': type('string').describe('Pylon application ID'),
  proxyTemplateUrl: type('string').describe('Proxy template URL'),
  proxyToolboxUrl: type('string').describe('Toolbox template URL'),
  defaultSnapshot: type('string').describe('Default snapshot for sandboxes'),
  dashboardUrl: type('string').describe('Dashboard URL'),
  maxAutoArchiveInterval: type('number').describe('Maximum auto-archive interval in minutes'),
  maintananceMode: type('boolean').describe('Whether maintenance mode is enabled'),
  environment: type('string').describe('Current environment'),
  'billingApiUrl?': type('string').describe('Billing API URL'),
  'analyticsApiUrl?': type('string').describe('Analytics API URL'),
  'sshGatewayCommand?': type('string').describe('SSH Gateway command'),
  'sshGatewayPublicKey?': type('string').describe('Base64 encoded SSH Gateway public key'),
  'rateLimit?': RateLimitConfigSchema.describe('Rate limit configuration'),
})

export type DaytonaConfigurationSchema = typeof DaytonaConfigurationSchema.infer

export const CreateApiKeySchema = type({
  name: type('string').describe('The name of the API key'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of organization resource permissions explicitly assigned to the API key'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the API key expires'),
})

export type CreateApiKeySchema = typeof CreateApiKeySchema.infer

export const ApiKeyResponseSchema = type({
  name: type('string').describe('The name of the API key'),
  value: type('string').describe('The API key value'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the API key was created'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of organization resource permissions assigned to the API key'),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the API key expires'),
})

export type ApiKeyResponseSchema = typeof ApiKeyResponseSchema.infer

export const ApiKeyListSchema = type({
  name: type('string').describe('The name of the API key'),
  value: type('string').describe('The masked API key value'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the API key was created'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of organization resource permissions assigned to the API key'),
  lastUsedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the API key was last used'),
  expiresAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the API key expires'),
  userId: type('string').describe('The user ID of the user who created the API key'),
})

export type ApiKeyListSchema = typeof ApiKeyListSchema.infer

export const OrganizationRoleSchema = type({
  id: type('string').describe('Role ID'),
  name: type('string').describe('Role name'),
  description: type('string').describe('Role description'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('Roles assigned to the user'),
  isGlobal: type('boolean').describe('Global role flag'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
})

export type OrganizationRoleSchema = typeof OrganizationRoleSchema.infer

export const OrganizationInvitationSchema = type({
  id: type('string').describe('Invitation ID'),
  email: type('string').describe('Email address of the invitee'),
  invitedBy: type('string').describe('Email address of the inviter'),
  organizationId: type('string').describe('Organization ID'),
  organizationName: type('string').describe('Organization name'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the invitation'),
  status: type("'pending' | 'accepted' | 'declined' | 'cancelled'").describe('Invitation status'),
  role: type("'owner' | 'member'").describe('Member role'),
  assignedRoles: type(OrganizationRoleSchema).array().describe('Assigned roles'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
})

export type OrganizationInvitationSchema = typeof OrganizationInvitationSchema.infer

export const CreateOrganizationSchema = type({
  name: type('string').describe('The name of organization'),
  defaultRegionId: type('string').describe('The ID of the default region for the organization'),
})

export type CreateOrganizationSchema = typeof CreateOrganizationSchema.infer

export const OtelConfigSchema = type({
  endpoint: type('string').describe('Endpoint'),
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Headers'),
})

export type OtelConfigSchema = typeof OtelConfigSchema.infer

export const OrganizationSchema = type({
  id: type('string').describe('Organization ID'),
  name: type('string').describe('Organization name'),
  createdBy: type('string').describe('User ID of the organization creator'),
  personal: type('boolean').describe('Personal organization flag'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
  suspended: type('boolean').describe('Suspended flag'),
  suspendedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Suspended at'),
  suspensionReason: type('string').describe('Suspended reason'),
  suspendedUntil: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Suspended until'),
  suspensionCleanupGracePeriodHours: type('number').describe(
    'Suspension cleanup grace period hours',
  ),
  maxCpuPerSandbox: type('number').describe('Max CPU per sandbox'),
  maxMemoryPerSandbox: type('number').describe('Max memory per sandbox'),
  maxDiskPerSandbox: type('number').describe('Max disk per sandbox'),
  snapshotDeactivationTimeoutMinutes: type('number').describe(
    'Time in minutes before an unused snapshot is deactivated',
  ),
  sandboxLimitedNetworkEgress: type('boolean').describe('Sandbox default network block all'),
  'defaultRegionId?': type('string').describe('Default region ID'),
  authenticatedRateLimit: type('number | null').describe('Authenticated rate limit per minute'),
  sandboxCreateRateLimit: type('number | null').describe('Sandbox create rate limit per minute'),
  sandboxLifecycleRateLimit: type('number | null').describe(
    'Sandbox lifecycle rate limit per minute',
  ),
  experimentalConfig: type({}).describe('Experimental configuration'),
  otelConfig: type(OtelConfigSchema).or('null').describe('OpenTelemetry collection configuration'),
  authenticatedRateLimitTtlSeconds: type('number | null').describe(
    'Authenticated rate limit TTL in seconds',
  ),
  sandboxCreateRateLimitTtlSeconds: type('number | null').describe(
    'Sandbox create rate limit TTL in seconds',
  ),
  sandboxLifecycleRateLimitTtlSeconds: type('number | null').describe(
    'Sandbox lifecycle rate limit TTL in seconds',
  ),
})

export type OrganizationSchema = typeof OrganizationSchema.infer

export const UpdateOrganizationDefaultRegionSchema = type({
  defaultRegionId: type('string').describe('The ID of the default region for the organization'),
})

export type UpdateOrganizationDefaultRegionSchema =
  typeof UpdateOrganizationDefaultRegionSchema.infer

export const SandboxClassSchema = type("'linux-vm' | 'container' | 'android' | 'windows'")

export type SandboxClassSchema = typeof SandboxClassSchema.infer

export const GpuTypeSchema = type("'H100' | 'RTX-PRO-6000'")

export type GpuTypeSchema = typeof GpuTypeSchema.infer

export const RegionUsageOverviewSchema = type({
  regionId: 'string',
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: 'number',
  currentCpuUsage: 'number',
  totalMemoryQuota: 'number',
  currentMemoryUsage: 'number',
  totalDiskQuota: 'number',
  currentDiskUsage: 'number',
  totalGpuQuota: 'number',
  currentGpuUsage: 'number',
  'allowedGpuTypes?': type(GpuTypeSchema).array(),
  maxCpuPerSandbox: 'number | null',
  maxMemoryPerSandbox: 'number | null',
  maxDiskPerSandbox: 'number | null',
  maxDiskPerNonEphemeralSandbox: 'number | null',
  maxCpuPerGpuSandbox: 'number | null',
  maxMemoryPerGpuSandbox: 'number | null',
  maxDiskPerGpuSandbox: 'number | null',
})

export type RegionUsageOverviewSchema = typeof RegionUsageOverviewSchema.infer

export const OrganizationUsageOverviewSchema = type({
  regionUsage: type(RegionUsageOverviewSchema).array(),
  totalSnapshotQuota: 'number',
  currentSnapshotUsage: 'number',
  totalVolumeQuota: 'number',
  currentVolumeUsage: 'number',
})

export type OrganizationUsageOverviewSchema = typeof OrganizationUsageOverviewSchema.infer

export const UpdateOrganizationQuotaSchema = type({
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
})

export type UpdateOrganizationQuotaSchema = typeof UpdateOrganizationQuotaSchema.infer

export const UpdateOrganizationRegionQuotaSchema = type({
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
})

export type UpdateOrganizationRegionQuotaSchema = typeof UpdateOrganizationRegionQuotaSchema.infer

export const OrganizationSuspensionSchema = type({
  reason: type('string').describe('Suspension reason'),
  until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Suspension until'),
  'suspensionCleanupGracePeriodHours?': type('number >= 0').describe(
    'Suspension cleanup grace period hours',
  ),
})

export type OrganizationSuspensionSchema = typeof OrganizationSuspensionSchema.infer

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = type({
  sandboxDefaultLimitedNetworkEgress: type('boolean').describe(
    'Sandbox default limited network egress',
  ),
})

export type OrganizationSandboxDefaultLimitedNetworkEgressSchema =
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema.infer

export const CreateOrganizationRoleSchema = type({
  name: type('string').describe('The name of the role'),
  description: type('string').describe('The description of the role'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of permissions assigned to the role'),
})

export type CreateOrganizationRoleSchema = typeof CreateOrganizationRoleSchema.infer

export const UpdateOrganizationRoleSchema = type({
  name: type('string').describe('The name of the role'),
  description: type('string').describe('The description of the role'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of permissions assigned to the role'),
})

export type UpdateOrganizationRoleSchema = typeof UpdateOrganizationRoleSchema.infer

export const OrganizationUserSchema = type({
  userId: type('string').describe('User ID'),
  organizationId: type('string').describe('Organization ID'),
  name: type('string').describe('User name'),
  email: type('string').describe('User email'),
  role: type("'owner' | 'member'").describe('Member role'),
  assignedRoles: type(OrganizationRoleSchema).array().describe('Roles assigned to the user'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
})

export type OrganizationUserSchema = typeof OrganizationUserSchema.infer

export const UpdateOrganizationMemberAccessSchema = type({
  role: type("'owner' | 'member'").describe('Organization member role'),
  assignedRoleIds: type('string[]').describe('Array of assigned role IDs'),
})

export type UpdateOrganizationMemberAccessSchema = typeof UpdateOrganizationMemberAccessSchema.infer

export const CreateOrganizationInvitationSchema = type({
  email: type('string').describe('Email address of the invitee'),
  role: type("'owner' | 'member'").describe('Organization member role for the invitee'),
  assignedRoleIds: type('string[]').describe('Array of assigned role IDs for the invitee'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the invitation'),
})

export type CreateOrganizationInvitationSchema = typeof CreateOrganizationInvitationSchema.infer

export const UpdateOrganizationInvitationSchema = type({
  role: type("'owner' | 'member'").describe('Organization member role'),
  assignedRoleIds: type('string[]').describe('Array of role IDs'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the invitation'),
})

export type UpdateOrganizationInvitationSchema = typeof UpdateOrganizationInvitationSchema.infer

export const RegionTypeSchema = type("'shared' | 'dedicated' | 'custom'").describe(
  'The type of the region',
)

export type RegionTypeSchema = typeof RegionTypeSchema.infer

export const RegionSchema = type({
  id: type('string').describe('Region ID'),
  name: type('string').describe('Region name'),
  'organizationId?': type('string | null').describe('Organization ID'),
  regionType: RegionTypeSchema.describe('The type of the region'),
  createdAt: type('string').describe('Creation timestamp'),
  updatedAt: type('string').describe('Last update timestamp'),
  'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
  'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
  'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
})

export type RegionSchema = typeof RegionSchema.infer

export const CreateRegionSchema = type({
  name: type('string').describe('Region name'),
  'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
  'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
  'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
})

export type CreateRegionSchema = typeof CreateRegionSchema.infer

export const CreateRegionResponseSchema = type({
  id: type('string').describe('ID of the created region'),
  'proxyApiKey?': type('string | null').describe('Proxy API key for the region'),
  'sshGatewayApiKey?': type('string | null').describe('SSH Gateway API key for the region'),
  'snapshotManagerUsername?': type('string | null').describe(
    'Snapshot Manager username for the region',
  ),
  'snapshotManagerPassword?': type('string | null').describe(
    'Snapshot Manager password for the region',
  ),
})

export type CreateRegionResponseSchema = typeof CreateRegionResponseSchema.infer

export const RegenerateApiKeyResponseSchema = type({
  apiKey: type('string').describe('The newly generated API key'),
})

export type RegenerateApiKeyResponseSchema = typeof RegenerateApiKeyResponseSchema.infer

export const UpdateRegionSchema = type({
  'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
  'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
  'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
})

export type UpdateRegionSchema = typeof UpdateRegionSchema.infer

export const SnapshotManagerCredentialsSchema = type({
  username: type('string').describe('Snapshot Manager username for the region'),
  password: type('string').describe('Snapshot Manager password for the region'),
})

export type SnapshotManagerCredentialsSchema = typeof SnapshotManagerCredentialsSchema.infer

export const UserPublicKeySchema = type({
  key: type('string').describe('Public key'),
  name: type('string').describe('Key name'),
})

export type UserPublicKeySchema = typeof UserPublicKeySchema.infer

export const UserSchema = type({
  id: type('string').describe('User ID'),
  name: type('string').describe('User name'),
  email: type('string').describe('User email'),
  publicKeys: type(UserPublicKeySchema).array().describe('User public keys'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
})

export type UserSchema = typeof UserSchema.infer

export const AccountProviderSchema = type({ name: 'string', displayName: 'string' })

export type AccountProviderSchema = typeof AccountProviderSchema.infer

export const CreateLinkedAccountSchema = type({
  provider: type('string').describe('The authentication provider of the secondary account'),
  userId: type('string').describe('The user ID of the secondary account'),
})

export type CreateLinkedAccountSchema = typeof CreateLinkedAccountSchema.infer

export const SandboxStateSchema = type.enumerated(
  'creating',
  'restoring',
  'destroyed',
  'destroying',
  'started',
  'stopped',
  'starting',
  'stopping',
  'error',
  'build_failed',
  'pending_build',
  'building_snapshot',
  'unknown',
  'pulling_snapshot',
  'archived',
  'archiving',
  'resizing',
  'snapshotting',
  'forking',
  'pausing',
  'paused',
  'resuming',
)

export type SandboxStateSchema = typeof SandboxStateSchema.infer

export const SandboxListSortFieldSchema = type(
  "'name' | 'cpu' | 'memoryGib' | 'diskGib' | 'lastActivityAt' | 'createdAt'",
)

export type SandboxListSortFieldSchema = typeof SandboxListSortFieldSchema.infer

export const SandboxListSortDirectionSchema = type("'asc' | 'desc'")

export type SandboxListSortDirectionSchema = typeof SandboxListSortDirectionSchema.infer

export const SandboxDesiredStateSchema = type(
  "'destroyed' | 'started' | 'stopped' | 'resized' | 'archived' | 'paused'",
).describe('The desired state of the sandbox')

export type SandboxDesiredStateSchema = typeof SandboxDesiredStateSchema.infer

export const SandboxListItemSchema = type({
  id: type('string').describe('The ID of the sandbox'),
  organizationId: type('string').describe('The organization ID of the sandbox'),
  name: type('string').describe('The name of the sandbox'),
  target: type('string').describe('The target environment for the sandbox'),
  'runnerId?': type('string').describe('The runner ID of the sandbox'),
  'sandboxClass?': SandboxClassSchema.describe('The class of the sandbox'),
  'state?': SandboxStateSchema.describe('The state of the sandbox'),
  'desiredState?': SandboxDesiredStateSchema.describe('The desired state of the sandbox'),
  'snapshot?': type('string').describe('The snapshot used for the sandbox'),
  user: type('string').describe('The user associated with the project'),
  'errorReason?': type('string').describe('The error reason of the sandbox'),
  'recoverable?': type('boolean').describe('Whether the sandbox error is recoverable.'),
  public: type('boolean').describe('Whether the sandbox http preview is public'),
  cpu: type('number').describe('The CPU quota for the sandbox'),
  gpu: type('number').describe('The GPU quota for the sandbox'),
  'gpuType?': GpuTypeSchema.describe('The GPU type assigned to the sandbox'),
  memory: type('number').describe('The memory quota for the sandbox'),
  disk: type('number').describe('The disk quota for the sandbox'),
  labels: type({ '[string]': 'string' }).describe('Labels for the sandbox'),
  'backupState?': type("'None' | 'Pending' | 'InProgress' | 'Completed' | 'Error'").describe(
    'The state of the backup',
  ),
  'autoStopInterval?': type('number').describe('Auto-stop interval in minutes (0 means disabled)'),
  'autoArchiveInterval?': type('number').describe('Auto-archive interval in minutes'),
  'autoDeleteInterval?': type('number').describe(
    'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
  ),
  'createdAt?': type('string').describe('The creation timestamp of the sandbox'),
  'updatedAt?': type('string').describe('The last update timestamp of the sandbox'),
  'lastActivityAt?': type('string').describe('The last activity timestamp of the sandbox'),
  'daemonVersion?': type('string').describe('The version of the daemon running in the sandbox'),
  toolboxProxyUrl: type('string').describe('The toolbox proxy URL for the sandbox'),
})

export type SandboxListItemSchema = typeof SandboxListItemSchema.infer

export const ListSandboxesResponseSchema = type({
  items: type(SandboxListItemSchema).array().describe('List of results for the current page'),
  nextCursor: type('string | null').describe('Cursor for the next page of results'),
})

export type ListSandboxesResponseSchema = typeof ListSandboxesResponseSchema.infer

export const SandboxVolumeSchema = type({
  volumeId: type('string').describe(
    'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
  ),
  mountPath: type('string').describe('The mount path for the volume'),
  'subpath?': type('string').describe(
    'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
  ),
})

export type SandboxVolumeSchema = typeof SandboxVolumeSchema.infer

export const BuildInfoSchema = type({
  'dockerfileContent?': type('string').describe('The Dockerfile content used for the build'),
  'contextHashes?': type('string[]').describe('The context hashes used for the build'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update timestamp'),
  snapshotRef: type('string').describe('The snapshot reference'),
})

export type BuildInfoSchema = typeof BuildInfoSchema.infer

export const SandboxSchema = type({
  id: type('string').describe('The ID of the sandbox'),
  organizationId: type('string').describe('The organization ID of the sandbox'),
  name: type('string').describe('The name of the sandbox'),
  'snapshot?': type('string').describe('The snapshot used for the sandbox'),
  user: type('string').describe('The user associated with the project'),
  env: type({ '[string]': 'string' }).describe('Environment variables for the sandbox'),
  labels: type({ '[string]': 'string' }).describe('Labels for the sandbox'),
  public: type('boolean').describe('Whether the sandbox http preview is public'),
  networkBlockAll: type('boolean').describe('Whether to block all network access for the sandbox'),
  'networkAllowList?': type('string').describe(
    'Comma-separated list of allowed CIDR network addresses for the sandbox',
  ),
  'domainAllowList?': type('string').describe(
    'Comma-separated list of allowed domains for the sandbox',
  ),
  target: type('string').describe('The target environment for the sandbox'),
  cpu: type('number').describe('The CPU quota for the sandbox'),
  gpu: type('number').describe('The GPU quota for the sandbox'),
  'gpuType?': GpuTypeSchema.describe('The GPU type assigned to the sandbox'),
  memory: type('number').describe('The memory quota for the sandbox'),
  disk: type('number').describe('The disk quota for the sandbox'),
  'state?': SandboxStateSchema.describe('The state of the sandbox'),
  'desiredState?': SandboxDesiredStateSchema.describe('The desired state of the sandbox'),
  'errorReason?': type('string').describe('The error reason of the sandbox'),
  'recoverable?': type('boolean').describe('Whether the sandbox error is recoverable.'),
  'backupState?': type("'None' | 'Pending' | 'InProgress' | 'Completed' | 'Error'").describe(
    'The state of the backup',
  ),
  'backupCreatedAt?': type('string').describe('The creation timestamp of the last backup'),
  'autoStopInterval?': type('number').describe('Auto-stop interval in minutes (0 means disabled)'),
  'autoArchiveInterval?': type('number').describe('Auto-archive interval in minutes'),
  'autoDeleteInterval?': type('number').describe(
    'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
  ),
  'volumes?': type(SandboxVolumeSchema)
    .array()
    .describe('Array of volumes attached to the sandbox'),
  'buildInfo?': BuildInfoSchema.describe('Build information for the sandbox'),
  'createdAt?': type('string').describe('The creation timestamp of the sandbox'),
  'updatedAt?': type('string').describe('The last update timestamp of the sandbox'),
  'lastActivityAt?': type('string').describe('The last activity timestamp of the sandbox'),
  'sandboxClass?': type("'linux-vm' | 'container' | 'android' | 'windows'").describe(
    'The class of the sandbox',
  ),
  'daemonVersion?': type('string').describe('The version of the daemon running in the sandbox'),
  'runnerId?': type('string').describe('The runner ID of the sandbox'),
  'linkedSandboxId?': type('string').describe(
    'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
  ),
  toolboxProxyUrl: type('string').describe('The toolbox proxy URL for the sandbox'),
})

export type SandboxSchema = typeof SandboxSchema.infer

export const PaginatedSandboxesDeprecatedSchema = type({
  items: type(SandboxSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
})

export type PaginatedSandboxesDeprecatedSchema = typeof PaginatedSandboxesDeprecatedSchema.infer

export const CreateBuildInfoSchema = type({
  dockerfileContent: type('string').describe('The Dockerfile content used for the build'),
  'contextHashes?': type('string[]').describe('The context hashes used for the build'),
})

export type CreateBuildInfoSchema = typeof CreateBuildInfoSchema.infer

export const CreateSandboxSchema = type({
  'name?': type('string').describe(
    'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
  ),
  'snapshot?': type('string').describe('The ID or name of the snapshot used for the sandbox'),
  'user?': type('string').describe('The user associated with the project'),
  'env?': type({ '[string]': 'string' }).describe('Environment variables for the sandbox'),
  'labels?': type({ '[string]': 'string' }).describe('Labels for the sandbox'),
  'public?': type('boolean').describe('Whether the sandbox http preview is publicly accessible'),
  'networkBlockAll?': type('boolean').describe(
    'Whether to block all network access for the sandbox',
  ),
  'networkAllowList?': type('string').describe(
    'Comma-separated list of allowed CIDR network addresses for the sandbox',
  ),
  'domainAllowList?': type('string').describe(
    'Comma-separated list of allowed domains for the sandbox',
  ),
  'target?': type('string').describe('The target (region) where the sandbox will be created'),
  'cpu?': type('number.integer').describe('CPU cores allocated to the sandbox'),
  'gpu?': type('number.integer').describe('GPU units allocated to the sandbox'),
  'gpuType?': type(GpuTypeSchema)
    .array()
    .describe(
      'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
    ),
  'memory?': type('number.integer').describe('Memory allocated to the sandbox in GB'),
  'disk?': type('number.integer').describe('Disk space allocated to the sandbox in GB'),
  'autoStopInterval?': type('number.integer').describe(
    'Auto-stop interval in minutes (0 means disabled)',
  ),
  'autoArchiveInterval?': type('number.integer').describe(
    'Auto-archive interval in minutes (0 means the maximum interval will be used)',
  ),
  'autoDeleteInterval?': type('number.integer').describe(
    'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
  ),
  'volumes?': type(SandboxVolumeSchema)
    .array()
    .describe('Array of volumes to attach to the sandbox'),
  'buildInfo?': CreateBuildInfoSchema.describe('Build information for the sandbox'),
  'linkedSandbox?': type('string').describe(
    'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
  ),
})

export type CreateSandboxSchema = typeof CreateSandboxSchema.infer

export const ResizeSandboxSchema = type({
  'cpu?': type('number.integer >= 1').describe('CPU cores to allocate to the sandbox (minimum: 1)'),
  'memory?': type('number.integer >= 1').describe(
    'Memory in GB to allocate to the sandbox (minimum: 1)',
  ),
  'disk?': type('number.integer >= 1').describe(
    'Disk space in GB to allocate to the sandbox (can only be increased)',
  ),
})

export type ResizeSandboxSchema = typeof ResizeSandboxSchema.infer

export const SandboxLabelsSchema = type({
  labels: type({ '[string]': 'string' }).describe('Key-value pairs of labels'),
})

export type SandboxLabelsSchema = typeof SandboxLabelsSchema.infer

export const UpdateSandboxStateDtoSchema = type({
  state: type
    .enumerated(
      'creating',
      'restoring',
      'destroyed',
      'destroying',
      'started',
      'stopped',
      'starting',
      'stopping',
      'error',
      'build_failed',
      'pending_build',
      'building_snapshot',
      'unknown',
      'pulling_snapshot',
      'archived',
      'archiving',
      'resizing',
      'snapshotting',
      'forking',
      'pausing',
      'paused',
      'resuming',
    )
    .describe('The new state for the sandbox'),
  'errorReason?': type('string').describe('Optional error message when reporting an error state'),
  'recoverable?': type('boolean').describe('Whether the sandbox is recoverable'),
})

export type UpdateSandboxStateDtoSchema = typeof UpdateSandboxStateDtoSchema.infer

export const CreateSandboxSnapshotSchema = type({
  name: type('string').describe('Name for the new snapshot'),
  'includeMemory?': type('boolean').describe(
    "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
  ),
})

export type CreateSandboxSnapshotSchema = typeof CreateSandboxSnapshotSchema.infer

export const ForkSandboxSchema = type({
  'name?': type('string').describe(
    'The name for the forked sandbox. If not provided, a unique name will be generated.',
  ),
})

export type ForkSandboxSchema = typeof ForkSandboxSchema.infer

export const UpdateSandboxNetworkSettingsSchema = type({
  'networkBlockAll?': type('boolean').describe(
    'Whether to block all network access for the sandbox',
  ),
  'networkAllowList?': type('string').describe(
    'Comma-separated list of allowed CIDR network addresses for the sandbox',
  ),
  'domainAllowList?': type('string').describe(
    'Comma-separated list of allowed domains for the sandbox',
  ),
})

export type UpdateSandboxNetworkSettingsSchema = typeof UpdateSandboxNetworkSettingsSchema.infer

export const PortPreviewUrlSchema = type({
  sandboxId: type('string').describe('ID of the sandbox'),
  url: type('string').describe('Preview url'),
  token: type('string').describe('Access token'),
})

export type PortPreviewUrlSchema = typeof PortPreviewUrlSchema.infer

export const SignedPortPreviewUrlSchema = type({
  sandboxId: type('string').describe('ID of the sandbox'),
  port: type('number.integer').describe('Port number of the signed preview URL'),
  token: type('string').describe('Token of the signed preview URL'),
  url: type('string').describe('Signed preview url'),
})

export type SignedPortPreviewUrlSchema = typeof SignedPortPreviewUrlSchema.infer

export const UrlSchema = type({ url: type('string').describe('URL response') })

export type UrlSchema = typeof UrlSchema.infer

export const SshAccessDtoSchema = type({
  id: type('string').describe('Unique identifier for the SSH access'),
  sandboxId: type('string').describe('ID of the sandbox this SSH access is for'),
  token: type('string').describe('SSH access token'),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the SSH access expires'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the SSH access was created'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the SSH access was last updated'),
  sshCommand: type('string').describe('SSH command to connect to the sandbox'),
})

export type SshAccessDtoSchema = typeof SshAccessDtoSchema.infer

export const SshAccessValidationDtoSchema = type({
  valid: type('boolean').describe('Whether the SSH access token is valid'),
  sandboxId: type('string').describe('ID of the sandbox this SSH access is for'),
})

export type SshAccessValidationDtoSchema = typeof SshAccessValidationDtoSchema.infer

export const ToolboxProxyUrlSchema = type({
  url: type('string').describe('The toolbox proxy URL for the sandbox'),
})

export type ToolboxProxyUrlSchema = typeof ToolboxProxyUrlSchema.infer

export const RegionQuotaSchema = type({
  organizationId: 'string',
  regionId: 'string',
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: 'number',
  totalMemoryQuota: 'number',
  totalDiskQuota: 'number',
  totalGpuQuota: 'number',
  'allowedGpuTypes?': type(GpuTypeSchema).array(),
  maxCpuPerSandbox: 'number | null',
  maxMemoryPerSandbox: 'number | null',
  maxDiskPerSandbox: 'number | null',
  maxDiskPerNonEphemeralSandbox: 'number | null',
  maxCpuPerGpuSandbox: 'number | null',
  maxMemoryPerGpuSandbox: 'number | null',
  maxDiskPerGpuSandbox: 'number | null',
})

export type RegionQuotaSchema = typeof RegionQuotaSchema.infer

export const CreateRunnerSchema = type({
  regionId: 'string',
  name: 'string',
  'tags?': type('string[]').describe('Tags to associate with the runner'),
})

export type CreateRunnerSchema = typeof CreateRunnerSchema.infer

export const CreateRunnerResponseSchema = type({
  id: type('string').describe('The ID of the runner'),
  apiKey: type('string').describe('The API key for the runner'),
})

export type CreateRunnerResponseSchema = typeof CreateRunnerResponseSchema.infer

export const RunnerStateSchema = type(
  "'initializing' | 'ready' | 'disabled' | 'decommissioned' | 'unresponsive'",
).describe('The state of the runner')

export type RunnerStateSchema = typeof RunnerStateSchema.infer

export const RunnerClassSchema = type("'container'").describe(
  'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
)

export type RunnerClassSchema = typeof RunnerClassSchema.infer

export const RunnerFullSchema = type({
  id: type('string').describe('The ID of the runner'),
  'domain?': type('string').describe('The domain of the runner'),
  'apiUrl?': type('string').describe('The API URL of the runner'),
  'proxyUrl?': type('string').describe('The proxy URL of the runner'),
  cpu: type('number').describe('The CPU capacity of the runner'),
  memory: type('number').describe('The memory capacity of the runner in GiB'),
  disk: type('number').describe('The disk capacity of the runner in GiB'),
  'gpu?': type('number').describe('The GPU capacity of the runner'),
  'gpuType?': type('string').describe('The type of GPU'),
  'sandboxClass?': SandboxClassSchema.describe('The sandbox class supported by this runner'),
  'currentCpuUsagePercentage?': type('number').describe('Current CPU usage percentage'),
  'currentMemoryUsagePercentage?': type('number').describe('Current RAM usage percentage'),
  'currentDiskUsagePercentage?': type('number').describe('Current disk usage percentage'),
  'currentAllocatedCpu?': type('number').describe('Current allocated CPU'),
  'currentAllocatedMemoryGiB?': type('number').describe('Current allocated memory in GiB'),
  'currentAllocatedDiskGiB?': type('number').describe('Current allocated disk in GiB'),
  'currentSnapshotCount?': type('number').describe('Current snapshot count'),
  'currentStartedSandboxes?': type('number').describe('Current number of started sandboxes'),
  'availabilityScore?': type('number').describe('Runner availability score'),
  region: type('string').describe('The region of the runner'),
  name: type('string').describe('The name of the runner'),
  state: RunnerStateSchema.describe('The state of the runner'),
  'lastChecked?': type('string').describe('The last time the runner was checked'),
  unschedulable: type('boolean').describe('Whether the runner is unschedulable'),
  tags: type('string[]').describe('Tags associated with the runner'),
  createdAt: type('string').describe('The creation timestamp of the runner'),
  updatedAt: type('string').describe('The last update timestamp of the runner'),
  version: type('string').describe('The version of the runner (deprecated in favor of apiVersion)'),
  apiVersion: type('string').describe('The api version of the runner'),
  runnerClass: RunnerClassSchema.describe(
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
  ),
  'appVersion?': type('string').describe('The app version of the runner'),
  apiKey: type('string').describe('The API key for the runner'),
  'regionType?': RegionTypeSchema.describe('The region type of the runner'),
})

export type RunnerFullSchema = typeof RunnerFullSchema.infer

export const RunnerSnapshotDtoSchema = type({
  runnerSnapshotId: type('string').describe('Runner snapshot ID'),
  runnerId: type('string').describe('Runner ID'),
  'runnerDomain?': type('string').describe('Runner domain'),
})

export type RunnerSnapshotDtoSchema = typeof RunnerSnapshotDtoSchema.infer

export const RunnerSchema = type({
  id: type('string').describe('The ID of the runner'),
  'domain?': type('string').describe('The domain of the runner'),
  'apiUrl?': type('string').describe('The API URL of the runner'),
  'proxyUrl?': type('string').describe('The proxy URL of the runner'),
  cpu: type('number').describe('The CPU capacity of the runner'),
  memory: type('number').describe('The memory capacity of the runner in GiB'),
  disk: type('number').describe('The disk capacity of the runner in GiB'),
  'gpu?': type('number').describe('The GPU capacity of the runner'),
  'gpuType?': type('string').describe('The type of GPU'),
  'sandboxClass?': SandboxClassSchema.describe('The sandbox class supported by this runner'),
  'currentCpuUsagePercentage?': type('number').describe('Current CPU usage percentage'),
  'currentMemoryUsagePercentage?': type('number').describe('Current RAM usage percentage'),
  'currentDiskUsagePercentage?': type('number').describe('Current disk usage percentage'),
  'currentAllocatedCpu?': type('number').describe('Current allocated CPU'),
  'currentAllocatedMemoryGiB?': type('number').describe('Current allocated memory in GiB'),
  'currentAllocatedDiskGiB?': type('number').describe('Current allocated disk in GiB'),
  'currentSnapshotCount?': type('number').describe('Current snapshot count'),
  'currentStartedSandboxes?': type('number').describe('Current number of started sandboxes'),
  'availabilityScore?': type('number').describe('Runner availability score'),
  region: type('string').describe('The region of the runner'),
  name: type('string').describe('The name of the runner'),
  state: RunnerStateSchema.describe('The state of the runner'),
  'lastChecked?': type('string').describe('The last time the runner was checked'),
  unschedulable: type('boolean').describe('Whether the runner is unschedulable'),
  tags: type('string[]').describe('Tags associated with the runner'),
  createdAt: type('string').describe('The creation timestamp of the runner'),
  updatedAt: type('string').describe('The last update timestamp of the runner'),
  version: type('string').describe('The version of the runner (deprecated in favor of apiVersion)'),
  apiVersion: type('string').describe('The api version of the runner'),
  runnerClass: RunnerClassSchema.describe(
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
  ),
  'appVersion?': type('string').describe('The app version of the runner'),
})

export type RunnerSchema = typeof RunnerSchema.infer

export const RunnerHealthMetricsSchema = type({
  currentCpuLoadAverage: type('number').describe('Current CPU load average'),
  currentCpuUsagePercentage: type('number').describe('Current CPU usage percentage'),
  currentMemoryUsagePercentage: type('number').describe('Current memory usage percentage'),
  currentDiskUsagePercentage: type('number').describe('Current disk usage percentage'),
  currentAllocatedCpu: type('number').describe('Currently allocated CPU cores'),
  currentAllocatedMemoryGiB: type('number').describe('Currently allocated memory in GiB'),
  currentAllocatedDiskGiB: type('number').describe('Currently allocated disk in GiB'),
  currentSnapshotCount: type('number').describe('Number of snapshots currently stored'),
  currentStartedSandboxes: type('number').describe('Number of started sandboxes'),
  cpu: type('number').describe('Total CPU cores on the runner'),
  memoryGiB: type('number').describe('Total RAM in GiB on the runner'),
  diskGiB: type('number').describe('Total disk space in GiB on the runner'),
  'gpu?': type('number').describe('Total number of GPUs on the runner'),
  'gpuType?': type('string').describe('GPU model name'),
})

export type RunnerHealthMetricsSchema = typeof RunnerHealthMetricsSchema.infer

export const RunnerServiceHealthSchema = type({
  serviceName: type('string').describe('Name of the service being checked'),
  healthy: type('boolean').describe('Whether the service is healthy'),
  'errorReason?': type('string').describe('Error reason if the service is unhealthy'),
})

export type RunnerServiceHealthSchema = typeof RunnerServiceHealthSchema.infer

export const RunnerHealthcheckSchema = type({
  'metrics?': RunnerHealthMetricsSchema.describe('Runner metrics'),
  'serviceHealth?': type(RunnerServiceHealthSchema)
    .array()
    .describe('Health status of individual services on the runner'),
  'domain?': type('string').describe('Runner domain'),
  'proxyUrl?': type('string').describe('Runner proxy URL'),
  'apiUrl?': type('string').describe('Runner API URL'),
  appVersion: type('string').describe('Runner app version'),
})

export type RunnerHealthcheckSchema = typeof RunnerHealthcheckSchema.infer

export const ProjectDirResponseSchema = type({ 'dir?': 'string' })

export type ProjectDirResponseSchema = typeof ProjectDirResponseSchema.infer

export const UserHomeDirResponseSchema = type({ 'dir?': 'string' })

export type UserHomeDirResponseSchema = typeof UserHomeDirResponseSchema.infer

export const WorkDirResponseSchema = type({ 'dir?': 'string' })

export type WorkDirResponseSchema = typeof WorkDirResponseSchema.infer

export const FileInfoSchema = type({
  name: 'string',
  isDir: 'boolean',
  size: 'number',
  modTime: 'string',
  mode: 'string',
  permissions: 'string',
  owner: 'string',
  group: 'string',
})

export type FileInfoSchema = typeof FileInfoSchema.infer

export const DownloadFilesSchema = type({
  paths: type('string[]').describe('List of remote file paths to download'),
})

export type DownloadFilesSchema = typeof DownloadFilesSchema.infer

export const MatchSchema = type({ file: 'string', line: 'number', content: 'string' })

export type MatchSchema = typeof MatchSchema.infer

export const ReplaceRequestSchema = type({
  files: 'string[]',
  pattern: 'string',
  newValue: 'string',
})

export type ReplaceRequestSchema = typeof ReplaceRequestSchema.infer

export const ReplaceResultSchema = type({
  'file?': 'string',
  'success?': 'boolean',
  'error?': 'string',
})

export type ReplaceResultSchema = typeof ReplaceResultSchema.infer

export const SearchFilesResponseSchema = type({ files: 'string[]' })

export type SearchFilesResponseSchema = typeof SearchFilesResponseSchema.infer

export const UploadFileSchema = type({ file: 'File', path: 'string' })

export type UploadFileSchema = typeof UploadFileSchema.infer

export const GitAddRequestSchema = type({
  path: 'string',
  files: type('string[]').describe('files to add (use . for all files)'),
})

export type GitAddRequestSchema = typeof GitAddRequestSchema.infer

export const ListBranchResponseSchema = type({ branches: 'string[]' })

export type ListBranchResponseSchema = typeof ListBranchResponseSchema.infer

export const GitBranchRequestSchema = type({ path: 'string', name: 'string' })

export type GitBranchRequestSchema = typeof GitBranchRequestSchema.infer

export const GitDeleteBranchRequestSchema = type({ path: 'string', name: 'string' })

export type GitDeleteBranchRequestSchema = typeof GitDeleteBranchRequestSchema.infer

export const GitCloneRequestSchema = type({
  url: 'string',
  path: 'string',
  'username?': 'string',
  'password?': 'string',
  'branch?': 'string',
  'commit_id?': 'string',
})

export type GitCloneRequestSchema = typeof GitCloneRequestSchema.infer

export const GitCommitRequestSchema = type({
  path: 'string',
  message: 'string',
  author: 'string',
  email: 'string',
  'allow_empty?': type('boolean').describe(
    'Allow creating an empty commit when no changes are staged',
  ),
})

export type GitCommitRequestSchema = typeof GitCommitRequestSchema.infer

export const GitCommitResponseSchema = type({ hash: 'string' })

export type GitCommitResponseSchema = typeof GitCommitResponseSchema.infer

export const GitCommitInfoSchema = type({
  hash: 'string',
  message: 'string',
  author: 'string',
  email: 'string',
  timestamp: 'string',
})

export type GitCommitInfoSchema = typeof GitCommitInfoSchema.infer

export const GitRepoRequestSchema = type({
  path: 'string',
  'username?': 'string',
  'password?': 'string',
})

export type GitRepoRequestSchema = typeof GitRepoRequestSchema.infer

export const GitCheckoutRequestSchema = type({ path: 'string', branch: 'string' })

export type GitCheckoutRequestSchema = typeof GitCheckoutRequestSchema.infer

export const FileStatusSchema = type({
  name: 'string',
  staging: 'string',
  worktree: 'string',
  extra: 'string',
})

export type FileStatusSchema = typeof FileStatusSchema.infer

export const GitStatusSchema = type({
  currentBranch: 'string',
  fileStatus: type(FileStatusSchema).array(),
  'ahead?': 'number',
  'behind?': 'number',
  'branchPublished?': 'boolean',
})

export type GitStatusSchema = typeof GitStatusSchema.infer

export const ExecuteRequestSchema = type({
  command: 'string',
  'cwd?': type('string').describe('Current working directory'),
  'timeout?': type('number').describe('Timeout in seconds, defaults to 10 seconds'),
})

export type ExecuteRequestSchema = typeof ExecuteRequestSchema.infer

export const ExecuteResponseSchema = type({
  exitCode: type('number').describe('Exit code'),
  result: type('string').describe('Command output'),
})

export type ExecuteResponseSchema = typeof ExecuteResponseSchema.infer

export const CommandSchema = type({
  id: type('string').describe('The ID of the command'),
  command: type('string').describe('The command that was executed'),
  'exitCode?': type('number').describe('The exit code of the command'),
})

export type CommandSchema = typeof CommandSchema.infer

export const SessionSchema = type({
  sessionId: type('string').describe('The ID of the session'),
  commands: type(type(CommandSchema).array())
    .or('null')
    .describe('The list of commands executed in this session'),
})

export type SessionSchema = typeof SessionSchema.infer

export const CreateSessionRequestSchema = type({
  sessionId: type('string').describe('The ID of the session'),
})

export type CreateSessionRequestSchema = typeof CreateSessionRequestSchema.infer

export const SessionExecuteRequestSchema = type({
  command: type('string').describe('The command to execute'),
  'runAsync?': type('boolean').describe('Whether to execute the command asynchronously'),
  'async?': type('boolean').describe(
    'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
  ),
})

export type SessionExecuteRequestSchema = typeof SessionExecuteRequestSchema.infer

export const SessionExecuteResponseSchema = type({
  'cmdId?': type('string').describe('The ID of the executed command'),
  'output?': type('string').describe(
    'The output of the executed command marked with stdout and stderr prefixes',
  ),
  'exitCode?': type('number').describe('The exit code of the executed command'),
})

export type SessionExecuteResponseSchema = typeof SessionExecuteResponseSchema.infer

export const PtySessionInfoSchema = type({
  id: type('string').describe('The unique identifier for the PTY session'),
  cwd: type('string').describe(
    "Starting directory for the PTY session, defaults to the sandbox's working directory",
  ),
  envs: type({}).describe('Environment variables for the PTY session'),
  cols: type('number').describe('Number of terminal columns'),
  rows: type('number').describe('Number of terminal rows'),
  createdAt: type('string').describe('When the PTY session was created'),
  active: type('boolean').describe('Whether the PTY session is currently active'),
  lazyStart: type('boolean').describe(
    'Whether the PTY session uses lazy start (only start when first client connects)',
  ),
})

export type PtySessionInfoSchema = typeof PtySessionInfoSchema.infer

export const PtyListResponseSchema = type({
  sessions: type(PtySessionInfoSchema).array().describe('List of active PTY sessions'),
})

export type PtyListResponseSchema = typeof PtyListResponseSchema.infer

export const PtyCreateRequestSchema = type({
  id: type('string').describe('The unique identifier for the PTY session'),
  'cwd?': type('string').describe(
    "Starting directory for the PTY session, defaults to the sandbox's working directory",
  ),
  'envs?': type({}).describe('Environment variables for the PTY session'),
  'cols?': type('number').describe('Number of terminal columns'),
  'rows?': type('number').describe('Number of terminal rows'),
  'lazyStart?': type('boolean').describe(
    'Whether to start the PTY session lazily (only start when first client connects)',
  ),
})

export type PtyCreateRequestSchema = typeof PtyCreateRequestSchema.infer

export const PtyCreateResponseSchema = type({
  sessionId: type('string').describe('The unique identifier for the created PTY session'),
})

export type PtyCreateResponseSchema = typeof PtyCreateResponseSchema.infer

export const PtyResizeRequestSchema = type({
  cols: type('number').describe('Number of terminal columns'),
  rows: type('number').describe('Number of terminal rows'),
})

export type PtyResizeRequestSchema = typeof PtyResizeRequestSchema.infer

export const PositionSchema = type({ line: 'number', character: 'number' })

export type PositionSchema = typeof PositionSchema.infer

export const CompletionContextSchema = type({
  triggerKind: 'number',
  'triggerCharacter?': 'string',
})

export type CompletionContextSchema = typeof CompletionContextSchema.infer

export const LspCompletionParamsSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
  uri: type('string').describe('Document URI'),
  position: PositionSchema,
  'context?': CompletionContextSchema,
})

export type LspCompletionParamsSchema = typeof LspCompletionParamsSchema.infer

export const CompletionItemSchema = type({
  label: 'string',
  'kind?': 'number',
  'detail?': 'string',
  'documentation?': type({}),
  'sortText?': 'string',
  'filterText?': 'string',
  'insertText?': 'string',
})

export type CompletionItemSchema = typeof CompletionItemSchema.infer

export const CompletionListSchema = type({
  isIncomplete: 'boolean',
  items: type(CompletionItemSchema).array(),
})

export type CompletionListSchema = typeof CompletionListSchema.infer

export const LspDocumentRequestSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
  uri: type('string').describe('Document URI'),
})

export type LspDocumentRequestSchema = typeof LspDocumentRequestSchema.infer

export const RangeSchema = type({ start: PositionSchema, end: PositionSchema })

export type RangeSchema = typeof RangeSchema.infer

export const LspLocationSchema = type({ range: RangeSchema, uri: 'string' })

export type LspLocationSchema = typeof LspLocationSchema.infer

export const LspSymbolSchema = type({ kind: 'number', location: LspLocationSchema, name: 'string' })

export type LspSymbolSchema = typeof LspSymbolSchema.infer

export const LspServerRequestSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
})

export type LspServerRequestSchema = typeof LspServerRequestSchema.infer

export const ComputerUseStartResponseSchema = type({
  message: type('string').describe(
    'A message indicating the result of starting computer use processes',
  ),
  status: type({}).describe('Status information about all VNC desktop processes after starting'),
})

export type ComputerUseStartResponseSchema = typeof ComputerUseStartResponseSchema.infer

export const ComputerUseStopResponseSchema = type({
  message: type('string').describe(
    'A message indicating the result of stopping computer use processes',
  ),
  status: type({}).describe('Status information about all VNC desktop processes after stopping'),
})

export type ComputerUseStopResponseSchema = typeof ComputerUseStopResponseSchema.infer

export const ComputerUseStatusResponseSchema = type({
  status: type("'active' | 'partial' | 'inactive' | 'error'").describe(
    'Status of computer use services (active, partial, inactive, error)',
  ),
})

export type ComputerUseStatusResponseSchema = typeof ComputerUseStatusResponseSchema.infer

export const ProcessStatusResponseSchema = type({
  processName: type('string').describe('The name of the VNC process being checked'),
  running: type('boolean').describe('Whether the specified VNC process is currently running'),
})

export type ProcessStatusResponseSchema = typeof ProcessStatusResponseSchema.infer

export const ProcessRestartResponseSchema = type({
  message: type('string').describe('A message indicating the result of restarting the process'),
  processName: type('string').describe('The name of the VNC process that was restarted'),
})

export type ProcessRestartResponseSchema = typeof ProcessRestartResponseSchema.infer

export const ProcessLogsResponseSchema = type({
  processName: type('string').describe('The name of the VNC process whose logs were retrieved'),
  logs: type('string').describe('The log output from the specified VNC process'),
})

export type ProcessLogsResponseSchema = typeof ProcessLogsResponseSchema.infer

export const ProcessErrorsResponseSchema = type({
  processName: type('string').describe(
    'The name of the VNC process whose error logs were retrieved',
  ),
  errors: type('string').describe('The error log output from the specified VNC process'),
})

export type ProcessErrorsResponseSchema = typeof ProcessErrorsResponseSchema.infer

export const MousePositionSchema = type({
  x: type('number').describe('The X coordinate of the mouse cursor position'),
  y: type('number').describe('The Y coordinate of the mouse cursor position'),
})

export type MousePositionSchema = typeof MousePositionSchema.infer

export const MouseMoveRequestSchema = type({
  x: type('number').describe('The target X coordinate to move the mouse cursor to'),
  y: type('number').describe('The target Y coordinate to move the mouse cursor to'),
})

export type MouseMoveRequestSchema = typeof MouseMoveRequestSchema.infer

export const MouseMoveResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the mouse cursor ended up'),
  y: type('number').describe('The actual Y coordinate where the mouse cursor ended up'),
})

export type MouseMoveResponseSchema = typeof MouseMoveResponseSchema.infer

export const MouseClickRequestSchema = type({
  x: type('number').describe('The X coordinate where to perform the mouse click'),
  y: type('number').describe('The Y coordinate where to perform the mouse click'),
  'button?': type('string').describe(
    'The mouse button to click (left, right, middle). Defaults to left',
  ),
  'double?': type('boolean').describe(
    'Whether to perform a double-click instead of a single click',
  ),
})

export type MouseClickRequestSchema = typeof MouseClickRequestSchema.infer

export const MouseClickResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the click occurred'),
  y: type('number').describe('The actual Y coordinate where the click occurred'),
})

export type MouseClickResponseSchema = typeof MouseClickResponseSchema.infer

export const MouseDragRequestSchema = type({
  startX: type('number').describe('The starting X coordinate for the drag operation'),
  startY: type('number').describe('The starting Y coordinate for the drag operation'),
  endX: type('number').describe('The ending X coordinate for the drag operation'),
  endY: type('number').describe('The ending Y coordinate for the drag operation'),
  'button?': type('string').describe(
    'The mouse button to use for dragging (left, right, middle). Defaults to left',
  ),
})

export type MouseDragRequestSchema = typeof MouseDragRequestSchema.infer

export const MouseDragResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the drag ended'),
  y: type('number').describe('The actual Y coordinate where the drag ended'),
})

export type MouseDragResponseSchema = typeof MouseDragResponseSchema.infer

export const MouseScrollRequestSchema = type({
  x: type('number').describe('The X coordinate where to perform the scroll operation'),
  y: type('number').describe('The Y coordinate where to perform the scroll operation'),
  direction: type('string').describe('The scroll direction (up, down)'),
  'amount?': type('number').describe('The number of scroll units to scroll. Defaults to 1'),
})

export type MouseScrollRequestSchema = typeof MouseScrollRequestSchema.infer

export const MouseScrollResponseSchema = type({
  success: type('boolean').describe('Whether the mouse scroll operation was successful'),
})

export type MouseScrollResponseSchema = typeof MouseScrollResponseSchema.infer

export const KeyboardTypeRequestSchema = type({
  text: type('string').describe('The text to type using the keyboard'),
  'delay?': type('number').describe('Delay in milliseconds between keystrokes. Defaults to 0'),
})

export type KeyboardTypeRequestSchema = typeof KeyboardTypeRequestSchema.infer

export const KeyboardPressRequestSchema = type({
  key: type('string').describe('The key to press (e.g., a, b, c, enter, space, etc.)'),
  'modifiers?': type('string[]').describe(
    'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
  ),
})

export type KeyboardPressRequestSchema = typeof KeyboardPressRequestSchema.infer

export const KeyboardHotkeyRequestSchema = type({
  keys: type('string').describe(
    'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
  ),
})

export type KeyboardHotkeyRequestSchema = typeof KeyboardHotkeyRequestSchema.infer

export const ScreenshotResponseSchema = type({
  screenshot: type('string').describe('Base64 encoded screenshot image data'),
  'cursorPosition?': type({}).describe('The current cursor position when the screenshot was taken'),
  'sizeBytes?': type('number').describe('The size of the screenshot data in bytes'),
})

export type ScreenshotResponseSchema = typeof ScreenshotResponseSchema.infer

export const RegionScreenshotResponseSchema = type({
  screenshot: type('string').describe(
    'Base64 encoded screenshot image data of the specified region',
  ),
  'cursorPosition?': type({}).describe(
    'The current cursor position when the region screenshot was taken',
  ),
  'sizeBytes?': type('number').describe('The size of the screenshot data in bytes'),
})

export type RegionScreenshotResponseSchema = typeof RegionScreenshotResponseSchema.infer

export const CompressedScreenshotResponseSchema = type({
  screenshot: type('string').describe('Base64 encoded compressed screenshot image data'),
  'cursorPosition?': type({}).describe(
    'The current cursor position when the compressed screenshot was taken',
  ),
  'sizeBytes?': type('number').describe('The size of the compressed screenshot data in bytes'),
})

export type CompressedScreenshotResponseSchema = typeof CompressedScreenshotResponseSchema.infer

export const DisplayInfoResponseSchema = type({
  displays: type(type({}))
    .array()
    .describe('Array of display information for all connected displays'),
})

export type DisplayInfoResponseSchema = typeof DisplayInfoResponseSchema.infer

export const WindowsResponseSchema = type({
  windows: type(type({})).array().describe('Array of window information for all visible windows'),
  count: type('number').describe('The total number of windows found'),
})

export type WindowsResponseSchema = typeof WindowsResponseSchema.infer

export const CreateSnapshotSchema = type({
  name: type('string').describe('The name of the snapshot'),
  'imageName?': type('string').describe('The image name of the snapshot'),
  'entrypoint?': type('string[]').describe('The entrypoint command for the snapshot'),
  'cpu?': type('number.integer').describe('CPU cores allocated to the resulting sandbox'),
  'gpu?': type('number.integer').describe('GPU units allocated to the resulting sandbox'),
  'gpuType?': type(GpuTypeSchema).array().describe('Preferred GPU type for the resulting sandbox.'),
  'memory?': type('number.integer').describe('Memory allocated to the resulting sandbox in GB'),
  'disk?': type('number.integer').describe('Disk space allocated to the sandbox in GB'),
  'buildInfo?': CreateBuildInfoSchema.describe('Build information for the snapshot'),
  'regionId?': type('string').describe(
    'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
  ),
  'sandboxClass?': SandboxClassSchema.describe(
    'Target sandbox class. Determines which runners can host sandboxes created from this snapshot.',
  ),
})

export type CreateSnapshotSchema = typeof CreateSnapshotSchema.infer

export const SnapshotStateSchema = type(
  "'building' | 'pending' | 'pulling' | 'active' | 'inactive' | 'error' | 'build_failed' | 'removing'",
)

export type SnapshotStateSchema = typeof SnapshotStateSchema.infer

export const SnapshotDtoSchema = type({
  id: 'string',
  'organizationId?': 'string',
  general: 'boolean',
  name: 'string',
  'imageName?': 'string',
  state: SnapshotStateSchema,
  size: 'number | null',
  entrypoint: 'string[] | null',
  cpu: 'number',
  gpu: 'number',
  'gpuType?': GpuTypeSchema.describe('The GPU type assigned to the snapshot'),
  mem: 'number',
  disk: 'number',
  errorReason: 'string | null',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  lastUsedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'buildInfo?': BuildInfoSchema.describe('Build information for the snapshot'),
  'regionIds?': type('string[]').describe('IDs of regions where the snapshot is available'),
  'initialRunnerId?': type('string').describe('The initial runner ID of the snapshot'),
  'ref?': type('string').describe('The snapshot reference'),
  'sandboxClass?': type("'linux-vm' | 'container' | 'android' | 'windows'").describe(
    'The sandbox class of the snapshot',
  ),
})

export type SnapshotDtoSchema = typeof SnapshotDtoSchema.infer

export const PaginatedSnapshotsSchema = type({
  items: type(SnapshotDtoSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
})

export type PaginatedSnapshotsSchema = typeof PaginatedSnapshotsSchema.infer

export const VolumeStateSchema = type(
  "'creating' | 'ready' | 'pending_create' | 'pending_delete' | 'deleting' | 'deleted' | 'error'",
).describe('Volume state')

export type VolumeStateSchema = typeof VolumeStateSchema.infer

export const VolumeDtoSchema = type({
  id: type('string').describe('Volume ID'),
  name: type('string').describe('Volume name'),
  organizationId: type('string').describe('Organization ID'),
  state: VolumeStateSchema.describe('Volume state'),
  createdAt: type('string').describe('Creation timestamp'),
  updatedAt: type('string').describe('Last update timestamp'),
  'lastUsedAt?': type('string | null').describe('Last used timestamp'),
  errorReason: type('string | null').describe('The error reason of the volume'),
})

export type VolumeDtoSchema = typeof VolumeDtoSchema.infer

export const CreateVolumeSchema = type({ name: 'string' })

export type CreateVolumeSchema = typeof CreateVolumeSchema.infer

export const JobStatusSchema = type("'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'")

export type JobStatusSchema = typeof JobStatusSchema.infer

export const JobTypeSchema = type(
  "'CREATE_SANDBOX' | 'START_SANDBOX' | 'STOP_SANDBOX' | 'DESTROY_SANDBOX' | 'RESIZE_SANDBOX' | 'CREATE_BACKUP' | 'BUILD_SNAPSHOT' | 'PULL_SNAPSHOT' | 'RECOVER_SANDBOX' | 'INSPECT_SNAPSHOT_IN_REGISTRY' | 'REMOVE_SNAPSHOT' | 'UPDATE_SANDBOX_NETWORK_SETTINGS' | 'SNAPSHOT_SANDBOX' | 'FORK_SANDBOX' | 'PAUSE_SANDBOX'",
).describe('The type of the job')

export type JobTypeSchema = typeof JobTypeSchema.infer

export const JobSchema = type({
  id: type('string').describe('The ID of the job'),
  type: JobTypeSchema.describe('The type of the job'),
  status: JobStatusSchema.describe('The status of the job'),
  resourceType: type("'SANDBOX' | 'SNAPSHOT' | 'BACKUP'").describe(
    'The type of resource this job operates on',
  ),
  resourceId: type('string').describe(
    'The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)',
  ),
  'payload?': type('string').describe(
    'Job-specific JSON-encoded payload data (operational metadata)',
  ),
  'traceContext?': type('unknown').describe(
    'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
  ),
  'errorMessage?': type('string').describe('Error message if the job failed'),
  createdAt: type('string').describe('The creation timestamp of the job'),
  'updatedAt?': type('string').describe('The last update timestamp of the job'),
})

export type JobSchema = typeof JobSchema.infer

export const PaginatedJobsSchema = type({
  items: type(JobSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
})

export type PaginatedJobsSchema = typeof PaginatedJobsSchema.infer

export const PollJobsResponseSchema = type({
  jobs: type(JobSchema).array().describe('List of jobs'),
})

export type PollJobsResponseSchema = typeof PollJobsResponseSchema.infer

export const UpdateJobStatusSchema = type({
  status: JobStatusSchema.describe('The new status of the job'),
  'errorMessage?': type('string').describe('Error message if the job failed'),
  'resultMetadata?': type('string').describe('Result metadata for the job'),
})

export type UpdateJobStatusSchema = typeof UpdateJobStatusSchema.infer

export const CreateDockerRegistrySchema = type({
  name: type('string').describe('Registry name'),
  url: type('string').describe('Registry URL'),
  username: type('string').describe('Registry username'),
  password: type('string').describe('Registry password'),
  'project?': type('string').describe('Registry project'),
})

export type CreateDockerRegistrySchema = typeof CreateDockerRegistrySchema.infer

export const DockerRegistrySchema = type({
  id: type('string').describe('Registry ID'),
  name: type('string').describe('Registry name'),
  url: type('string').describe('Registry URL'),
  username: type('string').describe('Registry username'),
  project: type('string').describe('Registry project'),
  registryType: type("'internal' | 'organization' | 'transient' | 'backup'").describe(
    'Registry type',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Last update timestamp'),
})

export type DockerRegistrySchema = typeof DockerRegistrySchema.infer

export const RegistryPushAccessDtoSchema = type({
  username: type('string').describe('Temporary username for registry authentication'),
  secret: type('string').describe('Temporary secret for registry authentication'),
  registryUrl: type('string').describe('Registry URL'),
  registryId: type('string').describe('Registry ID'),
  project: type('string').describe('Registry project ID'),
  expiresAt: type('string').describe('Token expiration time in ISO format'),
})

export type RegistryPushAccessDtoSchema = typeof RegistryPushAccessDtoSchema.infer

export const UpdateDockerRegistrySchema = type({
  name: type('string').describe('Registry name'),
  url: type('string').describe('Registry URL'),
  username: type('string').describe('Registry username'),
  'password?': type('string').describe('Registry password'),
  'project?': type('string').describe('Registry project'),
})

export type UpdateDockerRegistrySchema = typeof UpdateDockerRegistrySchema.infer

export const AdminCreateRunnerSchema = type({
  regionId: 'string',
  name: 'string',
  'tags?': type('string[]').describe('Tags to associate with the runner'),
  apiKey: 'string',
  apiVersion: type('string')
    .and(/^(0|2)$/)
    .describe('The api version of the runner to create'),
  'domain?': type('string').describe('The domain of the runner'),
  'apiUrl?': type('string').describe('The API URL of the runner'),
  'proxyUrl?': type('string').describe('The proxy URL of the runner'),
  'cpu?': type('number').describe('The CPU capacity of the runner'),
  'memoryGiB?': type('number').describe('The memory capacity of the runner in GiB'),
  'diskGiB?': type('number').describe('The disk capacity of the runner in GiB'),
})

export type AdminCreateRunnerSchema = typeof AdminCreateRunnerSchema.infer

export const CreateOrganizationQuotaSchema = type({
  'totalCpuQuota?': 'number',
  'totalMemoryQuota?': 'number',
  'totalDiskQuota?': 'number',
  'maxCpuPerSandbox?': 'number',
  'maxMemoryPerSandbox?': 'number',
  'maxDiskPerSandbox?': 'number',
  'snapshotQuota?': 'number',
  'maxSnapshotSize?': 'number',
  'volumeQuota?': 'number',
})

export type CreateOrganizationQuotaSchema = typeof CreateOrganizationQuotaSchema.infer

export const CreateUserSchema = type({
  id: 'string',
  name: 'string',
  'email?': 'string',
  'personalOrganizationQuota?': CreateOrganizationQuotaSchema,
  'personalOrganizationDefaultRegionId?': 'string',
  'role?': "'admin' | 'user'",
  'emailVerified?': 'boolean',
})

export type CreateUserSchema = typeof CreateUserSchema.infer

export const WebhookEventSchema = type(
  "'sandbox.created' | 'sandbox.state.updated' | 'snapshot.created' | 'snapshot.state.updated' | 'snapshot.removed' | 'volume.created' | 'volume.state.updated'",
).describe('The type of event being sent')

export type WebhookEventSchema = typeof WebhookEventSchema.infer

export const SendWebhookDtoSchema = type({
  eventType: WebhookEventSchema.describe('The type of event being sent'),
  payload: type({}).describe('The payload data to send'),
  'eventId?': type('string').describe('Optional event ID for idempotency'),
})

export type SendWebhookDtoSchema = typeof SendWebhookDtoSchema.infer

export const SetSnapshotGeneralStatusDtoSchema = type({
  general: type('boolean').describe('Whether the snapshot is general'),
})

export type SetSnapshotGeneralStatusDtoSchema = typeof SetSnapshotGeneralStatusDtoSchema.infer

export const AuditLogSchema = type({
  id: 'string',
  actorId: 'string',
  actorEmail: 'string',
  'actorApiKeyPrefix?': 'string',
  'actorApiKeySuffix?': 'string',
  'organizationId?': 'string',
  action: 'string',
  'targetType?': 'string',
  'targetId?': 'string',
  'statusCode?': 'number',
  'errorMessage?': 'string',
  'ipAddress?': 'string',
  'userAgent?': 'string',
  'source?': 'string',
  'metadata?': 'unknown',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type AuditLogSchema = typeof AuditLogSchema.infer

export const PaginatedAuditLogsSchema = type({
  items: type(AuditLogSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
  'nextToken?': type('string').describe('Token for next page in cursor-based pagination'),
})

export type PaginatedAuditLogsSchema = typeof PaginatedAuditLogsSchema.infer

export const CreateOrganizationRegionQuotaSchema = type({
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: 'number',
  totalMemoryQuota: 'number',
  totalDiskQuota: 'number',
  totalGpuQuota: 'number',
  'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
  'maxCpuPerSandbox?': 'number | null',
  'maxMemoryPerSandbox?': 'number | null',
  'maxDiskPerSandbox?': 'number | null',
  'maxDiskPerNonEphemeralSandbox?': 'number | null',
  'maxCpuPerGpuSandbox?': 'number | null',
  'maxMemoryPerGpuSandbox?': 'number | null',
  'maxDiskPerGpuSandbox?': 'number | null',
})

export type CreateOrganizationRegionQuotaSchema = typeof CreateOrganizationRegionQuotaSchema.infer

export const WebhookAppPortalAccessSchema = type({
  token: type('string').describe('The authentication token for the Svix consumer app portal'),
  url: type('string').describe('The URL to the webhook app portal'),
})

export type WebhookAppPortalAccessSchema = typeof WebhookAppPortalAccessSchema.infer

export const WebhookInitializationStatusSchema = type({
  organizationId: type('string').describe('Organization ID'),
  svixApplicationId: type('string | null').describe('The ID of the Svix application'),
  lastError: type('string | null').describe('The error reason for the last initialization attempt'),
  retryCount: type('number').describe('The number of times the initialization has been attempted'),
  createdAt: type('string').describe('When the webhook initialization was created'),
  updatedAt: type('string').describe('When the webhook initialization was last updated'),
})

export type WebhookInitializationStatusSchema = typeof WebhookInitializationStatusSchema.infer

export const StorageAccessDtoSchema = type({
  accessKey: type('string').describe('Access key for storage authentication'),
  secret: type('string').describe('Secret key for storage authentication'),
  sessionToken: type('string').describe('Session token for storage authentication'),
  storageUrl: type('string').describe('Storage URL'),
  organizationId: type('string').describe('Organization ID'),
  bucket: type('string').describe('S3 bucket name'),
})

export type StorageAccessDtoSchema = typeof StorageAccessDtoSchema.infer

export const LogEntrySchema = type({
  timestamp: type('string').describe('Timestamp of the log entry'),
  body: type('string').describe('Log message body'),
  severityText: type('string').describe('Severity level text (e.g., INFO, WARN, ERROR)'),
  'severityNumber?': type('number').describe('Severity level number'),
  serviceName: type('string').describe('Service name that generated the log'),
  resourceAttributes: type({ '[string]': 'string' }).describe('Resource attributes from OTEL'),
  logAttributes: type({ '[string]': 'string' }).describe('Log-specific attributes'),
  'traceId?': type('string').describe('Associated trace ID if available'),
  'spanId?': type('string').describe('Associated span ID if available'),
})

export type LogEntrySchema = typeof LogEntrySchema.infer

export const PaginatedLogsSchema = type({
  items: type(LogEntrySchema).array().describe('List of log entries'),
  total: type('number').describe('Total number of log entries matching the query'),
  page: type('number').describe('Current page number'),
  totalPages: type('number').describe('Total number of pages'),
})

export type PaginatedLogsSchema = typeof PaginatedLogsSchema.infer

export const TraceSummarySchema = type({
  traceId: type('string').describe('Unique trace identifier'),
  rootSpanName: type('string').describe('Name of the root span'),
  startTime: type('string').describe('Trace start time'),
  endTime: type('string').describe('Trace end time'),
  durationMs: type('number').describe('Total duration in milliseconds'),
  spanCount: type('number').describe('Number of spans in this trace'),
  'statusCode?': type('string').describe('Status code of the trace'),
})

export type TraceSummarySchema = typeof TraceSummarySchema.infer

export const PaginatedTracesSchema = type({
  items: type(TraceSummarySchema).array().describe('List of trace summaries'),
  total: type('number').describe('Total number of traces matching the query'),
  page: type('number').describe('Current page number'),
  totalPages: type('number').describe('Total number of pages'),
})

export type PaginatedTracesSchema = typeof PaginatedTracesSchema.infer

export const TraceSpanSchema = type({
  traceId: type('string').describe('Trace identifier'),
  spanId: type('string').describe('Span identifier'),
  'parentSpanId?': type('string').describe('Parent span identifier'),
  spanName: type('string').describe('Span name'),
  timestamp: type('string').describe('Span start timestamp'),
  durationNs: type('number').describe('Span duration in nanoseconds'),
  spanAttributes: type({ '[string]': 'string' }).describe('Span attributes'),
  'statusCode?': type('string').describe('Status code of the span'),
  'statusMessage?': type('string').describe('Status message'),
})

export type TraceSpanSchema = typeof TraceSpanSchema.infer

export const MetricDataPointSchema = type({
  timestamp: type('string').describe('Timestamp of the data point'),
  value: type('number').describe('Value at this timestamp'),
})

export type MetricDataPointSchema = typeof MetricDataPointSchema.infer

export const MetricSeriesSchema = type({
  metricName: type('string').describe('Name of the metric'),
  dataPoints: type(MetricDataPointSchema).array().describe('Data points for this metric'),
})

export type MetricSeriesSchema = typeof MetricSeriesSchema.infer

export const MetricsResponseSchema = type({
  series: type(MetricSeriesSchema).array().describe('List of metric series'),
})

export type MetricsResponseSchema = typeof MetricsResponseSchema.infer

export const UploadFileDeprecatedRequestSchema = type({ 'file?': 'File' })

export type UploadFileDeprecatedRequestSchema = typeof UploadFileDeprecatedRequestSchema.infer

export const AdminGetWebhookStatus200ResponseSchema = type({ 'enabled?': 'boolean' })

export type AdminGetWebhookStatus200ResponseSchema =
  typeof AdminGetWebhookStatus200ResponseSchema.infer

export const HealthControllerCheck200ResponseInfoValueSchema = type({
  status: 'string',
  '+': 'delete',
})

export type HealthControllerCheck200ResponseInfoValueSchema =
  typeof HealthControllerCheck200ResponseInfoValueSchema.infer

export const HealthControllerCheck200ResponseSchema = type({
  'status?': 'string',
  'info?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'error?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'details?': type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema }),
})

export type HealthControllerCheck200ResponseSchema =
  typeof HealthControllerCheck200ResponseSchema.infer

export const HealthControllerCheck503ResponseSchema = type({
  'status?': 'string',
  'info?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'error?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'details?': type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema }),
})

export type HealthControllerCheck503ResponseSchema =
  typeof HealthControllerCheck503ResponseSchema.infer
