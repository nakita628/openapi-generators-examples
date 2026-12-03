import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AnnouncementSchema = type({
  text: type('string').describe('The announcement text'),
  'learnMoreUrl?': type('string').describe('URL to learn more about the announcement'),
}).configure({ ref: 'Announcement' })

export type Announcement = typeof AnnouncementSchema.infer

export const PosthogConfigSchema = type({
  apiKey: type('string').describe('PostHog API key'),
  host: type('string').describe('PostHog host URL'),
}).configure({ ref: 'PosthogConfig' })

export type PosthogConfig = typeof PosthogConfigSchema.infer

export const OidcConfigSchema = type({
  issuer: type('string').describe('OIDC issuer'),
  clientId: type('string').describe('OIDC client ID'),
  audience: type('string').describe('OIDC audience'),
}).configure({ ref: 'OidcConfig' })

export type OidcConfig = typeof OidcConfigSchema.infer

export const RateLimitEntrySchema = type({
  'ttl?': type('number').describe('Rate limit TTL in seconds'),
  'limit?': type('number').describe('Rate limit max requests'),
}).configure({ ref: 'RateLimitEntry' })

export type RateLimitEntry = typeof RateLimitEntrySchema.infer

export const RateLimitConfigSchema = type({
  'failedAuth?': RateLimitEntrySchema.describe('Failed authentication rate limit'),
  'authenticated?': RateLimitEntrySchema.describe('Authenticated rate limit'),
  'sandboxCreate?': RateLimitEntrySchema.describe('Sandbox create rate limit'),
  'sandboxLifecycle?': RateLimitEntrySchema.describe('Sandbox lifecycle rate limit'),
}).configure({ ref: 'RateLimitConfig' })

export type RateLimitConfig = typeof RateLimitConfigSchema.infer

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
}).configure({ ref: 'DaytonaConfiguration' })

export type DaytonaConfiguration = typeof DaytonaConfigurationSchema.infer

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
}).configure({ ref: 'CreateApiKey' })

export type CreateApiKey = typeof CreateApiKeySchema.infer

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
}).configure({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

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
}).configure({ ref: 'ApiKeyList' })

export type ApiKeyList = typeof ApiKeyListSchema.infer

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
}).configure({ ref: 'OrganizationRole' })

export type OrganizationRole = typeof OrganizationRoleSchema.infer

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
}).configure({ ref: 'OrganizationInvitation' })

export type OrganizationInvitation = typeof OrganizationInvitationSchema.infer

export const CreateOrganizationSchema = type({
  name: type('string').describe('The name of organization'),
  defaultRegionId: type('string').describe('The ID of the default region for the organization'),
}).configure({ ref: 'CreateOrganization' })

export type CreateOrganization = typeof CreateOrganizationSchema.infer

export const OtelConfigSchema = type({
  endpoint: type('string').describe('Endpoint'),
  'headers?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Headers'),
}).configure({ ref: 'OtelConfig' })

export type OtelConfig = typeof OtelConfigSchema.infer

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
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const UpdateOrganizationDefaultRegionSchema = type({
  defaultRegionId: type('string').describe('The ID of the default region for the organization'),
}).configure({ ref: 'UpdateOrganizationDefaultRegion' })

export type UpdateOrganizationDefaultRegion = typeof UpdateOrganizationDefaultRegionSchema.infer

export const SandboxClassSchema = type(
  "'linux-vm' | 'container' | 'android' | 'windows'",
).configure({ ref: 'SandboxClass' })

export type SandboxClass = typeof SandboxClassSchema.infer

export const GpuTypeSchema = type("'H100' | 'RTX-PRO-6000'").configure({ ref: 'GpuType' })

export type GpuType = typeof GpuTypeSchema.infer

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
}).configure({ ref: 'RegionUsageOverview' })

export type RegionUsageOverview = typeof RegionUsageOverviewSchema.infer

export const OrganizationUsageOverviewSchema = type({
  regionUsage: type(RegionUsageOverviewSchema).array(),
  totalSnapshotQuota: 'number',
  currentSnapshotUsage: 'number',
  totalVolumeQuota: 'number',
  currentVolumeUsage: 'number',
}).configure({ ref: 'OrganizationUsageOverview' })

export type OrganizationUsageOverview = typeof OrganizationUsageOverviewSchema.infer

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
}).configure({ ref: 'UpdateOrganizationQuota' })

export type UpdateOrganizationQuota = typeof UpdateOrganizationQuotaSchema.infer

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
}).configure({ ref: 'UpdateOrganizationRegionQuota' })

export type UpdateOrganizationRegionQuota = typeof UpdateOrganizationRegionQuotaSchema.infer

export const OrganizationSuspensionSchema = type({
  reason: type('string').describe('Suspension reason'),
  until: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Suspension until'),
  'suspensionCleanupGracePeriodHours?': type('number >= 0').describe(
    'Suspension cleanup grace period hours',
  ),
}).configure({ ref: 'OrganizationSuspension' })

export type OrganizationSuspension = typeof OrganizationSuspensionSchema.infer

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = type({
  sandboxDefaultLimitedNetworkEgress: type('boolean').describe(
    'Sandbox default limited network egress',
  ),
}).configure({ ref: 'OrganizationSandboxDefaultLimitedNetworkEgress' })

export type OrganizationSandboxDefaultLimitedNetworkEgress =
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema.infer

export const CreateOrganizationRoleSchema = type({
  name: type('string').describe('The name of the role'),
  description: type('string').describe('The description of the role'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of permissions assigned to the role'),
}).configure({ ref: 'CreateOrganizationRole' })

export type CreateOrganizationRole = typeof CreateOrganizationRoleSchema.infer

export const UpdateOrganizationRoleSchema = type({
  name: type('string').describe('The name of the role'),
  description: type('string').describe('The description of the role'),
  permissions: type(
    "'write:registries' | 'delete:registries' | 'write:snapshots' | 'delete:snapshots' | 'write:sandboxes' | 'delete:sandboxes' | 'read:volumes' | 'write:volumes' | 'delete:volumes' | 'write:regions' | 'delete:regions' | 'read:runners' | 'write:runners' | 'delete:runners' | 'read:audit_logs'",
  )
    .array()
    .describe('The list of permissions assigned to the role'),
}).configure({ ref: 'UpdateOrganizationRole' })

export type UpdateOrganizationRole = typeof UpdateOrganizationRoleSchema.infer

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
}).configure({ ref: 'OrganizationUser' })

