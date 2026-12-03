import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnnouncementSchema = z.object({
  text: z
    .string()
    .meta({ description: 'The announcement text', examples: ['New feature available!'] }),
  learnMoreUrl: z
    .string()
    .meta({
      description: 'URL to learn more about the announcement',
      examples: ['https://example.com/learn-more'],
    })
    .exactOptional(),
})

export type Announcement = z.infer<typeof AnnouncementSchema>

export const PosthogConfigSchema = z.object({
  apiKey: z.string().meta({ description: 'PostHog API key', examples: ['phc_abc123'] }),
  host: z.string().meta({ description: 'PostHog host URL', examples: ['https://app.posthog.com'] }),
})

export type PosthogConfig = z.infer<typeof PosthogConfigSchema>

export const OidcConfigSchema = z.object({
  issuer: z.string().meta({ description: 'OIDC issuer', examples: ['https://auth.example.com'] }),
  clientId: z.string().meta({ description: 'OIDC client ID', examples: ['daytona-client'] }),
  audience: z.string().meta({ description: 'OIDC audience', examples: ['daytona-api'] }),
})

export type OidcConfig = z.infer<typeof OidcConfigSchema>

export const RateLimitEntrySchema = z.object({
  ttl: z
    .number()
    .meta({ description: 'Rate limit TTL in seconds', examples: [60] })
    .exactOptional(),
  limit: z
    .number()
    .meta({ description: 'Rate limit max requests', examples: [100] })
    .exactOptional(),
})

export type RateLimitEntry = z.infer<typeof RateLimitEntrySchema>

export const RateLimitConfigSchema = z.object({
  failedAuth: RateLimitEntrySchema.meta({
    description: 'Failed authentication rate limit',
  }).exactOptional(),
  authenticated: RateLimitEntrySchema.meta({
    description: 'Authenticated rate limit',
  }).exactOptional(),
  sandboxCreate: RateLimitEntrySchema.meta({
    description: 'Sandbox create rate limit',
  }).exactOptional(),
  sandboxLifecycle: RateLimitEntrySchema.meta({
    description: 'Sandbox lifecycle rate limit',
  }).exactOptional(),
})

export type RateLimitConfig = z.infer<typeof RateLimitConfigSchema>

export const DaytonaConfigurationSchema = z
  .object({
    version: z.string().meta({ description: 'Daytona version', examples: ['0.0.1'] }),
    posthog: PosthogConfigSchema.meta({ description: 'PostHog configuration' }).exactOptional(),
    oidc: OidcConfigSchema.meta({ description: 'OIDC configuration' }),
    linkedAccountsEnabled: z
      .boolean()
      .meta({ description: 'Whether linked accounts are enabled', examples: [true] }),
    announcements: z
      .record(z.string(), AnnouncementSchema)
      .meta({
        description: 'System announcements',
        examples: [
          {
            'feature-update': {
              text: 'New feature available!',
              learnMoreUrl: 'https://example.com',
            },
          },
        ],
      }),
    pylonAppId: z
      .string()
      .meta({ description: 'Pylon application ID', examples: ['pylon-app-123'] })
      .exactOptional(),
    proxyTemplateUrl: z
      .string()
      .meta({
        description: 'Proxy template URL',
        examples: ['https://{{PORT}}-{{sandboxId}}.proxy.example.com'],
      }),
    proxyToolboxUrl: z
      .string()
      .meta({
        description: 'Toolbox template URL',
        examples: ['https://proxy.example.com/toolbox'],
      }),
    defaultSnapshot: z
      .string()
      .meta({ description: 'Default snapshot for sandboxes', examples: ['ubuntu:22.04'] }),
    dashboardUrl: z
      .string()
      .meta({ description: 'Dashboard URL', examples: ['https://dashboard.example.com'] }),
    maxAutoArchiveInterval: z
      .number()
      .meta({ description: 'Maximum auto-archive interval in minutes', examples: [43200] }),
    maintananceMode: z
      .boolean()
      .meta({ description: 'Whether maintenance mode is enabled', examples: [false] }),
    environment: z.string().meta({ description: 'Current environment', examples: ['production'] }),
    billingApiUrl: z
      .string()
      .meta({ description: 'Billing API URL', examples: ['https://billing.example.com'] })
      .exactOptional(),
    analyticsApiUrl: z
      .string()
      .meta({ description: 'Analytics API URL', examples: ['https://analytics.example.com'] })
      .exactOptional(),
    sshGatewayCommand: z
      .string()
      .meta({ description: 'SSH Gateway command', examples: ['ssh -p 2222 {{TOKEN}}@localhost'] })
      .exactOptional(),
    sshGatewayPublicKey: z
      .string()
      .meta({
        description: 'Base64 encoded SSH Gateway public key',
        examples: ['ssh-gateway-public-key'],
      })
      .exactOptional(),
    rateLimit: RateLimitConfigSchema.meta({
      description: 'Rate limit configuration',
    }).exactOptional(),
  })
  .meta({
    examples: [
      {
        dashboardUrl: 'https://dashboard.example.com',
        rateLimit: '',
        analyticsApiUrl: 'https://analytics.example.com',
        sshGatewayPublicKey: 'ssh-gateway-public-key',
        billingApiUrl: 'https://billing.example.com',
        linkedAccountsEnabled: true,
        version: '0.0.1',
        oidc: '',
        proxyToolboxUrl: 'https://proxy.example.com/toolbox',
        posthog: '',
        maxAutoArchiveInterval: 43200,
        pylonAppId: 'pylon-app-123',
        proxyTemplateUrl: 'https://{{PORT}}-{{sandboxId}}.proxy.example.com',
        maintananceMode: false,
        environment: 'production',
        defaultSnapshot: 'ubuntu:22.04',
        sshGatewayCommand: 'ssh -p 2222 {{TOKEN}}@localhost',
        announcements: {
          'feature-update': { text: 'New feature available!', learnMoreUrl: 'https://example.com' },
        },
      },
    ],
  })

export type DaytonaConfiguration = z.infer<typeof DaytonaConfigurationSchema>

