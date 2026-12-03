import { Type, type Static } from 'typebox'

export const AnnouncementSchema = Type.Object(
  {
    text: Type.String({
      description: 'The announcement text',
      examples: ['New feature available!'],
    }),
    learnMoreUrl: Type.Optional(
      Type.String({
        description: 'URL to learn more about the announcement',
        examples: ['https://example.com/learn-more'],
      }),
    ),
  },
  { ref: 'Announcement' },
)

export type Announcement = Static<typeof AnnouncementSchema>

export const PosthogConfigSchema = Type.Object(
  {
    apiKey: Type.String({ description: 'PostHog API key', examples: ['phc_abc123'] }),
    host: Type.String({ description: 'PostHog host URL', examples: ['https://app.posthog.com'] }),
  },
  { ref: 'PosthogConfig' },
)

export type PosthogConfig = Static<typeof PosthogConfigSchema>

export const OidcConfigSchema = Type.Object(
  {
    issuer: Type.String({ description: 'OIDC issuer', examples: ['https://auth.example.com'] }),
    clientId: Type.String({ description: 'OIDC client ID', examples: ['daytona-client'] }),
    audience: Type.String({ description: 'OIDC audience', examples: ['daytona-api'] }),
  },
  { ref: 'OidcConfig' },
)

export type OidcConfig = Static<typeof OidcConfigSchema>

export const RateLimitEntrySchema = Type.Object(
  {
    ttl: Type.Optional(Type.Number({ description: 'Rate limit TTL in seconds', examples: [60] })),
    limit: Type.Optional(Type.Number({ description: 'Rate limit max requests', examples: [100] })),
  },
  { ref: 'RateLimitEntry' },
)

export type RateLimitEntry = Static<typeof RateLimitEntrySchema>

export const RateLimitConfigSchema = Type.Object(
  {
    failedAuth: Type.Optional(RateLimitEntrySchema),
    authenticated: Type.Optional(RateLimitEntrySchema),
    sandboxCreate: Type.Optional(RateLimitEntrySchema),
    sandboxLifecycle: Type.Optional(RateLimitEntrySchema),
  },
  { ref: 'RateLimitConfig' },
)

export type RateLimitConfig = Static<typeof RateLimitConfigSchema>

export const DaytonaConfigurationSchema = Type.Object(
  {
    version: Type.String({ description: 'Daytona version', examples: ['0.0.1'] }),
    posthog: Type.Optional(PosthogConfigSchema),
    oidc: OidcConfigSchema,
    linkedAccountsEnabled: Type.Boolean({
      description: 'Whether linked accounts are enabled',
      examples: [true],
    }),
    announcements: Type.Record(Type.String(), AnnouncementSchema, {
      description: 'System announcements',
      examples: [
        {
          'feature-update': { text: 'New feature available!', learnMoreUrl: 'https://example.com' },
        },
      ],
    }),
    pylonAppId: Type.Optional(
      Type.String({ description: 'Pylon application ID', examples: ['pylon-app-123'] }),
    ),
    proxyTemplateUrl: Type.String({
      description: 'Proxy template URL',
      examples: ['https://{{PORT}}-{{sandboxId}}.proxy.example.com'],
    }),
    proxyToolboxUrl: Type.String({
      description: 'Toolbox template URL',
      examples: ['https://proxy.example.com/toolbox'],
    }),
    defaultSnapshot: Type.String({
      description: 'Default snapshot for sandboxes',
      examples: ['ubuntu:22.04'],
    }),
    dashboardUrl: Type.String({
      description: 'Dashboard URL',
      examples: ['https://dashboard.example.com'],
    }),
    maxAutoArchiveInterval: Type.Number({
      description: 'Maximum auto-archive interval in minutes',
      examples: [43200],
    }),
    maintananceMode: Type.Boolean({
      description: 'Whether maintenance mode is enabled',
      examples: [false],
    }),
    environment: Type.String({ description: 'Current environment', examples: ['production'] }),
    billingApiUrl: Type.Optional(
      Type.String({ description: 'Billing API URL', examples: ['https://billing.example.com'] }),
    ),
    analyticsApiUrl: Type.Optional(
      Type.String({
        description: 'Analytics API URL',
        examples: ['https://analytics.example.com'],
      }),
    ),
    sshGatewayCommand: Type.Optional(
      Type.String({
        description: 'SSH Gateway command',
        examples: ['ssh -p 2222 {{TOKEN}}@localhost'],
      }),
    ),
    sshGatewayPublicKey: Type.Optional(
      Type.String({
        description: 'Base64 encoded SSH Gateway public key',
        examples: ['ssh-gateway-public-key'],
      }),
    ),
    rateLimit: Type.Optional(RateLimitConfigSchema),
  },
  {
    ref: 'DaytonaConfiguration',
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
  },
)

export type DaytonaConfiguration = Static<typeof DaytonaConfigurationSchema>

export const CreateApiKeySchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the API key', examples: ['My API Key'] }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      {
        description:
          'The list of organization resource permissions explicitly assigned to the API key',
      },
    ),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the API key expires',
          examples: ['2025-06-09T12:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateApiKey',
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  },
)

export type CreateApiKey = Static<typeof CreateApiKeySchema>

export const ApiKeyResponseSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the API key', examples: ['My API Key'] }),
    value: Type.String({ description: 'The API key value', examples: ['bb_sk_1234567890abcdef'] }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the API key was created',
      examples: ['2024-03-14T12:00:00Z'],
    }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      { description: 'The list of organization resource permissions assigned to the API key' },
    ),
    expiresAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the API key expires',
        examples: ['2025-06-09T12:00:00Z'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ApiKeyResponse',
    examples: [
      {
        createdAt: '2024-03-14T12:00:00Z',
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        value: 'bb_sk_1234567890abcdef',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  },
)

export type ApiKeyResponse = Static<typeof ApiKeyResponseSchema>

export const ApiKeyListSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the API key', examples: ['My API Key'] }),
    value: Type.String({
      description: 'The masked API key value',
      examples: ['bb_********************def'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the API key was created',
      examples: ['2024-03-14T12:00:00Z'],
    }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      { description: 'The list of organization resource permissions assigned to the API key' },
    ),
    lastUsedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the API key was last used',
        examples: ['2024-03-14T12:00:00Z'],
      }),
      Type.Null(),
    ]),
    expiresAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the API key expires',
        examples: ['2024-03-14T12:00:00Z'],
      }),
      Type.Null(),
    ]),
    userId: Type.String({
      description: 'The user ID of the user who created the API key',
      examples: ['123'],
    }),
  },
  {
    ref: 'ApiKeyList',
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
  },
)

export type ApiKeyList = Static<typeof ApiKeyListSchema>

export const OrganizationRoleSchema = Type.Object(
  {
    id: Type.String({ description: 'Role ID' }),
    name: Type.String({ description: 'Role name' }),
    description: Type.String({ description: 'Role description' }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      { description: 'Roles assigned to the user' },
    ),
    isGlobal: Type.Boolean({ description: 'Global role flag' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update timestamp' }),
  },
  {
    ref: 'OrganizationRole',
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
  },
)

export type OrganizationRole = Static<typeof OrganizationRoleSchema>

export const OrganizationInvitationSchema = Type.Object(
  {
    id: Type.String({ description: 'Invitation ID' }),
    email: Type.String({ description: 'Email address of the invitee' }),
    invitedBy: Type.String({ description: 'Email address of the inviter' }),
    organizationId: Type.String({ description: 'Organization ID' }),
    organizationName: Type.String({ description: 'Organization name' }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'Expiration date of the invitation',
    }),
    status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('accepted'),
        Type.Literal('declined'),
        Type.Literal('cancelled'),
      ],
      { description: 'Invitation status' },
    ),
    role: Type.Union([Type.Literal('owner'), Type.Literal('member')], {
      description: 'Member role',
    }),
    assignedRoles: Type.Array(OrganizationRoleSchema, { description: 'Assigned roles' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update timestamp' }),
  },
  {
    ref: 'OrganizationInvitation',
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
  },
)

export type OrganizationInvitation = Static<typeof OrganizationInvitationSchema>

export const CreateOrganizationSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of organization', examples: ['My Organization'] }),
    defaultRegionId: Type.String({
      description: 'The ID of the default region for the organization',
      examples: ['us'],
    }),
  },
  { ref: 'CreateOrganization', examples: [{ defaultRegionId: 'us', name: 'My Organization' }] },
)

export type CreateOrganization = Static<typeof CreateOrganizationSchema>