export type OrganizationUser = typeof OrganizationUserSchema.infer

export const UpdateOrganizationMemberAccessSchema = type({
  role: type("'owner' | 'member'").describe('Organization member role'),
  assignedRoleIds: type('string[]').describe('Array of assigned role IDs'),
}).configure({ ref: 'UpdateOrganizationMemberAccess' })

export type UpdateOrganizationMemberAccess = typeof UpdateOrganizationMemberAccessSchema.infer

export const CreateOrganizationInvitationSchema = type({
  email: type('string').describe('Email address of the invitee'),
  role: type("'owner' | 'member'").describe('Organization member role for the invitee'),
  assignedRoleIds: type('string[]').describe('Array of assigned role IDs for the invitee'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the invitation'),
}).configure({ ref: 'CreateOrganizationInvitation' })

export type CreateOrganizationInvitation = typeof CreateOrganizationInvitationSchema.infer

export const UpdateOrganizationInvitationSchema = type({
  role: type("'owner' | 'member'").describe('Organization member role'),
  assignedRoleIds: type('string[]').describe('Array of role IDs'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Expiration date of the invitation'),
}).configure({ ref: 'UpdateOrganizationInvitation' })

export type UpdateOrganizationInvitation = typeof UpdateOrganizationInvitationSchema.infer

export const RegionTypeSchema = type("'shared' | 'dedicated' | 'custom'")
  .describe('The type of the region')
  .configure({ ref: 'RegionType' })

export type RegionType = typeof RegionTypeSchema.infer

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
}).configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const CreateRegionSchema = type({
  name: type('string').describe('Region name'),
  'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
  'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
  'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
}).configure({ ref: 'CreateRegion' })

export type CreateRegion = typeof CreateRegionSchema.infer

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
}).configure({ ref: 'CreateRegionResponse' })

export type CreateRegionResponse = typeof CreateRegionResponseSchema.infer

export const RegenerateApiKeyResponseSchema = type({
  apiKey: type('string').describe('The newly generated API key'),
}).configure({ ref: 'RegenerateApiKeyResponse' })

export type RegenerateApiKeyResponse = typeof RegenerateApiKeyResponseSchema.infer

export const UpdateRegionSchema = type({
  'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
  'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
  'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
}).configure({ ref: 'UpdateRegion' })

export type UpdateRegion = typeof UpdateRegionSchema.infer

export const SnapshotManagerCredentialsSchema = type({
  username: type('string').describe('Snapshot Manager username for the region'),
  password: type('string').describe('Snapshot Manager password for the region'),
}).configure({ ref: 'SnapshotManagerCredentials' })

export type SnapshotManagerCredentials = typeof SnapshotManagerCredentialsSchema.infer

export const UserPublicKeySchema = type({
  key: type('string').describe('Public key'),
  name: type('string').describe('Key name'),
}).configure({ ref: 'UserPublicKey' })

export type UserPublicKey = typeof UserPublicKeySchema.infer

export const UserSchema = type({
  id: type('string').describe('User ID'),
  name: type('string').describe('User name'),
  email: type('string').describe('User email'),
  publicKeys: type(UserPublicKeySchema).array().describe('User public keys'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation timestamp'),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const AccountProviderSchema = type({ name: 'string', displayName: 'string' }).configure({
  ref: 'AccountProvider',
})

export type AccountProvider = typeof AccountProviderSchema.infer

export const CreateLinkedAccountSchema = type({
  provider: type('string').describe('The authentication provider of the secondary account'),
  userId: type('string').describe('The user ID of the secondary account'),
}).configure({ ref: 'CreateLinkedAccount' })

export type CreateLinkedAccount = typeof CreateLinkedAccountSchema.infer

export const SandboxStateSchema = type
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
  .configure({ ref: 'SandboxState' })

export type SandboxState = typeof SandboxStateSchema.infer

export const SandboxListSortFieldSchema = type(
  "'name' | 'cpu' | 'memoryGib' | 'diskGib' | 'lastActivityAt' | 'createdAt'",
).configure({ ref: 'SandboxListSortField' })

export type SandboxListSortField = typeof SandboxListSortFieldSchema.infer

export const SandboxListSortDirectionSchema = type("'asc' | 'desc'").configure({
  ref: 'SandboxListSortDirection',
})

export type SandboxListSortDirection = typeof SandboxListSortDirectionSchema.infer

export const SandboxDesiredStateSchema = type(
  "'destroyed' | 'started' | 'stopped' | 'resized' | 'archived' | 'paused'",
)
  .describe('The desired state of the sandbox')
  .configure({ ref: 'SandboxDesiredState' })

export type SandboxDesiredState = typeof SandboxDesiredStateSchema.infer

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
}).configure({ ref: 'SandboxListItem' })

export type SandboxListItem = typeof SandboxListItemSchema.infer

export const ListSandboxesResponseSchema = type({
  items: type(SandboxListItemSchema).array().describe('List of results for the current page'),
  nextCursor: type('string | null').describe('Cursor for the next page of results'),
}).configure({ ref: 'ListSandboxesResponse' })

export type ListSandboxesResponse = typeof ListSandboxesResponseSchema.infer

export const SandboxVolumeSchema = type({
  volumeId: type('string').describe(
    'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
  ),
  mountPath: type('string').describe('The mount path for the volume'),
  'subpath?': type('string').describe(
    'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
  ),
}).configure({ ref: 'SandboxVolume' })

export type SandboxVolume = typeof SandboxVolumeSchema.infer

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
}).configure({ ref: 'BuildInfo' })

export type BuildInfo = typeof BuildInfoSchema.infer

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
}).configure({ ref: 'Sandbox' })

export type Sandbox = typeof SandboxSchema.infer

export const PaginatedSandboxesDeprecatedSchema = type({
  items: type(SandboxSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
}).configure({ ref: 'PaginatedSandboxes_deprecated' })

export type PaginatedSandboxesDeprecated = typeof PaginatedSandboxesDeprecatedSchema.infer

export const CreateBuildInfoSchema = type({
  dockerfileContent: type('string').describe('The Dockerfile content used for the build'),
  'contextHashes?': type('string[]').describe('The context hashes used for the build'),
}).configure({ ref: 'CreateBuildInfo' })

export type CreateBuildInfo = typeof CreateBuildInfoSchema.infer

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
}).configure({ ref: 'CreateSandbox' })

export type CreateSandbox = typeof CreateSandboxSchema.infer