export const CreateApiKeySchema = z
  .object({
    name: z.string().meta({ description: 'The name of the API key', examples: ['My API Key'] }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({
        description:
          'The list of organization resource permissions explicitly assigned to the API key',
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the API key expires', examples: ['2025-06-09T12:00:00Z'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  })

export type CreateApiKey = z.infer<typeof CreateApiKeySchema>

export const ApiKeyResponseSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the API key', examples: ['My API Key'] }),
    value: z
      .string()
      .meta({ description: 'The API key value', examples: ['bb_sk_1234567890abcdef'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the API key was created', examples: ['2024-03-14T12:00:00Z'] }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({
        description: 'The list of organization resource permissions assigned to the API key',
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the API key expires', examples: ['2025-06-09T12:00:00Z'] }),
  })
  .meta({
    examples: [
      {
        createdAt: '2024-03-14T12:00:00Z',
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        value: 'bb_sk_1234567890abcdef',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  })

export type ApiKeyResponse = z.infer<typeof ApiKeyResponseSchema>

export const ApiKeyListSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the API key', examples: ['My API Key'] }),
    value: z
      .string()
      .meta({ description: 'The masked API key value', examples: ['bb_********************def'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the API key was created', examples: ['2024-03-14T12:00:00Z'] }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({
        description: 'The list of organization resource permissions assigned to the API key',
      }),
    lastUsedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the API key was last used', examples: ['2024-03-14T12:00:00Z'] }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the API key expires', examples: ['2024-03-14T12:00:00Z'] }),
    userId: z
      .string()
      .meta({ description: 'The user ID of the user who created the API key', examples: ['123'] }),
  })
  .meta({
    examples: [
      {
        createdAt: '2024-03-14T12:00:00Z',
        lastUsedAt: '2024-03-14T12:00:00Z',
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        value: 'bb_********************def',
        userId: '123',
        expiresAt: '2024-03-14T12:00:00Z',
      },
    ],
  })

export type ApiKeyList = z.infer<typeof ApiKeyListSchema>

export const OrganizationRoleSchema = z
  .object({
    id: z.string().meta({ description: 'Role ID' }),
    name: z.string().meta({ description: 'Role name' }),
    description: z.string().meta({ description: 'Role description' }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({ description: 'Roles assigned to the user' }),
    isGlobal: z.boolean().meta({ description: 'Global role flag' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp' }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update timestamp' }),
  })
  .meta({
    examples: [
      {
        createdAt: '2000-01-23T04:56:07.000+00:00',
        permissions: ['write:registries', 'write:registries'],
        name: 'name',
        isGlobal: true,
        description: 'description',
        id: 'id',
        updatedAt: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type OrganizationRole = z.infer<typeof OrganizationRoleSchema>

export const OrganizationInvitationSchema = z
  .object({
    id: z.string().meta({ description: 'Invitation ID' }),
    email: z.string().meta({ description: 'Email address of the invitee' }),
    invitedBy: z.string().meta({ description: 'Email address of the inviter' }),
    organizationId: z.string().meta({ description: 'Organization ID' }),
    organizationName: z.string().meta({ description: 'Organization name' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Expiration date of the invitation' }),
    status: z
      .enum(['pending', 'accepted', 'declined', 'cancelled'])
      .meta({ description: 'Invitation status' }),
    role: z.enum(['owner', 'member']).meta({ description: 'Member role' }),
    assignedRoles: z.array(OrganizationRoleSchema).meta({ description: 'Assigned roles' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp' }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update timestamp' }),
  })
  .meta({
    examples: [
      {
        organizationId: 'organizationId',
        createdAt: '2000-01-23T04:56:07.000+00:00',
        invitedBy: 'invitedBy',
        role: 'owner',
        organizationName: 'organizationName',
        assignedRoles: [
          {
            createdAt: '2000-01-23T04:56:07.000+00:00',
            permissions: ['write:registries', 'write:registries'],
            name: 'name',
            isGlobal: true,
            description: 'description',
            id: 'id',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
          },
          {
            createdAt: '2000-01-23T04:56:07.000+00:00',
            permissions: ['write:registries', 'write:registries'],
            name: 'name',
            isGlobal: true,
            description: 'description',
            id: 'id',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
          },
        ],
        id: 'id',
        email: 'email',
        expiresAt: '2000-01-23T04:56:07.000+00:00',
        status: 'pending',
        updatedAt: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type OrganizationInvitation = z.infer<typeof OrganizationInvitationSchema>

export const CreateOrganizationSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of organization', examples: ['My Organization'] }),
    defaultRegionId: z
      .string()
      .meta({ description: 'The ID of the default region for the organization', examples: ['us'] }),
  })
  .meta({ examples: [{ defaultRegionId: 'us', name: 'My Organization' }] })

export type CreateOrganization = z.infer<typeof CreateOrganizationSchema>

export const OtelConfigSchema = z
  .object({
    endpoint: z.string().meta({ description: 'Endpoint' }),
    headers: z
      .record(z.string(), z.string())
      .nullable()
      .meta({ description: 'Headers', examples: [{ 'x-api-key': 'my-api-key' }] })
      .exactOptional(),
  })
  .meta({ examples: [{ headers: { 'x-api-key': 'my-api-key' }, endpoint: 'endpoint' }] })

export type OtelConfig = z.infer<typeof OtelConfigSchema>

export const OrganizationSchema = z
  .object({
    id: z.string().meta({ description: 'Organization ID' }),
    name: z.string().meta({ description: 'Organization name' }),
    createdBy: z.string().meta({ description: 'User ID of the organization creator' }),
    personal: z.boolean().meta({ description: 'Personal organization flag' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp' }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update timestamp' }),
    suspended: z.boolean().meta({ description: 'Suspended flag' }),
    suspendedAt: z.iso.datetime({ offset: true }).meta({ description: 'Suspended at' }),
    suspensionReason: z.string().meta({ description: 'Suspended reason' }),
    suspendedUntil: z.iso.datetime({ offset: true }).meta({ description: 'Suspended until' }),
    suspensionCleanupGracePeriodHours: z
      .number()
      .meta({ description: 'Suspension cleanup grace period hours' }),
    maxCpuPerSandbox: z.number().meta({ description: 'Max CPU per sandbox' }),
    maxMemoryPerSandbox: z.number().meta({ description: 'Max memory per sandbox' }),
    maxDiskPerSandbox: z.number().meta({ description: 'Max disk per sandbox' }),
    snapshotDeactivationTimeoutMinutes: z
      .number()
      .default(20160)
      .meta({ description: 'Time in minutes before an unused snapshot is deactivated' }),
    sandboxLimitedNetworkEgress: z
      .boolean()
      .meta({ description: 'Sandbox default network block all' }),
    defaultRegionId: z.string().meta({ description: 'Default region ID' }).exactOptional(),
    authenticatedRateLimit: z
      .number()
      .nullable()
      .meta({ description: 'Authenticated rate limit per minute' }),
    sandboxCreateRateLimit: z
      .number()
      .nullable()
      .meta({ description: 'Sandbox create rate limit per minute' }),
    sandboxLifecycleRateLimit: z
      .number()
      .nullable()
      .meta({ description: 'Sandbox lifecycle rate limit per minute' }),
    experimentalConfig: z.object({}).meta({ description: 'Experimental configuration' }),
    otelConfig: OtelConfigSchema.nullable().meta({
      description: 'OpenTelemetry collection configuration',
    }),
    authenticatedRateLimitTtlSeconds: z
      .number()
      .nullable()
      .meta({ description: 'Authenticated rate limit TTL in seconds' }),
    sandboxCreateRateLimitTtlSeconds: z
      .number()
      .nullable()
      .meta({ description: 'Sandbox create rate limit TTL in seconds' }),
    sandboxLifecycleRateLimitTtlSeconds: z
      .number()
      .nullable()
      .meta({ description: 'Sandbox lifecycle rate limit TTL in seconds' }),
  })
  .meta({
    examples: [
      {
        sandboxCreateRateLimit: 7.061401241503109,
        sandboxLifecycleRateLimitTtlSeconds: 4.145608029883936,
        createdAt: '2000-01-23T04:56:07.000+00:00',
        sandboxLimitedNetworkEgress: true,
        suspendedUntil: '2000-01-23T04:56:07.000+00:00',
        snapshotDeactivationTimeoutMinutes: 5.637376656633329,
        otelConfig: '',
        authenticatedRateLimitTtlSeconds: 3.616076749251911,
        id: 'id',
        experimentalConfig: '{}',
        updatedAt: '2000-01-23T04:56:07.000+00:00',
        defaultRegionId: 'defaultRegionId',
        sandboxCreateRateLimitTtlSeconds: 2.027123023002322,
        suspensionReason: 'suspensionReason',
        sandboxLifecycleRateLimit: 9.301444243932576,
        suspendedAt: '2000-01-23T04:56:07.000+00:00',
        personal: true,
        suspensionCleanupGracePeriodHours: 0.8008281904610115,
        authenticatedRateLimit: 2.3021358869347655,
        suspended: true,
        maxCpuPerSandbox: 6.027456183070403,
        maxDiskPerSandbox: 5.962133916683182,
        createdBy: 'createdBy',
        name: 'name',
        maxMemoryPerSandbox: 1.4658129805029452,
      },
    ],
  })

export type Organization = z.infer<typeof OrganizationSchema>

export const UpdateOrganizationDefaultRegionSchema = z
  .object({
    defaultRegionId: z
      .string()
      .meta({ description: 'The ID of the default region for the organization', examples: ['us'] }),
  })
  .meta({ examples: [{ defaultRegionId: 'us' }] })

export type UpdateOrganizationDefaultRegion = z.infer<typeof UpdateOrganizationDefaultRegionSchema>

export const SandboxClassSchema = z.enum(['linux-vm', 'container', 'android', 'windows'])

export type SandboxClass = z.infer<typeof SandboxClassSchema>

export const GpuTypeSchema = z.enum(['H100', 'RTX-PRO-6000'])

export type GpuType = z.infer<typeof GpuTypeSchema>

export const RegionUsageOverviewSchema = z
  .object({
    regionId: z.string(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: z.number(),
    currentCpuUsage: z.number(),
    totalMemoryQuota: z.number(),
    currentMemoryUsage: z.number(),
    totalDiskQuota: z.number(),
    currentDiskUsage: z.number(),
    totalGpuQuota: z.number(),
    currentGpuUsage: z.number(),
    allowedGpuTypes: z.array(GpuTypeSchema).exactOptional(),
    maxCpuPerSandbox: z.number().nullable(),
    maxMemoryPerSandbox: z.number().nullable(),
    maxDiskPerSandbox: z.number().nullable(),
    maxDiskPerNonEphemeralSandbox: z.number().nullable(),
    maxCpuPerGpuSandbox: z.number().nullable(),
    maxMemoryPerGpuSandbox: z.number().nullable(),
    maxDiskPerGpuSandbox: z.number().nullable(),
  })
  .meta({
    examples: [
      {
        totalCpuQuota: 0.8008281904610115,
        currentGpuUsage: 9.301444243932576,
        allowedGpuTypes: ['H100', 'H100'],
        maxDiskPerGpuSandbox: 1.4894159098541704,
        totalGpuQuota: 7.061401241503109,
        maxCpuPerGpuSandbox: 1.2315135367772556,
        maxCpuPerSandbox: 3.616076749251911,
        maxDiskPerSandbox: 4.145608029883936,
        maxDiskPerNonEphemeralSandbox: 7.386281948385884,
        regionId: 'regionId',
        currentDiskUsage: 2.3021358869347655,
        currentMemoryUsage: 5.962133916683182,
        currentCpuUsage: 6.027456183070403,
        maxMemoryPerSandbox: 2.027123023002322,
        totalMemoryQuota: 1.4658129805029452,
        totalDiskQuota: 5.637376656633329,
        sandboxClass: '',
        maxMemoryPerGpuSandbox: 1.0246457001441578,
      },
    ],
  })

export type RegionUsageOverview = z.infer<typeof RegionUsageOverviewSchema>

export const OrganizationUsageOverviewSchema = z
  .object({
    regionUsage: z.array(RegionUsageOverviewSchema),
    totalSnapshotQuota: z.number(),
    currentSnapshotUsage: z.number(),
    totalVolumeQuota: z.number(),
    currentVolumeUsage: z.number(),
  })
  .meta({
    examples: [
      {
        totalSnapshotQuota: 6.84685269835264,
        currentVolumeUsage: 4.965218492984954,
        totalVolumeQuota: 1.1730742509559433,
        currentSnapshotUsage: 7.457744773683766,
        regionUsage: [
          {
            totalCpuQuota: 0.8008281904610115,
            currentGpuUsage: 9.301444243932576,
            allowedGpuTypes: ['H100', 'H100'],
            maxDiskPerGpuSandbox: 1.4894159098541704,
            totalGpuQuota: 7.061401241503109,
            maxCpuPerGpuSandbox: 1.2315135367772556,
            maxCpuPerSandbox: 3.616076749251911,
            maxDiskPerSandbox: 4.145608029883936,
            maxDiskPerNonEphemeralSandbox: 7.386281948385884,
            regionId: 'regionId',
            currentDiskUsage: 2.3021358869347655,
            currentMemoryUsage: 5.962133916683182,
            currentCpuUsage: 6.027456183070403,
            maxMemoryPerSandbox: 2.027123023002322,
            totalMemoryQuota: 1.4658129805029452,
            totalDiskQuota: 5.637376656633329,
            sandboxClass: '',
            maxMemoryPerGpuSandbox: 1.0246457001441578,
          },
          {
            totalCpuQuota: 0.8008281904610115,
            currentGpuUsage: 9.301444243932576,
            allowedGpuTypes: ['H100', 'H100'],
            maxDiskPerGpuSandbox: 1.4894159098541704,
            totalGpuQuota: 7.061401241503109,
            maxCpuPerGpuSandbox: 1.2315135367772556,
            maxCpuPerSandbox: 3.616076749251911,
            maxDiskPerSandbox: 4.145608029883936,
            maxDiskPerNonEphemeralSandbox: 7.386281948385884,
            regionId: 'regionId',
            currentDiskUsage: 2.3021358869347655,
            currentMemoryUsage: 5.962133916683182,
            currentCpuUsage: 6.027456183070403,
            maxMemoryPerSandbox: 2.027123023002322,
            totalMemoryQuota: 1.4658129805029452,
            totalDiskQuota: 5.637376656633329,
            sandboxClass: '',
            maxMemoryPerGpuSandbox: 1.0246457001441578,
          },
        ],
      },
    ],
  })

export type OrganizationUsageOverview = z.infer<typeof OrganizationUsageOverviewSchema>

export const UpdateOrganizationQuotaSchema = z
  .object({
    maxCpuPerSandbox: z.number().nullable(),
    maxMemoryPerSandbox: z.number().nullable(),
    maxDiskPerSandbox: z.number().nullable(),
    snapshotQuota: z.number().nullable(),
    maxSnapshotSize: z.number().nullable(),
    volumeQuota: z.number().nullable(),
    authenticatedRateLimit: z.number().nullable(),
    sandboxCreateRateLimit: z.number().nullable(),
    sandboxLifecycleRateLimit: z.number().nullable(),
    authenticatedRateLimitTtlSeconds: z.number().nullable(),
    sandboxCreateRateLimitTtlSeconds: z.number().nullable(),
    sandboxLifecycleRateLimitTtlSeconds: z.number().nullable(),
    snapshotDeactivationTimeoutMinutes: z
      .number()
      .nullable()
      .meta({ description: 'Time in minutes before an unused snapshot is deactivated' }),
  })
  .meta({
    examples: [
      {
        sandboxCreateRateLimitTtlSeconds: 4.145608029883936,
        sandboxLifecycleRateLimit: 3.616076749251911,
        volumeQuota: 2.3021358869347655,
        maxSnapshotSize: 5.637376656633329,
        authenticatedRateLimit: 7.061401241503109,
        sandboxCreateRateLimit: 9.301444243932576,
        snapshotQuota: 5.962133916683182,
        sandboxLifecycleRateLimitTtlSeconds: 7.386281948385884,
        maxCpuPerSandbox: 0.8008281904610115,
        maxDiskPerSandbox: 1.4658129805029452,
        snapshotDeactivationTimeoutMinutes: 1.2315135367772556,
        maxMemoryPerSandbox: 6.027456183070403,
        authenticatedRateLimitTtlSeconds: 2.027123023002322,
      },
    ],
  })

export type UpdateOrganizationQuota = z.infer<typeof UpdateOrganizationQuotaSchema>

export const UpdateOrganizationRegionQuotaSchema = z
  .object({
    sandboxClass: SandboxClassSchema.exactOptional(),
    totalCpuQuota: z.number().nullable(),
    totalMemoryQuota: z.number().nullable(),
    totalDiskQuota: z.number().nullable(),
    totalGpuQuota: z.number().nullable(),
    allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
    maxCpuPerSandbox: z.number().nullable().exactOptional(),
    maxMemoryPerSandbox: z.number().nullable().exactOptional(),
    maxDiskPerSandbox: z.number().nullable().exactOptional(),
    maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
    maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
    maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
    maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
  })
  .meta({
    examples: [
      {
        totalCpuQuota: 0.8008281904610115,
        allowedGpuTypes: ['H100', 'H100'],
        maxDiskPerGpuSandbox: 4.145608029883936,
        totalGpuQuota: 5.962133916683182,
        maxCpuPerGpuSandbox: 3.616076749251911,
        maxCpuPerSandbox: 5.637376656633329,
        maxDiskPerSandbox: 7.061401241503109,
        maxDiskPerNonEphemeralSandbox: 9.301444243932576,
        maxMemoryPerSandbox: 2.3021358869347655,
        totalMemoryQuota: 6.027456183070403,
        totalDiskQuota: 1.4658129805029452,
        sandboxClass: '',
        maxMemoryPerGpuSandbox: 2.027123023002322,
      },
    ],
  })

export type UpdateOrganizationRegionQuota = z.infer<typeof UpdateOrganizationRegionQuotaSchema>

export const OrganizationSuspensionSchema = z
  .object({
    reason: z.string().meta({ description: 'Suspension reason' }),
    until: z.iso.datetime({ offset: true }).meta({ description: 'Suspension until' }),
    suspensionCleanupGracePeriodHours: z
      .number()
      .min(0)
      .meta({ description: 'Suspension cleanup grace period hours' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        reason: 'reason',
        until: '2000-01-23T04:56:07.000+00:00',
        suspensionCleanupGracePeriodHours: 0.08008281904610115,
      },
    ],
  })

export type OrganizationSuspension = z.infer<typeof OrganizationSuspensionSchema>

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = z
  .object({
    sandboxDefaultLimitedNetworkEgress: z
      .boolean()
      .meta({ description: 'Sandbox default limited network egress' }),
  })
  .meta({ examples: [{ sandboxDefaultLimitedNetworkEgress: true }] })

export type OrganizationSandboxDefaultLimitedNetworkEgress = z.infer<
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema
>

export const CreateOrganizationRoleSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the role', examples: ['Maintainer'] }),
    description: z
      .string()
      .meta({ description: 'The description of the role', examples: ['Can manage all resources'] }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({ description: 'The list of permissions assigned to the role' }),
  })
  .meta({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  })

export type CreateOrganizationRole = z.infer<typeof CreateOrganizationRoleSchema>

export const UpdateOrganizationRoleSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the role', examples: ['Maintainer'] }),
    description: z
      .string()
      .meta({ description: 'The description of the role', examples: ['Can manage all resources'] }),
    permissions: z
      .array(
        z.enum([
          'write:registries',
          'delete:registries',
          'write:snapshots',
          'delete:snapshots',
          'write:sandboxes',
          'delete:sandboxes',
          'read:volumes',
          'write:volumes',
          'delete:volumes',
          'write:regions',
          'delete:regions',
          'read:runners',
          'write:runners',
          'delete:runners',
          'read:audit_logs',
        ]),
      )
      .meta({ description: 'The list of permissions assigned to the role' }),
  })
  .meta({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  })

export type UpdateOrganizationRole = z.infer<typeof UpdateOrganizationRoleSchema>

export const OrganizationUserSchema = z
  .object({
    userId: z.string().meta({ description: 'User ID' }),
    organizationId: z.string().meta({ description: 'Organization ID' }),
    name: z.string().meta({ description: 'User name' }),
    email: z.string().meta({ description: 'User email' }),
    role: z.enum(['owner', 'member']).meta({ description: 'Member role' }),
    assignedRoles: z
      .array(OrganizationRoleSchema)
      .meta({ description: 'Roles assigned to the user' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp' }),
    updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'Last update timestamp' }),
  })
  .meta({
    examples: [
      {
        organizationId: 'organizationId',
        createdAt: '2000-01-23T04:56:07.000+00:00',
        role: 'owner',
        assignedRoles: [
          {
            createdAt: '2000-01-23T04:56:07.000+00:00',
            permissions: ['write:registries', 'write:registries'],
            name: 'name',
            isGlobal: true,
            description: 'description',
            id: 'id',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
          },
          {
            createdAt: '2000-01-23T04:56:07.000+00:00',
            permissions: ['write:registries', 'write:registries'],
            name: 'name',
            isGlobal: true,
            description: 'description',
            id: 'id',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
          },
        ],
        name: 'name',
        userId: 'userId',
        email: 'email',
        updatedAt: '2000-01-23T04:56:07.000+00:00',
      },
    ],
  })

export type OrganizationUser = z.infer<typeof OrganizationUserSchema>

export const UpdateOrganizationMemberAccessSchema = z
  .object({
    role: z
      .enum(['owner', 'member'])
      .default('member')
      .meta({ description: 'Organization member role' }),
    assignedRoleIds: z
      .array(z.string())
      .default(['00000000-0000-0000-0000-000000000001'])
      .meta({ description: 'Array of assigned role IDs' }),
  })
  .meta({ examples: [{ role: 'member', assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'] }] })

export type UpdateOrganizationMemberAccess = z.infer<typeof UpdateOrganizationMemberAccessSchema>

export const CreateOrganizationInvitationSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'Email address of the invitee', examples: ['mail@example.com'] }),
    role: z
      .enum(['owner', 'member'])
      .default('member')
      .meta({ description: 'Organization member role for the invitee' }),
    assignedRoleIds: z
      .array(z.string())
      .default(['00000000-0000-0000-0000-000000000001'])
      .meta({ description: 'Array of assigned role IDs for the invitee' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Expiration date of the invitation',
        examples: ['2021-12-31T23:59:59Z'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        role: 'member',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        email: 'mail@example.com',
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  })

export type CreateOrganizationInvitation = z.infer<typeof CreateOrganizationInvitationSchema>

export const UpdateOrganizationInvitationSchema = z
  .object({
    role: z.enum(['owner', 'member']).meta({ description: 'Organization member role' }),
    assignedRoleIds: z.array(z.string()).meta({ description: 'Array of role IDs' }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Expiration date of the invitation',
        examples: ['2021-12-31T23:59:59Z'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        role: 'owner',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  })

export type UpdateOrganizationInvitation = z.infer<typeof UpdateOrganizationInvitationSchema>

export const RegionTypeSchema = z
  .enum(['shared', 'dedicated', 'custom'])
  .meta({ description: 'The type of the region' })

export type RegionType = z.infer<typeof RegionTypeSchema>

export const RegionSchema = z
  .object({
    id: z.string().meta({ description: 'Region ID', examples: ['123456789012'] }),
    name: z.string().meta({ description: 'Region name', examples: ['us-east-1'] }),
    organizationId: z
      .string()
      .nullable()
      .meta({ description: 'Organization ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] })
      .exactOptional(),
    regionType: RegionTypeSchema.meta({
      description: 'The type of the region',
      examples: ['shared'],
    }),
    createdAt: z
      .string()
      .meta({ description: 'Creation timestamp', examples: ['2023-01-01T00:00:00.000Z'] }),
    updatedAt: z
      .string()
      .meta({ description: 'Last update timestamp', examples: ['2023-01-01T00:00:00.000Z'] }),
    proxyUrl: z
      .string()
      .nullable()
      .meta({ description: 'Proxy URL for the region', examples: ['https://proxy.example.com'] })
      .exactOptional(),
    sshGatewayUrl: z
      .string()
      .nullable()
      .meta({
        description: 'SSH Gateway URL for the region',
        examples: ['http://ssh-gateway.example.com'],
      })
      .exactOptional(),
    snapshotManagerUrl: z
      .string()
      .nullable()
      .meta({
        description: 'Snapshot Manager URL for the region',
        examples: ['http://snapshot-manager.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        organizationId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: '2023-01-01T00:00:00.000Z',
        snapshotManagerUrl: 'http://snapshot-manager.example.com',
        regionType: 'shared',
        proxyUrl: 'https://proxy.example.com',
        name: 'us-east-1',
        sshGatewayUrl: 'http://ssh-gateway.example.com',
        id: '123456789012',
        updatedAt: '2023-01-01T00:00:00.000Z',
      },
    ],
  })

export type Region = z.infer<typeof RegionSchema>

export const CreateRegionSchema = z
  .object({
    name: z.string().meta({ description: 'Region name', examples: ['us-east-1'] }),
    proxyUrl: z
      .string()
      .nullable()
      .meta({ description: 'Proxy URL for the region', examples: ['https://proxy.example.com'] })
      .exactOptional(),
    sshGatewayUrl: z
      .string()
      .nullable()
      .meta({
        description: 'SSH Gateway URL for the region',
        examples: ['ssh://ssh-gateway.example.com'],
      })
      .exactOptional(),
    snapshotManagerUrl: z
      .string()
      .nullable()
      .meta({
        description: 'Snapshot Manager URL for the region',
        examples: ['https://snapshot-manager.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        name: 'us-east-1',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  })

export type CreateRegion = z.infer<typeof CreateRegionSchema>

export const CreateRegionResponseSchema = z
  .object({
    id: z.string().meta({ description: 'ID of the created region', examples: ['region_12345'] }),
    proxyApiKey: z
      .string()
      .nullable()
      .meta({ description: 'Proxy API key for the region', examples: ['proxy-api-key-xyz'] })
      .exactOptional(),
    sshGatewayApiKey: z
      .string()
      .nullable()
      .meta({
        description: 'SSH Gateway API key for the region',
        examples: ['ssh-gateway-api-key-abc'],
      })
      .exactOptional(),
    snapshotManagerUsername: z
      .string()
      .nullable()
      .meta({ description: 'Snapshot Manager username for the region', examples: ['daytona'] })
      .exactOptional(),
    snapshotManagerPassword: z
      .string()
      .nullable()
      .meta({ description: 'Snapshot Manager password for the region' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        proxyApiKey: 'proxy-api-key-xyz',
        snapshotManagerUsername: 'daytona',
        snapshotManagerPassword: 'snapshotManagerPassword',
        id: 'region_12345',
        sshGatewayApiKey: 'ssh-gateway-api-key-abc',
      },
    ],
  })

export type CreateRegionResponse = z.infer<typeof CreateRegionResponseSchema>

export const RegenerateApiKeyResponseSchema = z
  .object({
    apiKey: z
      .string()
      .meta({ description: 'The newly generated API key', examples: ['api-key-xyz123'] }),
  })
  .meta({ examples: [{ apiKey: 'api-key-xyz123' }] })

export type RegenerateApiKeyResponse = z.infer<typeof RegenerateApiKeyResponseSchema>

export const UpdateRegionSchema = z
  .object({
    proxyUrl: z
      .string()
      .nullable()
      .meta({ description: 'Proxy URL for the region', examples: ['https://proxy.example.com'] })
      .exactOptional(),
    sshGatewayUrl: z
      .string()
      .nullable()
      .meta({
        description: 'SSH Gateway URL for the region',
        examples: ['ssh://ssh-gateway.example.com'],
      })
      .exactOptional(),
    snapshotManagerUrl: z
      .string()
      .nullable()
      .meta({
        description: 'Snapshot Manager URL for the region',
        examples: ['https://snapshot-manager.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  })

export type UpdateRegion = z.infer<typeof UpdateRegionSchema>

export const SnapshotManagerCredentialsSchema = z
  .object({
    username: z
      .string()
      .meta({ description: 'Snapshot Manager username for the region', examples: ['daytona'] }),
    password: z.string().meta({ description: 'Snapshot Manager password for the region' }),
  })
  .meta({ examples: [{ password: 'password', username: 'daytona' }] })

export type SnapshotManagerCredentials = z.infer<typeof SnapshotManagerCredentialsSchema>

export const UserPublicKeySchema = z
  .object({
    key: z.string().meta({ description: 'Public key' }),
    name: z.string().meta({ description: 'Key name' }),
  })
  .meta({ examples: [{ name: 'name', key: 'key' }] })

export type UserPublicKey = z.infer<typeof UserPublicKeySchema>

export const UserSchema = z
  .object({
    id: z.string().meta({ description: 'User ID' }),
    name: z.string().meta({ description: 'User name' }),
    email: z.string().meta({ description: 'User email' }),
    publicKeys: z.array(UserPublicKeySchema).meta({ description: 'User public keys' }),
    createdAt: z.iso.datetime({ offset: true }).meta({ description: 'Creation timestamp' }),
  })
  .meta({
    examples: [
      {
        createdAt: '2000-01-23T04:56:07.000+00:00',
        publicKeys: [
          { name: 'name', key: 'key' },
          { name: 'name', key: 'key' },
        ],
        name: 'name',
        id: 'id',
        email: 'email',
      },
    ],
  })

export type User = z.infer<typeof UserSchema>

export const AccountProviderSchema = z
  .object({ name: z.string(), displayName: z.string() })
  .meta({ examples: [{ displayName: 'displayName', name: 'name' }] })

export type AccountProvider = z.infer<typeof AccountProviderSchema>

export const CreateLinkedAccountSchema = z
  .object({
    provider: z
      .string()
      .meta({ description: 'The authentication provider of the secondary account' }),
    userId: z.string().meta({ description: 'The user ID of the secondary account' }),
  })
  .meta({ examples: [{ provider: 'provider', userId: 'userId' }] })

export type CreateLinkedAccount = z.infer<typeof CreateLinkedAccountSchema>

export const SandboxStateSchema = z.enum([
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
])

export type SandboxState = z.infer<typeof SandboxStateSchema>

export const SandboxListSortFieldSchema = z.enum([
  'name',
  'cpu',
  'memoryGib',
  'diskGib',
  'lastActivityAt',
  'createdAt',
])

export type SandboxListSortField = z.infer<typeof SandboxListSortFieldSchema>

export const SandboxListSortDirectionSchema = z.enum(['asc', 'desc'])

export type SandboxListSortDirection = z.infer<typeof SandboxListSortDirectionSchema>

export const SandboxDesiredStateSchema = z
  .enum(['destroyed', 'started', 'stopped', 'resized', 'archived', 'paused'])
  .meta({ description: 'The desired state of the sandbox' })

export type SandboxDesiredState = z.infer<typeof SandboxDesiredStateSchema>

export const SandboxListItemSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the sandbox', examples: ['sandbox123'] }),
    organizationId: z
      .string()
      .meta({ description: 'The organization ID of the sandbox', examples: ['organization123'] }),
    name: z.string().meta({ description: 'The name of the sandbox', examples: ['MySandbox'] }),
    target: z
      .string()
      .meta({ description: 'The target environment for the sandbox', examples: ['local'] }),
    runnerId: z
      .string()
      .meta({ description: 'The runner ID of the sandbox', examples: ['runner123'] })
      .exactOptional(),
    sandboxClass: SandboxClassSchema.meta({
      description: 'The class of the sandbox',
      examples: ['linux-vm'],
    }).exactOptional(),
    state: SandboxStateSchema.meta({
      description: 'The state of the sandbox',
      examples: ['creating'],
    }).exactOptional(),
    desiredState: SandboxDesiredStateSchema.meta({
      description: 'The desired state of the sandbox',
      examples: ['destroyed'],
    }).exactOptional(),
    snapshot: z
      .string()
      .meta({
        description: 'The snapshot used for the sandbox',
        examples: ['daytonaio/sandbox:latest'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The user associated with the project', examples: ['daytona'] }),
    errorReason: z
      .string()
      .meta({
        description: 'The error reason of the sandbox',
        examples: ['The sandbox is not running'],
      })
      .exactOptional(),
    recoverable: z
      .boolean()
      .meta({ description: 'Whether the sandbox error is recoverable.', examples: [true] })
      .exactOptional(),
    public: z
      .boolean()
      .meta({ description: 'Whether the sandbox http preview is public', examples: [false] }),
    cpu: z.number().meta({ description: 'The CPU quota for the sandbox', examples: [2] }),
    gpu: z.number().meta({ description: 'The GPU quota for the sandbox', examples: [0] }),
    gpuType: GpuTypeSchema.meta({
      description: 'The GPU type assigned to the sandbox',
      examples: ['H100'],
    }).exactOptional(),
    memory: z.number().meta({ description: 'The memory quota for the sandbox', examples: [4] }),
    disk: z.number().meta({ description: 'The disk quota for the sandbox', examples: [10] }),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels for the sandbox', examples: [{ 'daytona.io/public': 'true' }] }),
    backupState: z
      .enum(['None', 'Pending', 'InProgress', 'Completed', 'Error'])
      .meta({ description: 'The state of the backup', examples: ['None'] })
      .exactOptional(),
    autoStopInterval: z
      .number()
      .meta({ description: 'Auto-stop interval in minutes (0 means disabled)', examples: [30] })
      .exactOptional(),
    autoArchiveInterval: z
      .number()
      .meta({ description: 'Auto-archive interval in minutes', examples: [10080] })
      .exactOptional(),
    autoDeleteInterval: z
      .number()
      .meta({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z
      .string()
      .meta({
        description: 'The last update timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    lastActivityAt: z
      .string()
      .meta({
        description: 'The last activity timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    daemonVersion: z
      .string()
      .meta({
        description: 'The version of the daemon running in the sandbox',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    toolboxProxyUrl: z
      .string()
      .meta({
        description: 'The toolbox proxy URL for the sandbox',
        examples: ['https://proxy.app.daytona.io/toolbox'],
      }),
  })
  .meta({
    examples: [
      {
        memory: 4,
        toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
        lastActivityAt: '2024-10-01T12:00:00Z',
        autoStopInterval: 30,
        organizationId: 'organization123',
        createdAt: '2024-10-01T12:00:00Z',
        autoDeleteInterval: 30,
        public: false,
        errorReason: 'The sandbox is not running',
        runnerId: 'runner123',
        id: 'sandbox123',
        state: 'creating',
        sandboxClass: 'linux-vm',
        gpuType: 'H100',
        updatedAt: '2024-10-01T12:00:00Z',
        desiredState: 'destroyed',
        recoverable: true,
        cpu: 2,
        gpu: 0,
        daemonVersion: '1.0.0',
        target: 'local',
        labels: { 'daytona.io/public': 'true' },
        disk: 10,
        name: 'MySandbox',
        backupState: 'None',
        user: 'daytona',
        autoArchiveInterval: 10080,
        snapshot: 'daytonaio/sandbox:latest',
      },
    ],
  })

export type SandboxListItem = z.infer<typeof SandboxListItemSchema>

export const ListSandboxesResponseSchema = z
  .object({
    items: z
      .array(SandboxListItemSchema)
      .meta({ description: 'List of results for the current page' }),
    nextCursor: z.string().nullable().meta({ description: 'Cursor for the next page of results' }),
  })
  .meta({
    examples: [
      {
        nextCursor: 'nextCursor',
        items: [
          {
            memory: 4,
            toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
            lastActivityAt: '2024-10-01T12:00:00Z',
            autoStopInterval: 30,
            organizationId: 'organization123',
            createdAt: '2024-10-01T12:00:00Z',
            autoDeleteInterval: 30,
            public: false,
            errorReason: 'The sandbox is not running',
            runnerId: 'runner123',
            id: 'sandbox123',
            state: 'creating',
            sandboxClass: 'linux-vm',
            gpuType: 'H100',
            updatedAt: '2024-10-01T12:00:00Z',
            desiredState: 'destroyed',
            recoverable: true,
            cpu: 2,
            gpu: 0,
            daemonVersion: '1.0.0',
            target: 'local',
            labels: { 'daytona.io/public': 'true' },
            disk: 10,
            name: 'MySandbox',
            backupState: 'None',
            user: 'daytona',
            autoArchiveInterval: 10080,
            snapshot: 'daytonaio/sandbox:latest',
          },
          {
            memory: 4,
            toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
            lastActivityAt: '2024-10-01T12:00:00Z',
            autoStopInterval: 30,
            organizationId: 'organization123',
            createdAt: '2024-10-01T12:00:00Z',
            autoDeleteInterval: 30,
            public: false,
            errorReason: 'The sandbox is not running',
            runnerId: 'runner123',
            id: 'sandbox123',
            state: 'creating',
            sandboxClass: 'linux-vm',
            gpuType: 'H100',
            updatedAt: '2024-10-01T12:00:00Z',
            desiredState: 'destroyed',
            recoverable: true,
            cpu: 2,
            gpu: 0,
            daemonVersion: '1.0.0',
            target: 'local',
            labels: { 'daytona.io/public': 'true' },
            disk: 10,
            name: 'MySandbox',
            backupState: 'None',
            user: 'daytona',
            autoArchiveInterval: 10080,
            snapshot: 'daytonaio/sandbox:latest',
          },
        ],
      },
    ],
  })

export type ListSandboxesResponse = z.infer<typeof ListSandboxesResponseSchema>

export const SandboxVolumeSchema = z
  .object({
    volumeId: z
      .string()
      .meta({
        description: 'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
        examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
      }),
    mountPath: z
      .string()
      .meta({ description: 'The mount path for the volume', examples: ['/data'] }),
    subpath: z
      .string()
      .meta({
        description:
          'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
        examples: ['users/alice'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        mountPath: '/data',
        volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        subpath: 'users/alice',
      },
    ],
  })

export type SandboxVolume = z.infer<typeof SandboxVolumeSchema>

export const BuildInfoSchema = z.object({
  dockerfileContent: z
    .string()
    .meta({
      description: 'The Dockerfile content used for the build',
      examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
    })
    .exactOptional(),
  contextHashes: z
    .array(z.string())
    .meta({ description: 'The context hashes used for the build', examples: [['hash1', 'hash2']] })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).meta({ description: 'The creation timestamp' }),
  updatedAt: z.iso.datetime({ offset: true }).meta({ description: 'The last update timestamp' }),
  snapshotRef: z
    .string()
    .meta({ description: 'The snapshot reference', examples: ['daytonaio/sandbox:latest'] }),
})

export type BuildInfo = z.infer<typeof BuildInfoSchema>

export const SandboxSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the sandbox', examples: ['sandbox123'] }),
    organizationId: z
      .string()
      .meta({ description: 'The organization ID of the sandbox', examples: ['organization123'] }),
    name: z.string().meta({ description: 'The name of the sandbox', examples: ['MySandbox'] }),
    snapshot: z
      .string()
      .meta({
        description: 'The snapshot used for the sandbox',
        examples: ['daytonaio/sandbox:latest'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The user associated with the project', examples: ['daytona'] }),
    env: z
      .record(z.string(), z.string())
      .meta({
        description: 'Environment variables for the sandbox',
        examples: [{ NODE_ENV: 'production' }],
      }),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels for the sandbox', examples: [{ 'daytona.io/public': 'true' }] }),
    public: z
      .boolean()
      .meta({ description: 'Whether the sandbox http preview is public', examples: [false] }),
    networkBlockAll: z
      .boolean()
      .meta({
        description: 'Whether to block all network access for the sandbox',
        examples: [false],
      }),
    networkAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      })
      .exactOptional(),
    domainAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      })
      .exactOptional(),
    target: z
      .string()
      .meta({ description: 'The target environment for the sandbox', examples: ['local'] }),
    cpu: z.number().meta({ description: 'The CPU quota for the sandbox', examples: [2] }),
    gpu: z.number().meta({ description: 'The GPU quota for the sandbox', examples: [0] }),
    gpuType: GpuTypeSchema.meta({
      description: 'The GPU type assigned to the sandbox',
      examples: ['H100'],
    }).exactOptional(),
    memory: z.number().meta({ description: 'The memory quota for the sandbox', examples: [4] }),
    disk: z.number().meta({ description: 'The disk quota for the sandbox', examples: [10] }),
    state: SandboxStateSchema.meta({
      description: 'The state of the sandbox',
      examples: ['creating'],
    }).exactOptional(),
    desiredState: SandboxDesiredStateSchema.meta({
      description: 'The desired state of the sandbox',
      examples: ['destroyed'],
    }).exactOptional(),
    errorReason: z
      .string()
      .meta({
        description: 'The error reason of the sandbox',
        examples: ['The sandbox is not running'],
      })
      .exactOptional(),
    recoverable: z
      .boolean()
      .meta({ description: 'Whether the sandbox error is recoverable.', examples: [true] })
      .exactOptional(),
    backupState: z
      .enum(['None', 'Pending', 'InProgress', 'Completed', 'Error'])
      .meta({ description: 'The state of the backup', examples: ['None'] })
      .exactOptional(),
    backupCreatedAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the last backup',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    autoStopInterval: z
      .number()
      .meta({ description: 'Auto-stop interval in minutes (0 means disabled)', examples: [30] })
      .exactOptional(),
    autoArchiveInterval: z
      .number()
      .meta({ description: 'Auto-archive interval in minutes', examples: [10080] })
      .exactOptional(),
    autoDeleteInterval: z
      .number()
      .meta({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      })
      .exactOptional(),
    volumes: z
      .array(SandboxVolumeSchema)
      .meta({ description: 'Array of volumes attached to the sandbox' })
      .exactOptional(),
    buildInfo: BuildInfoSchema.meta({
      description: 'Build information for the sandbox',
    }).exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    updatedAt: z
      .string()
      .meta({
        description: 'The last update timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    lastActivityAt: z
      .string()
      .meta({
        description: 'The last activity timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    sandboxClass: z
      .enum(['linux-vm', 'container', 'android', 'windows'])
      .meta({ description: 'The class of the sandbox', examples: ['linux-vm'] })
      .exactOptional(),
    daemonVersion: z
      .string()
      .meta({
        description: 'The version of the daemon running in the sandbox',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    runnerId: z
      .string()
      .meta({ description: 'The runner ID of the sandbox', examples: ['runner123'] })
      .exactOptional(),
    linkedSandboxId: z
      .string()
      .meta({
        description:
          'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
        examples: ['sandbox123'],
      })
      .exactOptional(),
    toolboxProxyUrl: z
      .string()
      .meta({
        description: 'The toolbox proxy URL for the sandbox',
        examples: ['https://proxy.app.daytona.io/toolbox'],
      }),
  })
  .meta({
    examples: [
      {
        memory: 4,
        linkedSandboxId: 'sandbox123',
        buildInfo: '',
        toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
        lastActivityAt: '2024-10-01T12:00:00Z',
        autoStopInterval: 30,
        organizationId: 'organization123',
        createdAt: '2024-10-01T12:00:00Z',
        networkBlockAll: false,
        autoDeleteInterval: 30,
        domainAllowList: 'example.com,*.daytona.io',
        public: false,
        errorReason: 'The sandbox is not running',
        runnerId: 'runner123',
        id: 'sandbox123',
        state: 'creating',
        gpuType: 'H100',
        updatedAt: '2024-10-01T12:00:00Z',
        sandboxClass: 'linux-vm',
        desiredState: 'destroyed',
        networkAllowList: '192.168.1.0/16,10.0.0.0/24',
        volumes: [
          {
            mountPath: '/data',
            volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            subpath: 'users/alice',
          },
          {
            mountPath: '/data',
            volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            subpath: 'users/alice',
          },
        ],
        cpu: 2,
        recoverable: true,
        env: { NODE_ENV: 'production' },
        gpu: 0,
        daemonVersion: '1.0.0',
        backupCreatedAt: '2024-10-01T12:00:00Z',
        labels: { 'daytona.io/public': 'true' },
        target: 'local',
        disk: 10,
        name: 'MySandbox',
        backupState: 'None',
        user: 'daytona',
        autoArchiveInterval: 10080,
        snapshot: 'daytonaio/sandbox:latest',
      },
    ],
  })

export type Sandbox = z.infer<typeof SandboxSchema>

export const PaginatedSandboxesDeprecatedSchema = z
  .object({
    items: z.array(SandboxSchema),
    total: z.number(),
    page: z.number(),
    totalPages: z.number(),
  })
  .meta({
    examples: [
      {
        total: 0.8008281904610115,
        totalPages: 1.4658129805029452,
        page: 6.027456183070403,
        items: [
          {
            memory: 4,
            linkedSandboxId: 'sandbox123',
            buildInfo: '',
            toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
            lastActivityAt: '2024-10-01T12:00:00Z',
            autoStopInterval: 30,
            organizationId: 'organization123',
            createdAt: '2024-10-01T12:00:00Z',
            networkBlockAll: false,
            autoDeleteInterval: 30,
            domainAllowList: 'example.com,*.daytona.io',
            public: false,
            errorReason: 'The sandbox is not running',
            runnerId: 'runner123',
            id: 'sandbox123',
            state: 'creating',
            gpuType: 'H100',
            updatedAt: '2024-10-01T12:00:00Z',
            sandboxClass: 'linux-vm',
            desiredState: 'destroyed',
            networkAllowList: '192.168.1.0/16,10.0.0.0/24',
            volumes: [
              {
                mountPath: '/data',
                volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                subpath: 'users/alice',
              },
              {
                mountPath: '/data',
                volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                subpath: 'users/alice',
              },
            ],
            cpu: 2,
            recoverable: true,
            env: { NODE_ENV: 'production' },
            gpu: 0,
            daemonVersion: '1.0.0',
            backupCreatedAt: '2024-10-01T12:00:00Z',
            labels: { 'daytona.io/public': 'true' },
            target: 'local',
            disk: 10,
            name: 'MySandbox',
            backupState: 'None',
            user: 'daytona',
            autoArchiveInterval: 10080,
            snapshot: 'daytonaio/sandbox:latest',
          },
          {
            memory: 4,
            linkedSandboxId: 'sandbox123',
            buildInfo: '',
            toolboxProxyUrl: 'https://proxy.app.daytona.io/toolbox',
            lastActivityAt: '2024-10-01T12:00:00Z',
            autoStopInterval: 30,
            organizationId: 'organization123',
            createdAt: '2024-10-01T12:00:00Z',
            networkBlockAll: false,
            autoDeleteInterval: 30,
            domainAllowList: 'example.com,*.daytona.io',
            public: false,
            errorReason: 'The sandbox is not running',
            runnerId: 'runner123',
            id: 'sandbox123',
            state: 'creating',
            gpuType: 'H100',
            updatedAt: '2024-10-01T12:00:00Z',
            sandboxClass: 'linux-vm',
            desiredState: 'destroyed',
            networkAllowList: '192.168.1.0/16,10.0.0.0/24',
            volumes: [
              {
                mountPath: '/data',
                volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                subpath: 'users/alice',
              },
              {
                mountPath: '/data',
                volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                subpath: 'users/alice',
              },
            ],
            cpu: 2,
            recoverable: true,
            env: { NODE_ENV: 'production' },
            gpu: 0,
            daemonVersion: '1.0.0',
            backupCreatedAt: '2024-10-01T12:00:00Z',
            labels: { 'daytona.io/public': 'true' },
            target: 'local',
            disk: 10,
            name: 'MySandbox',
            backupState: 'None',
            user: 'daytona',
            autoArchiveInterval: 10080,
            snapshot: 'daytonaio/sandbox:latest',
          },
        ],
      },
    ],
  })

export type PaginatedSandboxesDeprecated = z.infer<typeof PaginatedSandboxesDeprecatedSchema>

export const CreateBuildInfoSchema = z.object({
  dockerfileContent: z
    .string()
    .meta({
      description: 'The Dockerfile content used for the build',
      examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
    }),
  contextHashes: z
    .array(z.string())
    .meta({ description: 'The context hashes used for the build', examples: [['hash1', 'hash2']] })
    .exactOptional(),
})

export type CreateBuildInfo = z.infer<typeof CreateBuildInfoSchema>

export const CreateSandboxSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
        examples: ['MySandbox'],
      })
      .exactOptional(),
    snapshot: z
      .string()
      .meta({
        description: 'The ID or name of the snapshot used for the sandbox',
        examples: ['ubuntu-4vcpu-8ram-100gb'],
      })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'The user associated with the project', examples: ['daytona'] })
      .exactOptional(),
    env: z
      .record(z.string(), z.string())
      .meta({
        description: 'Environment variables for the sandbox',
        examples: [{ NODE_ENV: 'production' }],
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Labels for the sandbox', examples: [{ 'daytona.io/public': 'true' }] })
      .exactOptional(),
    public: z
      .boolean()
      .meta({
        description: 'Whether the sandbox http preview is publicly accessible',
        examples: [false],
      })
      .exactOptional(),
    networkBlockAll: z
      .boolean()
      .meta({
        description: 'Whether to block all network access for the sandbox',
        examples: [false],
      })
      .exactOptional(),
    networkAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      })
      .exactOptional(),
    domainAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description: 'The target (region) where the sandbox will be created',
        examples: ['us'],
      })
      .exactOptional(),
    cpu: z
      .int()
      .meta({ description: 'CPU cores allocated to the sandbox', examples: [2] })
      .exactOptional(),
    gpu: z
      .int()
      .meta({ description: 'GPU units allocated to the sandbox', examples: [1] })
      .exactOptional(),
    gpuType: z
      .array(GpuTypeSchema)
      .meta({
        description:
          'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
        examples: [['H100']],
      })
      .exactOptional(),
    memory: z
      .int()
      .meta({ description: 'Memory allocated to the sandbox in GB', examples: [1] })
      .exactOptional(),
    disk: z
      .int()
      .meta({ description: 'Disk space allocated to the sandbox in GB', examples: [3] })
      .exactOptional(),
    autoStopInterval: z
      .int()
      .meta({ description: 'Auto-stop interval in minutes (0 means disabled)', examples: [30] })
      .exactOptional(),
    autoArchiveInterval: z
      .int()
      .meta({
        description: 'Auto-archive interval in minutes (0 means the maximum interval will be used)',
        examples: [10080],
      })
      .exactOptional(),
    autoDeleteInterval: z
      .int()
      .meta({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      })
      .exactOptional(),
    volumes: z
      .array(SandboxVolumeSchema)
      .meta({ description: 'Array of volumes to attach to the sandbox' })
      .exactOptional(),
    buildInfo: CreateBuildInfoSchema.meta({
      description: 'Build information for the sandbox',
    }).exactOptional(),
    linkedSandbox: z
      .string()
      .meta({
        description:
          'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
        examples: ['sandbox123'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        memory: 1,
        buildInfo: '',
        networkAllowList: '192.168.1.0/16,10.0.0.0/24',
        volumes: [
          {
            mountPath: '/data',
            volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            subpath: 'users/alice',
          },
          {
            mountPath: '/data',
            volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
            subpath: 'users/alice',
          },
        ],
        cpu: 2,
        env: { NODE_ENV: 'production' },
        gpu: 1,
        autoStopInterval: 30,
        labels: { 'daytona.io/public': 'true' },
        target: 'us',
        networkBlockAll: false,
        disk: 3,
        autoDeleteInterval: 30,
        domainAllowList: 'example.com,*.daytona.io',
        public: false,
        linkedSandbox: 'sandbox123',
        name: 'MySandbox',
        user: 'daytona',
        autoArchiveInterval: 10080,
        snapshot: 'ubuntu-4vcpu-8ram-100gb',
        gpuType: ['H100'],
      },
    ],
  })

export type CreateSandbox = z.infer<typeof CreateSandboxSchema>

export const ResizeSandboxSchema = z
  .object({
    cpu: z
      .int()
      .min(1)
      .meta({ description: 'CPU cores to allocate to the sandbox (minimum: 1)', examples: [2] })
      .exactOptional(),
    memory: z
      .int()
      .min(1)
      .meta({ description: 'Memory in GB to allocate to the sandbox (minimum: 1)', examples: [4] })
      .exactOptional(),
    disk: z
      .int()
      .min(1)
      .meta({
        description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
        examples: [20],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ disk: 20, memory: 4, cpu: 2 }] })

export type ResizeSandbox = z.infer<typeof ResizeSandboxSchema>

export const SandboxLabelsSchema = z
  .object({
    labels: z
      .record(z.string(), z.string())
      .meta({
        description: 'Key-value pairs of labels',
        examples: [{ environment: 'dev', team: 'backend' }],
      }),
  })
  .meta({ examples: [{ labels: { environment: 'dev', team: 'backend' } }] })

export type SandboxLabels = z.infer<typeof SandboxLabelsSchema>

export const UpdateSandboxStateDtoSchema = z
  .object({
    state: z
      .enum([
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
      ])
      .meta({ description: 'The new state for the sandbox', examples: ['started'] }),
    errorReason: z
      .string()
      .meta({
        description: 'Optional error message when reporting an error state',
        examples: ['Failed to pull snapshot image'],
      })
      .exactOptional(),
    recoverable: z
      .boolean()
      .meta({ description: 'Whether the sandbox is recoverable', examples: [true] })
      .exactOptional(),
  })
  .meta({
    examples: [
      { errorReason: 'Failed to pull snapshot image', recoverable: true, state: 'started' },
    ],
  })

export type UpdateSandboxStateDto = z.infer<typeof UpdateSandboxStateDtoSchema>

export const CreateSandboxSnapshotSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name for the new snapshot', examples: ['my-dev-env-v1'] }),
    includeMemory: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
      })
      .exactOptional(),
  })
  .meta({ examples: [{ includeMemory: false, name: 'my-dev-env-v1' }] })

export type CreateSandboxSnapshot = z.infer<typeof CreateSandboxSnapshotSchema>

export const ForkSandboxSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
        examples: ['my-forked-sandbox'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'my-forked-sandbox' }] })

export type ForkSandbox = z.infer<typeof ForkSandboxSchema>

export const UpdateSandboxNetworkSettingsSchema = z
  .object({
    networkBlockAll: z
      .boolean()
      .meta({
        description: 'Whether to block all network access for the sandbox',
        examples: [false],
      })
      .exactOptional(),
    networkAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      })
      .exactOptional(),
    domainAllowList: z
      .string()
      .meta({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        networkBlockAll: false,
        domainAllowList: 'example.com,*.daytona.io',
        networkAllowList: '192.168.1.0/16,10.0.0.0/24',
      },
    ],
  })

export type UpdateSandboxNetworkSettings = z.infer<typeof UpdateSandboxNetworkSettingsSchema>

export const PortPreviewUrlSchema = z
  .object({
    sandboxId: z.string().meta({ description: 'ID of the sandbox', examples: ['123456'] }),
    url: z
      .string()
      .meta({ description: 'Preview url', examples: ['https://{port}-{sandboxId}.{proxyDomain}'] }),
    token: z
      .string()
      .meta({ description: 'Access token', examples: ['ul67qtv-jl6wb9z5o3eii-ljqt9qed6l'] }),
  })
  .meta({
    examples: [
      {
        sandboxId: '123456',
        url: 'https://{port}-{sandboxId}.{proxyDomain}',
        token: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l',
      },
    ],
  })

export type PortPreviewUrl = z.infer<typeof PortPreviewUrlSchema>

export const SignedPortPreviewUrlSchema = z
  .object({
    sandboxId: z.string().meta({ description: 'ID of the sandbox', examples: ['123456'] }),
    port: z.int().meta({ description: 'Port number of the signed preview URL', examples: [3000] }),
    token: z
      .string()
      .meta({ description: 'Token of the signed preview URL', examples: ['jl6wb9z5o3eii'] }),
    url: z
      .string()
      .meta({
        description: 'Signed preview url',
        examples: ['https://{port}-{token}.{proxyDomain}'],
      }),
  })
  .meta({
    examples: [
      {
        port: 3000,
        sandboxId: '123456',
        url: 'https://{port}-{token}.{proxyDomain}',
        token: 'jl6wb9z5o3eii',
      },
    ],
  })

export type SignedPortPreviewUrl = z.infer<typeof SignedPortPreviewUrlSchema>

export const UrlSchema = z
  .object({ url: z.string().meta({ description: 'URL response' }) })
  .meta({ examples: [{ url: 'url' }] })

export type Url = z.infer<typeof UrlSchema>

export const SshAccessDtoSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the SSH access',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    sandboxId: z
      .string()
      .meta({
        description: 'ID of the sandbox this SSH access is for',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    token: z
      .string()
      .meta({
        description: 'SSH access token',
        examples: ['abc123def456ghi789jkl012mno345pqr678stu901vwx234yz'],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the SSH access expires', examples: ['2025-01-01T12:00:00Z'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the SSH access was created', examples: ['2025-01-01T11:00:00Z'] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the SSH access was last updated',
        examples: ['2025-01-01T11:00:00Z'],
      }),
    sshCommand: z
      .string()
      .meta({
        description: 'SSH command to connect to the sandbox',
        examples: ['ssh -p 2222 token@localhost'],
      }),
  })
  .meta({
    examples: [
      {
        createdAt: '2025-01-01T11:00:00Z',
        sshCommand: 'ssh -p 2222 token@localhost',
        sandboxId: '123e4567-e89b-12d3-a456-426614174000',
        id: '123e4567-e89b-12d3-a456-426614174000',
        expiresAt: '2025-01-01T12:00:00Z',
        token: 'abc123def456ghi789jkl012mno345pqr678stu901vwx234yz',
        updatedAt: '2025-01-01T11:00:00Z',
      },
    ],
  })

export type SshAccessDto = z.infer<typeof SshAccessDtoSchema>

export const SshAccessValidationDtoSchema = z
  .object({
    valid: z
      .boolean()
      .meta({ description: 'Whether the SSH access token is valid', examples: [true] }),
    sandboxId: z
      .string()
      .meta({
        description: 'ID of the sandbox this SSH access is for',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
  })
  .meta({ examples: [{ valid: true, sandboxId: '123e4567-e89b-12d3-a456-426614174000' }] })

export type SshAccessValidationDto = z.infer<typeof SshAccessValidationDtoSchema>

export const ToolboxProxyUrlSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The toolbox proxy URL for the sandbox',
        examples: ['https://proxy.app.daytona.io/toolbox'],
      }),
  })
  .meta({ examples: [{ url: 'https://proxy.app.daytona.io/toolbox' }] })

export type ToolboxProxyUrl = z.infer<typeof ToolboxProxyUrlSchema>

export const RegionQuotaSchema = z
  .object({
    organizationId: z.string(),
    regionId: z.string(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: z.number(),
    totalMemoryQuota: z.number(),
    totalDiskQuota: z.number(),
    totalGpuQuota: z.number(),
    allowedGpuTypes: z.array(GpuTypeSchema).exactOptional(),
    maxCpuPerSandbox: z.number().nullable(),
    maxMemoryPerSandbox: z.number().nullable(),
    maxDiskPerSandbox: z.number().nullable(),
    maxDiskPerNonEphemeralSandbox: z.number().nullable(),
    maxCpuPerGpuSandbox: z.number().nullable(),
    maxMemoryPerGpuSandbox: z.number().nullable(),
    maxDiskPerGpuSandbox: z.number().nullable(),
  })
  .meta({
    examples: [
      {
        totalCpuQuota: 0.8008281904610115,
        allowedGpuTypes: ['H100', 'H100'],
        maxDiskPerGpuSandbox: 4.145608029883936,
        totalGpuQuota: 5.962133916683182,
        maxCpuPerGpuSandbox: 3.616076749251911,
        organizationId: 'organizationId',
        maxCpuPerSandbox: 5.637376656633329,
        maxDiskPerSandbox: 7.061401241503109,
        maxDiskPerNonEphemeralSandbox: 9.301444243932576,
        regionId: 'regionId',
        maxMemoryPerSandbox: 2.3021358869347655,
        totalMemoryQuota: 6.027456183070403,
        totalDiskQuota: 1.4658129805029452,
        sandboxClass: '',
        maxMemoryPerGpuSandbox: 2.027123023002322,
      },
    ],
  })

export type RegionQuota = z.infer<typeof RegionQuotaSchema>

export const CreateRunnerSchema = z
  .object({
    regionId: z.string(),
    name: z.string(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags to associate with the runner', examples: [['gpu', 'us-east']] })
      .exactOptional(),
  })
  .meta({ examples: [{ regionId: 'regionId', name: 'name', tags: ['gpu', 'us-east'] }] })

export type CreateRunner = z.infer<typeof CreateRunnerSchema>

export const CreateRunnerResponseSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the runner', examples: ['runner123'] }),
    apiKey: z
      .string()
      .meta({ description: 'The API key for the runner', examples: ['dtn_1234567890'] }),
  })
  .meta({ examples: [{ apiKey: 'dtn_1234567890', id: 'runner123' }] })

export type CreateRunnerResponse = z.infer<typeof CreateRunnerResponseSchema>

export const RunnerStateSchema = z
  .enum(['initializing', 'ready', 'disabled', 'decommissioned', 'unresponsive'])
  .meta({ description: 'The state of the runner' })

export type RunnerState = z.infer<typeof RunnerStateSchema>

export const RunnerClassSchema = z
  .literal('container')
  .meta({
    description:
      'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
  })

export type RunnerClass = z.infer<typeof RunnerClassSchema>

export const RunnerFullSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the runner', examples: ['runner123'] }),
    domain: z
      .string()
      .meta({ description: 'The domain of the runner', examples: ['runner1.example.com'] })
      .exactOptional(),
    apiUrl: z
      .string()
      .meta({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      })
      .exactOptional(),
    proxyUrl: z
      .string()
      .meta({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      })
      .exactOptional(),
    cpu: z.number().meta({ description: 'The CPU capacity of the runner', examples: [8] }),
    memory: z
      .number()
      .meta({ description: 'The memory capacity of the runner in GiB', examples: [16] }),
    disk: z
      .number()
      .meta({ description: 'The disk capacity of the runner in GiB', examples: [100] }),
    gpu: z
      .number()
      .meta({ description: 'The GPU capacity of the runner', examples: [1] })
      .exactOptional(),
    gpuType: z.string().meta({ description: 'The type of GPU' }).exactOptional(),
    sandboxClass: SandboxClassSchema.meta({
      description: 'The sandbox class supported by this runner',
      examples: ['linux-vm'],
    }).exactOptional(),
    currentCpuUsagePercentage: z
      .number()
      .meta({ description: 'Current CPU usage percentage', examples: [45.6] })
      .exactOptional(),
    currentMemoryUsagePercentage: z
      .number()
      .meta({ description: 'Current RAM usage percentage', examples: [68.2] })
      .exactOptional(),
    currentDiskUsagePercentage: z
      .number()
      .meta({ description: 'Current disk usage percentage', examples: [33.8] })
      .exactOptional(),
    currentAllocatedCpu: z
      .number()
      .meta({ description: 'Current allocated CPU', examples: [4000] })
      .exactOptional(),
    currentAllocatedMemoryGiB: z
      .number()
      .meta({ description: 'Current allocated memory in GiB', examples: [8000] })
      .exactOptional(),
    currentAllocatedDiskGiB: z
      .number()
      .meta({ description: 'Current allocated disk in GiB', examples: [50000] })
      .exactOptional(),
    currentSnapshotCount: z
      .number()
      .meta({ description: 'Current snapshot count', examples: [12] })
      .exactOptional(),
    currentStartedSandboxes: z
      .number()
      .meta({ description: 'Current number of started sandboxes', examples: [5] })
      .exactOptional(),
    availabilityScore: z
      .number()
      .meta({ description: 'Runner availability score', examples: [85] })
      .exactOptional(),
    region: z.string().meta({ description: 'The region of the runner', examples: ['us'] }),
    name: z.string().meta({ description: 'The name of the runner', examples: ['runner1'] }),
    state: RunnerStateSchema.meta({
      description: 'The state of the runner',
      examples: ['initializing'],
    }),
    lastChecked: z
      .string()
      .meta({
        description: 'The last time the runner was checked',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    unschedulable: z
      .boolean()
      .meta({ description: 'Whether the runner is unschedulable', examples: [false] }),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the runner', examples: [['gpu', 'us-east']] }),
    createdAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the runner',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'The last update timestamp of the runner',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    version: z
      .string()
      .meta({
        description: 'The version of the runner (deprecated in favor of apiVersion)',
        examples: ['0'],
        deprecated: true,
      }),
    apiVersion: z
      .string()
      .meta({ description: 'The api version of the runner', examples: ['0'], deprecated: true }),
    runnerClass: RunnerClassSchema.meta({
      description:
        'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
      examples: ['container'],
      deprecated: true,
    }),
    appVersion: z
      .string()
      .meta({
        description: 'The app version of the runner',
        examples: ['v0.0.0-dev'],
        deprecated: true,
      })
      .exactOptional(),
    apiKey: z
      .string()
      .meta({ description: 'The API key for the runner', examples: ['dtn_1234567890'] }),
    regionType: RegionTypeSchema.meta({
      description: 'The region type of the runner',
      examples: ['shared'],
    }).exactOptional(),
  })
  .meta({
    examples: [
      {
        currentStartedSandboxes: 5,
        appVersion: 'v0.0.0-dev',
        memory: 16,
        currentMemoryUsagePercentage: 68.2,
        apiKey: 'dtn_1234567890',
        availabilityScore: 85,
        currentDiskUsagePercentage: 33.8,
        currentCpuUsagePercentage: 45.6,
        createdAt: '2023-10-01T12:00:00Z',
        apiVersion: '0',
        apiUrl: 'https://api.runner1.example.com',
        regionType: 'shared',
        id: 'runner123',
        state: 'initializing',
        unschedulable: false,
        currentAllocatedDiskGiB: 50000,
        currentAllocatedMemoryGiB: 8000,
        gpuType: 'gpuType',
        sandboxClass: 'linux-vm',
        currentAllocatedCpu: 4000,
        updatedAt: '2023-10-01T12:00:00Z',
        proxyUrl: 'https://proxy.runner1.example.com',
        cpu: 8,
        gpu: 1,
        currentSnapshotCount: 12,
        version: '0',
        tags: ['gpu', 'us-east'],
        disk: 100,
        domain: 'runner1.example.com',
        name: 'runner1',
        runnerClass: 'container',
        region: 'us',
        lastChecked: '2024-10-01T12:00:00Z',
      },
    ],
  })

export type RunnerFull = z.infer<typeof RunnerFullSchema>

export const RunnerSnapshotDtoSchema = z
  .object({
    runnerSnapshotId: z
      .string()
      .meta({
        description: 'Runner snapshot ID',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    runnerId: z
      .string()
      .meta({ description: 'Runner ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    runnerDomain: z
      .string()
      .meta({ description: 'Runner domain', examples: ['runner.example.com'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        runnerDomain: 'runner.example.com',
        runnerId: '123e4567-e89b-12d3-a456-426614174000',
        runnerSnapshotId: '123e4567-e89b-12d3-a456-426614174000',
      },
    ],
  })

export type RunnerSnapshotDto = z.infer<typeof RunnerSnapshotDtoSchema>

export const RunnerSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the runner', examples: ['runner123'] }),
    domain: z
      .string()
      .meta({ description: 'The domain of the runner', examples: ['runner1.example.com'] })
      .exactOptional(),
    apiUrl: z
      .string()
      .meta({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      })
      .exactOptional(),
    proxyUrl: z
      .string()
      .meta({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      })
      .exactOptional(),
    cpu: z.number().meta({ description: 'The CPU capacity of the runner', examples: [8] }),
    memory: z
      .number()
      .meta({ description: 'The memory capacity of the runner in GiB', examples: [16] }),
    disk: z
      .number()
      .meta({ description: 'The disk capacity of the runner in GiB', examples: [100] }),
    gpu: z
      .number()
      .meta({ description: 'The GPU capacity of the runner', examples: [1] })
      .exactOptional(),
    gpuType: z.string().meta({ description: 'The type of GPU' }).exactOptional(),
    sandboxClass: SandboxClassSchema.meta({
      description: 'The sandbox class supported by this runner',
      examples: ['linux-vm'],
    }).exactOptional(),
    currentCpuUsagePercentage: z
      .number()
      .meta({ description: 'Current CPU usage percentage', examples: [45.6] })
      .exactOptional(),
    currentMemoryUsagePercentage: z
      .number()
      .meta({ description: 'Current RAM usage percentage', examples: [68.2] })
      .exactOptional(),
    currentDiskUsagePercentage: z
      .number()
      .meta({ description: 'Current disk usage percentage', examples: [33.8] })
      .exactOptional(),
    currentAllocatedCpu: z
      .number()
      .meta({ description: 'Current allocated CPU', examples: [4000] })
      .exactOptional(),
    currentAllocatedMemoryGiB: z
      .number()
      .meta({ description: 'Current allocated memory in GiB', examples: [8000] })
      .exactOptional(),
    currentAllocatedDiskGiB: z
      .number()
      .meta({ description: 'Current allocated disk in GiB', examples: [50000] })
      .exactOptional(),
    currentSnapshotCount: z
      .number()
      .meta({ description: 'Current snapshot count', examples: [12] })
      .exactOptional(),
    currentStartedSandboxes: z
      .number()
      .meta({ description: 'Current number of started sandboxes', examples: [5] })
      .exactOptional(),
    availabilityScore: z
      .number()
      .meta({ description: 'Runner availability score', examples: [85] })
      .exactOptional(),
    region: z.string().meta({ description: 'The region of the runner', examples: ['us'] }),
    name: z.string().meta({ description: 'The name of the runner', examples: ['runner1'] }),
    state: RunnerStateSchema.meta({
      description: 'The state of the runner',
      examples: ['initializing'],
    }),
    lastChecked: z
      .string()
      .meta({
        description: 'The last time the runner was checked',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
    unschedulable: z
      .boolean()
      .meta({ description: 'Whether the runner is unschedulable', examples: [false] }),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags associated with the runner', examples: [['gpu', 'us-east']] }),
    createdAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the runner',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'The last update timestamp of the runner',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    version: z
      .string()
      .meta({
        description: 'The version of the runner (deprecated in favor of apiVersion)',
        examples: ['0'],
        deprecated: true,
      }),
    apiVersion: z
      .string()
      .meta({ description: 'The api version of the runner', examples: ['0'], deprecated: true }),
    runnerClass: RunnerClassSchema.meta({
      description:
        'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
      examples: ['container'],
      deprecated: true,
    }),
    appVersion: z
      .string()
      .meta({
        description: 'The app version of the runner',
        examples: ['v0.0.0-dev'],
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        currentStartedSandboxes: 5,
        appVersion: 'v0.0.0-dev',
        memory: 16,
        currentMemoryUsagePercentage: 68.2,
        availabilityScore: 85,
        currentDiskUsagePercentage: 33.8,
        currentCpuUsagePercentage: 45.6,
        createdAt: '2023-10-01T12:00:00Z',
        apiVersion: '0',
        apiUrl: 'https://api.runner1.example.com',
        id: 'runner123',
        state: 'initializing',
        unschedulable: false,
        currentAllocatedDiskGiB: 50000,
        currentAllocatedMemoryGiB: 8000,
        gpuType: 'gpuType',
        sandboxClass: 'linux-vm',
        currentAllocatedCpu: 4000,
        updatedAt: '2023-10-01T12:00:00Z',
        proxyUrl: 'https://proxy.runner1.example.com',
        cpu: 8,
        gpu: 1,
        currentSnapshotCount: 12,
        version: '0',
        tags: ['gpu', 'us-east'],
        disk: 100,
        domain: 'runner1.example.com',
        name: 'runner1',
        runnerClass: 'container',
        region: 'us',
        lastChecked: '2024-10-01T12:00:00Z',
      },
    ],
  })

export type Runner = z.infer<typeof RunnerSchema>

export const RunnerHealthMetricsSchema = z.object({
  currentCpuLoadAverage: z
    .number()
    .meta({ description: 'Current CPU load average', examples: [0.98] }),
  currentCpuUsagePercentage: z
    .number()
    .meta({ description: 'Current CPU usage percentage', examples: [45.5] }),
  currentMemoryUsagePercentage: z
    .number()
    .meta({ description: 'Current memory usage percentage', examples: [60.2] }),
  currentDiskUsagePercentage: z
    .number()
    .meta({ description: 'Current disk usage percentage', examples: [35.8] }),
  currentAllocatedCpu: z
    .number()
    .meta({ description: 'Currently allocated CPU cores', examples: [8] }),
  currentAllocatedMemoryGiB: z
    .number()
    .meta({ description: 'Currently allocated memory in GiB', examples: [16] }),
  currentAllocatedDiskGiB: z
    .number()
    .meta({ description: 'Currently allocated disk in GiB', examples: [100] }),
  currentSnapshotCount: z
    .number()
    .meta({ description: 'Number of snapshots currently stored', examples: [5] }),
  currentStartedSandboxes: z
    .number()
    .meta({ description: 'Number of started sandboxes', examples: [10] }),
  cpu: z.number().meta({ description: 'Total CPU cores on the runner', examples: [8] }),
  memoryGiB: z.number().meta({ description: 'Total RAM in GiB on the runner', examples: [16] }),
  diskGiB: z
    .number()
    .meta({ description: 'Total disk space in GiB on the runner', examples: [100] }),
  gpu: z
    .number()
    .meta({ description: 'Total number of GPUs on the runner', examples: [4] })
    .exactOptional(),
  gpuType: z
    .string()
    .meta({ description: 'GPU model name', examples: ['NVIDIA H100 80GB HBM3'] })
    .exactOptional(),
})

export type RunnerHealthMetrics = z.infer<typeof RunnerHealthMetricsSchema>

export const RunnerServiceHealthSchema = z
  .object({
    serviceName: z
      .string()
      .meta({ description: 'Name of the service being checked', examples: ['runner'] }),
    healthy: z.boolean().meta({ description: 'Whether the service is healthy', examples: [false] }),
    errorReason: z
      .string()
      .meta({
        description: 'Error reason if the service is unhealthy',
        examples: ['Cannot connect to the runner'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
    ],
  })

export type RunnerServiceHealth = z.infer<typeof RunnerServiceHealthSchema>

export const RunnerHealthcheckSchema = z
  .object({
    metrics: RunnerHealthMetricsSchema.meta({ description: 'Runner metrics' }).exactOptional(),
    serviceHealth: z
      .array(RunnerServiceHealthSchema)
      .meta({ description: 'Health status of individual services on the runner' })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'Runner domain', examples: ['runner-123.daytona.example.com'] })
      .exactOptional(),
    proxyUrl: z
      .string()
      .meta({
        description: 'Runner proxy URL',
        examples: ['http://proxy.daytona.example.com:8080'],
      })
      .exactOptional(),
    apiUrl: z
      .string()
      .meta({ description: 'Runner API URL', examples: ['http://api.daytona.example.com:8080'] })
      .exactOptional(),
    appVersion: z.string().meta({ description: 'Runner app version', examples: ['v0.0.0-dev'] }),
  })
  .meta({
    examples: [
      {
        appVersion: 'v0.0.0-dev',
        apiUrl: 'http://api.daytona.example.com:8080',
        proxyUrl: 'http://proxy.daytona.example.com:8080',
        domain: 'runner-123.daytona.example.com',
        serviceHealth: [
          { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
          { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
        ],
        metrics: '',
      },
    ],
  })

export type RunnerHealthcheck = z.infer<typeof RunnerHealthcheckSchema>

export const ProjectDirResponseSchema = z
  .object({ dir: z.string().exactOptional() })
  .meta({ examples: [{ dir: 'dir' }] })

export type ProjectDirResponse = z.infer<typeof ProjectDirResponseSchema>

export const UserHomeDirResponseSchema = z
  .object({ dir: z.string().exactOptional() })
  .meta({ examples: [{ dir: 'dir' }] })

export type UserHomeDirResponse = z.infer<typeof UserHomeDirResponseSchema>

export const WorkDirResponseSchema = z
  .object({ dir: z.string().exactOptional() })
  .meta({ examples: [{ dir: 'dir' }] })

export type WorkDirResponse = z.infer<typeof WorkDirResponseSchema>

export const FileInfoSchema = z
  .object({
    name: z.string(),
    isDir: z.boolean(),
    size: z.number(),
    modTime: z.string(),
    mode: z.string(),
    permissions: z.string(),
    owner: z.string(),
    group: z.string(),
  })
  .meta({
    examples: [
      {
        mode: 'mode',
        owner: 'owner',
        size: 0.8008281904610115,
        modTime: 'modTime',
        permissions: 'permissions',
        name: 'name',
        isDir: true,
        group: 'group',
      },
    ],
  })

export type FileInfo = z.infer<typeof FileInfoSchema>

export const DownloadFilesSchema = z
  .object({
    paths: z.array(z.string()).meta({ description: 'List of remote file paths to download' }),
  })
  .meta({ examples: [{ paths: ['paths', 'paths'] }] })

export type DownloadFiles = z.infer<typeof DownloadFilesSchema>

export const MatchSchema = z
  .object({ file: z.string(), line: z.number(), content: z.string() })
  .meta({ examples: [{ file: 'file', line: 0.8008281904610115, content: 'content' }] })

export type Match = z.infer<typeof MatchSchema>

export const ReplaceRequestSchema = z
  .object({ files: z.array(z.string()), pattern: z.string(), newValue: z.string() })
  .meta({ examples: [{ newValue: 'newValue', pattern: 'pattern', files: ['files', 'files'] }] })

export type ReplaceRequest = z.infer<typeof ReplaceRequestSchema>

export const ReplaceResultSchema = z
  .object({
    file: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
    error: z.string().exactOptional(),
  })
  .meta({ examples: [{ file: 'file', success: true, error: 'error' }] })

export type ReplaceResult = z.infer<typeof ReplaceResultSchema>

export const SearchFilesResponseSchema = z
  .object({ files: z.array(z.string()) })
  .meta({ examples: [{ files: ['files', 'files'] }] })

export type SearchFilesResponse = z.infer<typeof SearchFilesResponseSchema>

export const UploadFileSchema = z.object({ file: z.file(), path: z.string() })

export type UploadFile = z.infer<typeof UploadFileSchema>

export const GitAddRequestSchema = z
  .object({
    path: z.string(),
    files: z.array(z.string()).meta({ description: 'files to add (use . for all files)' }),
  })
  .meta({ examples: [{ path: 'path', files: ['files', 'files'] }] })

export type GitAddRequest = z.infer<typeof GitAddRequestSchema>

export const ListBranchResponseSchema = z
  .object({ branches: z.array(z.string()) })
  .meta({ examples: [{ branches: ['branches', 'branches'] }] })

export type ListBranchResponse = z.infer<typeof ListBranchResponseSchema>

export const GitBranchRequestSchema = z
  .object({ path: z.string(), name: z.string() })
  .meta({ examples: [{ path: 'path', name: 'name' }] })

export type GitBranchRequest = z.infer<typeof GitBranchRequestSchema>

export const GitDeleteBranchRequestSchema = z
  .object({ path: z.string(), name: z.string() })
  .meta({ examples: [{ path: 'path', name: 'name' }] })

export type GitDeleteBranchRequest = z.infer<typeof GitDeleteBranchRequestSchema>

export const GitCloneRequestSchema = z
  .object({
    url: z.string(),
    path: z.string(),
    username: z.string().exactOptional(),
    password: z.string().exactOptional(),
    branch: z.string().exactOptional(),
    commit_id: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        path: 'path',
        password: 'password',
        branch: 'branch',
        commit_id: 'commit_id',
        url: 'url',
        username: 'username',
      },
    ],
  })

export type GitCloneRequest = z.infer<typeof GitCloneRequestSchema>

export const GitCommitRequestSchema = z
  .object({
    path: z.string(),
    message: z.string(),
    author: z.string(),
    email: z.string(),
    allow_empty: z
      .boolean()
      .default(false)
      .meta({ description: 'Allow creating an empty commit when no changes are staged' })
      .exactOptional(),
  })
  .meta({
    examples: [
      { path: 'path', author: 'author', message: 'message', email: 'email', allow_empty: false },
    ],
  })

export type GitCommitRequest = z.infer<typeof GitCommitRequestSchema>

export const GitCommitResponseSchema = z
  .object({ hash: z.string() })
  .meta({ examples: [{ hash: 'hash' }] })

export type GitCommitResponse = z.infer<typeof GitCommitResponseSchema>

export const GitCommitInfoSchema = z
  .object({
    hash: z.string(),
    message: z.string(),
    author: z.string(),
    email: z.string(),
    timestamp: z.string(),
  })
  .meta({
    examples: [
      {
        author: 'author',
        message: 'message',
        hash: 'hash',
        email: 'email',
        timestamp: 'timestamp',
      },
    ],
  })

export type GitCommitInfo = z.infer<typeof GitCommitInfoSchema>

export const GitRepoRequestSchema = z
  .object({
    path: z.string(),
    username: z.string().exactOptional(),
    password: z.string().exactOptional(),
  })
  .meta({ examples: [{ path: 'path', password: 'password', username: 'username' }] })

export type GitRepoRequest = z.infer<typeof GitRepoRequestSchema>

export const GitCheckoutRequestSchema = z
  .object({ path: z.string(), branch: z.string() })
  .meta({ examples: [{ path: 'path', branch: 'branch' }] })

export type GitCheckoutRequest = z.infer<typeof GitCheckoutRequestSchema>

export const FileStatusSchema = z
  .object({ name: z.string(), staging: z.string(), worktree: z.string(), extra: z.string() })
  .meta({ examples: [{ extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' }] })

export type FileStatus = z.infer<typeof FileStatusSchema>

export const GitStatusSchema = z
  .object({
    currentBranch: z.string(),
    fileStatus: z.array(FileStatusSchema),
    ahead: z.number().exactOptional(),
    behind: z.number().exactOptional(),
    branchPublished: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        behind: 6.027456183070403,
        fileStatus: [
          { extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' },
          { extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' },
        ],
        ahead: 0.8008281904610115,
        branchPublished: true,
        currentBranch: 'currentBranch',
      },
    ],
  })

export type GitStatus = z.infer<typeof GitStatusSchema>

export const ExecuteRequestSchema = z
  .object({
    command: z.string(),
    cwd: z.string().meta({ description: 'Current working directory' }).exactOptional(),
    timeout: z
      .number()
      .meta({ description: 'Timeout in seconds, defaults to 10 seconds' })
      .exactOptional(),
  })
  .meta({ examples: [{ cwd: 'cwd', command: 'command', timeout: 0.8008281904610115 }] })

export type ExecuteRequest = z.infer<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = z
  .object({
    exitCode: z.number().meta({ description: 'Exit code', examples: [0] }),
    result: z.string().meta({ description: 'Command output', examples: ['Command output here'] }),
  })
  .meta({ examples: [{ result: 'Command output here', exitCode: 0 }] })

export type ExecuteResponse = z.infer<typeof ExecuteResponseSchema>

export const CommandSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the command', examples: ['cmd-123'] }),
    command: z
      .string()
      .meta({ description: 'The command that was executed', examples: ['ls -la'] }),
    exitCode: z
      .number()
      .meta({ description: 'The exit code of the command', examples: [0] })
      .exactOptional(),
  })
  .meta({ examples: [{ exitCode: 0, id: 'cmd-123', command: 'ls -la' }] })

export type Command = z.infer<typeof CommandSchema>

export const SessionSchema = z
  .object({
    sessionId: z.string().meta({ description: 'The ID of the session', examples: ['session-123'] }),
    commands: z
      .array(CommandSchema)
      .nullable()
      .meta({ description: 'The list of commands executed in this session' }),
  })
  .meta({
    examples: [
      {
        sessionId: 'session-123',
        commands: [
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
        ],
      },
    ],
  })

export type Session = z.infer<typeof SessionSchema>

export const CreateSessionRequestSchema = z
  .object({
    sessionId: z.string().meta({ description: 'The ID of the session', examples: ['session-123'] }),
  })
  .meta({ examples: [{ sessionId: 'session-123' }] })

export type CreateSessionRequest = z.infer<typeof CreateSessionRequestSchema>

export const SessionExecuteRequestSchema = z
  .object({
    command: z.string().meta({ description: 'The command to execute', examples: ['ls -la'] }),
    runAsync: z
      .boolean()
      .meta({ description: 'Whether to execute the command asynchronously', examples: [false] })
      .exactOptional(),
    async: z
      .boolean()
      .meta({
        description:
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        examples: [false],
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ examples: [{ async: false, command: 'ls -la', runAsync: false }] })

export type SessionExecuteRequest = z.infer<typeof SessionExecuteRequestSchema>

export const SessionExecuteResponseSchema = z
  .object({
    cmdId: z
      .string()
      .meta({ description: 'The ID of the executed command', examples: ['cmd-123'] })
      .exactOptional(),
    output: z
      .string()
      .meta({
        description: 'The output of the executed command marked with stdout and stderr prefixes',
        examples: ['total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .'],
      })
      .exactOptional(),
    exitCode: z
      .number()
      .meta({ description: 'The exit code of the executed command', examples: [0] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        output: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
        cmdId: 'cmd-123',
        exitCode: 0,
      },
    ],
  })

export type SessionExecuteResponse = z.infer<typeof SessionExecuteResponseSchema>

export const PtySessionInfoSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the PTY session',
        examples: ['pty-session-12345'],
      }),
    cwd: z
      .string()
      .meta({
        description:
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        examples: ['/home/user'],
      }),
    envs: z
      .object({})
      .meta({
        description: 'Environment variables for the PTY session',
        examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
      }),
    cols: z.number().meta({ description: 'Number of terminal columns', examples: [80] }),
    rows: z.number().meta({ description: 'Number of terminal rows', examples: [24] }),
    createdAt: z
      .string()
      .meta({
        description: 'When the PTY session was created',
        examples: ['2024-01-15T10:30:45Z'],
      }),
    active: z
      .boolean()
      .meta({ description: 'Whether the PTY session is currently active', examples: [true] }),
    lazyStart: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the PTY session uses lazy start (only start when first client connects)',
        examples: [false],
      }),
  })
  .meta({
    examples: [
      {
        cwd: '/home/user',
        createdAt: '2024-01-15T10:30:45Z',
        lazyStart: false,
        envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
        active: true,
        id: 'pty-session-12345',
        rows: 24,
        cols: 80,
      },
    ],
  })

export type PtySessionInfo = z.infer<typeof PtySessionInfoSchema>

export const PtyListResponseSchema = z
  .object({
    sessions: z.array(PtySessionInfoSchema).meta({ description: 'List of active PTY sessions' }),
  })
  .meta({
    examples: [
      {
        sessions: [
          {
            cwd: '/home/user',
            createdAt: '2024-01-15T10:30:45Z',
            lazyStart: false,
            envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
            active: true,
            id: 'pty-session-12345',
            rows: 24,
            cols: 80,
          },
          {
            cwd: '/home/user',
            createdAt: '2024-01-15T10:30:45Z',
            lazyStart: false,
            envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
            active: true,
            id: 'pty-session-12345',
            rows: 24,
            cols: 80,
          },
        ],
      },
    ],
  })

export type PtyListResponse = z.infer<typeof PtyListResponseSchema>

export const PtyCreateRequestSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the PTY session',
        examples: ['pty-session-12345'],
      }),
    cwd: z
      .string()
      .meta({
        description:
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        examples: ['/home/user'],
      })
      .exactOptional(),
    envs: z
      .object({})
      .meta({
        description: 'Environment variables for the PTY session',
        examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
      })
      .exactOptional(),
    cols: z
      .number()
      .meta({ description: 'Number of terminal columns', examples: [80] })
      .exactOptional(),
    rows: z
      .number()
      .meta({ description: 'Number of terminal rows', examples: [24] })
      .exactOptional(),
    lazyStart: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to start the PTY session lazily (only start when first client connects)',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cwd: '/home/user',
        lazyStart: false,
        envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
        id: 'pty-session-12345',
        rows: 24,
        cols: 80,
      },
    ],
  })

export type PtyCreateRequest = z.infer<typeof PtyCreateRequestSchema>

export const PtyCreateResponseSchema = z
  .object({
    sessionId: z
      .string()
      .meta({
        description: 'The unique identifier for the created PTY session',
        examples: ['pty-session-12345'],
      }),
  })
  .meta({ examples: [{ sessionId: 'pty-session-12345' }] })

export type PtyCreateResponse = z.infer<typeof PtyCreateResponseSchema>

export const PtyResizeRequestSchema = z
  .object({
    cols: z.number().meta({ description: 'Number of terminal columns', examples: [80] }),
    rows: z.number().meta({ description: 'Number of terminal rows', examples: [24] }),
  })
  .meta({ examples: [{ rows: 24, cols: 80 }] })

export type PtyResizeRequest = z.infer<typeof PtyResizeRequestSchema>

export const PositionSchema = z
  .object({ line: z.number(), character: z.number() })
  .meta({ examples: [{ character: 6.027456183070403, line: 0.8008281904610115 }] })

export type Position = z.infer<typeof PositionSchema>

export const CompletionContextSchema = z
  .object({ triggerKind: z.number(), triggerCharacter: z.string().exactOptional() })
  .meta({ examples: [{ triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 }] })

export type CompletionContext = z.infer<typeof CompletionContextSchema>

export const LspCompletionParamsSchema = z
  .object({
    languageId: z.string().meta({ description: 'Language identifier' }),
    pathToProject: z.string().meta({ description: 'Path to the project' }),
    uri: z.string().meta({ description: 'Document URI' }),
    position: PositionSchema,
    context: CompletionContextSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        pathToProject: 'pathToProject',
        languageId: 'languageId',
        context: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 },
        position: { character: 6.027456183070403, line: 0.8008281904610115 },
        uri: 'uri',
      },
    ],
  })

export type LspCompletionParams = z.infer<typeof LspCompletionParamsSchema>

export const CompletionItemSchema = z
  .object({
    label: z.string(),
    kind: z.number().exactOptional(),
    detail: z.string().exactOptional(),
    documentation: z.object({}).exactOptional(),
    sortText: z.string().exactOptional(),
    filterText: z.string().exactOptional(),
    insertText: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        insertText: 'insertText',
        kind: 0.8008281904610115,
        sortText: 'sortText',
        documentation: '{}',
        label: 'label',
        detail: 'detail',
        filterText: 'filterText',
      },
    ],
  })

export type CompletionItem = z.infer<typeof CompletionItemSchema>

export const CompletionListSchema = z
  .object({ isIncomplete: z.boolean(), items: z.array(CompletionItemSchema) })
  .meta({
    examples: [
      {
        items: [
          {
            insertText: 'insertText',
            kind: 0.8008281904610115,
            sortText: 'sortText',
            documentation: '{}',
            label: 'label',
            detail: 'detail',
            filterText: 'filterText',
          },
          {
            insertText: 'insertText',
            kind: 0.8008281904610115,
            sortText: 'sortText',
            documentation: '{}',
            label: 'label',
            detail: 'detail',
            filterText: 'filterText',
          },
        ],
        isIncomplete: true,
      },
    ],
  })

export type CompletionList = z.infer<typeof CompletionListSchema>

export const LspDocumentRequestSchema = z
  .object({
    languageId: z.string().meta({ description: 'Language identifier' }),
    pathToProject: z.string().meta({ description: 'Path to the project' }),
    uri: z.string().meta({ description: 'Document URI' }),
  })
  .meta({ examples: [{ pathToProject: 'pathToProject', languageId: 'languageId', uri: 'uri' }] })

export type LspDocumentRequest = z.infer<typeof LspDocumentRequestSchema>

export const RangeSchema = z
  .object({ start: PositionSchema, end: PositionSchema })
  .meta({
    examples: [
      {
        start: { character: 6.027456183070403, line: 0.8008281904610115 },
        end: { character: 6.027456183070403, line: 0.8008281904610115 },
      },
    ],
  })

export type Range = z.infer<typeof RangeSchema>

export const LspLocationSchema = z
  .object({ range: RangeSchema, uri: z.string() })
  .meta({
    examples: [
      {
        range: {
          start: { character: 6.027456183070403, line: 0.8008281904610115 },
          end: { character: 6.027456183070403, line: 0.8008281904610115 },
        },
        uri: 'uri',
      },
    ],
  })

export type LspLocation = z.infer<typeof LspLocationSchema>

export const LspSymbolSchema = z
  .object({ kind: z.number(), location: LspLocationSchema, name: z.string() })
  .meta({
    examples: [
      {
        kind: 0.8008281904610115,
        name: 'name',
        location: {
          range: {
            start: { character: 6.027456183070403, line: 0.8008281904610115 },
            end: { character: 6.027456183070403, line: 0.8008281904610115 },
          },
          uri: 'uri',
        },
      },
    ],
  })

export type LspSymbol = z.infer<typeof LspSymbolSchema>

export const LspServerRequestSchema = z
  .object({
    languageId: z.string().meta({ description: 'Language identifier' }),
    pathToProject: z.string().meta({ description: 'Path to the project' }),
  })
  .meta({ examples: [{ pathToProject: 'pathToProject', languageId: 'languageId' }] })

export type LspServerRequest = z.infer<typeof LspServerRequestSchema>

export const ComputerUseStartResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'A message indicating the result of starting computer use processes',
        examples: ['Computer use processes started successfully'],
      }),
    status: z
      .object({})
      .meta({
        description: 'Status information about all VNC desktop processes after starting',
        examples: [
          {
            xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
            xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
            x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
            novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
          },
        ],
      }),
  })
  .meta({
    examples: [
      {
        message: 'Computer use processes started successfully',
        status: {
          xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
          xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
          x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
          novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
        },
      },
    ],
  })

export type ComputerUseStartResponse = z.infer<typeof ComputerUseStartResponseSchema>

export const ComputerUseStopResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'A message indicating the result of stopping computer use processes',
        examples: ['Computer use processes stopped successfully'],
      }),
    status: z
      .object({})
      .meta({
        description: 'Status information about all VNC desktop processes after stopping',
        examples: [
          {
            xvfb: { running: false, priority: 100, autoRestart: true },
            xfce4: { running: false, priority: 200, autoRestart: true },
            x11vnc: { running: false, priority: 300, autoRestart: true },
            novnc: { running: false, priority: 400, autoRestart: true },
          },
        ],
      }),
  })
  .meta({
    examples: [
      {
        message: 'Computer use processes stopped successfully',
        status: {
          xvfb: { running: false, priority: 100, autoRestart: true },
          xfce4: { running: false, priority: 200, autoRestart: true },
          x11vnc: { running: false, priority: 300, autoRestart: true },
          novnc: { running: false, priority: 400, autoRestart: true },
        },
      },
    ],
  })

export type ComputerUseStopResponse = z.infer<typeof ComputerUseStopResponseSchema>

export const ComputerUseStatusResponseSchema = z
  .object({
    status: z
      .enum(['active', 'partial', 'inactive', 'error'])
      .meta({
        description: 'Status of computer use services (active, partial, inactive, error)',
        examples: ['active'],
      }),
  })
  .meta({ examples: [{ status: 'active' }] })

export type ComputerUseStatusResponse = z.infer<typeof ComputerUseStatusResponseSchema>

export const ProcessStatusResponseSchema = z
  .object({
    processName: z
      .string()
      .meta({ description: 'The name of the VNC process being checked', examples: ['xfce4'] }),
    running: z
      .boolean()
      .meta({
        description: 'Whether the specified VNC process is currently running',
        examples: [true],
      }),
  })
  .meta({ examples: [{ running: true, processName: 'xfce4' }] })

export type ProcessStatusResponse = z.infer<typeof ProcessStatusResponseSchema>

export const ProcessRestartResponseSchema = z
  .object({
    message: z
      .string()
      .meta({
        description: 'A message indicating the result of restarting the process',
        examples: ['Process xfce4 restarted successfully'],
      }),
    processName: z
      .string()
      .meta({ description: 'The name of the VNC process that was restarted', examples: ['xfce4'] }),
  })
  .meta({ examples: [{ processName: 'xfce4', message: 'Process xfce4 restarted successfully' }] })

export type ProcessRestartResponse = z.infer<typeof ProcessRestartResponseSchema>

export const ProcessLogsResponseSchema = z
  .object({
    processName: z
      .string()
      .meta({
        description: 'The name of the VNC process whose logs were retrieved',
        examples: ['novnc'],
      }),
    logs: z
      .string()
      .meta({
        description: 'The log output from the specified VNC process',
        examples: ['2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080'],
      }),
  })
  .meta({
    examples: [
      {
        processName: 'novnc',
        logs: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080',
      },
    ],
  })

export type ProcessLogsResponse = z.infer<typeof ProcessLogsResponseSchema>

export const ProcessErrorsResponseSchema = z
  .object({
    processName: z
      .string()
      .meta({
        description: 'The name of the VNC process whose error logs were retrieved',
        examples: ['x11vnc'],
      }),
    errors: z
      .string()
      .meta({
        description: 'The error log output from the specified VNC process',
        examples: ['2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901'],
      }),
  })
  .meta({
    examples: [
      { processName: 'x11vnc', errors: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901' },
    ],
  })

export type ProcessErrorsResponse = z.infer<typeof ProcessErrorsResponseSchema>

export const MousePositionSchema = z
  .object({
    x: z
      .number()
      .meta({ description: 'The X coordinate of the mouse cursor position', examples: [100] }),
    y: z
      .number()
      .meta({ description: 'The Y coordinate of the mouse cursor position', examples: [200] }),
  })
  .meta({ examples: [{ x: 100, y: 200 }] })

export type MousePosition = z.infer<typeof MousePositionSchema>

export const MouseMoveRequestSchema = z
  .object({
    x: z
      .number()
      .meta({
        description: 'The target X coordinate to move the mouse cursor to',
        examples: [150],
      }),
    y: z
      .number()
      .meta({
        description: 'The target Y coordinate to move the mouse cursor to',
        examples: [250],
      }),
  })
  .meta({ examples: [{ x: 150, y: 250 }] })

export type MouseMoveRequest = z.infer<typeof MouseMoveRequestSchema>

export const MouseMoveResponseSchema = z
  .object({
    x: z
      .number()
      .meta({
        description: 'The actual X coordinate where the mouse cursor ended up',
        examples: [150],
      }),
    y: z
      .number()
      .meta({
        description: 'The actual Y coordinate where the mouse cursor ended up',
        examples: [250],
      }),
  })
  .meta({ examples: [{ x: 150, y: 250 }] })

export type MouseMoveResponse = z.infer<typeof MouseMoveResponseSchema>

export const MouseClickRequestSchema = z
  .object({
    x: z
      .number()
      .meta({ description: 'The X coordinate where to perform the mouse click', examples: [100] }),
    y: z
      .number()
      .meta({ description: 'The Y coordinate where to perform the mouse click', examples: [200] }),
    button: z
      .string()
      .meta({
        description: 'The mouse button to click (left, right, middle). Defaults to left',
        examples: ['left'],
      })
      .exactOptional(),
    double: z
      .boolean()
      .meta({
        description: 'Whether to perform a double-click instead of a single click',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ button: 'left', double: false, x: 100, y: 200 }] })

export type MouseClickRequest = z.infer<typeof MouseClickRequestSchema>

export const MouseClickResponseSchema = z
  .object({
    x: z
      .number()
      .meta({ description: 'The actual X coordinate where the click occurred', examples: [100] }),
    y: z
      .number()
      .meta({ description: 'The actual Y coordinate where the click occurred', examples: [200] }),
  })
  .meta({ examples: [{ x: 100, y: 200 }] })

export type MouseClickResponse = z.infer<typeof MouseClickResponseSchema>

export const MouseDragRequestSchema = z
  .object({
    startX: z
      .number()
      .meta({ description: 'The starting X coordinate for the drag operation', examples: [100] }),
    startY: z
      .number()
      .meta({ description: 'The starting Y coordinate for the drag operation', examples: [200] }),
    endX: z
      .number()
      .meta({ description: 'The ending X coordinate for the drag operation', examples: [300] }),
    endY: z
      .number()
      .meta({ description: 'The ending Y coordinate for the drag operation', examples: [400] }),
    button: z
      .string()
      .meta({
        description: 'The mouse button to use for dragging (left, right, middle). Defaults to left',
        examples: ['left'],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ button: 'left', endY: 400, endX: 300, startY: 200, startX: 100 }] })

export type MouseDragRequest = z.infer<typeof MouseDragRequestSchema>

export const MouseDragResponseSchema = z
  .object({
    x: z
      .number()
      .meta({ description: 'The actual X coordinate where the drag ended', examples: [300] }),
    y: z
      .number()
      .meta({ description: 'The actual Y coordinate where the drag ended', examples: [400] }),
  })
  .meta({ examples: [{ x: 300, y: 400 }] })

export type MouseDragResponse = z.infer<typeof MouseDragResponseSchema>

export const MouseScrollRequestSchema = z
  .object({
    x: z
      .number()
      .meta({
        description: 'The X coordinate where to perform the scroll operation',
        examples: [100],
      }),
    y: z
      .number()
      .meta({
        description: 'The Y coordinate where to perform the scroll operation',
        examples: [200],
      }),
    direction: z
      .string()
      .meta({ description: 'The scroll direction (up, down)', examples: ['down'] }),
    amount: z
      .number()
      .meta({ description: 'The number of scroll units to scroll. Defaults to 1', examples: [3] })
      .exactOptional(),
  })
  .meta({ examples: [{ amount: 3, x: 100, y: 200, direction: 'down' }] })

export type MouseScrollRequest = z.infer<typeof MouseScrollRequestSchema>

export const MouseScrollResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Whether the mouse scroll operation was successful', examples: [true] }),
  })
  .meta({ examples: [{ success: true }] })

export type MouseScrollResponse = z.infer<typeof MouseScrollResponseSchema>

export const KeyboardTypeRequestSchema = z
  .object({
    text: z
      .string()
      .meta({ description: 'The text to type using the keyboard', examples: ['Hello, World!'] }),
    delay: z
      .number()
      .meta({
        description: 'Delay in milliseconds between keystrokes. Defaults to 0',
        examples: [100],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ delay: 100, text: 'Hello, World!' }] })

export type KeyboardTypeRequest = z.infer<typeof KeyboardTypeRequestSchema>

export const KeyboardPressRequestSchema = z
  .object({
    key: z
      .string()
      .meta({
        description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
        examples: ['enter'],
      }),
    modifiers: z
      .array(z.string())
      .meta({
        description:
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
        examples: [['ctrl', 'shift']],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ modifiers: ['ctrl', 'shift'], key: 'enter' }] })

export type KeyboardPressRequest = z.infer<typeof KeyboardPressRequestSchema>

export const KeyboardHotkeyRequestSchema = z
  .object({
    keys: z
      .string()
      .meta({
        description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
        examples: ['ctrl+c'],
      }),
  })
  .meta({ examples: [{ keys: 'ctrl+c' }] })

export type KeyboardHotkeyRequest = z.infer<typeof KeyboardHotkeyRequestSchema>

export const ScreenshotResponseSchema = z
  .object({
    screenshot: z
      .string()
      .meta({
        description: 'Base64 encoded screenshot image data',
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    cursorPosition: z
      .object({})
      .meta({
        description: 'The current cursor position when the screenshot was taken',
        examples: [{ x: 500, y: 300 }],
      })
      .exactOptional(),
    sizeBytes: z
      .number()
      .meta({ description: 'The size of the screenshot data in bytes', examples: [24576] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  })

export type ScreenshotResponse = z.infer<typeof ScreenshotResponseSchema>

export const RegionScreenshotResponseSchema = z
  .object({
    screenshot: z
      .string()
      .meta({
        description: 'Base64 encoded screenshot image data of the specified region',
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    cursorPosition: z
      .object({})
      .meta({
        description: 'The current cursor position when the region screenshot was taken',
        examples: [{ x: 500, y: 300 }],
      })
      .exactOptional(),
    sizeBytes: z
      .number()
      .meta({ description: 'The size of the screenshot data in bytes', examples: [24576] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  })

export type RegionScreenshotResponse = z.infer<typeof RegionScreenshotResponseSchema>

export const CompressedScreenshotResponseSchema = z
  .object({
    screenshot: z
      .string()
      .meta({
        description: 'Base64 encoded compressed screenshot image data',
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    cursorPosition: z
      .object({})
      .meta({
        description: 'The current cursor position when the compressed screenshot was taken',
        examples: [{ x: 250, y: 150 }],
      })
      .exactOptional(),
    sizeBytes: z
      .number()
      .meta({
        description: 'The size of the compressed screenshot data in bytes',
        examples: [12288],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        cursorPosition: { x: 250, y: 150 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 12288,
      },
    ],
  })

export type CompressedScreenshotResponse = z.infer<typeof CompressedScreenshotResponseSchema>

export const DisplayInfoResponseSchema = z
  .object({
    displays: z
      .array(z.object({}))
      .meta({
        description: 'Array of display information for all connected displays',
        examples: [[{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }]],
      }),
  })
  .meta({
    examples: [{ displays: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }] }],
  })

export type DisplayInfoResponse = z.infer<typeof DisplayInfoResponseSchema>

export const WindowsResponseSchema = z
  .object({
    windows: z
      .array(z.object({}))
      .meta({
        description: 'Array of window information for all visible windows',
        examples: [[{ id: 12345, title: 'Terminal' }]],
      }),
    count: z.number().meta({ description: 'The total number of windows found', examples: [5] }),
  })
  .meta({ examples: [{ count: 5, windows: [{ id: 12345, title: 'Terminal' }] }] })

export type WindowsResponse = z.infer<typeof WindowsResponseSchema>

export const CreateSnapshotSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the snapshot', examples: ['ubuntu-4vcpu-8ram-100gb'] }),
    imageName: z
      .string()
      .meta({ description: 'The image name of the snapshot', examples: ['ubuntu:22.04'] })
      .exactOptional(),
    entrypoint: z
      .array(z.string())
      .meta({
        description: 'The entrypoint command for the snapshot',
        examples: ['sleep infinity'],
      })
      .exactOptional(),
    cpu: z
      .int()
      .meta({ description: 'CPU cores allocated to the resulting sandbox', examples: [1] })
      .exactOptional(),
    gpu: z
      .int()
      .meta({ description: 'GPU units allocated to the resulting sandbox', examples: [0] })
      .exactOptional(),
    gpuType: z
      .array(GpuTypeSchema)
      .meta({ description: 'Preferred GPU type for the resulting sandbox.', examples: [['H100']] })
      .exactOptional(),
    memory: z
      .int()
      .meta({ description: 'Memory allocated to the resulting sandbox in GB', examples: [1] })
      .exactOptional(),
    disk: z
      .int()
      .meta({ description: 'Disk space allocated to the sandbox in GB', examples: [3] })
      .exactOptional(),
    buildInfo: CreateBuildInfoSchema.meta({
      description: 'Build information for the snapshot',
    }).exactOptional(),
    regionId: z
      .string()
      .meta({
        description:
          'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
      })
      .exactOptional(),
    sandboxClass: SandboxClassSchema.meta({
      description:
        'Target sandbox class. Determines which runners can host sandboxes created from this snapshot.',
      examples: ['linux-vm'],
    }).exactOptional(),
  })
  .meta({
    examples: [
      {
        disk: 3,
        imageName: 'ubuntu:22.04',
        memory: 1,
        buildInfo: '',
        regionId: 'regionId',
        entrypoint: 'sleep infinity',
        name: 'ubuntu-4vcpu-8ram-100gb',
        cpu: 1,
        gpu: 0,
        gpuType: ['H100'],
        sandboxClass: 'linux-vm',
      },
    ],
  })

export type CreateSnapshot = z.infer<typeof CreateSnapshotSchema>

export const SnapshotStateSchema = z.enum([
  'building',
  'pending',
  'pulling',
  'active',
  'inactive',
  'error',
  'build_failed',
  'removing',
])

export type SnapshotState = z.infer<typeof SnapshotStateSchema>

export const SnapshotDtoSchema = z
  .object({
    id: z.string(),
    organizationId: z.string().exactOptional(),
    general: z.boolean(),
    name: z.string(),
    imageName: z.string().exactOptional(),
    state: SnapshotStateSchema,
    size: z.number().nullable(),
    entrypoint: z.array(z.string()).nullable(),
    cpu: z.number(),
    gpu: z.number(),
    gpuType: GpuTypeSchema.meta({
      description: 'The GPU type assigned to the snapshot',
      examples: ['H100'],
    }).exactOptional(),
    mem: z.number(),
    disk: z.number(),
    errorReason: z.string().nullable(),
    createdAt: z.iso.datetime({ offset: true }),
    updatedAt: z.iso.datetime({ offset: true }),
    lastUsedAt: z.iso.datetime({ offset: true }).nullable(),
    buildInfo: BuildInfoSchema.meta({
      description: 'Build information for the snapshot',
    }).exactOptional(),
    regionIds: z
      .array(z.string())
      .meta({ description: 'IDs of regions where the snapshot is available' })
      .exactOptional(),
    initialRunnerId: z
      .string()
      .meta({ description: 'The initial runner ID of the snapshot', examples: ['runner123'] })
      .exactOptional(),
    ref: z
      .string()
      .meta({ description: 'The snapshot reference', examples: ['daytonaio/sandbox:latest'] })
      .exactOptional(),
    sandboxClass: z
      .enum(['linux-vm', 'container', 'android', 'windows'])
      .meta({ description: 'The sandbox class of the snapshot', examples: ['linux-vm'] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        imageName: 'imageName',
        buildInfo: '',
        cpu: 6.027456183070403,
        regionIds: ['regionIds', 'regionIds'],
        gpu: 1.4658129805029452,
        organizationId: 'organizationId',
        general: true,
        createdAt: '2000-01-23T04:56:07.000+00:00',
        disk: 5.637376656633329,
        ref: 'daytonaio/sandbox:latest',
        size: 0.8008281904610115,
        mem: 5.962133916683182,
        lastUsedAt: '2000-01-23T04:56:07.000+00:00',
        entrypoint: ['entrypoint', 'entrypoint'],
        errorReason: 'errorReason',
        name: 'name',
        id: 'id',
        state: '',
        initialRunnerId: 'runner123',
        gpuType: 'H100',
        updatedAt: '2000-01-23T04:56:07.000+00:00',
        sandboxClass: 'linux-vm',
      },
    ],
  })

export type SnapshotDto = z.infer<typeof SnapshotDtoSchema>

export const PaginatedSnapshotsSchema = z
  .object({
    items: z.array(SnapshotDtoSchema),
    total: z.number(),
    page: z.number(),
    totalPages: z.number(),
  })
  .meta({
    examples: [
      {
        total: 2.3021358869347655,
        totalPages: 9.301444243932576,
        page: 7.061401241503109,
        items: [
          {
            imageName: 'imageName',
            buildInfo: '',
            cpu: 6.027456183070403,
            regionIds: ['regionIds', 'regionIds'],
            gpu: 1.4658129805029452,
            organizationId: 'organizationId',
            general: true,
            createdAt: '2000-01-23T04:56:07.000+00:00',
            disk: 5.637376656633329,
            ref: 'daytonaio/sandbox:latest',
            size: 0.8008281904610115,
            mem: 5.962133916683182,
            lastUsedAt: '2000-01-23T04:56:07.000+00:00',
            entrypoint: ['entrypoint', 'entrypoint'],
            errorReason: 'errorReason',
            name: 'name',
            id: 'id',
            state: '',
            initialRunnerId: 'runner123',
            gpuType: 'H100',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
            sandboxClass: 'linux-vm',
          },
          {
            imageName: 'imageName',
            buildInfo: '',
            cpu: 6.027456183070403,
            regionIds: ['regionIds', 'regionIds'],
            gpu: 1.4658129805029452,
            organizationId: 'organizationId',
            general: true,
            createdAt: '2000-01-23T04:56:07.000+00:00',
            disk: 5.637376656633329,
            ref: 'daytonaio/sandbox:latest',
            size: 0.8008281904610115,
            mem: 5.962133916683182,
            lastUsedAt: '2000-01-23T04:56:07.000+00:00',
            entrypoint: ['entrypoint', 'entrypoint'],
            errorReason: 'errorReason',
            name: 'name',
            id: 'id',
            state: '',
            initialRunnerId: 'runner123',
            gpuType: 'H100',
            updatedAt: '2000-01-23T04:56:07.000+00:00',
            sandboxClass: 'linux-vm',
          },
        ],
      },
    ],
  })

export type PaginatedSnapshots = z.infer<typeof PaginatedSnapshotsSchema>

export const VolumeStateSchema = z
  .enum(['creating', 'ready', 'pending_create', 'pending_delete', 'deleting', 'deleted', 'error'])
  .meta({ description: 'Volume state' })

export type VolumeState = z.infer<typeof VolumeStateSchema>

export const VolumeDtoSchema = z
  .object({
    id: z.string().meta({ description: 'Volume ID', examples: ['vol-12345678'] }),
    name: z.string().meta({ description: 'Volume name', examples: ['my-volume'] }),
    organizationId: z
      .string()
      .meta({ description: 'Organization ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    state: VolumeStateSchema.meta({ description: 'Volume state', examples: ['ready'] }),
    createdAt: z
      .string()
      .meta({ description: 'Creation timestamp', examples: ['2023-01-01T00:00:00.000Z'] }),
    updatedAt: z
      .string()
      .meta({ description: 'Last update timestamp', examples: ['2023-01-01T00:00:00.000Z'] }),
    lastUsedAt: z
      .string()
      .nullable()
      .meta({ description: 'Last used timestamp', examples: ['2023-01-01T00:00:00.000Z'] })
      .exactOptional(),
    errorReason: z
      .string()
      .nullable()
      .meta({
        description: 'The error reason of the volume',
        examples: ['Error processing volume'],
      }),
  })
  .meta({
    examples: [
      {
        organizationId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: '2023-01-01T00:00:00.000Z',
        lastUsedAt: '2023-01-01T00:00:00.000Z',
        errorReason: 'Error processing volume',
        name: 'my-volume',
        id: 'vol-12345678',
        state: 'ready',
        updatedAt: '2023-01-01T00:00:00.000Z',
      },
    ],
  })

export type VolumeDto = z.infer<typeof VolumeDtoSchema>

export const CreateVolumeSchema = z
  .object({ name: z.string() })
  .meta({ examples: [{ name: 'name' }] })

export type CreateVolume = z.infer<typeof CreateVolumeSchema>

export const JobStatusSchema = z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const JobTypeSchema = z
  .enum([
    'CREATE_SANDBOX',
    'START_SANDBOX',
    'STOP_SANDBOX',
    'DESTROY_SANDBOX',
    'RESIZE_SANDBOX',
    'CREATE_BACKUP',
    'BUILD_SNAPSHOT',
    'PULL_SNAPSHOT',
    'RECOVER_SANDBOX',
    'INSPECT_SNAPSHOT_IN_REGISTRY',
    'REMOVE_SNAPSHOT',
    'UPDATE_SANDBOX_NETWORK_SETTINGS',
    'SNAPSHOT_SANDBOX',
    'FORK_SANDBOX',
    'PAUSE_SANDBOX',
  ])
  .meta({ description: 'The type of the job' })

export type JobType = z.infer<typeof JobTypeSchema>

export const JobSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the job', examples: ['job123'] }),
    type: JobTypeSchema.meta({ description: 'The type of the job', examples: ['CREATE_SANDBOX'] }),
    status: JobStatusSchema.meta({ description: 'The status of the job', examples: ['PENDING'] }),
    resourceType: z
      .enum(['SANDBOX', 'SNAPSHOT', 'BACKUP'])
      .meta({ description: 'The type of resource this job operates on', examples: ['SANDBOX'] }),
    resourceId: z
      .string()
      .meta({
        description: 'The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)',
        examples: ['sandbox123'],
      }),
    payload: z
      .string()
      .meta({ description: 'Job-specific JSON-encoded payload data (operational metadata)' })
      .exactOptional(),
    traceContext: z
      .any()
      .meta({
        description:
          'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
        examples: [{ traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' }],
      })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({
        description: 'Error message if the job failed',
        examples: ['Failed to create sandbox'],
      })
      .exactOptional(),
    createdAt: z
      .string()
      .meta({
        description: 'The creation timestamp of the job',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'The last update timestamp of the job',
        examples: ['2024-10-01T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        createdAt: '2024-10-01T12:00:00Z',
        resourceId: 'sandbox123',
        payload: 'payload',
        errorMessage: 'Failed to create sandbox',
        id: 'job123',
        type: 'CREATE_SANDBOX',
        traceContext: { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' },
        status: 'PENDING',
        resourceType: 'SANDBOX',
        updatedAt: '2024-10-01T12:00:00Z',
      },
    ],
  })

export type Job = z.infer<typeof JobSchema>

export const PaginatedJobsSchema = z
  .object({
    items: z.array(JobSchema),
    total: z.number(),
    page: z.number(),
    totalPages: z.number(),
  })
  .meta({
    examples: [
      {
        total: 0.8008281904610115,
        totalPages: 1.4658129805029452,
        page: 6.027456183070403,
        items: [
          {
            createdAt: '2024-10-01T12:00:00Z',
            resourceId: 'sandbox123',
            payload: 'payload',
            errorMessage: 'Failed to create sandbox',
            id: 'job123',
            type: 'CREATE_SANDBOX',
            traceContext: {
              traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
            },
            status: 'PENDING',
            resourceType: 'SANDBOX',
            updatedAt: '2024-10-01T12:00:00Z',
          },
          {
            createdAt: '2024-10-01T12:00:00Z',
            resourceId: 'sandbox123',
            payload: 'payload',
            errorMessage: 'Failed to create sandbox',
            id: 'job123',
            type: 'CREATE_SANDBOX',
            traceContext: {
              traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
            },
            status: 'PENDING',
            resourceType: 'SANDBOX',
            updatedAt: '2024-10-01T12:00:00Z',
          },
        ],
      },
    ],
  })

export type PaginatedJobs = z.infer<typeof PaginatedJobsSchema>

export const PollJobsResponseSchema = z
  .object({ jobs: z.array(JobSchema).meta({ description: 'List of jobs' }) })
  .meta({
    examples: [
      {
        jobs: [
          {
            createdAt: '2024-10-01T12:00:00Z',
            resourceId: 'sandbox123',
            payload: 'payload',
            errorMessage: 'Failed to create sandbox',
            id: 'job123',
            type: 'CREATE_SANDBOX',
            traceContext: {
              traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
            },
            status: 'PENDING',
            resourceType: 'SANDBOX',
            updatedAt: '2024-10-01T12:00:00Z',
          },
          {
            createdAt: '2024-10-01T12:00:00Z',
            resourceId: 'sandbox123',
            payload: 'payload',
            errorMessage: 'Failed to create sandbox',
            id: 'job123',
            type: 'CREATE_SANDBOX',
            traceContext: {
              traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01',
            },
            status: 'PENDING',
            resourceType: 'SANDBOX',
            updatedAt: '2024-10-01T12:00:00Z',
          },
        ],
      },
    ],
  })

export type PollJobsResponse = z.infer<typeof PollJobsResponseSchema>

export const UpdateJobStatusSchema = z
  .object({
    status: JobStatusSchema.meta({
      description: 'The new status of the job',
      examples: ['IN_PROGRESS'],
    }),
    errorMessage: z
      .string()
      .meta({
        description: 'Error message if the job failed',
        examples: ['Failed to create sandbox'],
      })
      .exactOptional(),
    resultMetadata: z.string().meta({ description: 'Result metadata for the job' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        resultMetadata: 'resultMetadata',
        errorMessage: 'Failed to create sandbox',
        status: 'IN_PROGRESS',
      },
    ],
  })

export type UpdateJobStatus = z.infer<typeof UpdateJobStatusSchema>

export const CreateDockerRegistrySchema = z
  .object({
    name: z.string().meta({ description: 'Registry name' }),
    url: z.string().meta({ description: 'Registry URL' }),
    username: z.string().meta({ description: 'Registry username' }),
    password: z.string().meta({ description: 'Registry password' }),
    project: z.string().meta({ description: 'Registry project' }).exactOptional(),
  })
  .meta({
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  })

export type CreateDockerRegistry = z.infer<typeof CreateDockerRegistrySchema>

export const DockerRegistrySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Registry ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    name: z.string().meta({ description: 'Registry name', examples: ['My Docker Hub'] }),
    url: z
      .string()
      .meta({ description: 'Registry URL', examples: ['https://registry.hub.docker.com'] }),
    username: z.string().meta({ description: 'Registry username', examples: ['username'] }),
    project: z.string().meta({ description: 'Registry project', examples: ['my-project'] }),
    registryType: z
      .enum(['internal', 'organization', 'transient', 'backup'])
      .meta({ description: 'Registry type', examples: ['internal'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation timestamp', examples: ['2024-01-31T12:00:00Z'] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last update timestamp', examples: ['2024-01-31T12:00:00Z'] }),
  })
  .meta({
    examples: [
      {
        registryType: 'internal',
        createdAt: '2024-01-31T12:00:00Z',
        name: 'My Docker Hub',
        project: 'my-project',
        id: '123e4567-e89b-12d3-a456-426614174000',
        url: 'https://registry.hub.docker.com',
        username: 'username',
        updatedAt: '2024-01-31T12:00:00Z',
      },
    ],
  })

export type DockerRegistry = z.infer<typeof DockerRegistrySchema>

export const RegistryPushAccessDtoSchema = z
  .object({
    username: z
      .string()
      .meta({
        description: 'Temporary username for registry authentication',
        examples: ['temp-user-123'],
      }),
    secret: z
      .string()
      .meta({
        description: 'Temporary secret for registry authentication',
        examples: ['eyJhbGciOiJIUzI1NiIs...'],
      }),
    registryUrl: z
      .string()
      .meta({ description: 'Registry URL', examples: ['registry.example.com'] }),
    registryId: z
      .string()
      .meta({ description: 'Registry ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    project: z.string().meta({ description: 'Registry project ID', examples: ['library'] }),
    expiresAt: z
      .string()
      .meta({
        description: 'Token expiration time in ISO format',
        examples: ['2023-12-31T23:59:59Z'],
      }),
  })
  .meta({
    examples: [
      {
        registryUrl: 'registry.example.com',
        registryId: '123e4567-e89b-12d3-a456-426614174000',
        project: 'library',
        secret: 'eyJhbGciOiJIUzI1NiIs...',
        expiresAt: '2023-12-31T23:59:59Z',
        username: 'temp-user-123',
      },
    ],
  })

export type RegistryPushAccessDto = z.infer<typeof RegistryPushAccessDtoSchema>

export const UpdateDockerRegistrySchema = z
  .object({
    name: z.string().meta({ description: 'Registry name' }),
    url: z.string().meta({ description: 'Registry URL' }),
    username: z.string().meta({ description: 'Registry username' }),
    password: z.string().meta({ description: 'Registry password' }).exactOptional(),
    project: z.string().meta({ description: 'Registry project' }).exactOptional(),
  })
  .meta({
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  })

export type UpdateDockerRegistry = z.infer<typeof UpdateDockerRegistrySchema>

export const AdminCreateRunnerSchema = z
  .object({
    regionId: z.string(),
    name: z.string(),
    tags: z
      .array(z.string())
      .meta({ description: 'Tags to associate with the runner', examples: [['gpu', 'us-east']] })
      .exactOptional(),
    apiKey: z.string(),
    apiVersion: z
      .string()
      .regex(/^(0|2)$/)
      .meta({ description: 'The api version of the runner to create', examples: ['2'] }),
    domain: z
      .string()
      .meta({ description: 'The domain of the runner', examples: ['runner1.example.com'] })
      .exactOptional(),
    apiUrl: z
      .string()
      .meta({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      })
      .exactOptional(),
    proxyUrl: z
      .string()
      .meta({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      })
      .exactOptional(),
    cpu: z
      .number()
      .meta({ description: 'The CPU capacity of the runner', examples: [8] })
      .exactOptional(),
    memoryGiB: z
      .number()
      .meta({ description: 'The memory capacity of the runner in GiB', examples: [16] })
      .exactOptional(),
    diskGiB: z
      .number()
      .meta({ description: 'The disk capacity of the runner in GiB', examples: [100] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        diskGiB: 100,
        apiVersion: '2',
        apiKey: 'apiKey',
        apiUrl: 'https://api.runner1.example.com',
        regionId: 'regionId',
        proxyUrl: 'https://proxy.runner1.example.com',
        memoryGiB: 16,
        domain: 'runner1.example.com',
        name: 'name',
        cpu: 8,
        tags: ['gpu', 'us-east'],
      },
    ],
  })

export type AdminCreateRunner = z.infer<typeof AdminCreateRunnerSchema>

export const CreateOrganizationQuotaSchema = z
  .object({
    totalCpuQuota: z.number().exactOptional(),
    totalMemoryQuota: z.number().exactOptional(),
    totalDiskQuota: z.number().exactOptional(),
    maxCpuPerSandbox: z.number().exactOptional(),
    maxMemoryPerSandbox: z.number().exactOptional(),
    maxDiskPerSandbox: z.number().exactOptional(),
    snapshotQuota: z.number().exactOptional(),
    maxSnapshotSize: z.number().exactOptional(),
    volumeQuota: z.number().exactOptional(),
  })
  .meta({
    examples: [
      {
        snapshotQuota: 7.061401241503109,
        totalCpuQuota: 0.8008281904610115,
        maxCpuPerSandbox: 5.962133916683182,
        maxDiskPerSandbox: 2.3021358869347655,
        maxMemoryPerSandbox: 5.637376656633329,
        volumeQuota: 3.616076749251911,
        totalMemoryQuota: 6.027456183070403,
        maxSnapshotSize: 9.301444243932576,
        totalDiskQuota: 1.4658129805029452,
      },
    ],
  })

export type CreateOrganizationQuota = z.infer<typeof CreateOrganizationQuotaSchema>

export const CreateUserSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    email: z.string().exactOptional(),
    personalOrganizationQuota: CreateOrganizationQuotaSchema.exactOptional(),
    personalOrganizationDefaultRegionId: z.string().exactOptional(),
    role: z.enum(['admin', 'user']).exactOptional(),
    emailVerified: z.boolean().exactOptional(),
  })
  .meta({
    examples: [
      {
        emailVerified: true,
        role: 'admin',
        name: 'name',
        personalOrganizationDefaultRegionId: 'personalOrganizationDefaultRegionId',
        id: 'id',
        personalOrganizationQuota: {
          snapshotQuota: 7.061401241503109,
          totalCpuQuota: 0.8008281904610115,
          maxCpuPerSandbox: 5.962133916683182,
          maxDiskPerSandbox: 2.3021358869347655,
          maxMemoryPerSandbox: 5.637376656633329,
          volumeQuota: 3.616076749251911,
          totalMemoryQuota: 6.027456183070403,
          maxSnapshotSize: 9.301444243932576,
          totalDiskQuota: 1.4658129805029452,
        },
        email: 'email',
      },
    ],
  })

export type CreateUser = z.infer<typeof CreateUserSchema>

export const WebhookEventSchema = z
  .enum([
    'sandbox.created',
    'sandbox.state.updated',
    'snapshot.created',
    'snapshot.state.updated',
    'snapshot.removed',
    'volume.created',
    'volume.state.updated',
  ])
  .meta({ description: 'The type of event being sent' })

export type WebhookEvent = z.infer<typeof WebhookEventSchema>

export const SendWebhookDtoSchema = z
  .object({
    eventType: WebhookEventSchema.meta({
      description: 'The type of event being sent',
      examples: ['sandbox.created'],
    }),
    payload: z
      .object({})
      .meta({
        description: 'The payload data to send',
        examples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
      }),
    eventId: z
      .string()
      .meta({
        description: 'Optional event ID for idempotency',
        examples: ['evt_1234567890abcdef'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        eventId: 'evt_1234567890abcdef',
        payload: { id: 'sandbox-123', name: 'My Sandbox' },
        eventType: 'sandbox.created',
      },
    ],
  })

export type SendWebhookDto = z.infer<typeof SendWebhookDtoSchema>

export const SetSnapshotGeneralStatusDtoSchema = z
  .object({
    general: z.boolean().meta({ description: 'Whether the snapshot is general', examples: [true] }),
  })
  .meta({ examples: [{ general: true }] })

export type SetSnapshotGeneralStatusDto = z.infer<typeof SetSnapshotGeneralStatusDtoSchema>

export const AuditLogSchema = z
  .object({
    id: z.string(),
    actorId: z.string(),
    actorEmail: z.string(),
    actorApiKeyPrefix: z.string().exactOptional(),
    actorApiKeySuffix: z.string().exactOptional(),
    organizationId: z.string().exactOptional(),
    action: z.string(),
    targetType: z.string().exactOptional(),
    targetId: z.string().exactOptional(),
    statusCode: z.number().exactOptional(),
    errorMessage: z.string().exactOptional(),
    ipAddress: z.string().exactOptional(),
    userAgent: z.string().exactOptional(),
    source: z.string().exactOptional(),
    metadata: z.any().exactOptional(),
    createdAt: z.iso.datetime({ offset: true }),
  })
  .meta({
    examples: [
      {
        actorApiKeyPrefix: 'actorApiKeyPrefix',
        metadata: { key: '' },
        targetId: 'targetId',
        errorMessage: 'errorMessage',
        ipAddress: 'ipAddress',
        actorEmail: 'actorEmail',
        targetType: 'targetType',
        userAgent: 'userAgent',
        source: 'source',
        organizationId: 'organizationId',
        createdAt: '2000-01-23T04:56:07.000+00:00',
        actorId: 'actorId',
        action: 'action',
        id: 'id',
        actorApiKeySuffix: 'actorApiKeySuffix',
        statusCode: 0.8008281904610115,
      },
    ],
  })

export type AuditLog = z.infer<typeof AuditLogSchema>

export const PaginatedAuditLogsSchema = z
  .object({
    items: z.array(AuditLogSchema),
    total: z.number(),
    page: z.number(),
    totalPages: z.number(),
    nextToken: z
      .string()
      .meta({ description: 'Token for next page in cursor-based pagination' })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        total: 6.027456183070403,
        nextToken: 'nextToken',
        totalPages: 5.962133916683182,
        page: 1.4658129805029452,
        items: [
          {
            actorApiKeyPrefix: 'actorApiKeyPrefix',
            metadata: { key: '' },
            targetId: 'targetId',
            errorMessage: 'errorMessage',
            ipAddress: 'ipAddress',
            actorEmail: 'actorEmail',
            targetType: 'targetType',
            userAgent: 'userAgent',
            source: 'source',
            organizationId: 'organizationId',
            createdAt: '2000-01-23T04:56:07.000+00:00',
            actorId: 'actorId',
            action: 'action',
            id: 'id',
            actorApiKeySuffix: 'actorApiKeySuffix',
            statusCode: 0.8008281904610115,
          },
          {
            actorApiKeyPrefix: 'actorApiKeyPrefix',
            metadata: { key: '' },
            targetId: 'targetId',
            errorMessage: 'errorMessage',
            ipAddress: 'ipAddress',
            actorEmail: 'actorEmail',
            targetType: 'targetType',
            userAgent: 'userAgent',
            source: 'source',
            organizationId: 'organizationId',
            createdAt: '2000-01-23T04:56:07.000+00:00',
            actorId: 'actorId',
            action: 'action',
            id: 'id',
            actorApiKeySuffix: 'actorApiKeySuffix',
            statusCode: 0.8008281904610115,
          },
        ],
      },
    ],
  })

export type PaginatedAuditLogs = z.infer<typeof PaginatedAuditLogsSchema>

export const CreateOrganizationRegionQuotaSchema = z
  .object({
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: z.number(),
    totalMemoryQuota: z.number(),
    totalDiskQuota: z.number(),
    totalGpuQuota: z.number(),
    allowedGpuTypes: z.array(GpuTypeSchema).nullable().exactOptional(),
    maxCpuPerSandbox: z.number().nullable().exactOptional(),
    maxMemoryPerSandbox: z.number().nullable().exactOptional(),
    maxDiskPerSandbox: z.number().nullable().exactOptional(),
    maxDiskPerNonEphemeralSandbox: z.number().nullable().exactOptional(),
    maxCpuPerGpuSandbox: z.number().nullable().exactOptional(),
    maxMemoryPerGpuSandbox: z.number().nullable().exactOptional(),
    maxDiskPerGpuSandbox: z.number().nullable().exactOptional(),
  })
  .meta({
    examples: [
      {
        totalCpuQuota: 0.8008281904610115,
        allowedGpuTypes: ['H100', 'H100'],
        maxDiskPerGpuSandbox: 4.145608029883936,
        totalGpuQuota: 5.962133916683182,
        maxCpuPerGpuSandbox: 3.616076749251911,
        maxCpuPerSandbox: 5.637376656633329,
        maxDiskPerSandbox: 7.061401241503109,
        maxDiskPerNonEphemeralSandbox: 9.301444243932576,
        maxMemoryPerSandbox: 2.3021358869347655,
        totalMemoryQuota: 6.027456183070403,
        totalDiskQuota: 1.4658129805029452,
        sandboxClass: '',
        maxMemoryPerGpuSandbox: 2.027123023002322,
      },
    ],
  })

export type CreateOrganizationRegionQuota = z.infer<typeof CreateOrganizationRegionQuotaSchema>

export const WebhookAppPortalAccessSchema = z
  .object({
    token: z
      .string()
      .meta({
        description: 'The authentication token for the Svix consumer app portal',
        examples: ['appsk_...'],
      }),
    url: z
      .string()
      .meta({
        description: 'The URL to the webhook app portal',
        examples: ['https://app.svix.com/app_1234567890'],
      }),
  })
  .meta({ examples: [{ url: 'https://app.svix.com/app_1234567890', token: 'appsk_...' }] })

export type WebhookAppPortalAccess = z.infer<typeof WebhookAppPortalAccessSchema>

export const WebhookInitializationStatusSchema = z
  .object({
    organizationId: z
      .string()
      .meta({ description: 'Organization ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    svixApplicationId: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the Svix application', examples: ['app_1234567890'] }),
    lastError: z
      .string()
      .nullable()
      .meta({
        description: 'The error reason for the last initialization attempt',
        examples: ['Failed to create Svix application'],
      }),
    retryCount: z
      .number()
      .meta({
        description: 'The number of times the initialization has been attempted',
        examples: [3],
      }),
    createdAt: z
      .string()
      .meta({
        description: 'When the webhook initialization was created',
        examples: ['2023-01-01T00:00:00.000Z'],
      }),
    updatedAt: z
      .string()
      .meta({
        description: 'When the webhook initialization was last updated',
        examples: ['2023-01-01T00:00:00.000Z'],
      }),
  })
  .meta({
    examples: [
      {
        organizationId: '123e4567-e89b-12d3-a456-426614174000',
        createdAt: '2023-01-01T00:00:00.000Z',
        lastError: 'Failed to create Svix application',
        retryCount: 3,
        svixApplicationId: 'app_1234567890',
        updatedAt: '2023-01-01T00:00:00.000Z',
      },
    ],
  })

export type WebhookInitializationStatus = z.infer<typeof WebhookInitializationStatusSchema>

export const StorageAccessDtoSchema = z
  .object({
    accessKey: z
      .string()
      .meta({ description: 'Access key for storage authentication', examples: ['temp-user-123'] }),
    secret: z
      .string()
      .meta({
        description: 'Secret key for storage authentication',
        examples: ['abchbGciOiJIUzI1NiIs...'],
      }),
    sessionToken: z
      .string()
      .meta({
        description: 'Session token for storage authentication',
        examples: ['eyJhbGciOiJIUzI1NiIs...'],
      }),
    storageUrl: z.string().meta({ description: 'Storage URL', examples: ['storage.example.com'] }),
    organizationId: z
      .string()
      .meta({ description: 'Organization ID', examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    bucket: z.string().meta({ description: 'S3 bucket name', examples: ['daytona'] }),
  })
  .meta({
    examples: [
      {
        organizationId: '123e4567-e89b-12d3-a456-426614174000',
        bucket: 'daytona',
        accessKey: 'temp-user-123',
        sessionToken: 'eyJhbGciOiJIUzI1NiIs...',
        secret: 'abchbGciOiJIUzI1NiIs...',
        storageUrl: 'storage.example.com',
      },
    ],
  })

export type StorageAccessDto = z.infer<typeof StorageAccessDtoSchema>

export const LogEntrySchema = z
  .object({
    timestamp: z.string().meta({ description: 'Timestamp of the log entry' }),
    body: z.string().meta({ description: 'Log message body' }),
    severityText: z.string().meta({ description: 'Severity level text (e.g., INFO, WARN, ERROR)' }),
    severityNumber: z.number().meta({ description: 'Severity level number' }).exactOptional(),
    serviceName: z.string().meta({ description: 'Service name that generated the log' }),
    resourceAttributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource attributes from OTEL' }),
    logAttributes: z
      .record(z.string(), z.string())
      .meta({ description: 'Log-specific attributes' }),
    traceId: z.string().meta({ description: 'Associated trace ID if available' }).exactOptional(),
    spanId: z.string().meta({ description: 'Associated span ID if available' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        traceId: 'traceId',
        spanId: 'spanId',
        severityText: 'severityText',
        severityNumber: 0.8008281904610115,
        logAttributes: { key: 'logAttributes' },
        body: 'body',
        serviceName: 'serviceName',
        resourceAttributes: { key: 'resourceAttributes' },
        timestamp: 'timestamp',
      },
    ],
  })

export type LogEntry = z.infer<typeof LogEntrySchema>

export const PaginatedLogsSchema = z
  .object({
    items: z.array(LogEntrySchema).meta({ description: 'List of log entries' }),
    total: z.number().meta({ description: 'Total number of log entries matching the query' }),
    page: z.number().meta({ description: 'Current page number' }),
    totalPages: z.number().meta({ description: 'Total number of pages' }),
  })
  .meta({
    examples: [
      {
        total: 6.027456183070403,
        totalPages: 5.962133916683182,
        page: 1.4658129805029452,
        items: [
          {
            traceId: 'traceId',
            spanId: 'spanId',
            severityText: 'severityText',
            severityNumber: 0.8008281904610115,
            logAttributes: { key: 'logAttributes' },
            body: 'body',
            serviceName: 'serviceName',
            resourceAttributes: { key: 'resourceAttributes' },
            timestamp: 'timestamp',
          },
          {
            traceId: 'traceId',
            spanId: 'spanId',
            severityText: 'severityText',
            severityNumber: 0.8008281904610115,
            logAttributes: { key: 'logAttributes' },
            body: 'body',
            serviceName: 'serviceName',
            resourceAttributes: { key: 'resourceAttributes' },
            timestamp: 'timestamp',
          },
        ],
      },
    ],
  })

export type PaginatedLogs = z.infer<typeof PaginatedLogsSchema>

export const TraceSummarySchema = z
  .object({
    traceId: z.string().meta({ description: 'Unique trace identifier' }),
    rootSpanName: z.string().meta({ description: 'Name of the root span' }),
    startTime: z.string().meta({ description: 'Trace start time' }),
    endTime: z.string().meta({ description: 'Trace end time' }),
    durationMs: z.number().meta({ description: 'Total duration in milliseconds' }),
    spanCount: z.number().meta({ description: 'Number of spans in this trace' }),
    statusCode: z.string().meta({ description: 'Status code of the trace' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        traceId: 'traceId',
        spanCount: 6.027456183070403,
        rootSpanName: 'rootSpanName',
        startTime: 'startTime',
        endTime: 'endTime',
        durationMs: 0.8008281904610115,
        statusCode: 'statusCode',
      },
    ],
  })

export type TraceSummary = z.infer<typeof TraceSummarySchema>

export const PaginatedTracesSchema = z
  .object({
    items: z.array(TraceSummarySchema).meta({ description: 'List of trace summaries' }),
    total: z.number().meta({ description: 'Total number of traces matching the query' }),
    page: z.number().meta({ description: 'Current page number' }),
    totalPages: z.number().meta({ description: 'Total number of pages' }),
  })
  .meta({
    examples: [
      {
        total: 1.4658129805029452,
        totalPages: 5.637376656633329,
        page: 5.962133916683182,
        items: [
          {
            traceId: 'traceId',
            spanCount: 6.027456183070403,
            rootSpanName: 'rootSpanName',
            startTime: 'startTime',
            endTime: 'endTime',
            durationMs: 0.8008281904610115,
            statusCode: 'statusCode',
          },
          {
            traceId: 'traceId',
            spanCount: 6.027456183070403,
            rootSpanName: 'rootSpanName',
            startTime: 'startTime',
            endTime: 'endTime',
            durationMs: 0.8008281904610115,
            statusCode: 'statusCode',
          },
        ],
      },
    ],
  })

export type PaginatedTraces = z.infer<typeof PaginatedTracesSchema>

export const TraceSpanSchema = z
  .object({
    traceId: z.string().meta({ description: 'Trace identifier' }),
    spanId: z.string().meta({ description: 'Span identifier' }),
    parentSpanId: z.string().meta({ description: 'Parent span identifier' }).exactOptional(),
    spanName: z.string().meta({ description: 'Span name' }),
    timestamp: z.string().meta({ description: 'Span start timestamp' }),
    durationNs: z.number().meta({ description: 'Span duration in nanoseconds' }),
    spanAttributes: z.record(z.string(), z.string()).meta({ description: 'Span attributes' }),
    statusCode: z.string().meta({ description: 'Status code of the span' }).exactOptional(),
    statusMessage: z.string().meta({ description: 'Status message' }).exactOptional(),
  })
  .meta({
    examples: [
      {
        traceId: 'traceId',
        spanId: 'spanId',
        spanAttributes: { key: 'spanAttributes' },
        parentSpanId: 'parentSpanId',
        durationNs: 0.8008281904610115,
        statusMessage: 'statusMessage',
        spanName: 'spanName',
        timestamp: 'timestamp',
        statusCode: 'statusCode',
      },
    ],
  })

export type TraceSpan = z.infer<typeof TraceSpanSchema>

export const MetricDataPointSchema = z
  .object({
    timestamp: z.string().meta({ description: 'Timestamp of the data point' }),
    value: z.number().meta({ description: 'Value at this timestamp' }),
  })
  .meta({ examples: [{ value: 0.8008281904610115, timestamp: 'timestamp' }] })

export type MetricDataPoint = z.infer<typeof MetricDataPointSchema>

export const MetricSeriesSchema = z
  .object({
    metricName: z.string().meta({ description: 'Name of the metric' }),
    dataPoints: z.array(MetricDataPointSchema).meta({ description: 'Data points for this metric' }),
  })
  .meta({
    examples: [
      {
        metricName: 'metricName',
        dataPoints: [
          { value: 0.8008281904610115, timestamp: 'timestamp' },
          { value: 0.8008281904610115, timestamp: 'timestamp' },
        ],
      },
    ],
  })

export type MetricSeries = z.infer<typeof MetricSeriesSchema>

export const MetricsResponseSchema = z
  .object({ series: z.array(MetricSeriesSchema).meta({ description: 'List of metric series' }) })
  .meta({
    examples: [
      {
        series: [
          {
            metricName: 'metricName',
            dataPoints: [
              { value: 0.8008281904610115, timestamp: 'timestamp' },
              { value: 0.8008281904610115, timestamp: 'timestamp' },
            ],
          },
          {
            metricName: 'metricName',
            dataPoints: [
              { value: 0.8008281904610115, timestamp: 'timestamp' },
              { value: 0.8008281904610115, timestamp: 'timestamp' },
            ],
          },
        ],
      },
    ],
  })

export type MetricsResponse = z.infer<typeof MetricsResponseSchema>

export const UploadFileDeprecatedRequestSchema = z.object({ file: z.file().exactOptional() })

export type UploadFileDeprecatedRequest = z.infer<typeof UploadFileDeprecatedRequestSchema>

export const AdminGetWebhookStatus200ResponseSchema = z
  .object({ enabled: z.boolean().exactOptional() })
  .meta({ examples: [{ enabled: true }] })

export type AdminGetWebhookStatus200Response = z.infer<
  typeof AdminGetWebhookStatus200ResponseSchema
>

export const HealthControllerCheck200ResponseInfoValueSchema = z.looseObject({ status: z.string() })

export type HealthControllerCheck200ResponseInfoValue = z.infer<
  typeof HealthControllerCheck200ResponseInfoValueSchema
>

export const HealthControllerCheck200ResponseSchema = z
  .object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    info: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .nullable()
      .meta({ examples: [{ database: { status: 'up' } }] })
      .exactOptional(),
    error: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .nullable()
      .meta({ examples: [{}] })
      .exactOptional(),
    details: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .meta({ examples: [{ database: { status: 'up' } }] })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        details: { database: { status: 'up' } },
        error: {},
        status: 'ok',
        info: { database: { status: 'up' } },
      },
    ],
  })

export type HealthControllerCheck200Response = z.infer<
  typeof HealthControllerCheck200ResponseSchema
>

export const HealthControllerCheck503ResponseSchema = z
  .object({
    status: z
      .string()
      .meta({ examples: ['error'] })
      .exactOptional(),
    info: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .nullable()
      .meta({ examples: [{ database: { status: 'up' } }] })
      .exactOptional(),
    error: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .nullable()
      .meta({ examples: [{ redis: { status: 'down', message: 'Could not connect' } }] })
      .exactOptional(),
    details: z
      .record(z.string(), HealthControllerCheck200ResponseInfoValueSchema)
      .meta({
        examples: [
          { database: { status: 'up' }, redis: { status: 'down', message: 'Could not connect' } },
        ],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        details: {
          database: { status: 'up' },
          redis: { status: 'down', message: 'Could not connect' },
        },
        error: { redis: { status: 'down', message: 'Could not connect' } },
        status: 'error',
        info: { database: { status: 'up' } },
      },
    ],
  })

export type HealthControllerCheck503Response = z.infer<
  typeof HealthControllerCheck503ResponseSchema
>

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

export const getConfigHandler = defineHandler({ response: DaytonaConfigurationSchema })

export const getApiKeysHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(ApiKeyListSchema),
})

export const postApiKeysHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateApiKeySchema,
  response: ApiKeyResponseSchema,
})

export const getApiKeysCurrentHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ApiKeyListSchema,
})

export const getApiKeysNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ApiKeyListSchema,
})

export const deleteApiKeysNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const deleteApiKeysUserIdNameHandler = defineHandler({
  param: z.object({ userId: z.string(), name: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getOrganizationsInvitationsHandler = defineHandler({
  response: z.array(OrganizationInvitationSchema),
})

export const getOrganizationsInvitationsCountHandler = defineHandler({ response: z.number() })

export const postOrganizationsInvitationsInvitationIdAcceptHandler = defineHandler({
  param: z.object({ invitationId: z.string() }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsInvitationsInvitationIdDeclineHandler = defineHandler({
  param: z.object({ invitationId: z.string() }),
})

export const getOrganizationsHandler = defineHandler({ response: z.array(OrganizationSchema) })

export const postOrganizationsHandler = defineHandler({
  json: CreateOrganizationSchema,
  response: OrganizationSchema,
})

export const patchOrganizationsOrganizationIdDefaultRegionHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: UpdateOrganizationDefaultRegionSchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationSchema,
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const getOrganizationsOrganizationIdUsageHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OrganizationUsageOverviewSchema,
})

export const patchOrganizationsOrganizationIdQuotaHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: UpdateOrganizationQuotaSchema,
})

export const patchOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), regionId: z.string() }),
  json: UpdateOrganizationRegionQuotaSchema,
})

export const postOrganizationsOrganizationIdLeaveHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const postOrganizationsOrganizationIdSuspendHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OrganizationSuspensionSchema,
})

export const postOrganizationsOrganizationIdUnsuspendHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenHandler = defineHandler({
  param: z.object({ authToken: z.string() }),
  response: OtelConfigSchema,
})

export const getOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: OtelConfigSchema,
})