export const OtelConfigSchema = Type.Object(
  {
    endpoint: Type.String({ description: 'Endpoint' }),
    headers: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.String(), {
          description: 'Headers',
          examples: [{ 'x-api-key': 'my-api-key' }],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'OtelConfig',
    examples: [{ headers: { 'x-api-key': 'my-api-key' }, endpoint: 'endpoint' }],
  },
)

export type OtelConfig = Static<typeof OtelConfigSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.String({ description: 'Organization ID' }),
    name: Type.String({ description: 'Organization name' }),
    createdBy: Type.String({ description: 'User ID of the organization creator' }),
    personal: Type.Boolean({ description: 'Personal organization flag' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update timestamp' }),
    suspended: Type.Boolean({ description: 'Suspended flag' }),
    suspendedAt: Type.String({ format: 'date-time', description: 'Suspended at' }),
    suspensionReason: Type.String({ description: 'Suspended reason' }),
    suspendedUntil: Type.String({ format: 'date-time', description: 'Suspended until' }),
    suspensionCleanupGracePeriodHours: Type.Number({
      description: 'Suspension cleanup grace period hours',
    }),
    maxCpuPerSandbox: Type.Number({ description: 'Max CPU per sandbox' }),
    maxMemoryPerSandbox: Type.Number({ description: 'Max memory per sandbox' }),
    maxDiskPerSandbox: Type.Number({ description: 'Max disk per sandbox' }),
    snapshotDeactivationTimeoutMinutes: Type.Optional(
      Type.Number({
        description: 'Time in minutes before an unused snapshot is deactivated',
        default: 20160,
      }),
    ),
    sandboxLimitedNetworkEgress: Type.Boolean({ description: 'Sandbox default network block all' }),
    defaultRegionId: Type.Optional(Type.String({ description: 'Default region ID' })),
    authenticatedRateLimit: Type.Union([
      Type.Number({ description: 'Authenticated rate limit per minute' }),
      Type.Null(),
    ]),
    sandboxCreateRateLimit: Type.Union([
      Type.Number({ description: 'Sandbox create rate limit per minute' }),
      Type.Null(),
    ]),
    sandboxLifecycleRateLimit: Type.Union([
      Type.Number({ description: 'Sandbox lifecycle rate limit per minute' }),
      Type.Null(),
    ]),
    experimentalConfig: Type.Object({}, { description: 'Experimental configuration' }),
    otelConfig: Type.Union([OtelConfigSchema, Type.Null()]),
    authenticatedRateLimitTtlSeconds: Type.Union([
      Type.Number({ description: 'Authenticated rate limit TTL in seconds' }),
      Type.Null(),
    ]),
    sandboxCreateRateLimitTtlSeconds: Type.Union([
      Type.Number({ description: 'Sandbox create rate limit TTL in seconds' }),
      Type.Null(),
    ]),
    sandboxLifecycleRateLimitTtlSeconds: Type.Union([
      Type.Number({ description: 'Sandbox lifecycle rate limit TTL in seconds' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Organization',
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
  },
)

export type Organization = Static<typeof OrganizationSchema>

export const UpdateOrganizationDefaultRegionSchema = Type.Object(
  {
    defaultRegionId: Type.String({
      description: 'The ID of the default region for the organization',
      examples: ['us'],
    }),
  },
  { ref: 'UpdateOrganizationDefaultRegion', examples: [{ defaultRegionId: 'us' }] },
)

export type UpdateOrganizationDefaultRegion = Static<typeof UpdateOrganizationDefaultRegionSchema>

export const SandboxClassSchema = Type.Union(
  [
    Type.Literal('linux-vm'),
    Type.Literal('container'),
    Type.Literal('android'),
    Type.Literal('windows'),
  ],
  { ref: 'SandboxClass' },
)

export type SandboxClass = Static<typeof SandboxClassSchema>

export const GpuTypeSchema = Type.Union([Type.Literal('H100'), Type.Literal('RTX-PRO-6000')], {
  ref: 'GpuType',
})

export type GpuType = Static<typeof GpuTypeSchema>

export const RegionUsageOverviewSchema = Type.Object(
  {
    regionId: Type.String(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: Type.Number(),
    currentCpuUsage: Type.Number(),
    totalMemoryQuota: Type.Number(),
    currentMemoryUsage: Type.Number(),
    totalDiskQuota: Type.Number(),
    currentDiskUsage: Type.Number(),
    totalGpuQuota: Type.Number(),
    currentGpuUsage: Type.Number(),
    allowedGpuTypes: Type.Optional(Type.Array(GpuTypeSchema)),
    maxCpuPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxMemoryPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerNonEphemeralSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxCpuPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxMemoryPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
  },
  {
    ref: 'RegionUsageOverview',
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
  },
)

export type RegionUsageOverview = Static<typeof RegionUsageOverviewSchema>

export const OrganizationUsageOverviewSchema = Type.Object(
  {
    regionUsage: Type.Array(RegionUsageOverviewSchema),
    totalSnapshotQuota: Type.Number(),
    currentSnapshotUsage: Type.Number(),
    totalVolumeQuota: Type.Number(),
    currentVolumeUsage: Type.Number(),
  },
  {
    ref: 'OrganizationUsageOverview',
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
  },
)

export type OrganizationUsageOverview = Static<typeof OrganizationUsageOverviewSchema>

export const UpdateOrganizationQuotaSchema = Type.Object(
  {
    maxCpuPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxMemoryPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    snapshotQuota: Type.Union([Type.Number(), Type.Null()]),
    maxSnapshotSize: Type.Union([Type.Number(), Type.Null()]),
    volumeQuota: Type.Union([Type.Number(), Type.Null()]),
    authenticatedRateLimit: Type.Union([Type.Number(), Type.Null()]),
    sandboxCreateRateLimit: Type.Union([Type.Number(), Type.Null()]),
    sandboxLifecycleRateLimit: Type.Union([Type.Number(), Type.Null()]),
    authenticatedRateLimitTtlSeconds: Type.Union([Type.Number(), Type.Null()]),
    sandboxCreateRateLimitTtlSeconds: Type.Union([Type.Number(), Type.Null()]),
    sandboxLifecycleRateLimitTtlSeconds: Type.Union([Type.Number(), Type.Null()]),
    snapshotDeactivationTimeoutMinutes: Type.Union([
      Type.Number({ description: 'Time in minutes before an unused snapshot is deactivated' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'UpdateOrganizationQuota',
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
  },
)

export type UpdateOrganizationQuota = Static<typeof UpdateOrganizationQuotaSchema>

export const UpdateOrganizationRegionQuotaSchema = Type.Object(
  {
    sandboxClass: Type.Optional(SandboxClassSchema),
    totalCpuQuota: Type.Union([Type.Number(), Type.Null()]),
    totalMemoryQuota: Type.Union([Type.Number(), Type.Null()]),
    totalDiskQuota: Type.Union([Type.Number(), Type.Null()]),
    totalGpuQuota: Type.Union([Type.Number(), Type.Null()]),
    allowedGpuTypes: Type.Optional(Type.Union([Type.Array(GpuTypeSchema), Type.Null()])),
    maxCpuPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxMemoryPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerNonEphemeralSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxCpuPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxMemoryPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  {
    ref: 'UpdateOrganizationRegionQuota',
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
  },
)

export type UpdateOrganizationRegionQuota = Static<typeof UpdateOrganizationRegionQuotaSchema>

export const OrganizationSuspensionSchema = Type.Object(
  {
    reason: Type.String({ description: 'Suspension reason' }),
    until: Type.String({ format: 'date-time', description: 'Suspension until' }),
    suspensionCleanupGracePeriodHours: Type.Optional(
      Type.Number({ minimum: 0, description: 'Suspension cleanup grace period hours' }),
    ),
  },
  {
    ref: 'OrganizationSuspension',
    examples: [
      {
        reason: 'reason',
        until: '2000-01-23T04:56:07.000+00:00',
        suspensionCleanupGracePeriodHours: 0.08008281904610115,
      },
    ],
  },
)

export type OrganizationSuspension = Static<typeof OrganizationSuspensionSchema>

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = Type.Object(
  {
    sandboxDefaultLimitedNetworkEgress: Type.Boolean({
      description: 'Sandbox default limited network egress',
    }),
  },
  {
    ref: 'OrganizationSandboxDefaultLimitedNetworkEgress',
    examples: [{ sandboxDefaultLimitedNetworkEgress: true }],
  },
)

export type OrganizationSandboxDefaultLimitedNetworkEgress = Static<
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema
>

export const CreateOrganizationRoleSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the role', examples: ['Maintainer'] }),
    description: Type.String({
      description: 'The description of the role',
      examples: ['Can manage all resources'],
    }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      { description: 'The list of permissions assigned to the role' },
    ),
  },
  {
    ref: 'CreateOrganizationRole',
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  },
)

export type CreateOrganizationRole = Static<typeof CreateOrganizationRoleSchema>

export const UpdateOrganizationRoleSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the role', examples: ['Maintainer'] }),
    description: Type.String({
      description: 'The description of the role',
      examples: ['Can manage all resources'],
    }),
    permissions: Type.Array(
      Type.Union([
        Type.Literal('write:registries'),
        Type.Literal('delete:registries'),
        Type.Literal('write:snapshots'),
        Type.Literal('delete:snapshots'),
        Type.Literal('write:sandboxes'),
        Type.Literal('delete:sandboxes'),
        Type.Literal('read:volumes'),
        Type.Literal('write:volumes'),
        Type.Literal('delete:volumes'),
        Type.Literal('write:regions'),
        Type.Literal('delete:regions'),
        Type.Literal('read:runners'),
        Type.Literal('write:runners'),
        Type.Literal('delete:runners'),
        Type.Literal('read:audit_logs'),
      ]),
      { description: 'The list of permissions assigned to the role' },
    ),
  },
  {
    ref: 'UpdateOrganizationRole',
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  },
)

export type UpdateOrganizationRole = Static<typeof UpdateOrganizationRoleSchema>

export const OrganizationUserSchema = Type.Object(
  {
    userId: Type.String({ description: 'User ID' }),
    organizationId: Type.String({ description: 'Organization ID' }),
    name: Type.String({ description: 'User name' }),
    email: Type.String({ description: 'User email' }),
    role: Type.Union([Type.Literal('owner'), Type.Literal('member')], {
      description: 'Member role',
    }),
    assignedRoles: Type.Array(OrganizationRoleSchema, {
      description: 'Roles assigned to the user',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp' }),
    updatedAt: Type.String({ format: 'date-time', description: 'Last update timestamp' }),
  },
  {
    ref: 'OrganizationUser',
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
  },
)

export type OrganizationUser = Static<typeof OrganizationUserSchema>

export const UpdateOrganizationMemberAccessSchema = Type.Object(
  {
    role: Type.Optional(
      Type.Union([Type.Literal('owner'), Type.Literal('member')], {
        description: 'Organization member role',
        default: 'member',
      }),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of assigned role IDs',
        default: ['00000000-0000-0000-0000-000000000001'],
      }),
    ),
  },
  {
    ref: 'UpdateOrganizationMemberAccess',
    examples: [{ role: 'member', assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'] }],
  },
)

export type UpdateOrganizationMemberAccess = Static<typeof UpdateOrganizationMemberAccessSchema>

export const CreateOrganizationInvitationSchema = Type.Object(
  {
    email: Type.String({
      description: 'Email address of the invitee',
      examples: ['mail@example.com'],
    }),
    role: Type.Optional(
      Type.Union([Type.Literal('owner'), Type.Literal('member')], {
        description: 'Organization member role for the invitee',
        default: 'member',
      }),
    ),
    assignedRoleIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Array of assigned role IDs for the invitee',
        default: ['00000000-0000-0000-0000-000000000001'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiration date of the invitation',
        examples: ['2021-12-31T23:59:59Z'],
      }),
    ),
  },
  {
    ref: 'CreateOrganizationInvitation',
    examples: [
      {
        role: 'member',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        email: 'mail@example.com',
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  },
)

export type CreateOrganizationInvitation = Static<typeof CreateOrganizationInvitationSchema>

export const UpdateOrganizationInvitationSchema = Type.Object(
  {
    role: Type.Union([Type.Literal('owner'), Type.Literal('member')], {
      description: 'Organization member role',
    }),
    assignedRoleIds: Type.Array(Type.String(), { description: 'Array of role IDs' }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Expiration date of the invitation',
        examples: ['2021-12-31T23:59:59Z'],
      }),
    ),
  },
  {
    ref: 'UpdateOrganizationInvitation',
    examples: [
      {
        role: 'owner',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  },
)

export type UpdateOrganizationInvitation = Static<typeof UpdateOrganizationInvitationSchema>

export const RegionTypeSchema = Type.Union(
  [Type.Literal('shared'), Type.Literal('dedicated'), Type.Literal('custom')],
  { ref: 'RegionType', description: 'The type of the region' },
)

export type RegionType = Static<typeof RegionTypeSchema>

export const RegionSchema = Type.Object(
  {
    id: Type.String({ description: 'Region ID', examples: ['123456789012'] }),
    name: Type.String({ description: 'Region name', examples: ['us-east-1'] }),
    organizationId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Organization ID',
          examples: ['123e4567-e89b-12d3-a456-426614174000'],
        }),
        Type.Null(),
      ]),
    ),
    regionType: RegionTypeSchema,
    createdAt: Type.String({
      description: 'Creation timestamp',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
    updatedAt: Type.String({
      description: 'Last update timestamp',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
    proxyUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Proxy URL for the region',
          examples: ['https://proxy.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    sshGatewayUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'SSH Gateway URL for the region',
          examples: ['http://ssh-gateway.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    snapshotManagerUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Snapshot Manager URL for the region',
          examples: ['http://snapshot-manager.example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Region',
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
  },
)

export type Region = Static<typeof RegionSchema>

export const CreateRegionSchema = Type.Object(
  {
    name: Type.String({ description: 'Region name', examples: ['us-east-1'] }),
    proxyUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Proxy URL for the region',
          examples: ['https://proxy.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    sshGatewayUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'SSH Gateway URL for the region',
          examples: ['ssh://ssh-gateway.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    snapshotManagerUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Snapshot Manager URL for the region',
          examples: ['https://snapshot-manager.example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateRegion',
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        name: 'us-east-1',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  },
)

export type CreateRegion = Static<typeof CreateRegionSchema>

export const CreateRegionResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'ID of the created region', examples: ['region_12345'] }),
    proxyApiKey: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Proxy API key for the region',
          examples: ['proxy-api-key-xyz'],
        }),
        Type.Null(),
      ]),
    ),
    sshGatewayApiKey: Type.Optional(
      Type.Union([
        Type.String({
          description: 'SSH Gateway API key for the region',
          examples: ['ssh-gateway-api-key-abc'],
        }),
        Type.Null(),
      ]),
    ),
    snapshotManagerUsername: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Snapshot Manager username for the region',
          examples: ['daytona'],
        }),
        Type.Null(),
      ]),
    ),
    snapshotManagerPassword: Type.Optional(
      Type.Union([
        Type.String({ description: 'Snapshot Manager password for the region' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CreateRegionResponse',
    examples: [
      {
        proxyApiKey: 'proxy-api-key-xyz',
        snapshotManagerUsername: 'daytona',
        snapshotManagerPassword: 'snapshotManagerPassword',
        id: 'region_12345',
        sshGatewayApiKey: 'ssh-gateway-api-key-abc',
      },
    ],
  },
)

export type CreateRegionResponse = Static<typeof CreateRegionResponseSchema>

export const RegenerateApiKeyResponseSchema = Type.Object(
  {
    apiKey: Type.String({
      description: 'The newly generated API key',
      examples: ['api-key-xyz123'],
    }),
  },
  { ref: 'RegenerateApiKeyResponse', examples: [{ apiKey: 'api-key-xyz123' }] },
)

export type RegenerateApiKeyResponse = Static<typeof RegenerateApiKeyResponseSchema>

export const UpdateRegionSchema = Type.Object(
  {
    proxyUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Proxy URL for the region',
          examples: ['https://proxy.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    sshGatewayUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'SSH Gateway URL for the region',
          examples: ['ssh://ssh-gateway.example.com'],
        }),
        Type.Null(),
      ]),
    ),
    snapshotManagerUrl: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Snapshot Manager URL for the region',
          examples: ['https://snapshot-manager.example.com'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'UpdateRegion',
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  },
)

export type UpdateRegion = Static<typeof UpdateRegionSchema>

export const SnapshotManagerCredentialsSchema = Type.Object(
  {
    username: Type.String({
      description: 'Snapshot Manager username for the region',
      examples: ['daytona'],
    }),
    password: Type.String({ description: 'Snapshot Manager password for the region' }),
  },
  { ref: 'SnapshotManagerCredentials', examples: [{ password: 'password', username: 'daytona' }] },
)

export type SnapshotManagerCredentials = Static<typeof SnapshotManagerCredentialsSchema>

export const UserPublicKeySchema = Type.Object(
  {
    key: Type.String({ description: 'Public key' }),
    name: Type.String({ description: 'Key name' }),
  },
  { ref: 'UserPublicKey', examples: [{ name: 'name', key: 'key' }] },
)

export type UserPublicKey = Static<typeof UserPublicKeySchema>

export const UserSchema = Type.Object(
  {
    id: Type.String({ description: 'User ID' }),
    name: Type.String({ description: 'User name' }),
    email: Type.String({ description: 'User email' }),
    publicKeys: Type.Array(UserPublicKeySchema, { description: 'User public keys' }),
    createdAt: Type.String({ format: 'date-time', description: 'Creation timestamp' }),
  },
  {
    ref: 'User',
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
  },
)

export type User = Static<typeof UserSchema>

export const AccountProviderSchema = Type.Object(
  { name: Type.String(), displayName: Type.String() },
  { ref: 'AccountProvider', examples: [{ displayName: 'displayName', name: 'name' }] },
)

export type AccountProvider = Static<typeof AccountProviderSchema>

export const CreateLinkedAccountSchema = Type.Object(
  {
    provider: Type.String({ description: 'The authentication provider of the secondary account' }),
    userId: Type.String({ description: 'The user ID of the secondary account' }),
  },
  { ref: 'CreateLinkedAccount', examples: [{ provider: 'provider', userId: 'userId' }] },
)

export type CreateLinkedAccount = Static<typeof CreateLinkedAccountSchema>

export const SandboxStateSchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('restoring'),
    Type.Literal('destroyed'),
    Type.Literal('destroying'),
    Type.Literal('started'),
    Type.Literal('stopped'),
    Type.Literal('starting'),
    Type.Literal('stopping'),
    Type.Literal('error'),
    Type.Literal('build_failed'),
    Type.Literal('pending_build'),
    Type.Literal('building_snapshot'),
    Type.Literal('unknown'),
    Type.Literal('pulling_snapshot'),
    Type.Literal('archived'),
    Type.Literal('archiving'),
    Type.Literal('resizing'),
    Type.Literal('snapshotting'),
    Type.Literal('forking'),
    Type.Literal('pausing'),
    Type.Literal('paused'),
    Type.Literal('resuming'),
  ],
  { ref: 'SandboxState' },
)

export type SandboxState = Static<typeof SandboxStateSchema>

export const SandboxListSortFieldSchema = Type.Union(
  [
    Type.Literal('name'),
    Type.Literal('cpu'),
    Type.Literal('memoryGib'),
    Type.Literal('diskGib'),
    Type.Literal('lastActivityAt'),
    Type.Literal('createdAt'),
  ],
  { ref: 'SandboxListSortField' },
)

export type SandboxListSortField = Static<typeof SandboxListSortFieldSchema>

export const SandboxListSortDirectionSchema = Type.Union(
  [Type.Literal('asc'), Type.Literal('desc')],
  { ref: 'SandboxListSortDirection' },
)

export type SandboxListSortDirection = Static<typeof SandboxListSortDirectionSchema>

export const SandboxDesiredStateSchema = Type.Union(
  [
    Type.Literal('destroyed'),
    Type.Literal('started'),
    Type.Literal('stopped'),
    Type.Literal('resized'),
    Type.Literal('archived'),
    Type.Literal('paused'),
  ],
  { ref: 'SandboxDesiredState', description: 'The desired state of the sandbox' },
)

export type SandboxDesiredState = Static<typeof SandboxDesiredStateSchema>