export const ResizeSandboxSchema = type({
  'cpu?': type('number.integer >= 1').describe('CPU cores to allocate to the sandbox (minimum: 1)'),
  'memory?': type('number.integer >= 1').describe(
    'Memory in GB to allocate to the sandbox (minimum: 1)',
  ),
  'disk?': type('number.integer >= 1').describe(
    'Disk space in GB to allocate to the sandbox (can only be increased)',
  ),
}).configure({ ref: 'ResizeSandbox' })

export type ResizeSandbox = typeof ResizeSandboxSchema.infer

export const SandboxLabelsSchema = type({
  labels: type({ '[string]': 'string' }).describe('Key-value pairs of labels'),
}).configure({ ref: 'SandboxLabels' })

export type SandboxLabels = typeof SandboxLabelsSchema.infer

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
}).configure({ ref: 'UpdateSandboxStateDto' })

export type UpdateSandboxStateDto = typeof UpdateSandboxStateDtoSchema.infer

export const CreateSandboxSnapshotSchema = type({
  name: type('string').describe('Name for the new snapshot'),
  'includeMemory?': type('boolean').describe(
    "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
  ),
}).configure({ ref: 'CreateSandboxSnapshot' })

export type CreateSandboxSnapshot = typeof CreateSandboxSnapshotSchema.infer

export const ForkSandboxSchema = type({
  'name?': type('string').describe(
    'The name for the forked sandbox. If not provided, a unique name will be generated.',
  ),
}).configure({ ref: 'ForkSandbox' })

export type ForkSandbox = typeof ForkSandboxSchema.infer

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
}).configure({ ref: 'UpdateSandboxNetworkSettings' })

export type UpdateSandboxNetworkSettings = typeof UpdateSandboxNetworkSettingsSchema.infer

export const PortPreviewUrlSchema = type({
  sandboxId: type('string').describe('ID of the sandbox'),
  url: type('string').describe('Preview url'),
  token: type('string').describe('Access token'),
}).configure({ ref: 'PortPreviewUrl' })

export type PortPreviewUrl = typeof PortPreviewUrlSchema.infer

export const SignedPortPreviewUrlSchema = type({
  sandboxId: type('string').describe('ID of the sandbox'),
  port: type('number.integer').describe('Port number of the signed preview URL'),
  token: type('string').describe('Token of the signed preview URL'),
  url: type('string').describe('Signed preview url'),
}).configure({ ref: 'SignedPortPreviewUrl' })

export type SignedPortPreviewUrl = typeof SignedPortPreviewUrlSchema.infer

export const UrlSchema = type({ url: type('string').describe('URL response') }).configure({
  ref: 'Url',
})

export type Url = typeof UrlSchema.infer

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
}).configure({ ref: 'SshAccessDto' })

export type SshAccessDto = typeof SshAccessDtoSchema.infer

export const SshAccessValidationDtoSchema = type({
  valid: type('boolean').describe('Whether the SSH access token is valid'),
  sandboxId: type('string').describe('ID of the sandbox this SSH access is for'),
}).configure({ ref: 'SshAccessValidationDto' })

export type SshAccessValidationDto = typeof SshAccessValidationDtoSchema.infer

export const ToolboxProxyUrlSchema = type({
  url: type('string').describe('The toolbox proxy URL for the sandbox'),
}).configure({ ref: 'ToolboxProxyUrl' })

export type ToolboxProxyUrl = typeof ToolboxProxyUrlSchema.infer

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
}).configure({ ref: 'RegionQuota' })

export type RegionQuota = typeof RegionQuotaSchema.infer

export const CreateRunnerSchema = type({
  regionId: 'string',
  name: 'string',
  'tags?': type('string[]').describe('Tags to associate with the runner'),
}).configure({ ref: 'CreateRunner' })

export type CreateRunner = typeof CreateRunnerSchema.infer

export const CreateRunnerResponseSchema = type({
  id: type('string').describe('The ID of the runner'),
  apiKey: type('string').describe('The API key for the runner'),
}).configure({ ref: 'CreateRunnerResponse' })

export type CreateRunnerResponse = typeof CreateRunnerResponseSchema.infer

export const RunnerStateSchema = type(
  "'initializing' | 'ready' | 'disabled' | 'decommissioned' | 'unresponsive'",
)
  .describe('The state of the runner')
  .configure({ ref: 'RunnerState' })

export type RunnerState = typeof RunnerStateSchema.infer

export const RunnerClassSchema = type("'container'")
  .describe(
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
  )
  .configure({ ref: 'RunnerClass' })

export type RunnerClass = typeof RunnerClassSchema.infer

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
}).configure({ ref: 'RunnerFull' })

export type RunnerFull = typeof RunnerFullSchema.infer

export const RunnerSnapshotDtoSchema = type({
  runnerSnapshotId: type('string').describe('Runner snapshot ID'),
  runnerId: type('string').describe('Runner ID'),
  'runnerDomain?': type('string').describe('Runner domain'),
}).configure({ ref: 'RunnerSnapshotDto' })

export type RunnerSnapshotDto = typeof RunnerSnapshotDtoSchema.infer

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
}).configure({ ref: 'Runner' })

export type Runner = typeof RunnerSchema.infer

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
}).configure({ ref: 'RunnerHealthMetrics' })

export type RunnerHealthMetrics = typeof RunnerHealthMetricsSchema.infer

export const RunnerServiceHealthSchema = type({
  serviceName: type('string').describe('Name of the service being checked'),
  healthy: type('boolean').describe('Whether the service is healthy'),
  'errorReason?': type('string').describe('Error reason if the service is unhealthy'),
}).configure({ ref: 'RunnerServiceHealth' })

export type RunnerServiceHealth = typeof RunnerServiceHealthSchema.infer

export const RunnerHealthcheckSchema = type({
  'metrics?': RunnerHealthMetricsSchema.describe('Runner metrics'),
  'serviceHealth?': type(RunnerServiceHealthSchema)
    .array()
    .describe('Health status of individual services on the runner'),
  'domain?': type('string').describe('Runner domain'),
  'proxyUrl?': type('string').describe('Runner proxy URL'),
  'apiUrl?': type('string').describe('Runner API URL'),
  appVersion: type('string').describe('Runner app version'),
}).configure({ ref: 'RunnerHealthcheck' })

export type RunnerHealthcheck = typeof RunnerHealthcheckSchema.infer

export const ProjectDirResponseSchema = type({ 'dir?': 'string' }).configure({
  ref: 'ProjectDirResponse',
})

export type ProjectDirResponse = typeof ProjectDirResponseSchema.infer