export const putOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: OtelConfigSchema,
})

export const deleteOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressHandler =
  defineHandler({
    param: z.object({ organizationId: z.string() }),
    json: OrganizationSandboxDefaultLimitedNetworkEgressSchema,
  })

export const putOrganizationsOrganizationIdExperimentalConfigHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: z
    .any()
    .meta({
      examples: [
        { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
      ],
    }),
})

export const getOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(OrganizationRoleSchema),
})

export const postOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: CreateOrganizationRoleSchema,
  response: OrganizationRoleSchema,
})

export const putOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), roleId: z.string() }),
  json: UpdateOrganizationRoleSchema,
  response: OrganizationRoleSchema,
})

export const deleteOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), roleId: z.string() }),
})

export const getOrganizationsOrganizationIdUsersHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(OrganizationUserSchema),
})

export const postOrganizationsOrganizationIdUsersUserIdAccessHandler = defineHandler({
  param: z.object({ organizationId: z.string(), userId: z.string() }),
  json: UpdateOrganizationMemberAccessSchema,
  response: OrganizationUserSchema,
})

export const deleteOrganizationsOrganizationIdUsersUserIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), userId: z.string() }),
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  response: z.array(OrganizationInvitationSchema),
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: CreateOrganizationInvitationSchema,
  response: OrganizationInvitationSchema,
})