export const SandboxListItemSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the sandbox', examples: ['sandbox123'] }),
    organizationId: Type.String({
      description: 'The organization ID of the sandbox',
      examples: ['organization123'],
    }),
    name: Type.String({ description: 'The name of the sandbox', examples: ['MySandbox'] }),
    target: Type.String({
      description: 'The target environment for the sandbox',
      examples: ['local'],
    }),
    runnerId: Type.Optional(
      Type.String({ description: 'The runner ID of the sandbox', examples: ['runner123'] }),
    ),
    sandboxClass: Type.Optional(SandboxClassSchema),
    state: Type.Optional(SandboxStateSchema),
    desiredState: Type.Optional(SandboxDesiredStateSchema),
    snapshot: Type.Optional(
      Type.String({
        description: 'The snapshot used for the sandbox',
        examples: ['daytonaio/sandbox:latest'],
      }),
    ),
    user: Type.String({
      description: 'The user associated with the project',
      examples: ['daytona'],
    }),
    errorReason: Type.Optional(
      Type.String({
        description: 'The error reason of the sandbox',
        examples: ['The sandbox is not running'],
      }),
    ),
    recoverable: Type.Optional(
      Type.Boolean({ description: 'Whether the sandbox error is recoverable.', examples: [true] }),
    ),
    public: Type.Boolean({
      description: 'Whether the sandbox http preview is public',
      examples: [false],
    }),
    cpu: Type.Number({ description: 'The CPU quota for the sandbox', examples: [2] }),
    gpu: Type.Number({ description: 'The GPU quota for the sandbox', examples: [0] }),
    gpuType: Type.Optional(GpuTypeSchema),
    memory: Type.Number({ description: 'The memory quota for the sandbox', examples: [4] }),
    disk: Type.Number({ description: 'The disk quota for the sandbox', examples: [10] }),
    labels: Type.Record(Type.String(), Type.String(), {
      description: 'Labels for the sandbox',
      examples: [{ 'daytona.io/public': 'true' }],
    }),
    backupState: Type.Optional(
      Type.Union(
        [
          Type.Literal('None'),
          Type.Literal('Pending'),
          Type.Literal('InProgress'),
          Type.Literal('Completed'),
          Type.Literal('Error'),
        ],
        { description: 'The state of the backup', examples: ['None'] },
      ),
    ),
    autoStopInterval: Type.Optional(
      Type.Number({
        description: 'Auto-stop interval in minutes (0 means disabled)',
        examples: [30],
      }),
    ),
    autoArchiveInterval: Type.Optional(
      Type.Number({ description: 'Auto-archive interval in minutes', examples: [10080] }),
    ),
    autoDeleteInterval: Type.Optional(
      Type.Number({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        description: 'The creation timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        description: 'The last update timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    lastActivityAt: Type.Optional(
      Type.String({
        description: 'The last activity timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    daemonVersion: Type.Optional(
      Type.String({
        description: 'The version of the daemon running in the sandbox',
        examples: ['1.0.0'],
      }),
    ),
    toolboxProxyUrl: Type.String({
      description: 'The toolbox proxy URL for the sandbox',
      examples: ['https://proxy.app.daytona.io/toolbox'],
    }),
  },
  {
    ref: 'SandboxListItem',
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
  },
)

export type SandboxListItem = Static<typeof SandboxListItemSchema>

export const ListSandboxesResponseSchema = Type.Object(
  {
    items: Type.Array(SandboxListItemSchema, {
      description: 'List of results for the current page',
    }),
    nextCursor: Type.Union([
      Type.String({ description: 'Cursor for the next page of results' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'ListSandboxesResponse',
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
  },
)

export type ListSandboxesResponse = Static<typeof ListSandboxesResponseSchema>

export const SandboxVolumeSchema = Type.Object(
  {
    volumeId: Type.String({
      description: 'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
      examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
    }),
    mountPath: Type.String({ description: 'The mount path for the volume', examples: ['/data'] }),
    subpath: Type.Optional(
      Type.String({
        description:
          'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
        examples: ['users/alice'],
      }),
    ),
  },
  {
    ref: 'SandboxVolume',
    examples: [
      {
        mountPath: '/data',
        volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        subpath: 'users/alice',
      },
    ],
  },
)

export type SandboxVolume = Static<typeof SandboxVolumeSchema>

export const BuildInfoSchema = Type.Object(
  {
    dockerfileContent: Type.Optional(
      Type.String({
        description: 'The Dockerfile content used for the build',
        examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
      }),
    ),
    contextHashes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The context hashes used for the build',
        examples: [['hash1', 'hash2']],
      }),
    ),
    createdAt: Type.String({ format: 'date-time', description: 'The creation timestamp' }),
    updatedAt: Type.String({ format: 'date-time', description: 'The last update timestamp' }),
    snapshotRef: Type.String({
      description: 'The snapshot reference',
      examples: ['daytonaio/sandbox:latest'],
    }),
  },
  { ref: 'BuildInfo' },
)

export type BuildInfo = Static<typeof BuildInfoSchema>

export const SandboxSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the sandbox', examples: ['sandbox123'] }),
    organizationId: Type.String({
      description: 'The organization ID of the sandbox',
      examples: ['organization123'],
    }),
    name: Type.String({ description: 'The name of the sandbox', examples: ['MySandbox'] }),
    snapshot: Type.Optional(
      Type.String({
        description: 'The snapshot used for the sandbox',
        examples: ['daytonaio/sandbox:latest'],
      }),
    ),
    user: Type.String({
      description: 'The user associated with the project',
      examples: ['daytona'],
    }),
    env: Type.Record(Type.String(), Type.String(), {
      description: 'Environment variables for the sandbox',
      examples: [{ NODE_ENV: 'production' }],
    }),
    labels: Type.Record(Type.String(), Type.String(), {
      description: 'Labels for the sandbox',
      examples: [{ 'daytona.io/public': 'true' }],
    }),
    public: Type.Boolean({
      description: 'Whether the sandbox http preview is public',
      examples: [false],
    }),
    networkBlockAll: Type.Boolean({
      description: 'Whether to block all network access for the sandbox',
      examples: [false],
    }),
    networkAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      }),
    ),
    domainAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      }),
    ),
    target: Type.String({
      description: 'The target environment for the sandbox',
      examples: ['local'],
    }),
    cpu: Type.Number({ description: 'The CPU quota for the sandbox', examples: [2] }),
    gpu: Type.Number({ description: 'The GPU quota for the sandbox', examples: [0] }),
    gpuType: Type.Optional(GpuTypeSchema),
    memory: Type.Number({ description: 'The memory quota for the sandbox', examples: [4] }),
    disk: Type.Number({ description: 'The disk quota for the sandbox', examples: [10] }),
    state: Type.Optional(SandboxStateSchema),
    desiredState: Type.Optional(SandboxDesiredStateSchema),
    errorReason: Type.Optional(
      Type.String({
        description: 'The error reason of the sandbox',
        examples: ['The sandbox is not running'],
      }),
    ),
    recoverable: Type.Optional(
      Type.Boolean({ description: 'Whether the sandbox error is recoverable.', examples: [true] }),
    ),
    backupState: Type.Optional(
      Type.Union(
        [
          Type.Literal('None'),
          Type.Literal('Pending'),
          Type.Literal('InProgress'),
          Type.Literal('Completed'),
          Type.Literal('Error'),
        ],
        { description: 'The state of the backup', examples: ['None'] },
      ),
    ),
    backupCreatedAt: Type.Optional(
      Type.String({
        description: 'The creation timestamp of the last backup',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    autoStopInterval: Type.Optional(
      Type.Number({
        description: 'Auto-stop interval in minutes (0 means disabled)',
        examples: [30],
      }),
    ),
    autoArchiveInterval: Type.Optional(
      Type.Number({ description: 'Auto-archive interval in minutes', examples: [10080] }),
    ),
    autoDeleteInterval: Type.Optional(
      Type.Number({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      }),
    ),
    volumes: Type.Optional(
      Type.Array(SandboxVolumeSchema, { description: 'Array of volumes attached to the sandbox' }),
    ),
    buildInfo: Type.Optional(BuildInfoSchema),
    createdAt: Type.Optional(
      Type.String({
        description: 'The creation timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        description: 'The last update timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    lastActivityAt: Type.Optional(
      Type.String({
        description: 'The last activity timestamp of the sandbox',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    sandboxClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('linux-vm'),
          Type.Literal('container'),
          Type.Literal('android'),
          Type.Literal('windows'),
        ],
        { description: 'The class of the sandbox', examples: ['linux-vm'] },
      ),
    ),
    daemonVersion: Type.Optional(
      Type.String({
        description: 'The version of the daemon running in the sandbox',
        examples: ['1.0.0'],
      }),
    ),
    runnerId: Type.Optional(
      Type.String({ description: 'The runner ID of the sandbox', examples: ['runner123'] }),
    ),
    linkedSandboxId: Type.Optional(
      Type.String({
        description:
          'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
        examples: ['sandbox123'],
      }),
    ),
    toolboxProxyUrl: Type.String({
      description: 'The toolbox proxy URL for the sandbox',
      examples: ['https://proxy.app.daytona.io/toolbox'],
    }),
  },
  {
    ref: 'Sandbox',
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
  },
)

export type Sandbox = Static<typeof SandboxSchema>

export const PaginatedSandboxesDeprecatedSchema = Type.Object(
  {
    items: Type.Array(SandboxSchema),
    total: Type.Number(),
    page: Type.Number(),
    totalPages: Type.Number(),
  },
  {
    ref: 'PaginatedSandboxes_deprecated',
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
  },
)

export type PaginatedSandboxesDeprecated = Static<typeof PaginatedSandboxesDeprecatedSchema>

export const CreateBuildInfoSchema = Type.Object(
  {
    dockerfileContent: Type.String({
      description: 'The Dockerfile content used for the build',
      examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
    }),
    contextHashes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The context hashes used for the build',
        examples: [['hash1', 'hash2']],
      }),
    ),
  },
  { ref: 'CreateBuildInfo' },
)

export type CreateBuildInfo = Static<typeof CreateBuildInfoSchema>

export const CreateSandboxSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
        examples: ['MySandbox'],
      }),
    ),
    snapshot: Type.Optional(
      Type.String({
        description: 'The ID or name of the snapshot used for the sandbox',
        examples: ['ubuntu-4vcpu-8ram-100gb'],
      }),
    ),
    user: Type.Optional(
      Type.String({ description: 'The user associated with the project', examples: ['daytona'] }),
    ),
    env: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Environment variables for the sandbox',
        examples: [{ NODE_ENV: 'production' }],
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Labels for the sandbox',
        examples: [{ 'daytona.io/public': 'true' }],
      }),
    ),
    public: Type.Optional(
      Type.Boolean({
        description: 'Whether the sandbox http preview is publicly accessible',
        examples: [false],
      }),
    ),
    networkBlockAll: Type.Optional(
      Type.Boolean({
        description: 'Whether to block all network access for the sandbox',
        examples: [false],
      }),
    ),
    networkAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      }),
    ),
    domainAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'The target (region) where the sandbox will be created',
        examples: ['us'],
      }),
    ),
    cpu: Type.Optional(
      Type.Integer({ description: 'CPU cores allocated to the sandbox', examples: [2] }),
    ),
    gpu: Type.Optional(
      Type.Integer({ description: 'GPU units allocated to the sandbox', examples: [1] }),
    ),
    gpuType: Type.Optional(
      Type.Array(GpuTypeSchema, {
        description:
          'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
        examples: [['H100']],
      }),
    ),
    memory: Type.Optional(
      Type.Integer({ description: 'Memory allocated to the sandbox in GB', examples: [1] }),
    ),
    disk: Type.Optional(
      Type.Integer({ description: 'Disk space allocated to the sandbox in GB', examples: [3] }),
    ),
    autoStopInterval: Type.Optional(
      Type.Integer({
        description: 'Auto-stop interval in minutes (0 means disabled)',
        examples: [30],
      }),
    ),
    autoArchiveInterval: Type.Optional(
      Type.Integer({
        description: 'Auto-archive interval in minutes (0 means the maximum interval will be used)',
        examples: [10080],
      }),
    ),
    autoDeleteInterval: Type.Optional(
      Type.Integer({
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        examples: [30],
      }),
    ),
    volumes: Type.Optional(
      Type.Array(SandboxVolumeSchema, { description: 'Array of volumes to attach to the sandbox' }),
    ),
    buildInfo: Type.Optional(CreateBuildInfoSchema),
    linkedSandbox: Type.Optional(
      Type.String({
        description:
          'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
        examples: ['sandbox123'],
      }),
    ),
  },
  {
    ref: 'CreateSandbox',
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
  },
)

export type CreateSandbox = Static<typeof CreateSandboxSchema>

export const ResizeSandboxSchema = Type.Object(
  {
    cpu: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'CPU cores to allocate to the sandbox (minimum: 1)',
        examples: [2],
      }),
    ),
    memory: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
        examples: [4],
      }),
    ),
    disk: Type.Optional(
      Type.Integer({
        minimum: 1,
        description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
        examples: [20],
      }),
    ),
  },
  { ref: 'ResizeSandbox', examples: [{ disk: 20, memory: 4, cpu: 2 }] },
)

export type ResizeSandbox = Static<typeof ResizeSandboxSchema>

export const SandboxLabelsSchema = Type.Object(
  {
    labels: Type.Record(Type.String(), Type.String(), {
      description: 'Key-value pairs of labels',
      examples: [{ environment: 'dev', team: 'backend' }],
    }),
  },
  { ref: 'SandboxLabels', examples: [{ labels: { environment: 'dev', team: 'backend' } }] },
)

export type SandboxLabels = Static<typeof SandboxLabelsSchema>

export const UpdateSandboxStateDtoSchema = Type.Object(
  {
    state: Type.Union(
      [
        Type.Literal('creating'),
        Type.Literal('restoring'),
        Type.Literal('destroyed'),
        Type.Literal('destroying'),
        Type.Literal('started'),
        Type.Literal('stopped'),
        Type.Literal('starting'),
        Type.Literal('stopping'),
        Type.Literal('error'),
        Type.Literal('build_failed'),
        Type.Literal('pending_build'),
        Type.Literal('building_snapshot'),
        Type.Literal('unknown'),
        Type.Literal('pulling_snapshot'),
        Type.Literal('archived'),
        Type.Literal('archiving'),
        Type.Literal('resizing'),
        Type.Literal('snapshotting'),
        Type.Literal('forking'),
        Type.Literal('pausing'),
        Type.Literal('paused'),
        Type.Literal('resuming'),
      ],
      { description: 'The new state for the sandbox', examples: ['started'] },
    ),
    errorReason: Type.Optional(
      Type.String({
        description: 'Optional error message when reporting an error state',
        examples: ['Failed to pull snapshot image'],
      }),
    ),
    recoverable: Type.Optional(
      Type.Boolean({ description: 'Whether the sandbox is recoverable', examples: [true] }),
    ),
  },
  {
    ref: 'UpdateSandboxStateDto',
    examples: [
      { errorReason: 'Failed to pull snapshot image', recoverable: true, state: 'started' },
    ],
  },
)

export type UpdateSandboxStateDto = Static<typeof UpdateSandboxStateDtoSchema>

export const CreateSandboxSnapshotSchema = Type.Object(
  {
    name: Type.String({ description: 'Name for the new snapshot', examples: ['my-dev-env-v1'] }),
    includeMemory: Type.Optional(
      Type.Boolean({
        description:
          "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
        default: false,
      }),
    ),
  },
  { ref: 'CreateSandboxSnapshot', examples: [{ includeMemory: false, name: 'my-dev-env-v1' }] },
)

export type CreateSandboxSnapshot = Static<typeof CreateSandboxSnapshotSchema>

export const ForkSandboxSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
        examples: ['my-forked-sandbox'],
      }),
    ),
  },
  { ref: 'ForkSandbox', examples: [{ name: 'my-forked-sandbox' }] },
)