export const UserHomeDirResponseSchema = type({ 'dir?': 'string' }).configure({
  ref: 'UserHomeDirResponse',
})

export type UserHomeDirResponse = typeof UserHomeDirResponseSchema.infer

export const WorkDirResponseSchema = type({ 'dir?': 'string' }).configure({
  ref: 'WorkDirResponse',
})

export type WorkDirResponse = typeof WorkDirResponseSchema.infer

export const FileInfoSchema = type({
  name: 'string',
  isDir: 'boolean',
  size: 'number',
  modTime: 'string',
  mode: 'string',
  permissions: 'string',
  owner: 'string',
  group: 'string',
}).configure({ ref: 'FileInfo' })

export type FileInfo = typeof FileInfoSchema.infer

export const DownloadFilesSchema = type({
  paths: type('string[]').describe('List of remote file paths to download'),
}).configure({ ref: 'DownloadFiles' })

export type DownloadFiles = typeof DownloadFilesSchema.infer

export const MatchSchema = type({ file: 'string', line: 'number', content: 'string' }).configure({
  ref: 'Match',
})

export type Match = typeof MatchSchema.infer

export const ReplaceRequestSchema = type({
  files: 'string[]',
  pattern: 'string',
  newValue: 'string',
}).configure({ ref: 'ReplaceRequest' })

export type ReplaceRequest = typeof ReplaceRequestSchema.infer

export const ReplaceResultSchema = type({
  'file?': 'string',
  'success?': 'boolean',
  'error?': 'string',
}).configure({ ref: 'ReplaceResult' })

export type ReplaceResult = typeof ReplaceResultSchema.infer

export const SearchFilesResponseSchema = type({ files: 'string[]' }).configure({
  ref: 'SearchFilesResponse',
})

export type SearchFilesResponse = typeof SearchFilesResponseSchema.infer

export const UploadFileSchema = type({ file: 'File', path: 'string' }).configure({
  ref: 'UploadFile',
})

export type UploadFile = typeof UploadFileSchema.infer

export const GitAddRequestSchema = type({
  path: 'string',
  files: type('string[]').describe('files to add (use . for all files)'),
}).configure({ ref: 'GitAddRequest' })

export type GitAddRequest = typeof GitAddRequestSchema.infer

export const ListBranchResponseSchema = type({ branches: 'string[]' }).configure({
  ref: 'ListBranchResponse',
})

export type ListBranchResponse = typeof ListBranchResponseSchema.infer

export const GitBranchRequestSchema = type({ path: 'string', name: 'string' }).configure({
  ref: 'GitBranchRequest',
})

export type GitBranchRequest = typeof GitBranchRequestSchema.infer

export const GitDeleteBranchRequestSchema = type({ path: 'string', name: 'string' }).configure({
  ref: 'GitDeleteBranchRequest',
})

export type GitDeleteBranchRequest = typeof GitDeleteBranchRequestSchema.infer

export const GitCloneRequestSchema = type({
  url: 'string',
  path: 'string',
  'username?': 'string',
  'password?': 'string',
  'branch?': 'string',
  'commit_id?': 'string',
}).configure({ ref: 'GitCloneRequest' })

export type GitCloneRequest = typeof GitCloneRequestSchema.infer

export const GitCommitRequestSchema = type({
  path: 'string',
  message: 'string',
  author: 'string',
  email: 'string',
  'allow_empty?': type('boolean').describe(
    'Allow creating an empty commit when no changes are staged',
  ),
}).configure({ ref: 'GitCommitRequest' })

export type GitCommitRequest = typeof GitCommitRequestSchema.infer

export const GitCommitResponseSchema = type({ hash: 'string' }).configure({
  ref: 'GitCommitResponse',
})

export type GitCommitResponse = typeof GitCommitResponseSchema.infer

export const GitCommitInfoSchema = type({
  hash: 'string',
  message: 'string',
  author: 'string',
  email: 'string',
  timestamp: 'string',
}).configure({ ref: 'GitCommitInfo' })

export type GitCommitInfo = typeof GitCommitInfoSchema.infer

export const GitRepoRequestSchema = type({
  path: 'string',
  'username?': 'string',
  'password?': 'string',
}).configure({ ref: 'GitRepoRequest' })

export type GitRepoRequest = typeof GitRepoRequestSchema.infer

export const GitCheckoutRequestSchema = type({ path: 'string', branch: 'string' }).configure({
  ref: 'GitCheckoutRequest',
})

export type GitCheckoutRequest = typeof GitCheckoutRequestSchema.infer

export const FileStatusSchema = type({
  name: 'string',
  staging: 'string',
  worktree: 'string',
  extra: 'string',
}).configure({ ref: 'FileStatus' })

export type FileStatus = typeof FileStatusSchema.infer

export const GitStatusSchema = type({
  currentBranch: 'string',
  fileStatus: type(FileStatusSchema).array(),
  'ahead?': 'number',
  'behind?': 'number',
  'branchPublished?': 'boolean',
}).configure({ ref: 'GitStatus' })

export type GitStatus = typeof GitStatusSchema.infer

export const ExecuteRequestSchema = type({
  command: 'string',
  'cwd?': type('string').describe('Current working directory'),
  'timeout?': type('number').describe('Timeout in seconds, defaults to 10 seconds'),
}).configure({ ref: 'ExecuteRequest' })

export type ExecuteRequest = typeof ExecuteRequestSchema.infer

export const ExecuteResponseSchema = type({
  exitCode: type('number').describe('Exit code'),
  result: type('string').describe('Command output'),
}).configure({ ref: 'ExecuteResponse' })

export type ExecuteResponse = typeof ExecuteResponseSchema.infer

export const CommandSchema = type({
  id: type('string').describe('The ID of the command'),
  command: type('string').describe('The command that was executed'),
  'exitCode?': type('number').describe('The exit code of the command'),
}).configure({ ref: 'Command' })

export type Command = typeof CommandSchema.infer

export const SessionSchema = type({
  sessionId: type('string').describe('The ID of the session'),
  commands: type(type(CommandSchema).array())
    .or('null')
    .describe('The list of commands executed in this session'),
}).configure({ ref: 'Session' })

export type Session = typeof SessionSchema.infer

export const CreateSessionRequestSchema = type({
  sessionId: type('string').describe('The ID of the session'),
}).configure({ ref: 'CreateSessionRequest' })

export type CreateSessionRequest = typeof CreateSessionRequestSchema.infer