export const putOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), invitationId: z.string() }),
  json: UpdateOrganizationInvitationSchema,
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdCancelHandler = defineHandler({
  param: z.object({ organizationId: z.string(), invitationId: z.string() }),
})

export const getRegionsHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(RegionSchema),
})

export const postRegionsHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateRegionSchema,
  response: CreateRegionResponseSchema,
})

export const getRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegionSchema,
})

export const deleteRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const patchRegionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: UpdateRegionSchema,
})

export const postRegionsIdRegenerateProxyApiKeyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegenerateApiKeyResponseSchema,
})

export const postRegionsIdRegenerateSshGatewayApiKeyHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegenerateApiKeyResponseSchema,
})

export const postRegionsIdRegenerateSnapshotManagerCredentialsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SnapshotManagerCredentialsSchema,
})

export const getUsersMeHandler = defineHandler({ response: UserSchema })

export const getUsersAccountProvidersHandler = defineHandler({
  response: z.array(AccountProviderSchema),
})

export const postUsersLinkedAccountsHandler = defineHandler({ json: CreateLinkedAccountSchema })

export const deleteUsersLinkedAccountsProviderProviderUserIdHandler = defineHandler({
  param: z.object({ provider: z.string(), providerUserId: z.string() }),
})

export const postUsersMfaSmsEnrollHandler = defineHandler({ response: z.string() })