export type ForkSandbox = Static<typeof ForkSandboxSchema>

export const UpdateSandboxNetworkSettingsSchema = Type.Object(
  {
    networkBlockAll: Type.Optional(
      Type.Boolean({
        description: 'Whether to block all network access for the sandbox',
        examples: [false],
      }),
    ),
    networkAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
        examples: ['192.168.1.0/16,10.0.0.0/24'],
      }),
    ),
    domainAllowList: Type.Optional(
      Type.String({
        description: 'Comma-separated list of allowed domains for the sandbox',
        examples: ['example.com,*.daytona.io'],
      }),
    ),
  },
  {
    ref: 'UpdateSandboxNetworkSettings',
    examples: [
      {
        networkBlockAll: false,
        domainAllowList: 'example.com,*.daytona.io',
        networkAllowList: '192.168.1.0/16,10.0.0.0/24',
      },
    ],
  },
)

export type UpdateSandboxNetworkSettings = Static<typeof UpdateSandboxNetworkSettingsSchema>

export const PortPreviewUrlSchema = Type.Object(
  {
    sandboxId: Type.String({ description: 'ID of the sandbox', examples: ['123456'] }),
    url: Type.String({
      description: 'Preview url',
      examples: ['https://{port}-{sandboxId}.{proxyDomain}'],
    }),
    token: Type.String({
      description: 'Access token',
      examples: ['ul67qtv-jl6wb9z5o3eii-ljqt9qed6l'],
    }),
  },
  {
    ref: 'PortPreviewUrl',
    examples: [
      {
        sandboxId: '123456',
        url: 'https://{port}-{sandboxId}.{proxyDomain}',
        token: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l',
      },
    ],
  },
)

export type PortPreviewUrl = Static<typeof PortPreviewUrlSchema>

export const SignedPortPreviewUrlSchema = Type.Object(
  {
    sandboxId: Type.String({ description: 'ID of the sandbox', examples: ['123456'] }),
    port: Type.Integer({ description: 'Port number of the signed preview URL', examples: [3000] }),
    token: Type.String({
      description: 'Token of the signed preview URL',
      examples: ['jl6wb9z5o3eii'],
    }),
    url: Type.String({
      description: 'Signed preview url',
      examples: ['https://{port}-{token}.{proxyDomain}'],
    }),
  },
  {
    ref: 'SignedPortPreviewUrl',
    examples: [
      {
        port: 3000,
        sandboxId: '123456',
        url: 'https://{port}-{token}.{proxyDomain}',
        token: 'jl6wb9z5o3eii',
      },
    ],
  },
)

export type SignedPortPreviewUrl = Static<typeof SignedPortPreviewUrlSchema>

export const UrlSchema = Type.Object(
  { url: Type.String({ description: 'URL response' }) },
  { ref: 'Url', examples: [{ url: 'url' }] },
)

export type Url = Static<typeof UrlSchema>

export const SshAccessDtoSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the SSH access',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    sandboxId: Type.String({
      description: 'ID of the sandbox this SSH access is for',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    token: Type.String({
      description: 'SSH access token',
      examples: ['abc123def456ghi789jkl012mno345pqr678stu901vwx234yz'],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'When the SSH access expires',
      examples: ['2025-01-01T12:00:00Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the SSH access was created',
      examples: ['2025-01-01T11:00:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'When the SSH access was last updated',
      examples: ['2025-01-01T11:00:00Z'],
    }),
    sshCommand: Type.String({
      description: 'SSH command to connect to the sandbox',
      examples: ['ssh -p 2222 token@localhost'],
    }),
  },
  {
    ref: 'SshAccessDto',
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
  },
)

export type SshAccessDto = Static<typeof SshAccessDtoSchema>

export const SshAccessValidationDtoSchema = Type.Object(
  {
    valid: Type.Boolean({ description: 'Whether the SSH access token is valid', examples: [true] }),
    sandboxId: Type.String({
      description: 'ID of the sandbox this SSH access is for',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  },
  {
    ref: 'SshAccessValidationDto',
    examples: [{ valid: true, sandboxId: '123e4567-e89b-12d3-a456-426614174000' }],
  },
)

export type SshAccessValidationDto = Static<typeof SshAccessValidationDtoSchema>

export const ToolboxProxyUrlSchema = Type.Object(
  {
    url: Type.String({
      description: 'The toolbox proxy URL for the sandbox',
      examples: ['https://proxy.app.daytona.io/toolbox'],
    }),
  },
  { ref: 'ToolboxProxyUrl', examples: [{ url: 'https://proxy.app.daytona.io/toolbox' }] },
)

export type ToolboxProxyUrl = Static<typeof ToolboxProxyUrlSchema>

export const RegionQuotaSchema = Type.Object(
  {
    organizationId: Type.String(),
    regionId: Type.String(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: Type.Number(),
    totalMemoryQuota: Type.Number(),
    totalDiskQuota: Type.Number(),
    totalGpuQuota: Type.Number(),
    allowedGpuTypes: Type.Optional(Type.Array(GpuTypeSchema)),
    maxCpuPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxMemoryPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerNonEphemeralSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxCpuPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxMemoryPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
    maxDiskPerGpuSandbox: Type.Union([Type.Number(), Type.Null()]),
  },
  {
    ref: 'RegionQuota',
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
  },
)

export type RegionQuota = Static<typeof RegionQuotaSchema>

export const CreateRunnerSchema = Type.Object(
  {
    regionId: Type.String(),
    name: Type.String(),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags to associate with the runner',
        examples: [['gpu', 'us-east']],
      }),
    ),
  },
  {
    ref: 'CreateRunner',
    examples: [{ regionId: 'regionId', name: 'name', tags: ['gpu', 'us-east'] }],
  },
)

export type CreateRunner = Static<typeof CreateRunnerSchema>

export const CreateRunnerResponseSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the runner', examples: ['runner123'] }),
    apiKey: Type.String({
      description: 'The API key for the runner',
      examples: ['dtn_1234567890'],
    }),
  },
  { ref: 'CreateRunnerResponse', examples: [{ apiKey: 'dtn_1234567890', id: 'runner123' }] },
)

export type CreateRunnerResponse = Static<typeof CreateRunnerResponseSchema>

export const RunnerStateSchema = Type.Union(
  [
    Type.Literal('initializing'),
    Type.Literal('ready'),
    Type.Literal('disabled'),
    Type.Literal('decommissioned'),
    Type.Literal('unresponsive'),
  ],
  { ref: 'RunnerState', description: 'The state of the runner' },
)

export type RunnerState = Static<typeof RunnerStateSchema>

export const RunnerClassSchema = Type.Literal('container', {
  ref: 'RunnerClass',
  description:
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
})

export type RunnerClass = Static<typeof RunnerClassSchema>