export const SessionExecuteRequestSchema = type({
  command: type('string').describe('The command to execute'),
  'runAsync?': type('boolean').describe('Whether to execute the command asynchronously'),
  'async?': type('boolean').describe(
    'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
  ),
}).configure({ ref: 'SessionExecuteRequest' })

export type SessionExecuteRequest = typeof SessionExecuteRequestSchema.infer

export const SessionExecuteResponseSchema = type({
  'cmdId?': type('string').describe('The ID of the executed command'),
  'output?': type('string').describe(
    'The output of the executed command marked with stdout and stderr prefixes',
  ),
  'exitCode?': type('number').describe('The exit code of the executed command'),
}).configure({ ref: 'SessionExecuteResponse' })

export type SessionExecuteResponse = typeof SessionExecuteResponseSchema.infer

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
}).configure({ ref: 'PtySessionInfo' })

export type PtySessionInfo = typeof PtySessionInfoSchema.infer

export const PtyListResponseSchema = type({
  sessions: type(PtySessionInfoSchema).array().describe('List of active PTY sessions'),
}).configure({ ref: 'PtyListResponse' })

export type PtyListResponse = typeof PtyListResponseSchema.infer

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
}).configure({ ref: 'PtyCreateRequest' })

export type PtyCreateRequest = typeof PtyCreateRequestSchema.infer

export const PtyCreateResponseSchema = type({
  sessionId: type('string').describe('The unique identifier for the created PTY session'),
}).configure({ ref: 'PtyCreateResponse' })

export type PtyCreateResponse = typeof PtyCreateResponseSchema.infer

export const PtyResizeRequestSchema = type({
  cols: type('number').describe('Number of terminal columns'),
  rows: type('number').describe('Number of terminal rows'),
}).configure({ ref: 'PtyResizeRequest' })

export type PtyResizeRequest = typeof PtyResizeRequestSchema.infer

export const PositionSchema = type({ line: 'number', character: 'number' }).configure({
  ref: 'Position',
})

export type Position = typeof PositionSchema.infer

export const CompletionContextSchema = type({
  triggerKind: 'number',
  'triggerCharacter?': 'string',
}).configure({ ref: 'CompletionContext' })

export type CompletionContext = typeof CompletionContextSchema.infer

export const LspCompletionParamsSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
  uri: type('string').describe('Document URI'),
  position: PositionSchema,
  'context?': CompletionContextSchema,
}).configure({ ref: 'LspCompletionParams' })

export type LspCompletionParams = typeof LspCompletionParamsSchema.infer

export const CompletionItemSchema = type({
  label: 'string',
  'kind?': 'number',
  'detail?': 'string',
  'documentation?': type({}),
  'sortText?': 'string',
  'filterText?': 'string',
  'insertText?': 'string',
}).configure({ ref: 'CompletionItem' })

export type CompletionItem = typeof CompletionItemSchema.infer

export const CompletionListSchema = type({
  isIncomplete: 'boolean',
  items: type(CompletionItemSchema).array(),
}).configure({ ref: 'CompletionList' })

export type CompletionList = typeof CompletionListSchema.infer

export const LspDocumentRequestSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
  uri: type('string').describe('Document URI'),
}).configure({ ref: 'LspDocumentRequest' })

export type LspDocumentRequest = typeof LspDocumentRequestSchema.infer

export const RangeSchema = type({ start: PositionSchema, end: PositionSchema }).configure({
  ref: 'Range',
})

export type Range = typeof RangeSchema.infer

export const LspLocationSchema = type({ range: RangeSchema, uri: 'string' }).configure({
  ref: 'LspLocation',
})

export type LspLocation = typeof LspLocationSchema.infer

export const LspSymbolSchema = type({
  kind: 'number',
  location: LspLocationSchema,
  name: 'string',
}).configure({ ref: 'LspSymbol' })

export type LspSymbol = typeof LspSymbolSchema.infer

export const LspServerRequestSchema = type({
  languageId: type('string').describe('Language identifier'),
  pathToProject: type('string').describe('Path to the project'),
}).configure({ ref: 'LspServerRequest' })

export type LspServerRequest = typeof LspServerRequestSchema.infer

export const ComputerUseStartResponseSchema = type({
  message: type('string').describe(
    'A message indicating the result of starting computer use processes',
  ),
  status: type({}).describe('Status information about all VNC desktop processes after starting'),
}).configure({ ref: 'ComputerUseStartResponse' })

export type ComputerUseStartResponse = typeof ComputerUseStartResponseSchema.infer

export const ComputerUseStopResponseSchema = type({
  message: type('string').describe(
    'A message indicating the result of stopping computer use processes',
  ),
  status: type({}).describe('Status information about all VNC desktop processes after stopping'),
}).configure({ ref: 'ComputerUseStopResponse' })

export type ComputerUseStopResponse = typeof ComputerUseStopResponseSchema.infer

export const ComputerUseStatusResponseSchema = type({
  status: type("'active' | 'partial' | 'inactive' | 'error'").describe(
    'Status of computer use services (active, partial, inactive, error)',
  ),
}).configure({ ref: 'ComputerUseStatusResponse' })

export type ComputerUseStatusResponse = typeof ComputerUseStatusResponseSchema.infer

export const ProcessStatusResponseSchema = type({
  processName: type('string').describe('The name of the VNC process being checked'),
  running: type('boolean').describe('Whether the specified VNC process is currently running'),
}).configure({ ref: 'ProcessStatusResponse' })

export type ProcessStatusResponse = typeof ProcessStatusResponseSchema.infer

export const ProcessRestartResponseSchema = type({
  message: type('string').describe('A message indicating the result of restarting the process'),
  processName: type('string').describe('The name of the VNC process that was restarted'),
}).configure({ ref: 'ProcessRestartResponse' })

export type ProcessRestartResponse = typeof ProcessRestartResponseSchema.infer

export const ProcessLogsResponseSchema = type({
  processName: type('string').describe('The name of the VNC process whose logs were retrieved'),
  logs: type('string').describe('The log output from the specified VNC process'),
}).configure({ ref: 'ProcessLogsResponse' })

export type ProcessLogsResponse = typeof ProcessLogsResponseSchema.infer

export const ProcessErrorsResponseSchema = type({
  processName: type('string').describe(
    'The name of the VNC process whose error logs were retrieved',
  ),
  errors: type('string').describe('The error log output from the specified VNC process'),
}).configure({ ref: 'ProcessErrorsResponse' })

export type ProcessErrorsResponse = typeof ProcessErrorsResponseSchema.infer