export const getSharedRegionsHandler = defineHandler({ response: z.array(RegionSchema) })

export const getSandboxHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    labels: z
      .string()
      .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
      .exactOptional(),
    includeErroredDeleted: z.stringbool().default(false).exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SandboxStateSchema),
      )
      .exactOptional(),
    snapshots: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    regionIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sandboxClasses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SandboxClassSchema),
      )
      .exactOptional(),
    minCpu: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxCpu: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    minMemoryGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxMemoryGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    minDiskGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxDiskGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    isPublic: z.stringbool().exactOptional(),
    isRecoverable: z.stringbool().exactOptional(),
    createdAtAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-01-01T00:00:00Z'] })
      .exactOptional(),
    createdAtBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-12-31T23:59:59Z'] })
      .exactOptional(),
    lastEventAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-01-01T00:00:00Z'] })
      .exactOptional(),
    lastEventBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-12-31T23:59:59Z'] })
      .exactOptional(),
    sort: SandboxListSortFieldSchema.exactOptional(),
    order: SandboxListSortDirectionSchema.exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ListSandboxesResponseSchema,
})

export const postSandboxHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxPaginatedHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['abc123'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['abc123'] })
      .exactOptional(),
    labels: z
      .string()
      .meta({ examples: ['{"label1": "value1", "label2": "value2"}'] })
      .exactOptional(),
    includeErroredDeleted: z.stringbool().default(false).exactOptional(),
    states: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'creating',
            'restoring',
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
          ]),
        ),
      )
      .exactOptional(),
    snapshots: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    regions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    minCpu: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxCpu: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    minMemoryGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxMemoryGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    minDiskGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    maxDiskGiB: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .exactOptional(),
    lastEventAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-01-01T00:00:00Z'] })
      .exactOptional(),
    lastEventBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2024-12-31T23:59:59Z'] })
      .exactOptional(),
    sort: z
      .enum([
        'id',
        'name',
        'state',
        'snapshot',
        'region',
        'updatedAt',
        'createdAt',
        'lastActivityAt',
      ])
      .default('createdAt')
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PaginatedSandboxesDeprecatedSchema,
})