export const RunnerFullSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the runner', examples: ['runner123'] }),
    domain: Type.Optional(
      Type.String({ description: 'The domain of the runner', examples: ['runner1.example.com'] }),
    ),
    apiUrl: Type.Optional(
      Type.String({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      }),
    ),
    proxyUrl: Type.Optional(
      Type.String({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      }),
    ),
    cpu: Type.Number({ description: 'The CPU capacity of the runner', examples: [8] }),
    memory: Type.Number({
      description: 'The memory capacity of the runner in GiB',
      examples: [16],
    }),
    disk: Type.Number({ description: 'The disk capacity of the runner in GiB', examples: [100] }),
    gpu: Type.Optional(
      Type.Number({ description: 'The GPU capacity of the runner', examples: [1] }),
    ),
    gpuType: Type.Optional(Type.String({ description: 'The type of GPU' })),
    sandboxClass: Type.Optional(SandboxClassSchema),
    currentCpuUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current CPU usage percentage', examples: [45.6] }),
    ),
    currentMemoryUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current RAM usage percentage', examples: [68.2] }),
    ),
    currentDiskUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current disk usage percentage', examples: [33.8] }),
    ),
    currentAllocatedCpu: Type.Optional(
      Type.Number({ description: 'Current allocated CPU', examples: [4000] }),
    ),
    currentAllocatedMemoryGiB: Type.Optional(
      Type.Number({ description: 'Current allocated memory in GiB', examples: [8000] }),
    ),
    currentAllocatedDiskGiB: Type.Optional(
      Type.Number({ description: 'Current allocated disk in GiB', examples: [50000] }),
    ),
    currentSnapshotCount: Type.Optional(
      Type.Number({ description: 'Current snapshot count', examples: [12] }),
    ),
    currentStartedSandboxes: Type.Optional(
      Type.Number({ description: 'Current number of started sandboxes', examples: [5] }),
    ),
    availabilityScore: Type.Optional(
      Type.Number({ description: 'Runner availability score', examples: [85] }),
    ),
    region: Type.String({ description: 'The region of the runner', examples: ['us'] }),
    name: Type.String({ description: 'The name of the runner', examples: ['runner1'] }),
    state: RunnerStateSchema,
    lastChecked: Type.Optional(
      Type.String({
        description: 'The last time the runner was checked',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    unschedulable: Type.Boolean({
      description: 'Whether the runner is unschedulable',
      examples: [false],
    }),
    tags: Type.Array(Type.String(), {
      description: 'Tags associated with the runner',
      examples: [['gpu', 'us-east']],
    }),
    createdAt: Type.String({
      description: 'The creation timestamp of the runner',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    updatedAt: Type.String({
      description: 'The last update timestamp of the runner',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    version: Type.String({
      description: 'The version of the runner (deprecated in favor of apiVersion)',
      examples: ['0'],
      deprecated: true,
    }),
    apiVersion: Type.String({
      description: 'The api version of the runner',
      examples: ['0'],
      deprecated: true,
    }),
    runnerClass: RunnerClassSchema,
    appVersion: Type.Optional(
      Type.String({
        description: 'The app version of the runner',
        examples: ['v0.0.0-dev'],
        deprecated: true,
      }),
    ),
    apiKey: Type.String({
      description: 'The API key for the runner',
      examples: ['dtn_1234567890'],
    }),
    regionType: Type.Optional(RegionTypeSchema),
  },
  {
    ref: 'RunnerFull',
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
  },
)

export type RunnerFull = Static<typeof RunnerFullSchema>

export const RunnerSnapshotDtoSchema = Type.Object(
  {
    runnerSnapshotId: Type.String({
      description: 'Runner snapshot ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    runnerId: Type.String({
      description: 'Runner ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    runnerDomain: Type.Optional(
      Type.String({ description: 'Runner domain', examples: ['runner.example.com'] }),
    ),
  },
  {
    ref: 'RunnerSnapshotDto',
    examples: [
      {
        runnerDomain: 'runner.example.com',
        runnerId: '123e4567-e89b-12d3-a456-426614174000',
        runnerSnapshotId: '123e4567-e89b-12d3-a456-426614174000',
      },
    ],
  },
)

export type RunnerSnapshotDto = Static<typeof RunnerSnapshotDtoSchema>

export const RunnerSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the runner', examples: ['runner123'] }),
    domain: Type.Optional(
      Type.String({ description: 'The domain of the runner', examples: ['runner1.example.com'] }),
    ),
    apiUrl: Type.Optional(
      Type.String({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      }),
    ),
    proxyUrl: Type.Optional(
      Type.String({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      }),
    ),
    cpu: Type.Number({ description: 'The CPU capacity of the runner', examples: [8] }),
    memory: Type.Number({
      description: 'The memory capacity of the runner in GiB',
      examples: [16],
    }),
    disk: Type.Number({ description: 'The disk capacity of the runner in GiB', examples: [100] }),
    gpu: Type.Optional(
      Type.Number({ description: 'The GPU capacity of the runner', examples: [1] }),
    ),
    gpuType: Type.Optional(Type.String({ description: 'The type of GPU' })),
    sandboxClass: Type.Optional(SandboxClassSchema),
    currentCpuUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current CPU usage percentage', examples: [45.6] }),
    ),
    currentMemoryUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current RAM usage percentage', examples: [68.2] }),
    ),
    currentDiskUsagePercentage: Type.Optional(
      Type.Number({ description: 'Current disk usage percentage', examples: [33.8] }),
    ),
    currentAllocatedCpu: Type.Optional(
      Type.Number({ description: 'Current allocated CPU', examples: [4000] }),
    ),
    currentAllocatedMemoryGiB: Type.Optional(
      Type.Number({ description: 'Current allocated memory in GiB', examples: [8000] }),
    ),
    currentAllocatedDiskGiB: Type.Optional(
      Type.Number({ description: 'Current allocated disk in GiB', examples: [50000] }),
    ),
    currentSnapshotCount: Type.Optional(
      Type.Number({ description: 'Current snapshot count', examples: [12] }),
    ),
    currentStartedSandboxes: Type.Optional(
      Type.Number({ description: 'Current number of started sandboxes', examples: [5] }),
    ),
    availabilityScore: Type.Optional(
      Type.Number({ description: 'Runner availability score', examples: [85] }),
    ),
    region: Type.String({ description: 'The region of the runner', examples: ['us'] }),
    name: Type.String({ description: 'The name of the runner', examples: ['runner1'] }),
    state: RunnerStateSchema,
    lastChecked: Type.Optional(
      Type.String({
        description: 'The last time the runner was checked',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
    unschedulable: Type.Boolean({
      description: 'Whether the runner is unschedulable',
      examples: [false],
    }),
    tags: Type.Array(Type.String(), {
      description: 'Tags associated with the runner',
      examples: [['gpu', 'us-east']],
    }),
    createdAt: Type.String({
      description: 'The creation timestamp of the runner',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    updatedAt: Type.String({
      description: 'The last update timestamp of the runner',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    version: Type.String({
      description: 'The version of the runner (deprecated in favor of apiVersion)',
      examples: ['0'],
      deprecated: true,
    }),
    apiVersion: Type.String({
      description: 'The api version of the runner',
      examples: ['0'],
      deprecated: true,
    }),
    runnerClass: RunnerClassSchema,
    appVersion: Type.Optional(
      Type.String({
        description: 'The app version of the runner',
        examples: ['v0.0.0-dev'],
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'Runner',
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
  },
)

export type Runner = Static<typeof RunnerSchema>

export const RunnerHealthMetricsSchema = Type.Object(
  {
    currentCpuLoadAverage: Type.Number({
      description: 'Current CPU load average',
      examples: [0.98],
    }),
    currentCpuUsagePercentage: Type.Number({
      description: 'Current CPU usage percentage',
      examples: [45.5],
    }),
    currentMemoryUsagePercentage: Type.Number({
      description: 'Current memory usage percentage',
      examples: [60.2],
    }),
    currentDiskUsagePercentage: Type.Number({
      description: 'Current disk usage percentage',
      examples: [35.8],
    }),
    currentAllocatedCpu: Type.Number({
      description: 'Currently allocated CPU cores',
      examples: [8],
    }),
    currentAllocatedMemoryGiB: Type.Number({
      description: 'Currently allocated memory in GiB',
      examples: [16],
    }),
    currentAllocatedDiskGiB: Type.Number({
      description: 'Currently allocated disk in GiB',
      examples: [100],
    }),
    currentSnapshotCount: Type.Number({
      description: 'Number of snapshots currently stored',
      examples: [5],
    }),
    currentStartedSandboxes: Type.Number({
      description: 'Number of started sandboxes',
      examples: [10],
    }),
    cpu: Type.Number({ description: 'Total CPU cores on the runner', examples: [8] }),
    memoryGiB: Type.Number({ description: 'Total RAM in GiB on the runner', examples: [16] }),
    diskGiB: Type.Number({ description: 'Total disk space in GiB on the runner', examples: [100] }),
    gpu: Type.Optional(
      Type.Number({ description: 'Total number of GPUs on the runner', examples: [4] }),
    ),
    gpuType: Type.Optional(
      Type.String({ description: 'GPU model name', examples: ['NVIDIA H100 80GB HBM3'] }),
    ),
  },
  { ref: 'RunnerHealthMetrics' },
)

export type RunnerHealthMetrics = Static<typeof RunnerHealthMetricsSchema>

export const RunnerServiceHealthSchema = Type.Object(
  {
    serviceName: Type.String({
      description: 'Name of the service being checked',
      examples: ['runner'],
    }),
    healthy: Type.Boolean({ description: 'Whether the service is healthy', examples: [false] }),
    errorReason: Type.Optional(
      Type.String({
        description: 'Error reason if the service is unhealthy',
        examples: ['Cannot connect to the runner'],
      }),
    ),
  },
  {
    ref: 'RunnerServiceHealth',
    examples: [
      { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
    ],
  },
)

export type RunnerServiceHealth = Static<typeof RunnerServiceHealthSchema>

export const RunnerHealthcheckSchema = Type.Object(
  {
    metrics: Type.Optional(RunnerHealthMetricsSchema),
    serviceHealth: Type.Optional(
      Type.Array(RunnerServiceHealthSchema, {
        description: 'Health status of individual services on the runner',
      }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'Runner domain', examples: ['runner-123.daytona.example.com'] }),
    ),
    proxyUrl: Type.Optional(
      Type.String({
        description: 'Runner proxy URL',
        examples: ['http://proxy.daytona.example.com:8080'],
      }),
    ),
    apiUrl: Type.Optional(
      Type.String({
        description: 'Runner API URL',
        examples: ['http://api.daytona.example.com:8080'],
      }),
    ),
    appVersion: Type.String({ description: 'Runner app version', examples: ['v0.0.0-dev'] }),
  },
  {
    ref: 'RunnerHealthcheck',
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
  },
)

export type RunnerHealthcheck = Static<typeof RunnerHealthcheckSchema>

export const ProjectDirResponseSchema = Type.Object(
  { dir: Type.Optional(Type.String()) },
  { ref: 'ProjectDirResponse', examples: [{ dir: 'dir' }] },
)

export type ProjectDirResponse = Static<typeof ProjectDirResponseSchema>

export const UserHomeDirResponseSchema = Type.Object(
  { dir: Type.Optional(Type.String()) },
  { ref: 'UserHomeDirResponse', examples: [{ dir: 'dir' }] },
)

export type UserHomeDirResponse = Static<typeof UserHomeDirResponseSchema>

export const WorkDirResponseSchema = Type.Object(
  { dir: Type.Optional(Type.String()) },
  { ref: 'WorkDirResponse', examples: [{ dir: 'dir' }] },
)

export type WorkDirResponse = Static<typeof WorkDirResponseSchema>

export const FileInfoSchema = Type.Object(
  {
    name: Type.String(),
    isDir: Type.Boolean(),
    size: Type.Number(),
    modTime: Type.String(),
    mode: Type.String(),
    permissions: Type.String(),
    owner: Type.String(),
    group: Type.String(),
  },
  {
    ref: 'FileInfo',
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
  },
)

export type FileInfo = Static<typeof FileInfoSchema>

export const DownloadFilesSchema = Type.Object(
  { paths: Type.Array(Type.String(), { description: 'List of remote file paths to download' }) },
  { ref: 'DownloadFiles', examples: [{ paths: ['paths', 'paths'] }] },
)

export type DownloadFiles = Static<typeof DownloadFilesSchema>

export const MatchSchema = Type.Object(
  { file: Type.String(), line: Type.Number(), content: Type.String() },
  { ref: 'Match', examples: [{ file: 'file', line: 0.8008281904610115, content: 'content' }] },
)

export type Match = Static<typeof MatchSchema>

export const ReplaceRequestSchema = Type.Object(
  { files: Type.Array(Type.String()), pattern: Type.String(), newValue: Type.String() },
  {
    ref: 'ReplaceRequest',
    examples: [{ newValue: 'newValue', pattern: 'pattern', files: ['files', 'files'] }],
  },
)

export type ReplaceRequest = Static<typeof ReplaceRequestSchema>

export const ReplaceResultSchema = Type.Object(
  {
    file: Type.Optional(Type.String()),
    success: Type.Optional(Type.Boolean()),
    error: Type.Optional(Type.String()),
  },
  { ref: 'ReplaceResult', examples: [{ file: 'file', success: true, error: 'error' }] },
)

export type ReplaceResult = Static<typeof ReplaceResultSchema>

export const SearchFilesResponseSchema = Type.Object(
  { files: Type.Array(Type.String()) },
  { ref: 'SearchFilesResponse', examples: [{ files: ['files', 'files'] }] },
)

export type SearchFilesResponse = Static<typeof SearchFilesResponseSchema>

export const UploadFileSchema = Type.Object(
  { file: Type.String(), path: Type.String() },
  { ref: 'UploadFile' },
)

export type UploadFile = Static<typeof UploadFileSchema>

export const GitAddRequestSchema = Type.Object(
  {
    path: Type.String(),
    files: Type.Array(Type.String(), { description: 'files to add (use . for all files)' }),
  },
  { ref: 'GitAddRequest', examples: [{ path: 'path', files: ['files', 'files'] }] },
)

export type GitAddRequest = Static<typeof GitAddRequestSchema>

export const ListBranchResponseSchema = Type.Object(
  { branches: Type.Array(Type.String()) },
  { ref: 'ListBranchResponse', examples: [{ branches: ['branches', 'branches'] }] },
)

export type ListBranchResponse = Static<typeof ListBranchResponseSchema>

export const GitBranchRequestSchema = Type.Object(
  { path: Type.String(), name: Type.String() },
  { ref: 'GitBranchRequest', examples: [{ path: 'path', name: 'name' }] },
)

export type GitBranchRequest = Static<typeof GitBranchRequestSchema>

export const GitDeleteBranchRequestSchema = Type.Object(
  { path: Type.String(), name: Type.String() },
  { ref: 'GitDeleteBranchRequest', examples: [{ path: 'path', name: 'name' }] },
)

export type GitDeleteBranchRequest = Static<typeof GitDeleteBranchRequestSchema>

export const GitCloneRequestSchema = Type.Object(
  {
    url: Type.String(),
    path: Type.String(),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String()),
    commit_id: Type.Optional(Type.String()),
  },
  {
    ref: 'GitCloneRequest',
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
  },
)

export type GitCloneRequest = Static<typeof GitCloneRequestSchema>

export const GitCommitRequestSchema = Type.Object(
  {
    path: Type.String(),
    message: Type.String(),
    author: Type.String(),
    email: Type.String(),
    allow_empty: Type.Optional(
      Type.Boolean({
        description: 'Allow creating an empty commit when no changes are staged',
        default: false,
      }),
    ),
  },
  {
    ref: 'GitCommitRequest',
    examples: [
      { path: 'path', author: 'author', message: 'message', email: 'email', allow_empty: false },
    ],
  },
)

export type GitCommitRequest = Static<typeof GitCommitRequestSchema>

export const GitCommitResponseSchema = Type.Object(
  { hash: Type.String() },
  { ref: 'GitCommitResponse', examples: [{ hash: 'hash' }] },
)

export type GitCommitResponse = Static<typeof GitCommitResponseSchema>

export const GitCommitInfoSchema = Type.Object(
  {
    hash: Type.String(),
    message: Type.String(),
    author: Type.String(),
    email: Type.String(),
    timestamp: Type.String(),
  },
  {
    ref: 'GitCommitInfo',
    examples: [
      {
        author: 'author',
        message: 'message',
        hash: 'hash',
        email: 'email',
        timestamp: 'timestamp',
      },
    ],
  },
)

export type GitCommitInfo = Static<typeof GitCommitInfoSchema>

export const GitRepoRequestSchema = Type.Object(
  {
    path: Type.String(),
    username: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
  },
  {
    ref: 'GitRepoRequest',
    examples: [{ path: 'path', password: 'password', username: 'username' }],
  },
)

export type GitRepoRequest = Static<typeof GitRepoRequestSchema>

export const GitCheckoutRequestSchema = Type.Object(
  { path: Type.String(), branch: Type.String() },
  { ref: 'GitCheckoutRequest', examples: [{ path: 'path', branch: 'branch' }] },
)

export type GitCheckoutRequest = Static<typeof GitCheckoutRequestSchema>

export const FileStatusSchema = Type.Object(
  { name: Type.String(), staging: Type.String(), worktree: Type.String(), extra: Type.String() },
  {
    ref: 'FileStatus',
    examples: [{ extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' }],
  },
)

export type FileStatus = Static<typeof FileStatusSchema>

export const GitStatusSchema = Type.Object(
  {
    currentBranch: Type.String(),
    fileStatus: Type.Array(FileStatusSchema),
    ahead: Type.Optional(Type.Number()),
    behind: Type.Optional(Type.Number()),
    branchPublished: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'GitStatus',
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
  },
)

export type GitStatus = Static<typeof GitStatusSchema>

export const ExecuteRequestSchema = Type.Object(
  {
    command: Type.String(),
    cwd: Type.Optional(Type.String({ description: 'Current working directory' })),
    timeout: Type.Optional(
      Type.Number({ description: 'Timeout in seconds, defaults to 10 seconds' }),
    ),
  },
  {
    ref: 'ExecuteRequest',
    examples: [{ cwd: 'cwd', command: 'command', timeout: 0.8008281904610115 }],
  },
)

export type ExecuteRequest = Static<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = Type.Object(
  {
    exitCode: Type.Number({ description: 'Exit code', examples: [0] }),
    result: Type.String({ description: 'Command output', examples: ['Command output here'] }),
  },
  { ref: 'ExecuteResponse', examples: [{ result: 'Command output here', exitCode: 0 }] },
)

export type ExecuteResponse = Static<typeof ExecuteResponseSchema>

export const CommandSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the command', examples: ['cmd-123'] }),
    command: Type.String({ description: 'The command that was executed', examples: ['ls -la'] }),
    exitCode: Type.Optional(
      Type.Number({ description: 'The exit code of the command', examples: [0] }),
    ),
  },
  { ref: 'Command', examples: [{ exitCode: 0, id: 'cmd-123', command: 'ls -la' }] },
)

export type Command = Static<typeof CommandSchema>

export const SessionSchema = Type.Object(
  {
    sessionId: Type.String({ description: 'The ID of the session', examples: ['session-123'] }),
    commands: Type.Union([
      Type.Array(CommandSchema, { description: 'The list of commands executed in this session' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Session',
    examples: [
      {
        sessionId: 'session-123',
        commands: [
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
        ],
      },
    ],
  },
)

export type Session = Static<typeof SessionSchema>

export const CreateSessionRequestSchema = Type.Object(
  { sessionId: Type.String({ description: 'The ID of the session', examples: ['session-123'] }) },
  { ref: 'CreateSessionRequest', examples: [{ sessionId: 'session-123' }] },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const SessionExecuteRequestSchema = Type.Object(
  {
    command: Type.String({ description: 'The command to execute', examples: ['ls -la'] }),
    runAsync: Type.Optional(
      Type.Boolean({
        description: 'Whether to execute the command asynchronously',
        examples: [false],
      }),
    ),
    async: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        examples: [false],
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'SessionExecuteRequest',
    examples: [{ async: false, command: 'ls -la', runAsync: false }],
  },
)

export type SessionExecuteRequest = Static<typeof SessionExecuteRequestSchema>

export const SessionExecuteResponseSchema = Type.Object(
  {
    cmdId: Type.Optional(
      Type.String({ description: 'The ID of the executed command', examples: ['cmd-123'] }),
    ),
    output: Type.Optional(
      Type.String({
        description: 'The output of the executed command marked with stdout and stderr prefixes',
        examples: ['total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .'],
      }),
    ),
    exitCode: Type.Optional(
      Type.Number({ description: 'The exit code of the executed command', examples: [0] }),
    ),
  },
  {
    ref: 'SessionExecuteResponse',
    examples: [
      {
        output: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
        cmdId: 'cmd-123',
        exitCode: 0,
      },
    ],
  },
)

export type SessionExecuteResponse = Static<typeof SessionExecuteResponseSchema>

export const PtySessionInfoSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the PTY session',
      examples: ['pty-session-12345'],
    }),
    cwd: Type.String({
      description:
        "Starting directory for the PTY session, defaults to the sandbox's working directory",
      examples: ['/home/user'],
    }),
    envs: Type.Object(
      {},
      {
        description: 'Environment variables for the PTY session',
        examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
      },
    ),
    cols: Type.Number({ description: 'Number of terminal columns', examples: [80] }),
    rows: Type.Number({ description: 'Number of terminal rows', examples: [24] }),
    createdAt: Type.String({
      description: 'When the PTY session was created',
      examples: ['2024-01-15T10:30:45Z'],
    }),
    active: Type.Boolean({
      description: 'Whether the PTY session is currently active',
      examples: [true],
    }),
    lazyStart: Type.Optional(
      Type.Boolean({
        description:
          'Whether the PTY session uses lazy start (only start when first client connects)',
        examples: [false],
        default: false,
      }),
    ),
  },
  {
    ref: 'PtySessionInfo',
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
  },
)

export type PtySessionInfo = Static<typeof PtySessionInfoSchema>

export const PtyListResponseSchema = Type.Object(
  { sessions: Type.Array(PtySessionInfoSchema, { description: 'List of active PTY sessions' }) },
  {
    ref: 'PtyListResponse',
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
  },
)

export type PtyListResponse = Static<typeof PtyListResponseSchema>

export const PtyCreateRequestSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the PTY session',
      examples: ['pty-session-12345'],
    }),
    cwd: Type.Optional(
      Type.String({
        description:
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        examples: ['/home/user'],
      }),
    ),
    envs: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Environment variables for the PTY session',
          examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
        },
      ),
    ),
    cols: Type.Optional(Type.Number({ description: 'Number of terminal columns', examples: [80] })),
    rows: Type.Optional(Type.Number({ description: 'Number of terminal rows', examples: [24] })),
    lazyStart: Type.Optional(
      Type.Boolean({
        description:
          'Whether to start the PTY session lazily (only start when first client connects)',
        examples: [false],
        default: false,
      }),
    ),
  },
  {
    ref: 'PtyCreateRequest',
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
  },
)

export type PtyCreateRequest = Static<typeof PtyCreateRequestSchema>

export const PtyCreateResponseSchema = Type.Object(
  {
    sessionId: Type.String({
      description: 'The unique identifier for the created PTY session',
      examples: ['pty-session-12345'],
    }),
  },
  { ref: 'PtyCreateResponse', examples: [{ sessionId: 'pty-session-12345' }] },
)

export type PtyCreateResponse = Static<typeof PtyCreateResponseSchema>

export const PtyResizeRequestSchema = Type.Object(
  {
    cols: Type.Number({ description: 'Number of terminal columns', examples: [80] }),
    rows: Type.Number({ description: 'Number of terminal rows', examples: [24] }),
  },
  { ref: 'PtyResizeRequest', examples: [{ rows: 24, cols: 80 }] },
)

export type PtyResizeRequest = Static<typeof PtyResizeRequestSchema>

export const PositionSchema = Type.Object(
  { line: Type.Number(), character: Type.Number() },
  { ref: 'Position', examples: [{ character: 6.027456183070403, line: 0.8008281904610115 }] },
)

export type Position = Static<typeof PositionSchema>

export const CompletionContextSchema = Type.Object(
  { triggerKind: Type.Number(), triggerCharacter: Type.Optional(Type.String()) },
  {
    ref: 'CompletionContext',
    examples: [{ triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 }],
  },
)

export type CompletionContext = Static<typeof CompletionContextSchema>

export const LspCompletionParamsSchema = Type.Object(
  {
    languageId: Type.String({ description: 'Language identifier' }),
    pathToProject: Type.String({ description: 'Path to the project' }),
    uri: Type.String({ description: 'Document URI' }),
    position: PositionSchema,
    context: Type.Optional(CompletionContextSchema),
  },
  {
    ref: 'LspCompletionParams',
    examples: [
      {
        pathToProject: 'pathToProject',
        languageId: 'languageId',
        context: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 },
        position: { character: 6.027456183070403, line: 0.8008281904610115 },
        uri: 'uri',
      },
    ],
  },
)

export type LspCompletionParams = Static<typeof LspCompletionParamsSchema>

export const CompletionItemSchema = Type.Object(
  {
    label: Type.String(),
    kind: Type.Optional(Type.Number()),
    detail: Type.Optional(Type.String()),
    documentation: Type.Optional(Type.Object({})),
    sortText: Type.Optional(Type.String()),
    filterText: Type.Optional(Type.String()),
    insertText: Type.Optional(Type.String()),
  },
  {
    ref: 'CompletionItem',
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
  },
)

export type CompletionItem = Static<typeof CompletionItemSchema>

export const CompletionListSchema = Type.Object(
  { isIncomplete: Type.Boolean(), items: Type.Array(CompletionItemSchema) },
  {
    ref: 'CompletionList',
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
  },
)

export type CompletionList = Static<typeof CompletionListSchema>

export const LspDocumentRequestSchema = Type.Object(
  {
    languageId: Type.String({ description: 'Language identifier' }),
    pathToProject: Type.String({ description: 'Path to the project' }),
    uri: Type.String({ description: 'Document URI' }),
  },
  {
    ref: 'LspDocumentRequest',
    examples: [{ pathToProject: 'pathToProject', languageId: 'languageId', uri: 'uri' }],
  },
)

export type LspDocumentRequest = Static<typeof LspDocumentRequestSchema>

export const RangeSchema = Type.Object(
  { start: PositionSchema, end: PositionSchema },
  {
    ref: 'Range',
    examples: [
      {
        start: { character: 6.027456183070403, line: 0.8008281904610115 },
        end: { character: 6.027456183070403, line: 0.8008281904610115 },
      },
    ],
  },
)

export type Range = Static<typeof RangeSchema>

export const LspLocationSchema = Type.Object(
  { range: RangeSchema, uri: Type.String() },
  {
    ref: 'LspLocation',
    examples: [
      {
        range: {
          start: { character: 6.027456183070403, line: 0.8008281904610115 },
          end: { character: 6.027456183070403, line: 0.8008281904610115 },
        },
        uri: 'uri',
      },
    ],
  },
)

export type LspLocation = Static<typeof LspLocationSchema>

export const LspSymbolSchema = Type.Object(
  { kind: Type.Number(), location: LspLocationSchema, name: Type.String() },
  {
    ref: 'LspSymbol',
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
  },
)

export type LspSymbol = Static<typeof LspSymbolSchema>

export const LspServerRequestSchema = Type.Object(
  {
    languageId: Type.String({ description: 'Language identifier' }),
    pathToProject: Type.String({ description: 'Path to the project' }),
  },
  {
    ref: 'LspServerRequest',
    examples: [{ pathToProject: 'pathToProject', languageId: 'languageId' }],
  },
)

export type LspServerRequest = Static<typeof LspServerRequestSchema>

export const ComputerUseStartResponseSchema = Type.Object(
  {
    message: Type.String({
      description: 'A message indicating the result of starting computer use processes',
      examples: ['Computer use processes started successfully'],
    }),
    status: Type.Object(
      {},
      {
        description: 'Status information about all VNC desktop processes after starting',
        examples: [
          {
            xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
            xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
            x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
            novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
          },
        ],
      },
    ),
  },
  {
    ref: 'ComputerUseStartResponse',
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
  },
)

export type ComputerUseStartResponse = Static<typeof ComputerUseStartResponseSchema>

export const ComputerUseStopResponseSchema = Type.Object(
  {
    message: Type.String({
      description: 'A message indicating the result of stopping computer use processes',
      examples: ['Computer use processes stopped successfully'],
    }),
    status: Type.Object(
      {},
      {
        description: 'Status information about all VNC desktop processes after stopping',
        examples: [
          {
            xvfb: { running: false, priority: 100, autoRestart: true },
            xfce4: { running: false, priority: 200, autoRestart: true },
            x11vnc: { running: false, priority: 300, autoRestart: true },
            novnc: { running: false, priority: 400, autoRestart: true },
          },
        ],
      },
    ),
  },
  {
    ref: 'ComputerUseStopResponse',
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
  },
)

export type ComputerUseStopResponse = Static<typeof ComputerUseStopResponseSchema>

export const ComputerUseStatusResponseSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('partial'),
        Type.Literal('inactive'),
        Type.Literal('error'),
      ],
      {
        description: 'Status of computer use services (active, partial, inactive, error)',
        examples: ['active'],
      },
    ),
  },
  { ref: 'ComputerUseStatusResponse', examples: [{ status: 'active' }] },
)