export const MousePositionSchema = type({
  x: type('number').describe('The X coordinate of the mouse cursor position'),
  y: type('number').describe('The Y coordinate of the mouse cursor position'),
}).configure({ ref: 'MousePosition' })

export type MousePosition = typeof MousePositionSchema.infer

export const MouseMoveRequestSchema = type({
  x: type('number').describe('The target X coordinate to move the mouse cursor to'),
  y: type('number').describe('The target Y coordinate to move the mouse cursor to'),
}).configure({ ref: 'MouseMoveRequest' })

export type MouseMoveRequest = typeof MouseMoveRequestSchema.infer

export const MouseMoveResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the mouse cursor ended up'),
  y: type('number').describe('The actual Y coordinate where the mouse cursor ended up'),
}).configure({ ref: 'MouseMoveResponse' })

export type MouseMoveResponse = typeof MouseMoveResponseSchema.infer

export const MouseClickRequestSchema = type({
  x: type('number').describe('The X coordinate where to perform the mouse click'),
  y: type('number').describe('The Y coordinate where to perform the mouse click'),
  'button?': type('string').describe(
    'The mouse button to click (left, right, middle). Defaults to left',
  ),
  'double?': type('boolean').describe(
    'Whether to perform a double-click instead of a single click',
  ),
}).configure({ ref: 'MouseClickRequest' })

export type MouseClickRequest = typeof MouseClickRequestSchema.infer

export const MouseClickResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the click occurred'),
  y: type('number').describe('The actual Y coordinate where the click occurred'),
}).configure({ ref: 'MouseClickResponse' })

export type MouseClickResponse = typeof MouseClickResponseSchema.infer

export const MouseDragRequestSchema = type({
  startX: type('number').describe('The starting X coordinate for the drag operation'),
  startY: type('number').describe('The starting Y coordinate for the drag operation'),
  endX: type('number').describe('The ending X coordinate for the drag operation'),
  endY: type('number').describe('The ending Y coordinate for the drag operation'),
  'button?': type('string').describe(
    'The mouse button to use for dragging (left, right, middle). Defaults to left',
  ),
}).configure({ ref: 'MouseDragRequest' })

export type MouseDragRequest = typeof MouseDragRequestSchema.infer

export const MouseDragResponseSchema = type({
  x: type('number').describe('The actual X coordinate where the drag ended'),
  y: type('number').describe('The actual Y coordinate where the drag ended'),
}).configure({ ref: 'MouseDragResponse' })

export type MouseDragResponse = typeof MouseDragResponseSchema.infer

export const MouseScrollRequestSchema = type({
  x: type('number').describe('The X coordinate where to perform the scroll operation'),
  y: type('number').describe('The Y coordinate where to perform the scroll operation'),
  direction: type('string').describe('The scroll direction (up, down)'),
  'amount?': type('number').describe('The number of scroll units to scroll. Defaults to 1'),
}).configure({ ref: 'MouseScrollRequest' })

export type MouseScrollRequest = typeof MouseScrollRequestSchema.infer

export const MouseScrollResponseSchema = type({
  success: type('boolean').describe('Whether the mouse scroll operation was successful'),
}).configure({ ref: 'MouseScrollResponse' })

export type MouseScrollResponse = typeof MouseScrollResponseSchema.infer

export const KeyboardTypeRequestSchema = type({
  text: type('string').describe('The text to type using the keyboard'),
  'delay?': type('number').describe('Delay in milliseconds between keystrokes. Defaults to 0'),
}).configure({ ref: 'KeyboardTypeRequest' })

export type KeyboardTypeRequest = typeof KeyboardTypeRequestSchema.infer

export const KeyboardPressRequestSchema = type({
  key: type('string').describe('The key to press (e.g., a, b, c, enter, space, etc.)'),
  'modifiers?': type('string[]').describe(
    'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
  ),
}).configure({ ref: 'KeyboardPressRequest' })

export type KeyboardPressRequest = typeof KeyboardPressRequestSchema.infer

export const KeyboardHotkeyRequestSchema = type({
  keys: type('string').describe(
    'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
  ),
}).configure({ ref: 'KeyboardHotkeyRequest' })

export type KeyboardHotkeyRequest = typeof KeyboardHotkeyRequestSchema.infer

export const ScreenshotResponseSchema = type({
  screenshot: type('string').describe('Base64 encoded screenshot image data'),
  'cursorPosition?': type({}).describe('The current cursor position when the screenshot was taken'),
  'sizeBytes?': type('number').describe('The size of the screenshot data in bytes'),
}).configure({ ref: 'ScreenshotResponse' })

export type ScreenshotResponse = typeof ScreenshotResponseSchema.infer

export const RegionScreenshotResponseSchema = type({
  screenshot: type('string').describe(
    'Base64 encoded screenshot image data of the specified region',
  ),
  'cursorPosition?': type({}).describe(
    'The current cursor position when the region screenshot was taken',
  ),
  'sizeBytes?': type('number').describe('The size of the screenshot data in bytes'),
}).configure({ ref: 'RegionScreenshotResponse' })

export type RegionScreenshotResponse = typeof RegionScreenshotResponseSchema.infer

export const CompressedScreenshotResponseSchema = type({
  screenshot: type('string').describe('Base64 encoded compressed screenshot image data'),
  'cursorPosition?': type({}).describe(
    'The current cursor position when the compressed screenshot was taken',
  ),
  'sizeBytes?': type('number').describe('The size of the compressed screenshot data in bytes'),
}).configure({ ref: 'CompressedScreenshotResponse' })

export type CompressedScreenshotResponse = typeof CompressedScreenshotResponseSchema.infer

export const DisplayInfoResponseSchema = type({
  displays: type(type({}))
    .array()
    .describe('Array of display information for all connected displays'),
}).configure({ ref: 'DisplayInfoResponse' })

export type DisplayInfoResponse = typeof DisplayInfoResponseSchema.infer

export const WindowsResponseSchema = type({
  windows: type(type({})).array().describe('Array of window information for all visible windows'),
  count: type('number').describe('The total number of windows found'),
}).configure({ ref: 'WindowsResponse' })

export type WindowsResponse = typeof WindowsResponseSchema.infer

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
}).configure({ ref: 'CreateSnapshot' })

export type CreateSnapshot = typeof CreateSnapshotSchema.infer

export const SnapshotStateSchema = type(
  "'building' | 'pending' | 'pulling' | 'active' | 'inactive' | 'error' | 'build_failed' | 'removing'",
).configure({ ref: 'SnapshotState' })