export const getSandboxForRunnerHandler = defineHandler({
  query: z.object({
    states: z.string().exactOptional(),
    skipReconcilingSandboxes: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(SandboxSchema),
})

export const getSandboxSandboxIdOrNameHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ verbose: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const deleteSandboxSandboxIdOrNameHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameRecoverHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ skipStart: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameStartHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameStopHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ force: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNamePauseHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameResizeHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: ResizeSandboxSchema,
  response: SandboxSchema,
})

export const putSandboxSandboxIdOrNameLabelsHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: SandboxLabelsSchema,
  response: SandboxLabelsSchema,
})

export const putSandboxSandboxIdStateHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: UpdateSandboxStateDtoSchema,
})

export const postSandboxSandboxIdOrNameBackupHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameSnapshotHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateSandboxSnapshotSchema,
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameForkHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: ForkSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNameForksHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ includeDestroyed: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(SandboxSchema),
})

export const getSandboxSandboxIdOrNameParentHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNameAncestorsHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(SandboxSchema),
})

export const postSandboxSandboxIdOrNamePublicIsPublicHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string(), isPublic: z.stringbool() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdLastActivityHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const postSandboxSandboxIdOrNameAutostopIntervalHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    interval: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameAutoarchiveIntervalHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    interval: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameAutodeleteIntervalHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    interval: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameNetworkSettingsHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: UpdateSandboxNetworkSettingsSchema,
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameArchiveHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNamePortsPortPreviewUrlHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    port: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PortPreviewUrlSchema,
})