export type ComputerUseStatusResponse = Static<typeof ComputerUseStatusResponseSchema>

export const ProcessStatusResponseSchema = Type.Object(
  {
    processName: Type.String({
      description: 'The name of the VNC process being checked',
      examples: ['xfce4'],
    }),
    running: Type.Boolean({
      description: 'Whether the specified VNC process is currently running',
      examples: [true],
    }),
  },
  { ref: 'ProcessStatusResponse', examples: [{ running: true, processName: 'xfce4' }] },
)

export type ProcessStatusResponse = Static<typeof ProcessStatusResponseSchema>

export const ProcessRestartResponseSchema = Type.Object(
  {
    message: Type.String({
      description: 'A message indicating the result of restarting the process',
      examples: ['Process xfce4 restarted successfully'],
    }),
    processName: Type.String({
      description: 'The name of the VNC process that was restarted',
      examples: ['xfce4'],
    }),
  },
  {
    ref: 'ProcessRestartResponse',
    examples: [{ processName: 'xfce4', message: 'Process xfce4 restarted successfully' }],
  },
)

export type ProcessRestartResponse = Static<typeof ProcessRestartResponseSchema>

export const ProcessLogsResponseSchema = Type.Object(
  {
    processName: Type.String({
      description: 'The name of the VNC process whose logs were retrieved',
      examples: ['novnc'],
    }),
    logs: Type.String({
      description: 'The log output from the specified VNC process',
      examples: ['2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080'],
    }),
  },
  {
    ref: 'ProcessLogsResponse',
    examples: [
      {
        processName: 'novnc',
        logs: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080',
      },
    ],
  },
)

export type ProcessLogsResponse = Static<typeof ProcessLogsResponseSchema>

export const ProcessErrorsResponseSchema = Type.Object(
  {
    processName: Type.String({
      description: 'The name of the VNC process whose error logs were retrieved',
      examples: ['x11vnc'],
    }),
    errors: Type.String({
      description: 'The error log output from the specified VNC process',
      examples: ['2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901'],
    }),
  },
  {
    ref: 'ProcessErrorsResponse',
    examples: [
      { processName: 'x11vnc', errors: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901' },
    ],
  },
)

export type ProcessErrorsResponse = Static<typeof ProcessErrorsResponseSchema>

export const MousePositionSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The X coordinate of the mouse cursor position',
      examples: [100],
    }),
    y: Type.Number({
      description: 'The Y coordinate of the mouse cursor position',
      examples: [200],
    }),
  },
  { ref: 'MousePosition', examples: [{ x: 100, y: 200 }] },
)

export type MousePosition = Static<typeof MousePositionSchema>

export const MouseMoveRequestSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The target X coordinate to move the mouse cursor to',
      examples: [150],
    }),
    y: Type.Number({
      description: 'The target Y coordinate to move the mouse cursor to',
      examples: [250],
    }),
  },
  { ref: 'MouseMoveRequest', examples: [{ x: 150, y: 250 }] },
)

export type MouseMoveRequest = Static<typeof MouseMoveRequestSchema>

export const MouseMoveResponseSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The actual X coordinate where the mouse cursor ended up',
      examples: [150],
    }),
    y: Type.Number({
      description: 'The actual Y coordinate where the mouse cursor ended up',
      examples: [250],
    }),
  },
  { ref: 'MouseMoveResponse', examples: [{ x: 150, y: 250 }] },
)

export type MouseMoveResponse = Static<typeof MouseMoveResponseSchema>

export const MouseClickRequestSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The X coordinate where to perform the mouse click',
      examples: [100],
    }),
    y: Type.Number({
      description: 'The Y coordinate where to perform the mouse click',
      examples: [200],
    }),
    button: Type.Optional(
      Type.String({
        description: 'The mouse button to click (left, right, middle). Defaults to left',
        examples: ['left'],
      }),
    ),
    double: Type.Optional(
      Type.Boolean({
        description: 'Whether to perform a double-click instead of a single click',
        examples: [false],
      }),
    ),
  },
  { ref: 'MouseClickRequest', examples: [{ button: 'left', double: false, x: 100, y: 200 }] },
)

export type MouseClickRequest = Static<typeof MouseClickRequestSchema>

export const MouseClickResponseSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The actual X coordinate where the click occurred',
      examples: [100],
    }),
    y: Type.Number({
      description: 'The actual Y coordinate where the click occurred',
      examples: [200],
    }),
  },
  { ref: 'MouseClickResponse', examples: [{ x: 100, y: 200 }] },
)

export type MouseClickResponse = Static<typeof MouseClickResponseSchema>

export const MouseDragRequestSchema = Type.Object(
  {
    startX: Type.Number({
      description: 'The starting X coordinate for the drag operation',
      examples: [100],
    }),
    startY: Type.Number({
      description: 'The starting Y coordinate for the drag operation',
      examples: [200],
    }),
    endX: Type.Number({
      description: 'The ending X coordinate for the drag operation',
      examples: [300],
    }),
    endY: Type.Number({
      description: 'The ending Y coordinate for the drag operation',
      examples: [400],
    }),
    button: Type.Optional(
      Type.String({
        description: 'The mouse button to use for dragging (left, right, middle). Defaults to left',
        examples: ['left'],
      }),
    ),
  },
  {
    ref: 'MouseDragRequest',
    examples: [{ button: 'left', endY: 400, endX: 300, startY: 200, startX: 100 }],
  },
)

export type MouseDragRequest = Static<typeof MouseDragRequestSchema>

export const MouseDragResponseSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The actual X coordinate where the drag ended',
      examples: [300],
    }),
    y: Type.Number({
      description: 'The actual Y coordinate where the drag ended',
      examples: [400],
    }),
  },
  { ref: 'MouseDragResponse', examples: [{ x: 300, y: 400 }] },
)

export type MouseDragResponse = Static<typeof MouseDragResponseSchema>

export const MouseScrollRequestSchema = Type.Object(
  {
    x: Type.Number({
      description: 'The X coordinate where to perform the scroll operation',
      examples: [100],
    }),
    y: Type.Number({
      description: 'The Y coordinate where to perform the scroll operation',
      examples: [200],
    }),
    direction: Type.String({ description: 'The scroll direction (up, down)', examples: ['down'] }),
    amount: Type.Optional(
      Type.Number({
        description: 'The number of scroll units to scroll. Defaults to 1',
        examples: [3],
      }),
    ),
  },
  { ref: 'MouseScrollRequest', examples: [{ amount: 3, x: 100, y: 200, direction: 'down' }] },
)

export type MouseScrollRequest = Static<typeof MouseScrollRequestSchema>

export const MouseScrollResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Whether the mouse scroll operation was successful',
      examples: [true],
    }),
  },
  { ref: 'MouseScrollResponse', examples: [{ success: true }] },
)

export type MouseScrollResponse = Static<typeof MouseScrollResponseSchema>

export const KeyboardTypeRequestSchema = Type.Object(
  {
    text: Type.String({
      description: 'The text to type using the keyboard',
      examples: ['Hello, World!'],
    }),
    delay: Type.Optional(
      Type.Number({
        description: 'Delay in milliseconds between keystrokes. Defaults to 0',
        examples: [100],
      }),
    ),
  },
  { ref: 'KeyboardTypeRequest', examples: [{ delay: 100, text: 'Hello, World!' }] },
)

export type KeyboardTypeRequest = Static<typeof KeyboardTypeRequestSchema>

export const KeyboardPressRequestSchema = Type.Object(
  {
    key: Type.String({
      description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
      examples: ['enter'],
    }),
    modifiers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
        examples: [['ctrl', 'shift']],
      }),
    ),
  },
  { ref: 'KeyboardPressRequest', examples: [{ modifiers: ['ctrl', 'shift'], key: 'enter' }] },
)

export type KeyboardPressRequest = Static<typeof KeyboardPressRequestSchema>

export const KeyboardHotkeyRequestSchema = Type.Object(
  {
    keys: Type.String({
      description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
      examples: ['ctrl+c'],
    }),
  },
  { ref: 'KeyboardHotkeyRequest', examples: [{ keys: 'ctrl+c' }] },
)

export type KeyboardHotkeyRequest = Static<typeof KeyboardHotkeyRequestSchema>