export type SnapshotState = typeof SnapshotStateSchema.infer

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
}).configure({ ref: 'SnapshotDto' })

export type SnapshotDto = typeof SnapshotDtoSchema.infer

export const PaginatedSnapshotsSchema = type({
  items: type(SnapshotDtoSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
}).configure({ ref: 'PaginatedSnapshots' })

export type PaginatedSnapshots = typeof PaginatedSnapshotsSchema.infer

export const VolumeStateSchema = type(
  "'creating' | 'ready' | 'pending_create' | 'pending_delete' | 'deleting' | 'deleted' | 'error'",
)
  .describe('Volume state')
  .configure({ ref: 'VolumeState' })

export type VolumeState = typeof VolumeStateSchema.infer

export const VolumeDtoSchema = type({
  id: type('string').describe('Volume ID'),
  name: type('string').describe('Volume name'),
  organizationId: type('string').describe('Organization ID'),
  state: VolumeStateSchema.describe('Volume state'),
  createdAt: type('string').describe('Creation timestamp'),
  updatedAt: type('string').describe('Last update timestamp'),
  'lastUsedAt?': type('string | null').describe('Last used timestamp'),
  errorReason: type('string | null').describe('The error reason of the volume'),
}).configure({ ref: 'VolumeDto' })

export type VolumeDto = typeof VolumeDtoSchema.infer

export const CreateVolumeSchema = type({ name: 'string' }).configure({ ref: 'CreateVolume' })

export type CreateVolume = typeof CreateVolumeSchema.infer

export const JobStatusSchema = type("'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'").configure(
  { ref: 'JobStatus' },
)

export type JobStatus = typeof JobStatusSchema.infer

export const JobTypeSchema = type(
  "'CREATE_SANDBOX' | 'START_SANDBOX' | 'STOP_SANDBOX' | 'DESTROY_SANDBOX' | 'RESIZE_SANDBOX' | 'CREATE_BACKUP' | 'BUILD_SNAPSHOT' | 'PULL_SNAPSHOT' | 'RECOVER_SANDBOX' | 'INSPECT_SNAPSHOT_IN_REGISTRY' | 'REMOVE_SNAPSHOT' | 'UPDATE_SANDBOX_NETWORK_SETTINGS' | 'SNAPSHOT_SANDBOX' | 'FORK_SANDBOX' | 'PAUSE_SANDBOX'",
)
  .describe('The type of the job')
  .configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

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
}).configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const PaginatedJobsSchema = type({
  items: type(JobSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
}).configure({ ref: 'PaginatedJobs' })

export type PaginatedJobs = typeof PaginatedJobsSchema.infer

export const PollJobsResponseSchema = type({
  jobs: type(JobSchema).array().describe('List of jobs'),
}).configure({ ref: 'PollJobsResponse' })

export type PollJobsResponse = typeof PollJobsResponseSchema.infer

export const UpdateJobStatusSchema = type({
  status: JobStatusSchema.describe('The new status of the job'),
  'errorMessage?': type('string').describe('Error message if the job failed'),
  'resultMetadata?': type('string').describe('Result metadata for the job'),
}).configure({ ref: 'UpdateJobStatus' })

export type UpdateJobStatus = typeof UpdateJobStatusSchema.infer

export const CreateDockerRegistrySchema = type({
  name: type('string').describe('Registry name'),
  url: type('string').describe('Registry URL'),
  username: type('string').describe('Registry username'),
  password: type('string').describe('Registry password'),
  'project?': type('string').describe('Registry project'),
}).configure({ ref: 'CreateDockerRegistry' })

export type CreateDockerRegistry = typeof CreateDockerRegistrySchema.infer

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
}).configure({ ref: 'DockerRegistry' })

export type DockerRegistry = typeof DockerRegistrySchema.infer

export const RegistryPushAccessDtoSchema = type({
  username: type('string').describe('Temporary username for registry authentication'),
  secret: type('string').describe('Temporary secret for registry authentication'),
  registryUrl: type('string').describe('Registry URL'),
  registryId: type('string').describe('Registry ID'),
  project: type('string').describe('Registry project ID'),
  expiresAt: type('string').describe('Token expiration time in ISO format'),
}).configure({ ref: 'RegistryPushAccessDto' })

export type RegistryPushAccessDto = typeof RegistryPushAccessDtoSchema.infer

export const UpdateDockerRegistrySchema = type({
  name: type('string').describe('Registry name'),
  url: type('string').describe('Registry URL'),
  username: type('string').describe('Registry username'),
  'password?': type('string').describe('Registry password'),
  'project?': type('string').describe('Registry project'),
}).configure({ ref: 'UpdateDockerRegistry' })

export type UpdateDockerRegistry = typeof UpdateDockerRegistrySchema.infer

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
}).configure({ ref: 'AdminCreateRunner' })

export type AdminCreateRunner = typeof AdminCreateRunnerSchema.infer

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
}).configure({ ref: 'CreateOrganizationQuota' })

export type CreateOrganizationQuota = typeof CreateOrganizationQuotaSchema.infer

export const CreateUserSchema = type({
  id: 'string',
  name: 'string',
  'email?': 'string',
  'personalOrganizationQuota?': CreateOrganizationQuotaSchema,
  'personalOrganizationDefaultRegionId?': 'string',
  'role?': "'admin' | 'user'",
  'emailVerified?': 'boolean',
}).configure({ ref: 'CreateUser' })

export type CreateUser = typeof CreateUserSchema.infer

export const WebhookEventSchema = type(
  "'sandbox.created' | 'sandbox.state.updated' | 'snapshot.created' | 'snapshot.state.updated' | 'snapshot.removed' | 'volume.created' | 'volume.state.updated'",
)
  .describe('The type of event being sent')
  .configure({ ref: 'WebhookEvent' })

export type WebhookEvent = typeof WebhookEventSchema.infer

export const SendWebhookDtoSchema = type({
  eventType: WebhookEventSchema.describe('The type of event being sent'),
  payload: type({}).describe('The payload data to send'),
  'eventId?': type('string').describe('Optional event ID for idempotency'),
}).configure({ ref: 'SendWebhookDto' })

export type SendWebhookDto = typeof SendWebhookDtoSchema.infer

export const SetSnapshotGeneralStatusDtoSchema = type({
  general: type('boolean').describe('Whether the snapshot is general'),
}).configure({ ref: 'SetSnapshotGeneralStatusDto' })