export const getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    expiresInSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SignedPortPreviewUrlSchema,
})

export const postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireHandler = defineHandler({
  param: z.object({
    sandboxIdOrName: z.string(),
    port: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    token: z.string(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getSandboxSandboxIdOrNameBuildLogsHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ follow: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getSandboxSandboxIdOrNameBuildLogsUrlHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: UrlSchema,
})

export const postSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({
    expiresInMinutes: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SshAccessDtoSchema,
})

export const deleteSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: z.object({ sandboxIdOrName: z.string() }),
  query: z.object({ token: z.string().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SandboxSchema,
})

export const getSandboxSshAccessValidateHandler = defineHandler({
  query: z.object({ token: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SshAccessValidationDtoSchema,
})

export const getSandboxSandboxIdToolboxProxyUrlHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ToolboxProxyUrlSchema,
})

export const getSandboxSandboxIdOrganizationHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: OrganizationSchema,
})

export const getSandboxSandboxIdRegionQuotaHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegionQuotaSchema,
})

export const getSandboxSandboxIdTelemetryLogsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
    severities: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PaginatedLogsSchema,
})

export const getSandboxSandboxIdTelemetryTracesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(100)
      .exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PaginatedTracesSchema,
})

export const getSandboxSandboxIdTelemetryTracesTraceIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), traceId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(TraceSpanSchema),
})