export const ScreenshotResponseSchema = Type.Object(
  {
    screenshot: Type.String({
      description: 'Base64 encoded screenshot image data',
      examples: [
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      ],
    }),
    cursorPosition: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The current cursor position when the screenshot was taken',
          examples: [{ x: 500, y: 300 }],
        },
      ),
    ),
    sizeBytes: Type.Optional(
      Type.Number({ description: 'The size of the screenshot data in bytes', examples: [24576] }),
    ),
  },
  {
    ref: 'ScreenshotResponse',
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  },
)

export type ScreenshotResponse = Static<typeof ScreenshotResponseSchema>

export const RegionScreenshotResponseSchema = Type.Object(
  {
    screenshot: Type.String({
      description: 'Base64 encoded screenshot image data of the specified region',
      examples: [
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      ],
    }),
    cursorPosition: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The current cursor position when the region screenshot was taken',
          examples: [{ x: 500, y: 300 }],
        },
      ),
    ),
    sizeBytes: Type.Optional(
      Type.Number({ description: 'The size of the screenshot data in bytes', examples: [24576] }),
    ),
  },
  {
    ref: 'RegionScreenshotResponse',
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  },
)

export type RegionScreenshotResponse = Static<typeof RegionScreenshotResponseSchema>

export const CompressedScreenshotResponseSchema = Type.Object(
  {
    screenshot: Type.String({
      description: 'Base64 encoded compressed screenshot image data',
      examples: [
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      ],
    }),
    cursorPosition: Type.Optional(
      Type.Object(
        {},
        {
          description: 'The current cursor position when the compressed screenshot was taken',
          examples: [{ x: 250, y: 150 }],
        },
      ),
    ),
    sizeBytes: Type.Optional(
      Type.Number({
        description: 'The size of the compressed screenshot data in bytes',
        examples: [12288],
      }),
    ),
  },
  {
    ref: 'CompressedScreenshotResponse',
    examples: [
      {
        cursorPosition: { x: 250, y: 150 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 12288,
      },
    ],
  },
)

export type CompressedScreenshotResponse = Static<typeof CompressedScreenshotResponseSchema>

export const DisplayInfoResponseSchema = Type.Object(
  {
    displays: Type.Array(Type.Object({}), {
      description: 'Array of display information for all connected displays',
      examples: [[{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }]],
    }),
  },
  {
    ref: 'DisplayInfoResponse',
    examples: [{ displays: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }] }],
  },
)

export type DisplayInfoResponse = Static<typeof DisplayInfoResponseSchema>

export const WindowsResponseSchema = Type.Object(
  {
    windows: Type.Array(Type.Object({}), {
      description: 'Array of window information for all visible windows',
      examples: [[{ id: 12345, title: 'Terminal' }]],
    }),
    count: Type.Number({ description: 'The total number of windows found', examples: [5] }),
  },
  { ref: 'WindowsResponse', examples: [{ count: 5, windows: [{ id: 12345, title: 'Terminal' }] }] },
)

export type WindowsResponse = Static<typeof WindowsResponseSchema>

export const CreateSnapshotSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the snapshot',
      examples: ['ubuntu-4vcpu-8ram-100gb'],
    }),
    imageName: Type.Optional(
      Type.String({ description: 'The image name of the snapshot', examples: ['ubuntu:22.04'] }),
    ),
    entrypoint: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The entrypoint command for the snapshot',
        examples: ['sleep infinity'],
      }),
    ),
    cpu: Type.Optional(
      Type.Integer({ description: 'CPU cores allocated to the resulting sandbox', examples: [1] }),
    ),
    gpu: Type.Optional(
      Type.Integer({ description: 'GPU units allocated to the resulting sandbox', examples: [0] }),
    ),
    gpuType: Type.Optional(
      Type.Array(GpuTypeSchema, {
        description: 'Preferred GPU type for the resulting sandbox.',
        examples: [['H100']],
      }),
    ),
    memory: Type.Optional(
      Type.Integer({
        description: 'Memory allocated to the resulting sandbox in GB',
        examples: [1],
      }),
    ),
    disk: Type.Optional(
      Type.Integer({ description: 'Disk space allocated to the sandbox in GB', examples: [3] }),
    ),
    buildInfo: Type.Optional(CreateBuildInfoSchema),
    regionId: Type.Optional(
      Type.String({
        description:
          'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
      }),
    ),
    sandboxClass: Type.Optional(SandboxClassSchema),
  },
  {
    ref: 'CreateSnapshot',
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
  },
)

export type CreateSnapshot = Static<typeof CreateSnapshotSchema>

export const SnapshotStateSchema = Type.Union(
  [
    Type.Literal('building'),
    Type.Literal('pending'),
    Type.Literal('pulling'),
    Type.Literal('active'),
    Type.Literal('inactive'),
    Type.Literal('error'),
    Type.Literal('build_failed'),
    Type.Literal('removing'),
  ],
  { ref: 'SnapshotState' },
)

export type SnapshotState = Static<typeof SnapshotStateSchema>

export const SnapshotDtoSchema = Type.Object(
  {
    id: Type.String(),
    organizationId: Type.Optional(Type.String()),
    general: Type.Boolean(),
    name: Type.String(),
    imageName: Type.Optional(Type.String()),
    state: SnapshotStateSchema,
    size: Type.Union([Type.Number(), Type.Null()]),
    entrypoint: Type.Union([Type.Array(Type.String()), Type.Null()]),
    cpu: Type.Number(),
    gpu: Type.Number(),
    gpuType: Type.Optional(GpuTypeSchema),
    mem: Type.Number(),
    disk: Type.Number(),
    errorReason: Type.Union([Type.String(), Type.Null()]),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
    lastUsedAt: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    buildInfo: Type.Optional(BuildInfoSchema),
    regionIds: Type.Optional(
      Type.Array(Type.String(), { description: 'IDs of regions where the snapshot is available' }),
    ),
    initialRunnerId: Type.Optional(
      Type.String({
        description: 'The initial runner ID of the snapshot',
        examples: ['runner123'],
      }),
    ),
    ref: Type.Optional(
      Type.String({
        description: 'The snapshot reference',
        examples: ['daytonaio/sandbox:latest'],
      }),
    ),
    sandboxClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('linux-vm'),
          Type.Literal('container'),
          Type.Literal('android'),
          Type.Literal('windows'),
        ],
        { description: 'The sandbox class of the snapshot', examples: ['linux-vm'] },
      ),
    ),
  },
  {
    ref: 'SnapshotDto',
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
  },
)

export type SnapshotDto = Static<typeof SnapshotDtoSchema>

export const PaginatedSnapshotsSchema = Type.Object(
  {
    items: Type.Array(SnapshotDtoSchema),
    total: Type.Number(),
    page: Type.Number(),
    totalPages: Type.Number(),
  },
  {
    ref: 'PaginatedSnapshots',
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
  },
)

export type PaginatedSnapshots = Static<typeof PaginatedSnapshotsSchema>

export const VolumeStateSchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('ready'),
    Type.Literal('pending_create'),
    Type.Literal('pending_delete'),
    Type.Literal('deleting'),
    Type.Literal('deleted'),
    Type.Literal('error'),
  ],
  { ref: 'VolumeState', description: 'Volume state' },
)

export type VolumeState = Static<typeof VolumeStateSchema>