export type SetSnapshotGeneralStatusDto = typeof SetSnapshotGeneralStatusDtoSchema.infer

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
}).configure({ ref: 'AuditLog' })

export type AuditLog = typeof AuditLogSchema.infer

export const PaginatedAuditLogsSchema = type({
  items: type(AuditLogSchema).array(),
  total: 'number',
  page: 'number',
  totalPages: 'number',
  'nextToken?': type('string').describe('Token for next page in cursor-based pagination'),
}).configure({ ref: 'PaginatedAuditLogs' })

export type PaginatedAuditLogs = typeof PaginatedAuditLogsSchema.infer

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
}).configure({ ref: 'CreateOrganizationRegionQuota' })

export type CreateOrganizationRegionQuota = typeof CreateOrganizationRegionQuotaSchema.infer

export const WebhookAppPortalAccessSchema = type({
  token: type('string').describe('The authentication token for the Svix consumer app portal'),
  url: type('string').describe('The URL to the webhook app portal'),
}).configure({ ref: 'WebhookAppPortalAccess' })

export type WebhookAppPortalAccess = typeof WebhookAppPortalAccessSchema.infer

export const WebhookInitializationStatusSchema = type({
  organizationId: type('string').describe('Organization ID'),
  svixApplicationId: type('string | null').describe('The ID of the Svix application'),
  lastError: type('string | null').describe('The error reason for the last initialization attempt'),
  retryCount: type('number').describe('The number of times the initialization has been attempted'),
  createdAt: type('string').describe('When the webhook initialization was created'),
  updatedAt: type('string').describe('When the webhook initialization was last updated'),
}).configure({ ref: 'WebhookInitializationStatus' })

export type WebhookInitializationStatus = typeof WebhookInitializationStatusSchema.infer

export const StorageAccessDtoSchema = type({
  accessKey: type('string').describe('Access key for storage authentication'),
  secret: type('string').describe('Secret key for storage authentication'),
  sessionToken: type('string').describe('Session token for storage authentication'),
  storageUrl: type('string').describe('Storage URL'),
  organizationId: type('string').describe('Organization ID'),
  bucket: type('string').describe('S3 bucket name'),
}).configure({ ref: 'StorageAccessDto' })

export type StorageAccessDto = typeof StorageAccessDtoSchema.infer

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
}).configure({ ref: 'LogEntry' })

export type LogEntry = typeof LogEntrySchema.infer

export const PaginatedLogsSchema = type({
  items: type(LogEntrySchema).array().describe('List of log entries'),
  total: type('number').describe('Total number of log entries matching the query'),
  page: type('number').describe('Current page number'),
  totalPages: type('number').describe('Total number of pages'),
}).configure({ ref: 'PaginatedLogs' })

export type PaginatedLogs = typeof PaginatedLogsSchema.infer

export const TraceSummarySchema = type({
  traceId: type('string').describe('Unique trace identifier'),
  rootSpanName: type('string').describe('Name of the root span'),
  startTime: type('string').describe('Trace start time'),
  endTime: type('string').describe('Trace end time'),
  durationMs: type('number').describe('Total duration in milliseconds'),
  spanCount: type('number').describe('Number of spans in this trace'),
  'statusCode?': type('string').describe('Status code of the trace'),
}).configure({ ref: 'TraceSummary' })

export type TraceSummary = typeof TraceSummarySchema.infer

export const PaginatedTracesSchema = type({
  items: type(TraceSummarySchema).array().describe('List of trace summaries'),
  total: type('number').describe('Total number of traces matching the query'),
  page: type('number').describe('Current page number'),
  totalPages: type('number').describe('Total number of pages'),
}).configure({ ref: 'PaginatedTraces' })

export type PaginatedTraces = typeof PaginatedTracesSchema.infer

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
}).configure({ ref: 'TraceSpan' })

export type TraceSpan = typeof TraceSpanSchema.infer

export const MetricDataPointSchema = type({
  timestamp: type('string').describe('Timestamp of the data point'),
  value: type('number').describe('Value at this timestamp'),
}).configure({ ref: 'MetricDataPoint' })

export type MetricDataPoint = typeof MetricDataPointSchema.infer

export const MetricSeriesSchema = type({
  metricName: type('string').describe('Name of the metric'),
  dataPoints: type(MetricDataPointSchema).array().describe('Data points for this metric'),
}).configure({ ref: 'MetricSeries' })

export type MetricSeries = typeof MetricSeriesSchema.infer

export const MetricsResponseSchema = type({
  series: type(MetricSeriesSchema).array().describe('List of metric series'),
}).configure({ ref: 'MetricsResponse' })

export type MetricsResponse = typeof MetricsResponseSchema.infer

export const UploadFileDeprecatedRequestSchema = type({ 'file?': 'File' }).configure({
  ref: 'uploadFile_deprecated_request',
})

export type UploadFileDeprecatedRequest = typeof UploadFileDeprecatedRequestSchema.infer

export const AdminGetWebhookStatus200ResponseSchema = type({ 'enabled?': 'boolean' }).configure({
  ref: 'adminGetWebhookStatus_200_response',
})

export type AdminGetWebhookStatus200Response = typeof AdminGetWebhookStatus200ResponseSchema.infer

export const HealthControllerCheck200ResponseInfoValueSchema = type({
  status: 'string',
  '+': 'delete',
}).configure({ ref: 'HealthController_check_200_response_info_value' })

export type HealthControllerCheck200ResponseInfoValue =
  typeof HealthControllerCheck200ResponseInfoValueSchema.infer

export const HealthControllerCheck200ResponseSchema = type({
  'status?': 'string',
  'info?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'error?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'details?': type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema }),
}).configure({ ref: 'HealthController_check_200_response' })

export type HealthControllerCheck200Response = typeof HealthControllerCheck200ResponseSchema.infer

export const HealthControllerCheck503ResponseSchema = type({
  'status?': 'string',
  'info?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'error?': type(type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema })).or('null'),
  'details?': type({ '[string]': HealthControllerCheck200ResponseInfoValueSchema }),
}).configure({ ref: 'HealthController_check_503_response' })

export type HealthControllerCheck503Response = typeof HealthControllerCheck503ResponseSchema.infer

export const BearerSecurityScheme = {
  bearerFormat: 'JWT',
  description: 'API Key access',
  scheme: 'bearer',
  type: 'http',
}
export const Oauth2SecurityScheme = {
  openIdConnectUrl: 'http://localhost:3000/.well-known/openid-configuration',
  type: 'openIdConnect',
}