export const getSandboxSandboxIdTelemetryMetricsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    from: z.iso.datetime({ offset: true }),
    to: z.iso.datetime({ offset: true }),
    metricNames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: MetricsResponseSchema,
})

export const getRunnersHandler = defineHandler({
  query: z.object({ regionId: z.string().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(RunnerSchema),
})

export const postRunnersHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateRunnerSchema,
  response: CreateRunnerResponseSchema,
})

export const getRunnersMeHandler = defineHandler({ response: RunnerFullSchema })

export const getRunnersBySandboxSandboxIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  response: RunnerFullSchema,
})

export const getRunnersBySnapshotRefHandler = defineHandler({
  query: z.object({ ref: z.string() }),
  response: z.array(RunnerSnapshotDtoSchema),
})

export const getRunnersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RunnerSchema,
})

export const deleteRunnersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getRunnersIdFullHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RunnerFullSchema,
})

export const patchRunnersIdSchedulingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RunnerSchema,
})

export const patchRunnersIdDrainingHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RunnerSchema,
})

export const postRunnersHealthcheckHandler = defineHandler({ json: RunnerHealthcheckSchema })

export const getToolboxSandboxIdToolboxProjectDirHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ProjectDirResponseSchema,
})

export const getToolboxSandboxIdToolboxUserHomeDirHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: UserHomeDirResponseSchema,
})

export const getToolboxSandboxIdToolboxWorkDirHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: WorkDirResponseSchema,
})

export const getToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(FileInfoSchema),
})

export const deleteToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ recursive: z.stringbool().exactOptional(), path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getToolboxSandboxIdToolboxFilesDownloadHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.file(),
})

export const postToolboxSandboxIdToolboxFilesBulkDownloadHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: DownloadFilesSchema,
  response: z.file(),
})

export const getToolboxSandboxIdToolboxFilesFindHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string(), pattern: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(MatchSchema),
})

export const postToolboxSandboxIdToolboxFilesFolderHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string(), mode: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getToolboxSandboxIdToolboxFilesInfoHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: FileInfoSchema,
})

export const postToolboxSandboxIdToolboxFilesMoveHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ source: z.string(), destination: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const postToolboxSandboxIdToolboxFilesPermissionsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    path: z.string(),
    owner: z.string().exactOptional(),
    group: z.string().exactOptional(),
    mode: z.string().exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const postToolboxSandboxIdToolboxFilesReplaceHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: ReplaceRequestSchema,
  response: z.array(ReplaceResultSchema),
})

export const getToolboxSandboxIdToolboxFilesSearchHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string(), pattern: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SearchFilesResponseSchema,
})

export const postToolboxSandboxIdToolboxFilesUploadHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  form: UploadFileDeprecatedRequestSchema,
})

export const postToolboxSandboxIdToolboxFilesBulkUploadHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  form: z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(UploadFileSchema),
  ),
})

export const postToolboxSandboxIdToolboxGitAddHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitAddRequestSchema,
})

export const getToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ListBranchResponseSchema,
})

export const postToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitBranchRequestSchema,
})

export const deleteToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitDeleteBranchRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCloneHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitCloneRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCommitHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitCommitRequestSchema,
  response: GitCommitResponseSchema,
})

export const getToolboxSandboxIdToolboxGitHistoryHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(GitCommitInfoSchema),
})

export const postToolboxSandboxIdToolboxGitPullHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitRepoRequestSchema,
})

export const postToolboxSandboxIdToolboxGitPushHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitRepoRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCheckoutHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: GitCheckoutRequestSchema,
})

export const getToolboxSandboxIdToolboxGitStatusHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ path: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: GitStatusSchema,
})

export const postToolboxSandboxIdToolboxProcessExecuteHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: ExecuteRequestSchema,
  response: ExecuteResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(SessionSchema),
})

export const postToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateSessionRequestSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SessionSchema,
})

export const deleteToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const postToolboxSandboxIdToolboxProcessSessionSessionIdExecHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: SessionExecuteRequestSchema,
  response: SessionExecuteResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdHandler =
  defineHandler({
    param: z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }),
    header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
    response: CommandSchema,
  })

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsHandler =
  defineHandler({
    param: z.object({ sandboxId: z.string(), sessionId: z.string(), commandId: z.string() }),
    query: z.object({ follow: z.stringbool().exactOptional() }),
    header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  })

export const getToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PtyListResponseSchema,
})

export const postToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: PtyCreateRequestSchema,
  response: PtyCreateResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PtySessionInfoSchema,
})

export const deleteToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const postToolboxSandboxIdToolboxProcessPtySessionIdResizeHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), sessionId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: PtyResizeRequestSchema,
  response: PtySessionInfoSchema,
})

export const postToolboxSandboxIdToolboxLspCompletionsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: LspCompletionParamsSchema,
  response: CompletionListSchema,
})

export const postToolboxSandboxIdToolboxLspDidCloseHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: LspDocumentRequestSchema,
})

export const postToolboxSandboxIdToolboxLspDidOpenHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: LspDocumentRequestSchema,
})

export const getToolboxSandboxIdToolboxLspDocumentSymbolsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ languageId: z.string(), pathToProject: z.string(), uri: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(LspSymbolSchema),
})

export const postToolboxSandboxIdToolboxLspStartHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: LspServerRequestSchema,
})

export const postToolboxSandboxIdToolboxLspStopHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: LspServerRequestSchema,
})

export const getToolboxSandboxIdToolboxLspWorkspaceSymbolsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ languageId: z.string(), pathToProject: z.string(), query: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(LspSymbolSchema),
})

export const postToolboxSandboxIdToolboxComputeruseStartHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ComputerUseStartResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseStopHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ComputerUseStopResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseStatusHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ComputerUseStatusResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusHandler = defineHandler({
  param: z.object({ processName: z.string(), sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ProcessStatusResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartHandler = defineHandler(
  {
    param: z.object({ processName: z.string(), sandboxId: z.string() }),
    header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
    response: ProcessRestartResponseSchema,
  },
)

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsHandler = defineHandler({
  param: z.object({ processName: z.string(), sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ProcessLogsResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsHandler = defineHandler({
  param: z.object({ processName: z.string(), sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ProcessErrorsResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseMousePositionHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: MousePositionSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseMoveHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: MouseMoveRequestSchema,
  response: MouseMoveResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseClickHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: MouseClickRequestSchema,
  response: MouseClickResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseDragHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: MouseDragRequestSchema,
  response: MouseDragResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseScrollHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: MouseScrollRequestSchema,
  response: MouseScrollResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardTypeHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: KeyboardTypeRequestSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardKeyHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: KeyboardPressRequestSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardHotkeyHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: KeyboardHotkeyRequestSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({ show_cursor: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: ScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    show_cursor: z.stringbool().exactOptional(),
    height: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    width: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    y: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    x: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegionScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotCompressedHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  query: z.object({
    scale: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quality: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    format: z.string().exactOptional(),
    show_cursor: z.stringbool().exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: CompressedScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedHandler = defineHandler(
  {
    param: z.object({ sandboxId: z.string() }),
    query: z.object({
      scale: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      format: z.string().exactOptional(),
      show_cursor: z.stringbool().exactOptional(),
      height: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      width: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      y: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      x: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
    header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
    response: CompressedScreenshotResponseSchema,
  },
)

export const getToolboxSandboxIdToolboxComputeruseDisplayInfoHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: DisplayInfoResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseDisplayWindowsHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: WindowsResponseSchema,
})

export const getSnapshotsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['abc123'] })
      .exactOptional(),
    sort: z
      .enum(['name', 'state', 'lastUsedAt', 'createdAt'])
      .default('lastUsedAt')
      .exactOptional(),
    order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: PaginatedSnapshotsSchema,
})

export const postSnapshotsHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateSnapshotSchema,
  response: SnapshotDtoSchema,
})

export const getSnapshotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SnapshotDtoSchema,
})

export const deleteSnapshotsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getSnapshotsIdBuildLogsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ follow: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getSnapshotsIdBuildLogsUrlHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: UrlSchema,
})

export const postSnapshotsIdActivateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: SnapshotDtoSchema,
})

export const postSnapshotsIdDeactivateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getPreviewSandboxIdPublicHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  response: z.boolean(),
})

export const getPreviewSandboxIdValidateAuthTokenHandler = defineHandler({
  param: z.object({ sandboxId: z.string(), authToken: z.string() }),
  response: z.boolean(),
})

export const getPreviewSandboxIdAccessHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  response: z.boolean(),
})

export const getPreviewSignedPreviewTokenPortSandboxIdHandler = defineHandler({
  param: z.object({
    signedPreviewToken: z.string(),
    port: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: z.string(),
})

export const getVolumesHandler = defineHandler({
  query: z.object({ includeDeleted: z.stringbool().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(VolumeDtoSchema),
})

export const postVolumesHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateVolumeSchema,
  response: VolumeDtoSchema,
})

export const getVolumesVolumeIdHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: VolumeDtoSchema,
})

export const deleteVolumesVolumeIdHandler = defineHandler({
  param: z.object({ volumeId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getVolumesByNameNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: VolumeDtoSchema,
})

export const getJobsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    status: JobStatusSchema.exactOptional(),
    offset: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PaginatedJobsSchema,
})

export const getJobsPollHandler = defineHandler({
  query: z.object({
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: PollJobsResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  response: JobSchema,
})

export const postJobsJobIdStatusHandler = defineHandler({
  param: z.object({ jobId: z.string() }),
  json: UpdateJobStatusSchema,
  response: JobSchema,
})

export const getDockerRegistryHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: z.array(DockerRegistrySchema),
})

export const postDockerRegistryHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: CreateDockerRegistrySchema,
  response: DockerRegistrySchema,
})

export const getDockerRegistryRegistryPushAccessHandler = defineHandler({
  query: z.object({ regionId: z.string().exactOptional() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: RegistryPushAccessDtoSchema,
})

export const getDockerRegistryIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: DockerRegistrySchema,
})

export const deleteDockerRegistryIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const patchDockerRegistryIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  json: UpdateDockerRegistrySchema,
  response: DockerRegistrySchema,
})

export const getAdminRunnersHandler = defineHandler({
  query: z.object({ regionId: z.string().exactOptional() }),
  response: z.array(RunnerFullSchema),
})

export const postAdminRunnersHandler = defineHandler({
  json: AdminCreateRunnerSchema,
  response: CreateRunnerResponseSchema,
})

export const getAdminRunnersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RunnerFullSchema,
})

export const deleteAdminRunnersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchAdminRunnersIdSchedulingHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postAdminSandboxSandboxIdRecoverHandler = defineHandler({
  param: z.object({ sandboxId: z.string() }),
  response: SandboxSchema,
})

export const getAdminUsersHandler = defineHandler({})

export const postAdminUsersHandler = defineHandler({ json: CreateUserSchema })

export const postAdminUsersIdRegenerateKeyPairHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getAdminUsersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: UserSchema,
})

export const postAdminWebhooksOrganizationsOrganizationIdSendHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  json: SendWebhookDtoSchema,
})

export const getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsHandler =
  defineHandler({
    param: z.object({ organizationId: z.string(), messageId: z.string() }),
    response: z.array(z.object({})),
  })

export const getAdminWebhooksStatusHandler = defineHandler({
  response: AdminGetWebhookStatus200ResponseSchema,
})

export const postAdminWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
})

export const postAdminDockerRegistryIdSetDefaultHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DockerRegistrySchema,
})

export const getAdminSnapshotsCanCleanupImageHandler = defineHandler({
  query: z.object({ imageName: z.string() }),
  response: z.boolean(),
})

export const patchAdminSnapshotsIdGeneralHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: SetSnapshotGeneralStatusDtoSchema,
  response: SnapshotDtoSchema,
})

export const getAdminAuditHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  response: PaginatedAuditLogsSchema,
})

export const postAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), regionId: z.string() }),
  json: CreateOrganizationRegionQuotaSchema,
  response: RegionQuotaSchema,
})

export const patchAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: z.object({ organizationId: z.string(), regionId: z.string() }),
  json: UpdateOrganizationRegionQuotaSchema,
})

export const getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler({
  param: z.object({
    organizationId: z.string(),
    regionId: z.string(),
    sandboxClass: SandboxClassSchema,
  }),
  response: RegionQuotaSchema,
})

export const deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler(
  {
    param: z.object({
      organizationId: z.string(),
      regionId: z.string(),
      sandboxClass: SandboxClassSchema,
    }),
  },
)

export const postWebhooksOrganizationsOrganizationIdAppPortalAccessHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: WebhookAppPortalAccessSchema,
})

export const getWebhooksOrganizationsOrganizationIdInitializationStatusHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: WebhookInitializationStatusSchema,
})

export const postWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: WebhookInitializationStatusSchema,
})

export const postWebhooksOrganizationsOrganizationIdRefreshEndpointsHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
})

export const getAuditOrganizationsOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1),
      )
      .default(1)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(200),
      )
      .default(100)
      .exactOptional(),
    from: z.iso.datetime({ offset: true }).exactOptional(),
    to: z.iso.datetime({ offset: true }).exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  response: PaginatedAuditLogsSchema,
})

export const getObjectStoragePushAccessHandler = defineHandler({
  header: z.object({ 'x-daytona-organization-id': z.string().exactOptional() }),
  response: StorageAccessDtoSchema,
})

export const getHealthHandler = defineHandler({})

export const getHealthReadyHandler = defineHandler({
  response: HealthControllerCheck200ResponseSchema,
})