export const VolumeDtoSchema = Type.Object(
  {
    id: Type.String({ description: 'Volume ID', examples: ['vol-12345678'] }),
    name: Type.String({ description: 'Volume name', examples: ['my-volume'] }),
    organizationId: Type.String({
      description: 'Organization ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    state: VolumeStateSchema,
    createdAt: Type.String({
      description: 'Creation timestamp',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
    updatedAt: Type.String({
      description: 'Last update timestamp',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
    lastUsedAt: Type.Optional(
      Type.Union([
        Type.String({ description: 'Last used timestamp', examples: ['2023-01-01T00:00:00.000Z'] }),
        Type.Null(),
      ]),
    ),
    errorReason: Type.Union([
      Type.String({
        description: 'The error reason of the volume',
        examples: ['Error processing volume'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'VolumeDto',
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
  },
)

export type VolumeDto = Static<typeof VolumeDtoSchema>

export const CreateVolumeSchema = Type.Object(
  { name: Type.String() },
  { ref: 'CreateVolume', examples: [{ name: 'name' }] },
)

export type CreateVolume = Static<typeof CreateVolumeSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const JobTypeSchema = Type.Union(
  [
    Type.Literal('CREATE_SANDBOX'),
    Type.Literal('START_SANDBOX'),
    Type.Literal('STOP_SANDBOX'),
    Type.Literal('DESTROY_SANDBOX'),
    Type.Literal('RESIZE_SANDBOX'),
    Type.Literal('CREATE_BACKUP'),
    Type.Literal('BUILD_SNAPSHOT'),
    Type.Literal('PULL_SNAPSHOT'),
    Type.Literal('RECOVER_SANDBOX'),
    Type.Literal('INSPECT_SNAPSHOT_IN_REGISTRY'),
    Type.Literal('REMOVE_SNAPSHOT'),
    Type.Literal('UPDATE_SANDBOX_NETWORK_SETTINGS'),
    Type.Literal('SNAPSHOT_SANDBOX'),
    Type.Literal('FORK_SANDBOX'),
    Type.Literal('PAUSE_SANDBOX'),
  ],
  { ref: 'JobType', description: 'The type of the job' },
)

export type JobType = Static<typeof JobTypeSchema>

export const JobSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the job', examples: ['job123'] }),
    type: JobTypeSchema,
    status: JobStatusSchema,
    resourceType: Type.Union(
      [Type.Literal('SANDBOX'), Type.Literal('SNAPSHOT'), Type.Literal('BACKUP')],
      { description: 'The type of resource this job operates on', examples: ['SANDBOX'] },
    ),
    resourceId: Type.String({
      description: 'The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)',
      examples: ['sandbox123'],
    }),
    payload: Type.Optional(
      Type.String({ description: 'Job-specific JSON-encoded payload data (operational metadata)' }),
    ),
    traceContext: Type.Optional(
      Type.Any({
        description:
          'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
        examples: [{ traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' }],
      }),
    ),
    errorMessage: Type.Optional(
      Type.String({
        description: 'Error message if the job failed',
        examples: ['Failed to create sandbox'],
      }),
    ),
    createdAt: Type.String({
      description: 'The creation timestamp of the job',
      examples: ['2024-10-01T12:00:00Z'],
    }),
    updatedAt: Type.Optional(
      Type.String({
        description: 'The last update timestamp of the job',
        examples: ['2024-10-01T12:00:00Z'],
      }),
    ),
  },
  {
    ref: 'Job',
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
  },
)

export type Job = Static<typeof JobSchema>

export const PaginatedJobsSchema = Type.Object(
  {
    items: Type.Array(JobSchema),
    total: Type.Number(),
    page: Type.Number(),
    totalPages: Type.Number(),
  },
  {
    ref: 'PaginatedJobs',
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
  },
)

export type PaginatedJobs = Static<typeof PaginatedJobsSchema>

export const PollJobsResponseSchema = Type.Object(
  { jobs: Type.Array(JobSchema, { description: 'List of jobs' }) },
  {
    ref: 'PollJobsResponse',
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
  },
)

export type PollJobsResponse = Static<typeof PollJobsResponseSchema>

export const UpdateJobStatusSchema = Type.Object(
  {
    status: JobStatusSchema,
    errorMessage: Type.Optional(
      Type.String({
        description: 'Error message if the job failed',
        examples: ['Failed to create sandbox'],
      }),
    ),
    resultMetadata: Type.Optional(Type.String({ description: 'Result metadata for the job' })),
  },
  {
    ref: 'UpdateJobStatus',
    examples: [
      {
        resultMetadata: 'resultMetadata',
        errorMessage: 'Failed to create sandbox',
        status: 'IN_PROGRESS',
      },
    ],
  },
)

export type UpdateJobStatus = Static<typeof UpdateJobStatusSchema>

export const CreateDockerRegistrySchema = Type.Object(
  {
    name: Type.String({ description: 'Registry name' }),
    url: Type.String({ description: 'Registry URL' }),
    username: Type.String({ description: 'Registry username' }),
    password: Type.String({ description: 'Registry password' }),
    project: Type.Optional(Type.String({ description: 'Registry project' })),
  },
  {
    ref: 'CreateDockerRegistry',
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  },
)

export type CreateDockerRegistry = Static<typeof CreateDockerRegistrySchema>

export const DockerRegistrySchema = Type.Object(
  {
    id: Type.String({
      description: 'Registry ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    name: Type.String({ description: 'Registry name', examples: ['My Docker Hub'] }),
    url: Type.String({
      description: 'Registry URL',
      examples: ['https://registry.hub.docker.com'],
    }),
    username: Type.String({ description: 'Registry username', examples: ['username'] }),
    project: Type.String({ description: 'Registry project', examples: ['my-project'] }),
    registryType: Type.Union(
      [
        Type.Literal('internal'),
        Type.Literal('organization'),
        Type.Literal('transient'),
        Type.Literal('backup'),
      ],
      { description: 'Registry type', examples: ['internal'] },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Creation timestamp',
      examples: ['2024-01-31T12:00:00Z'],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Last update timestamp',
      examples: ['2024-01-31T12:00:00Z'],
    }),
  },
  {
    ref: 'DockerRegistry',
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
  },
)

export type DockerRegistry = Static<typeof DockerRegistrySchema>

export const RegistryPushAccessDtoSchema = Type.Object(
  {
    username: Type.String({
      description: 'Temporary username for registry authentication',
      examples: ['temp-user-123'],
    }),
    secret: Type.String({
      description: 'Temporary secret for registry authentication',
      examples: ['eyJhbGciOiJIUzI1NiIs...'],
    }),
    registryUrl: Type.String({ description: 'Registry URL', examples: ['registry.example.com'] }),
    registryId: Type.String({
      description: 'Registry ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    project: Type.String({ description: 'Registry project ID', examples: ['library'] }),
    expiresAt: Type.String({
      description: 'Token expiration time in ISO format',
      examples: ['2023-12-31T23:59:59Z'],
    }),
  },
  {
    ref: 'RegistryPushAccessDto',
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
  },
)

export type RegistryPushAccessDto = Static<typeof RegistryPushAccessDtoSchema>

export const UpdateDockerRegistrySchema = Type.Object(
  {
    name: Type.String({ description: 'Registry name' }),
    url: Type.String({ description: 'Registry URL' }),
    username: Type.String({ description: 'Registry username' }),
    password: Type.Optional(Type.String({ description: 'Registry password' })),
    project: Type.Optional(Type.String({ description: 'Registry project' })),
  },
  {
    ref: 'UpdateDockerRegistry',
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  },
)

export type UpdateDockerRegistry = Static<typeof UpdateDockerRegistrySchema>

export const AdminCreateRunnerSchema = Type.Object(
  {
    regionId: Type.String(),
    name: Type.String(),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Tags to associate with the runner',
        examples: [['gpu', 'us-east']],
      }),
    ),
    apiKey: Type.String(),
    apiVersion: Type.String({
      pattern: '^(0|2)$',
      description: 'The api version of the runner to create',
      examples: ['2'],
    }),
    domain: Type.Optional(
      Type.String({ description: 'The domain of the runner', examples: ['runner1.example.com'] }),
    ),
    apiUrl: Type.Optional(
      Type.String({
        description: 'The API URL of the runner',
        examples: ['https://api.runner1.example.com'],
      }),
    ),
    proxyUrl: Type.Optional(
      Type.String({
        description: 'The proxy URL of the runner',
        examples: ['https://proxy.runner1.example.com'],
      }),
    ),
    cpu: Type.Optional(
      Type.Number({ description: 'The CPU capacity of the runner', examples: [8] }),
    ),
    memoryGiB: Type.Optional(
      Type.Number({ description: 'The memory capacity of the runner in GiB', examples: [16] }),
    ),
    diskGiB: Type.Optional(
      Type.Number({ description: 'The disk capacity of the runner in GiB', examples: [100] }),
    ),
  },
  {
    ref: 'AdminCreateRunner',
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
  },
)

export type AdminCreateRunner = Static<typeof AdminCreateRunnerSchema>

export const CreateOrganizationQuotaSchema = Type.Object(
  {
    totalCpuQuota: Type.Optional(Type.Number()),
    totalMemoryQuota: Type.Optional(Type.Number()),
    totalDiskQuota: Type.Optional(Type.Number()),
    maxCpuPerSandbox: Type.Optional(Type.Number()),
    maxMemoryPerSandbox: Type.Optional(Type.Number()),
    maxDiskPerSandbox: Type.Optional(Type.Number()),
    snapshotQuota: Type.Optional(Type.Number()),
    maxSnapshotSize: Type.Optional(Type.Number()),
    volumeQuota: Type.Optional(Type.Number()),
  },
  {
    ref: 'CreateOrganizationQuota',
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
  },
)

export type CreateOrganizationQuota = Static<typeof CreateOrganizationQuotaSchema>

export const CreateUserSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    email: Type.Optional(Type.String()),
    personalOrganizationQuota: Type.Optional(CreateOrganizationQuotaSchema),
    personalOrganizationDefaultRegionId: Type.Optional(Type.String()),
    role: Type.Optional(Type.Union([Type.Literal('admin'), Type.Literal('user')])),
    emailVerified: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'CreateUser',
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
  },
)

export type CreateUser = Static<typeof CreateUserSchema>

export const WebhookEventSchema = Type.Union(
  [
    Type.Literal('sandbox.created'),
    Type.Literal('sandbox.state.updated'),
    Type.Literal('snapshot.created'),
    Type.Literal('snapshot.state.updated'),
    Type.Literal('snapshot.removed'),
    Type.Literal('volume.created'),
    Type.Literal('volume.state.updated'),
  ],
  { ref: 'WebhookEvent', description: 'The type of event being sent' },
)

export type WebhookEvent = Static<typeof WebhookEventSchema>

export const SendWebhookDtoSchema = Type.Object(
  {
    eventType: WebhookEventSchema,
    payload: Type.Object(
      {},
      {
        description: 'The payload data to send',
        examples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
      },
    ),
    eventId: Type.Optional(
      Type.String({
        description: 'Optional event ID for idempotency',
        examples: ['evt_1234567890abcdef'],
      }),
    ),
  },
  {
    ref: 'SendWebhookDto',
    examples: [
      {
        eventId: 'evt_1234567890abcdef',
        payload: { id: 'sandbox-123', name: 'My Sandbox' },
        eventType: 'sandbox.created',
      },
    ],
  },
)

export type SendWebhookDto = Static<typeof SendWebhookDtoSchema>

export const SetSnapshotGeneralStatusDtoSchema = Type.Object(
  { general: Type.Boolean({ description: 'Whether the snapshot is general', examples: [true] }) },
  { ref: 'SetSnapshotGeneralStatusDto', examples: [{ general: true }] },
)

export type SetSnapshotGeneralStatusDto = Static<typeof SetSnapshotGeneralStatusDtoSchema>

export const AuditLogSchema = Type.Object(
  {
    id: Type.String(),
    actorId: Type.String(),
    actorEmail: Type.String(),
    actorApiKeyPrefix: Type.Optional(Type.String()),
    actorApiKeySuffix: Type.Optional(Type.String()),
    organizationId: Type.Optional(Type.String()),
    action: Type.String(),
    targetType: Type.Optional(Type.String()),
    targetId: Type.Optional(Type.String()),
    statusCode: Type.Optional(Type.Number()),
    errorMessage: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    metadata: Type.Optional(Type.Any()),
    createdAt: Type.String({ format: 'date-time' }),
  },
  {
    ref: 'AuditLog',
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
  },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const PaginatedAuditLogsSchema = Type.Object(
  {
    items: Type.Array(AuditLogSchema),
    total: Type.Number(),
    page: Type.Number(),
    totalPages: Type.Number(),
    nextToken: Type.Optional(
      Type.String({ description: 'Token for next page in cursor-based pagination' }),
    ),
  },
  {
    ref: 'PaginatedAuditLogs',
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
  },
)

export type PaginatedAuditLogs = Static<typeof PaginatedAuditLogsSchema>

export const CreateOrganizationRegionQuotaSchema = Type.Object(
  {
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: Type.Number(),
    totalMemoryQuota: Type.Number(),
    totalDiskQuota: Type.Number(),
    totalGpuQuota: Type.Number(),
    allowedGpuTypes: Type.Optional(Type.Union([Type.Array(GpuTypeSchema), Type.Null()])),
    maxCpuPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxMemoryPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerNonEphemeralSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxCpuPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxMemoryPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxDiskPerGpuSandbox: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  {
    ref: 'CreateOrganizationRegionQuota',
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
  },
)

export type CreateOrganizationRegionQuota = Static<typeof CreateOrganizationRegionQuotaSchema>

export const WebhookAppPortalAccessSchema = Type.Object(
  {
    token: Type.String({
      description: 'The authentication token for the Svix consumer app portal',
      examples: ['appsk_...'],
    }),
    url: Type.String({
      description: 'The URL to the webhook app portal',
      examples: ['https://app.svix.com/app_1234567890'],
    }),
  },
  {
    ref: 'WebhookAppPortalAccess',
    examples: [{ url: 'https://app.svix.com/app_1234567890', token: 'appsk_...' }],
  },
)

export type WebhookAppPortalAccess = Static<typeof WebhookAppPortalAccessSchema>

export const WebhookInitializationStatusSchema = Type.Object(
  {
    organizationId: Type.String({
      description: 'Organization ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    svixApplicationId: Type.Union([
      Type.String({ description: 'The ID of the Svix application', examples: ['app_1234567890'] }),
      Type.Null(),
    ]),
    lastError: Type.Union([
      Type.String({
        description: 'The error reason for the last initialization attempt',
        examples: ['Failed to create Svix application'],
      }),
      Type.Null(),
    ]),
    retryCount: Type.Number({
      description: 'The number of times the initialization has been attempted',
      examples: [3],
    }),
    createdAt: Type.String({
      description: 'When the webhook initialization was created',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
    updatedAt: Type.String({
      description: 'When the webhook initialization was last updated',
      examples: ['2023-01-01T00:00:00.000Z'],
    }),
  },
  {
    ref: 'WebhookInitializationStatus',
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
  },
)

export type WebhookInitializationStatus = Static<typeof WebhookInitializationStatusSchema>

export const StorageAccessDtoSchema = Type.Object(
  {
    accessKey: Type.String({
      description: 'Access key for storage authentication',
      examples: ['temp-user-123'],
    }),
    secret: Type.String({
      description: 'Secret key for storage authentication',
      examples: ['abchbGciOiJIUzI1NiIs...'],
    }),
    sessionToken: Type.String({
      description: 'Session token for storage authentication',
      examples: ['eyJhbGciOiJIUzI1NiIs...'],
    }),
    storageUrl: Type.String({ description: 'Storage URL', examples: ['storage.example.com'] }),
    organizationId: Type.String({
      description: 'Organization ID',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    bucket: Type.String({ description: 'S3 bucket name', examples: ['daytona'] }),
  },
  {
    ref: 'StorageAccessDto',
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
  },
)

export type StorageAccessDto = Static<typeof StorageAccessDtoSchema>

export const LogEntrySchema = Type.Object(
  {
    timestamp: Type.String({ description: 'Timestamp of the log entry' }),
    body: Type.String({ description: 'Log message body' }),
    severityText: Type.String({ description: 'Severity level text (e.g., INFO, WARN, ERROR)' }),
    severityNumber: Type.Optional(Type.Number({ description: 'Severity level number' })),
    serviceName: Type.String({ description: 'Service name that generated the log' }),
    resourceAttributes: Type.Record(Type.String(), Type.String(), {
      description: 'Resource attributes from OTEL',
    }),
    logAttributes: Type.Record(Type.String(), Type.String(), {
      description: 'Log-specific attributes',
    }),
    traceId: Type.Optional(Type.String({ description: 'Associated trace ID if available' })),
    spanId: Type.Optional(Type.String({ description: 'Associated span ID if available' })),
  },
  {
    ref: 'LogEntry',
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
  },
)

export type LogEntry = Static<typeof LogEntrySchema>

export const PaginatedLogsSchema = Type.Object(
  {
    items: Type.Array(LogEntrySchema, { description: 'List of log entries' }),
    total: Type.Number({ description: 'Total number of log entries matching the query' }),
    page: Type.Number({ description: 'Current page number' }),
    totalPages: Type.Number({ description: 'Total number of pages' }),
  },
  {
    ref: 'PaginatedLogs',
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
  },
)

export type PaginatedLogs = Static<typeof PaginatedLogsSchema>

export const TraceSummarySchema = Type.Object(
  {
    traceId: Type.String({ description: 'Unique trace identifier' }),
    rootSpanName: Type.String({ description: 'Name of the root span' }),
    startTime: Type.String({ description: 'Trace start time' }),
    endTime: Type.String({ description: 'Trace end time' }),
    durationMs: Type.Number({ description: 'Total duration in milliseconds' }),
    spanCount: Type.Number({ description: 'Number of spans in this trace' }),
    statusCode: Type.Optional(Type.String({ description: 'Status code of the trace' })),
  },
  {
    ref: 'TraceSummary',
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
  },
)

export type TraceSummary = Static<typeof TraceSummarySchema>

export const PaginatedTracesSchema = Type.Object(
  {
    items: Type.Array(TraceSummarySchema, { description: 'List of trace summaries' }),
    total: Type.Number({ description: 'Total number of traces matching the query' }),
    page: Type.Number({ description: 'Current page number' }),
    totalPages: Type.Number({ description: 'Total number of pages' }),
  },
  {
    ref: 'PaginatedTraces',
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
  },
)

export type PaginatedTraces = Static<typeof PaginatedTracesSchema>

export const TraceSpanSchema = Type.Object(
  {
    traceId: Type.String({ description: 'Trace identifier' }),
    spanId: Type.String({ description: 'Span identifier' }),
    parentSpanId: Type.Optional(Type.String({ description: 'Parent span identifier' })),
    spanName: Type.String({ description: 'Span name' }),
    timestamp: Type.String({ description: 'Span start timestamp' }),
    durationNs: Type.Number({ description: 'Span duration in nanoseconds' }),
    spanAttributes: Type.Record(Type.String(), Type.String(), { description: 'Span attributes' }),
    statusCode: Type.Optional(Type.String({ description: 'Status code of the span' })),
    statusMessage: Type.Optional(Type.String({ description: 'Status message' })),
  },
  {
    ref: 'TraceSpan',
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
  },
)

export type TraceSpan = Static<typeof TraceSpanSchema>

export const MetricDataPointSchema = Type.Object(
  {
    timestamp: Type.String({ description: 'Timestamp of the data point' }),
    value: Type.Number({ description: 'Value at this timestamp' }),
  },
  { ref: 'MetricDataPoint', examples: [{ value: 0.8008281904610115, timestamp: 'timestamp' }] },
)

export type MetricDataPoint = Static<typeof MetricDataPointSchema>

export const MetricSeriesSchema = Type.Object(
  {
    metricName: Type.String({ description: 'Name of the metric' }),
    dataPoints: Type.Array(MetricDataPointSchema, { description: 'Data points for this metric' }),
  },
  {
    ref: 'MetricSeries',
    examples: [
      {
        metricName: 'metricName',
        dataPoints: [
          { value: 0.8008281904610115, timestamp: 'timestamp' },
          { value: 0.8008281904610115, timestamp: 'timestamp' },
        ],
      },
    ],
  },
)

export type MetricSeries = Static<typeof MetricSeriesSchema>

export const MetricsResponseSchema = Type.Object(
  { series: Type.Array(MetricSeriesSchema, { description: 'List of metric series' }) },
  {
    ref: 'MetricsResponse',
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
  },
)

export type MetricsResponse = Static<typeof MetricsResponseSchema>

export const UploadFileDeprecatedRequestSchema = Type.Object(
  { file: Type.Optional(Type.String()) },
  { ref: 'uploadFile_deprecated_request' },
)

export type UploadFileDeprecatedRequest = Static<typeof UploadFileDeprecatedRequestSchema>

export const AdminGetWebhookStatus200ResponseSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'adminGetWebhookStatus_200_response', examples: [{ enabled: true }] },
)

export type AdminGetWebhookStatus200Response = Static<typeof AdminGetWebhookStatus200ResponseSchema>

export const HealthControllerCheck200ResponseInfoValueSchema = Type.Object(
  { status: Type.String() },
  { ref: 'HealthController_check_200_response_info_value' },
)

export type HealthControllerCheck200ResponseInfoValue = Static<
  typeof HealthControllerCheck200ResponseInfoValueSchema
>

export const HealthControllerCheck200ResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.String({ examples: ['ok'] })),
    info: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          examples: [{ database: { status: 'up' } }],
        }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          examples: [{}],
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(
      Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
        examples: [{ database: { status: 'up' } }],
      }),
    ),
  },
  {
    ref: 'HealthController_check_200_response',
    examples: [
      {
        details: { database: { status: 'up' } },
        error: {},
        status: 'ok',
        info: { database: { status: 'up' } },
      },
    ],
  },
)

export type HealthControllerCheck200Response = Static<typeof HealthControllerCheck200ResponseSchema>

export const HealthControllerCheck503ResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.String({ examples: ['error'] })),
    info: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          examples: [{ database: { status: 'up' } }],
        }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          examples: [{ redis: { status: 'down', message: 'Could not connect' } }],
        }),
        Type.Null(),
      ]),
    ),
    details: Type.Optional(
      Type.Record(Type.String(), HealthControllerCheck200ResponseInfoValueSchema, {
        examples: [
          { database: { status: 'up' }, redis: { status: 'down', message: 'Could not connect' } },
        ],
      }),
    ),
  },
  {
    ref: 'HealthController_check_503_response',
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
  },
)

export type HealthControllerCheck503Response = Static<typeof HealthControllerCheck503ResponseSchema>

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
