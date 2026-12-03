import { t } from 'elysia'

export const AnnouncementSchema = t.Object({
  text: t.String({ example: 'New feature available!', description: 'The announcement text' }),
  learnMoreUrl: t.Optional(
    t.String({
      example: 'https://example.com/learn-more',
      description: 'URL to learn more about the announcement',
    }),
  ),
})

export const PosthogConfigSchema = t.Object({
  apiKey: t.String({ example: 'phc_abc123', description: 'PostHog API key' }),
  host: t.String({ example: 'https://app.posthog.com', description: 'PostHog host URL' }),
})

export const OidcConfigSchema = t.Object({
  issuer: t.String({ example: 'https://auth.example.com', description: 'OIDC issuer' }),
  clientId: t.String({ example: 'daytona-client', description: 'OIDC client ID' }),
  audience: t.String({ example: 'daytona-api', description: 'OIDC audience' }),
})

export const RateLimitEntrySchema = t.Object({
  ttl: t.Optional(t.Number({ example: 60, description: 'Rate limit TTL in seconds' })),
  limit: t.Optional(t.Number({ example: 100, description: 'Rate limit max requests' })),
})

export const RateLimitConfigSchema = t.Object({
  failedAuth: t.Optional(RateLimitEntrySchema),
  authenticated: t.Optional(RateLimitEntrySchema),
  sandboxCreate: t.Optional(RateLimitEntrySchema),
  sandboxLifecycle: t.Optional(RateLimitEntrySchema),
})

export const DaytonaConfigurationSchema = t.Object(
  {
    version: t.String({ example: '0.0.1', description: 'Daytona version' }),
    posthog: t.Optional(PosthogConfigSchema),
    oidc: OidcConfigSchema,
    linkedAccountsEnabled: t.Boolean({
      example: true,
      description: 'Whether linked accounts are enabled',
    }),
    announcements: t.Record(t.String(), AnnouncementSchema, {
      example: {
        'feature-update': { text: 'New feature available!', learnMoreUrl: 'https://example.com' },
      },
      description: 'System announcements',
    }),
    pylonAppId: t.Optional(
      t.String({ example: 'pylon-app-123', description: 'Pylon application ID' }),
    ),
    proxyTemplateUrl: t.String({
      example: 'https://{{PORT}}-{{sandboxId}}.proxy.example.com',
      description: 'Proxy template URL',
    }),
    proxyToolboxUrl: t.String({
      example: 'https://proxy.example.com/toolbox',
      description: 'Toolbox template URL',
    }),
    defaultSnapshot: t.String({
      example: 'ubuntu:22.04',
      description: 'Default snapshot for sandboxes',
    }),
    dashboardUrl: t.String({
      example: 'https://dashboard.example.com',
      description: 'Dashboard URL',
    }),
    maxAutoArchiveInterval: t.Number({
      example: 43200,
      description: 'Maximum auto-archive interval in minutes',
    }),
    maintananceMode: t.Boolean({
      example: false,
      description: 'Whether maintenance mode is enabled',
    }),
    environment: t.String({ example: 'production', description: 'Current environment' }),
    billingApiUrl: t.Optional(
      t.String({ example: 'https://billing.example.com', description: 'Billing API URL' }),
    ),
    analyticsApiUrl: t.Optional(
      t.String({ example: 'https://analytics.example.com', description: 'Analytics API URL' }),
    ),
    sshGatewayCommand: t.Optional(
      t.String({ example: 'ssh -p 2222 {{TOKEN}}@localhost', description: 'SSH Gateway command' }),
    ),
    sshGatewayPublicKey: t.Optional(
      t.String({
        example: 'ssh-gateway-public-key',
        description: 'Base64 encoded SSH Gateway public key',
      }),
    ),
    rateLimit: t.Optional(RateLimitConfigSchema),
  },
  {
    example: {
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
  },
)

export const CreateApiKeySchema = t.Object(
  {
    name: t.String({ example: 'My API Key', description: 'The name of the API key' }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      {
        description:
          'The list of organization resource permissions explicitly assigned to the API key',
      },
    ),
    expiresAt: t.Optional(
      t.Union([
        t.Date({ example: '2025-06-09T12:00:00Z', description: 'When the API key expires' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      permissions: ['write:registries', 'write:registries'],
      name: 'My API Key',
      expiresAt: '2025-06-09T12:00:00Z',
    },
  },
)

export const ApiKeyResponseSchema = t.Object(
  {
    name: t.String({ example: 'My API Key', description: 'The name of the API key' }),
    value: t.String({ example: 'bb_sk_1234567890abcdef', description: 'The API key value' }),
    createdAt: t.Date({
      example: '2024-03-14T12:00:00Z',
      description: 'When the API key was created',
    }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { description: 'The list of organization resource permissions assigned to the API key' },
    ),
    expiresAt: t.Union([
      t.Date({ example: '2025-06-09T12:00:00Z', description: 'When the API key expires' }),
      t.Null(),
    ]),
  },
  {
    example: {
      createdAt: '2024-03-14T12:00:00Z',
      permissions: ['write:registries', 'write:registries'],
      name: 'My API Key',
      value: 'bb_sk_1234567890abcdef',
      expiresAt: '2025-06-09T12:00:00Z',
    },
  },
)

export const ApiKeyListSchema = t.Object(
  {
    name: t.String({ example: 'My API Key', description: 'The name of the API key' }),
    value: t.String({
      example: 'bb_********************def',
      description: 'The masked API key value',
    }),
    createdAt: t.Date({
      example: '2024-03-14T12:00:00Z',
      description: 'When the API key was created',
    }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { description: 'The list of organization resource permissions assigned to the API key' },
    ),
    lastUsedAt: t.Union([
      t.Date({ example: '2024-03-14T12:00:00Z', description: 'When the API key was last used' }),
      t.Null(),
    ]),
    expiresAt: t.Union([
      t.Date({ example: '2024-03-14T12:00:00Z', description: 'When the API key expires' }),
      t.Null(),
    ]),
    userId: t.String({
      example: '123',
      description: 'The user ID of the user who created the API key',
    }),
  },
  {
    example: {
      createdAt: '2024-03-14T12:00:00Z',
      lastUsedAt: '2024-03-14T12:00:00Z',
      permissions: ['write:registries', 'write:registries'],
      name: 'My API Key',
      value: 'bb_********************def',
      userId: '123',
      expiresAt: '2024-03-14T12:00:00Z',
    },
  },
)

export const OrganizationRoleSchema = t.Object(
  {
    id: t.String({ description: 'Role ID' }),
    name: t.String({ description: 'Role name' }),
    description: t.String({ description: 'Role description' }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { description: 'Roles assigned to the user' },
    ),
    isGlobal: t.Boolean({ description: 'Global role flag' }),
    createdAt: t.Date({ description: 'Creation timestamp' }),
    updatedAt: t.Date({ description: 'Last update timestamp' }),
  },
  {
    example: {
      createdAt: '2000-01-23T04:56:07.000+00:00',
      permissions: ['write:registries', 'write:registries'],
      name: 'name',
      isGlobal: true,
      description: 'description',
      id: 'id',
      updatedAt: '2000-01-23T04:56:07.000+00:00',
    },
  },
)

export const OrganizationInvitationSchema = t.Object(
  {
    id: t.String({ description: 'Invitation ID' }),
    email: t.String({ description: 'Email address of the invitee' }),
    invitedBy: t.String({ description: 'Email address of the inviter' }),
    organizationId: t.String({ description: 'Organization ID' }),
    organizationName: t.String({ description: 'Organization name' }),
    expiresAt: t.Date({ description: 'Expiration date of the invitation' }),
    status: t.UnionEnum(['pending', 'accepted', 'declined', 'cancelled'], {
      description: 'Invitation status',
      default: undefined,
    }),
    role: t.UnionEnum(['owner', 'member'], { description: 'Member role', default: undefined }),
    assignedRoles: t.Array(OrganizationRoleSchema, { description: 'Assigned roles' }),
    createdAt: t.Date({ description: 'Creation timestamp' }),
    updatedAt: t.Date({ description: 'Last update timestamp' }),
  },
  {
    example: {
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
  },
)

export const CreateOrganizationSchema = t.Object(
  {
    name: t.String({ example: 'My Organization', description: 'The name of organization' }),
    defaultRegionId: t.String({
      example: 'us',
      description: 'The ID of the default region for the organization',
    }),
  },
  { example: { defaultRegionId: 'us', name: 'My Organization' } },
)

export const OtelConfigSchema = t.Object(
  {
    endpoint: t.String({ description: 'Endpoint' }),
    headers: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          example: { 'x-api-key': 'my-api-key' },
          description: 'Headers',
        }),
        t.Null(),
      ]),
    ),
  },
  { example: { headers: { 'x-api-key': 'my-api-key' }, endpoint: 'endpoint' } },
)

export const OrganizationSchema = t.Object(
  {
    id: t.String({ description: 'Organization ID' }),
    name: t.String({ description: 'Organization name' }),
    createdBy: t.String({ description: 'User ID of the organization creator' }),
    personal: t.Boolean({ description: 'Personal organization flag' }),
    createdAt: t.Date({ description: 'Creation timestamp' }),
    updatedAt: t.Date({ description: 'Last update timestamp' }),
    suspended: t.Boolean({ description: 'Suspended flag' }),
    suspendedAt: t.Date({ description: 'Suspended at' }),
    suspensionReason: t.String({ description: 'Suspended reason' }),
    suspendedUntil: t.Date({ description: 'Suspended until' }),
    suspensionCleanupGracePeriodHours: t.Number({
      description: 'Suspension cleanup grace period hours',
    }),
    maxCpuPerSandbox: t.Number({ description: 'Max CPU per sandbox' }),
    maxMemoryPerSandbox: t.Number({ description: 'Max memory per sandbox' }),
    maxDiskPerSandbox: t.Number({ description: 'Max disk per sandbox' }),
    snapshotDeactivationTimeoutMinutes: t.Number({
      description: 'Time in minutes before an unused snapshot is deactivated',
      default: 20160,
    }),
    sandboxLimitedNetworkEgress: t.Boolean({ description: 'Sandbox default network block all' }),
    defaultRegionId: t.Optional(t.String({ description: 'Default region ID' })),
    authenticatedRateLimit: t.Union([
      t.Number({ description: 'Authenticated rate limit per minute' }),
      t.Null(),
    ]),
    sandboxCreateRateLimit: t.Union([
      t.Number({ description: 'Sandbox create rate limit per minute' }),
      t.Null(),
    ]),
    sandboxLifecycleRateLimit: t.Union([
      t.Number({ description: 'Sandbox lifecycle rate limit per minute' }),
      t.Null(),
    ]),
    experimentalConfig: t.Object({}, { description: 'Experimental configuration' }),
    otelConfig: t.Union([OtelConfigSchema, t.Null()]),
    authenticatedRateLimitTtlSeconds: t.Union([
      t.Number({ description: 'Authenticated rate limit TTL in seconds' }),
      t.Null(),
    ]),
    sandboxCreateRateLimitTtlSeconds: t.Union([
      t.Number({ description: 'Sandbox create rate limit TTL in seconds' }),
      t.Null(),
    ]),
    sandboxLifecycleRateLimitTtlSeconds: t.Union([
      t.Number({ description: 'Sandbox lifecycle rate limit TTL in seconds' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
  },
)

export const UpdateOrganizationDefaultRegionSchema = t.Object(
  {
    defaultRegionId: t.String({
      example: 'us',
      description: 'The ID of the default region for the organization',
    }),
  },
  { example: { defaultRegionId: 'us' } },
)

export const SandboxClassSchema = t.UnionEnum(['linux-vm', 'container', 'android', 'windows'], {
  default: undefined,
})

export const GpuTypeSchema = t.UnionEnum(['H100', 'RTX-PRO-6000'], { default: undefined })

export const RegionUsageOverviewSchema = t.Object(
  {
    regionId: t.String(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: t.Number(),
    currentCpuUsage: t.Number(),
    totalMemoryQuota: t.Number(),
    currentMemoryUsage: t.Number(),
    totalDiskQuota: t.Number(),
    currentDiskUsage: t.Number(),
    totalGpuQuota: t.Number(),
    currentGpuUsage: t.Number(),
    allowedGpuTypes: t.Optional(t.Array(GpuTypeSchema)),
    maxCpuPerSandbox: t.Union([t.Number(), t.Null()]),
    maxMemoryPerSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerNonEphemeralSandbox: t.Union([t.Number(), t.Null()]),
    maxCpuPerGpuSandbox: t.Union([t.Number(), t.Null()]),
    maxMemoryPerGpuSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerGpuSandbox: t.Union([t.Number(), t.Null()]),
  },
  {
    example: {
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
  },
)

export const OrganizationUsageOverviewSchema = t.Object(
  {
    regionUsage: t.Array(RegionUsageOverviewSchema),
    totalSnapshotQuota: t.Number(),
    currentSnapshotUsage: t.Number(),
    totalVolumeQuota: t.Number(),
    currentVolumeUsage: t.Number(),
  },
  {
    example: {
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
  },
)

export const UpdateOrganizationQuotaSchema = t.Object(
  {
    maxCpuPerSandbox: t.Union([t.Number(), t.Null()]),
    maxMemoryPerSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerSandbox: t.Union([t.Number(), t.Null()]),
    snapshotQuota: t.Union([t.Number(), t.Null()]),
    maxSnapshotSize: t.Union([t.Number(), t.Null()]),
    volumeQuota: t.Union([t.Number(), t.Null()]),
    authenticatedRateLimit: t.Union([t.Number(), t.Null()]),
    sandboxCreateRateLimit: t.Union([t.Number(), t.Null()]),
    sandboxLifecycleRateLimit: t.Union([t.Number(), t.Null()]),
    authenticatedRateLimitTtlSeconds: t.Union([t.Number(), t.Null()]),
    sandboxCreateRateLimitTtlSeconds: t.Union([t.Number(), t.Null()]),
    sandboxLifecycleRateLimitTtlSeconds: t.Union([t.Number(), t.Null()]),
    snapshotDeactivationTimeoutMinutes: t.Union([
      t.Number({ description: 'Time in minutes before an unused snapshot is deactivated' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
  },
)

export const UpdateOrganizationRegionQuotaSchema = t.Object(
  {
    sandboxClass: t.Optional(SandboxClassSchema),
    totalCpuQuota: t.Union([t.Number(), t.Null()]),
    totalMemoryQuota: t.Union([t.Number(), t.Null()]),
    totalDiskQuota: t.Union([t.Number(), t.Null()]),
    totalGpuQuota: t.Union([t.Number(), t.Null()]),
    allowedGpuTypes: t.Optional(t.Union([t.Array(GpuTypeSchema), t.Null()])),
    maxCpuPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxMemoryPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerNonEphemeralSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxCpuPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxMemoryPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
  },
  {
    example: {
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
  },
)

export const OrganizationSuspensionSchema = t.Object(
  {
    reason: t.String({ description: 'Suspension reason' }),
    until: t.Date({ description: 'Suspension until' }),
    suspensionCleanupGracePeriodHours: t.Optional(
      t.Number({ minimum: 0, description: 'Suspension cleanup grace period hours' }),
    ),
  },
  {
    example: {
      reason: 'reason',
      until: '2000-01-23T04:56:07.000+00:00',
      suspensionCleanupGracePeriodHours: 0.08008281904610115,
    },
  },
)

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = t.Object(
  {
    sandboxDefaultLimitedNetworkEgress: t.Boolean({
      description: 'Sandbox default limited network egress',
    }),
  },
  { example: { sandboxDefaultLimitedNetworkEgress: true } },
)

export const CreateOrganizationRoleSchema = t.Object(
  {
    name: t.String({ example: 'Maintainer', description: 'The name of the role' }),
    description: t.String({
      example: 'Can manage all resources',
      description: 'The description of the role',
    }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { description: 'The list of permissions assigned to the role' },
    ),
  },
  {
    example: {
      permissions: ['write:registries', 'write:registries'],
      name: 'Maintainer',
      description: 'Can manage all resources',
    },
  },
)

export const UpdateOrganizationRoleSchema = t.Object(
  {
    name: t.String({ example: 'Maintainer', description: 'The name of the role' }),
    description: t.String({
      example: 'Can manage all resources',
      description: 'The description of the role',
    }),
    permissions: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { description: 'The list of permissions assigned to the role' },
    ),
  },
  {
    example: {
      permissions: ['write:registries', 'write:registries'],
      name: 'Maintainer',
      description: 'Can manage all resources',
    },
  },
)

export const OrganizationUserSchema = t.Object(
  {
    userId: t.String({ description: 'User ID' }),
    organizationId: t.String({ description: 'Organization ID' }),
    name: t.String({ description: 'User name' }),
    email: t.String({ description: 'User email' }),
    role: t.UnionEnum(['owner', 'member'], { description: 'Member role', default: undefined }),
    assignedRoles: t.Array(OrganizationRoleSchema, { description: 'Roles assigned to the user' }),
    createdAt: t.Date({ description: 'Creation timestamp' }),
    updatedAt: t.Date({ description: 'Last update timestamp' }),
  },
  {
    example: {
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
  },
)

export const UpdateOrganizationMemberAccessSchema = t.Object(
  {
    role: t.UnionEnum(['owner', 'member'], {
      description: 'Organization member role',
      default: 'member',
    }),
    assignedRoleIds: t.Array(t.String(), {
      description: 'Array of assigned role IDs',
      default: ['00000000-0000-0000-0000-000000000001'],
    }),
  },
  { example: { role: 'member', assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'] } },
)

export const CreateOrganizationInvitationSchema = t.Object(
  {
    email: t.String({ example: 'mail@example.com', description: 'Email address of the invitee' }),
    role: t.UnionEnum(['owner', 'member'], {
      description: 'Organization member role for the invitee',
      default: 'member',
    }),
    assignedRoleIds: t.Array(t.String(), {
      description: 'Array of assigned role IDs for the invitee',
      default: ['00000000-0000-0000-0000-000000000001'],
    }),
    expiresAt: t.Optional(
      t.Date({ example: '2021-12-31T23:59:59Z', description: 'Expiration date of the invitation' }),
    ),
  },
  {
    example: {
      role: 'member',
      assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
      email: 'mail@example.com',
      expiresAt: '2021-12-31T23:59:59Z',
    },
  },
)

export const UpdateOrganizationInvitationSchema = t.Object(
  {
    role: t.UnionEnum(['owner', 'member'], {
      description: 'Organization member role',
      default: undefined,
    }),
    assignedRoleIds: t.Array(t.String(), { description: 'Array of role IDs' }),
    expiresAt: t.Optional(
      t.Date({ example: '2021-12-31T23:59:59Z', description: 'Expiration date of the invitation' }),
    ),
  },
  {
    example: {
      role: 'owner',
      assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
      expiresAt: '2021-12-31T23:59:59Z',
    },
  },
)

export const RegionTypeSchema = t.UnionEnum(['shared', 'dedicated', 'custom'], {
  description: 'The type of the region',
  default: undefined,
})

export const RegionSchema = t.Object(
  {
    id: t.String({ example: '123456789012', description: 'Region ID' }),
    name: t.String({ example: 'us-east-1', description: 'Region name' }),
    organizationId: t.Optional(
      t.Union([
        t.String({
          example: '123e4567-e89b-12d3-a456-426614174000',
          description: 'Organization ID',
        }),
        t.Null(),
      ]),
    ),
    regionType: RegionTypeSchema,
    createdAt: t.String({ example: '2023-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
    updatedAt: t.String({
      example: '2023-01-01T00:00:00.000Z',
      description: 'Last update timestamp',
    }),
    proxyUrl: t.Optional(
      t.Union([
        t.String({ example: 'https://proxy.example.com', description: 'Proxy URL for the region' }),
        t.Null(),
      ]),
    ),
    sshGatewayUrl: t.Optional(
      t.Union([
        t.String({
          example: 'http://ssh-gateway.example.com',
          description: 'SSH Gateway URL for the region',
        }),
        t.Null(),
      ]),
    ),
    snapshotManagerUrl: t.Optional(
      t.Union([
        t.String({
          example: 'http://snapshot-manager.example.com',
          description: 'Snapshot Manager URL for the region',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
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
  },
)

export const CreateRegionSchema = t.Object(
  {
    name: t.String({ example: 'us-east-1', description: 'Region name' }),
    proxyUrl: t.Optional(
      t.Union([
        t.String({ example: 'https://proxy.example.com', description: 'Proxy URL for the region' }),
        t.Null(),
      ]),
    ),
    sshGatewayUrl: t.Optional(
      t.Union([
        t.String({
          example: 'ssh://ssh-gateway.example.com',
          description: 'SSH Gateway URL for the region',
        }),
        t.Null(),
      ]),
    ),
    snapshotManagerUrl: t.Optional(
      t.Union([
        t.String({
          example: 'https://snapshot-manager.example.com',
          description: 'Snapshot Manager URL for the region',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      snapshotManagerUrl: 'https://snapshot-manager.example.com',
      proxyUrl: 'https://proxy.example.com',
      name: 'us-east-1',
      sshGatewayUrl: 'ssh://ssh-gateway.example.com',
    },
  },
)

export const CreateRegionResponseSchema = t.Object(
  {
    id: t.String({ example: 'region_12345', description: 'ID of the created region' }),
    proxyApiKey: t.Optional(
      t.Union([
        t.String({ example: 'proxy-api-key-xyz', description: 'Proxy API key for the region' }),
        t.Null(),
      ]),
    ),
    sshGatewayApiKey: t.Optional(
      t.Union([
        t.String({
          example: 'ssh-gateway-api-key-abc',
          description: 'SSH Gateway API key for the region',
        }),
        t.Null(),
      ]),
    ),
    snapshotManagerUsername: t.Optional(
      t.Union([
        t.String({ example: 'daytona', description: 'Snapshot Manager username for the region' }),
        t.Null(),
      ]),
    ),
    snapshotManagerPassword: t.Optional(
      t.Union([t.String({ description: 'Snapshot Manager password for the region' }), t.Null()]),
    ),
  },
  {
    example: {
      proxyApiKey: 'proxy-api-key-xyz',
      snapshotManagerUsername: 'daytona',
      snapshotManagerPassword: 'snapshotManagerPassword',
      id: 'region_12345',
      sshGatewayApiKey: 'ssh-gateway-api-key-abc',
    },
  },
)

export const RegenerateApiKeyResponseSchema = t.Object(
  { apiKey: t.String({ example: 'api-key-xyz123', description: 'The newly generated API key' }) },
  { example: { apiKey: 'api-key-xyz123' } },
)

export const UpdateRegionSchema = t.Object(
  {
    proxyUrl: t.Optional(
      t.Union([
        t.String({ example: 'https://proxy.example.com', description: 'Proxy URL for the region' }),
        t.Null(),
      ]),
    ),
    sshGatewayUrl: t.Optional(
      t.Union([
        t.String({
          example: 'ssh://ssh-gateway.example.com',
          description: 'SSH Gateway URL for the region',
        }),
        t.Null(),
      ]),
    ),
    snapshotManagerUrl: t.Optional(
      t.Union([
        t.String({
          example: 'https://snapshot-manager.example.com',
          description: 'Snapshot Manager URL for the region',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      snapshotManagerUrl: 'https://snapshot-manager.example.com',
      proxyUrl: 'https://proxy.example.com',
      sshGatewayUrl: 'ssh://ssh-gateway.example.com',
    },
  },
)

export const SnapshotManagerCredentialsSchema = t.Object(
  {
    username: t.String({
      example: 'daytona',
      description: 'Snapshot Manager username for the region',
    }),
    password: t.String({ description: 'Snapshot Manager password for the region' }),
  },
  { example: { password: 'password', username: 'daytona' } },
)

export const UserPublicKeySchema = t.Object(
  { key: t.String({ description: 'Public key' }), name: t.String({ description: 'Key name' }) },
  { example: { name: 'name', key: 'key' } },
)

export const UserSchema = t.Object(
  {
    id: t.String({ description: 'User ID' }),
    name: t.String({ description: 'User name' }),
    email: t.String({ description: 'User email' }),
    publicKeys: t.Array(UserPublicKeySchema, { description: 'User public keys' }),
    createdAt: t.Date({ description: 'Creation timestamp' }),
  },
  {
    example: {
      createdAt: '2000-01-23T04:56:07.000+00:00',
      publicKeys: [
        { name: 'name', key: 'key' },
        { name: 'name', key: 'key' },
      ],
      name: 'name',
      id: 'id',
      email: 'email',
    },
  },
)

export const AccountProviderSchema = t.Object(
  { name: t.String(), displayName: t.String() },
  { example: { displayName: 'displayName', name: 'name' } },
)

export const CreateLinkedAccountSchema = t.Object(
  {
    provider: t.String({ description: 'The authentication provider of the secondary account' }),
    userId: t.String({ description: 'The user ID of the secondary account' }),
  },
  { example: { provider: 'provider', userId: 'userId' } },
)

export const SandboxStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const SandboxListSortFieldSchema = t.UnionEnum(
  ['name', 'cpu', 'memoryGib', 'diskGib', 'lastActivityAt', 'createdAt'],
  { default: undefined },
)

export const SandboxListSortDirectionSchema = t.UnionEnum(['asc', 'desc'], { default: undefined })

export const SandboxDesiredStateSchema = t.UnionEnum(
  ['destroyed', 'started', 'stopped', 'resized', 'archived', 'paused'],
  { description: 'The desired state of the sandbox', default: undefined },
)

export const SandboxListItemSchema = t.Object(
  {
    id: t.String({ example: 'sandbox123', description: 'The ID of the sandbox' }),
    organizationId: t.String({
      example: 'organization123',
      description: 'The organization ID of the sandbox',
    }),
    name: t.String({ example: 'MySandbox', description: 'The name of the sandbox' }),
    target: t.String({ example: 'local', description: 'The target environment for the sandbox' }),
    runnerId: t.Optional(
      t.String({ example: 'runner123', description: 'The runner ID of the sandbox' }),
    ),
    sandboxClass: t.Optional(SandboxClassSchema),
    state: t.Optional(SandboxStateSchema),
    desiredState: t.Optional(SandboxDesiredStateSchema),
    snapshot: t.Optional(
      t.String({
        example: 'daytonaio/sandbox:latest',
        description: 'The snapshot used for the sandbox',
      }),
    ),
    user: t.String({ example: 'daytona', description: 'The user associated with the project' }),
    errorReason: t.Optional(
      t.String({
        example: 'The sandbox is not running',
        description: 'The error reason of the sandbox',
      }),
    ),
    recoverable: t.Optional(
      t.Boolean({ example: true, description: 'Whether the sandbox error is recoverable.' }),
    ),
    public: t.Boolean({
      example: false,
      description: 'Whether the sandbox http preview is public',
    }),
    cpu: t.Number({ example: 2, description: 'The CPU quota for the sandbox' }),
    gpu: t.Number({ example: 0, description: 'The GPU quota for the sandbox' }),
    gpuType: t.Optional(GpuTypeSchema),
    memory: t.Number({ example: 4, description: 'The memory quota for the sandbox' }),
    disk: t.Number({ example: 10, description: 'The disk quota for the sandbox' }),
    labels: t.Record(t.String(), t.String(), {
      example: { 'daytona.io/public': 'true' },
      description: 'Labels for the sandbox',
    }),
    backupState: t.Optional(
      t.UnionEnum(['None', 'Pending', 'InProgress', 'Completed', 'Error'], {
        example: 'None',
        description: 'The state of the backup',
        default: undefined,
      }),
    ),
    autoStopInterval: t.Optional(
      t.Number({ example: 30, description: 'Auto-stop interval in minutes (0 means disabled)' }),
    ),
    autoArchiveInterval: t.Optional(
      t.Number({ example: 10080, description: 'Auto-archive interval in minutes' }),
    ),
    autoDeleteInterval: t.Optional(
      t.Number({
        example: 30,
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      }),
    ),
    createdAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The creation timestamp of the sandbox',
      }),
    ),
    updatedAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last update timestamp of the sandbox',
      }),
    ),
    lastActivityAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last activity timestamp of the sandbox',
      }),
    ),
    daemonVersion: t.Optional(
      t.String({
        example: '1.0.0',
        description: 'The version of the daemon running in the sandbox',
      }),
    ),
    toolboxProxyUrl: t.String({
      example: 'https://proxy.app.daytona.io/toolbox',
      description: 'The toolbox proxy URL for the sandbox',
    }),
  },
  {
    example: {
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
  },
)

export const ListSandboxesResponseSchema = t.Object(
  {
    items: t.Array(SandboxListItemSchema, { description: 'List of results for the current page' }),
    nextCursor: t.Union([
      t.String({ description: 'Cursor for the next page of results' }),
      t.Null(),
    ]),
  },
  {
    example: {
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
  },
)

export const SandboxVolumeSchema = t.Object(
  {
    volumeId: t.String({
      example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      description: 'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
    }),
    mountPath: t.String({ example: '/data', description: 'The mount path for the volume' }),
    subpath: t.Optional(
      t.String({
        example: 'users/alice',
        description:
          'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
      }),
    ),
  },
  {
    example: {
      mountPath: '/data',
      volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      subpath: 'users/alice',
    },
  },
)

export const BuildInfoSchema = t.Object({
  dockerfileContent: t.Optional(
    t.String({
      example: 'FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]',
      description: 'The Dockerfile content used for the build',
    }),
  ),
  contextHashes: t.Optional(
    t.Array(t.String(), {
      example: ['hash1', 'hash2'],
      description: 'The context hashes used for the build',
    }),
  ),
  createdAt: t.Date({ description: 'The creation timestamp' }),
  updatedAt: t.Date({ description: 'The last update timestamp' }),
  snapshotRef: t.String({
    example: 'daytonaio/sandbox:latest',
    description: 'The snapshot reference',
  }),
})

export const SandboxSchema = t.Object(
  {
    id: t.String({ example: 'sandbox123', description: 'The ID of the sandbox' }),
    organizationId: t.String({
      example: 'organization123',
      description: 'The organization ID of the sandbox',
    }),
    name: t.String({ example: 'MySandbox', description: 'The name of the sandbox' }),
    snapshot: t.Optional(
      t.String({
        example: 'daytonaio/sandbox:latest',
        description: 'The snapshot used for the sandbox',
      }),
    ),
    user: t.String({ example: 'daytona', description: 'The user associated with the project' }),
    env: t.Record(t.String(), t.String(), {
      example: { NODE_ENV: 'production' },
      description: 'Environment variables for the sandbox',
    }),
    labels: t.Record(t.String(), t.String(), {
      example: { 'daytona.io/public': 'true' },
      description: 'Labels for the sandbox',
    }),
    public: t.Boolean({
      example: false,
      description: 'Whether the sandbox http preview is public',
    }),
    networkBlockAll: t.Boolean({
      example: false,
      description: 'Whether to block all network access for the sandbox',
    }),
    networkAllowList: t.Optional(
      t.String({
        example: '192.168.1.0/16,10.0.0.0/24',
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      }),
    ),
    domainAllowList: t.Optional(
      t.String({
        example: 'example.com,*.daytona.io',
        description: 'Comma-separated list of allowed domains for the sandbox',
      }),
    ),
    target: t.String({ example: 'local', description: 'The target environment for the sandbox' }),
    cpu: t.Number({ example: 2, description: 'The CPU quota for the sandbox' }),
    gpu: t.Number({ example: 0, description: 'The GPU quota for the sandbox' }),
    gpuType: t.Optional(GpuTypeSchema),
    memory: t.Number({ example: 4, description: 'The memory quota for the sandbox' }),
    disk: t.Number({ example: 10, description: 'The disk quota for the sandbox' }),
    state: t.Optional(SandboxStateSchema),
    desiredState: t.Optional(SandboxDesiredStateSchema),
    errorReason: t.Optional(
      t.String({
        example: 'The sandbox is not running',
        description: 'The error reason of the sandbox',
      }),
    ),
    recoverable: t.Optional(
      t.Boolean({ example: true, description: 'Whether the sandbox error is recoverable.' }),
    ),
    backupState: t.Optional(
      t.UnionEnum(['None', 'Pending', 'InProgress', 'Completed', 'Error'], {
        example: 'None',
        description: 'The state of the backup',
        default: undefined,
      }),
    ),
    backupCreatedAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The creation timestamp of the last backup',
      }),
    ),
    autoStopInterval: t.Optional(
      t.Number({ example: 30, description: 'Auto-stop interval in minutes (0 means disabled)' }),
    ),
    autoArchiveInterval: t.Optional(
      t.Number({ example: 10080, description: 'Auto-archive interval in minutes' }),
    ),
    autoDeleteInterval: t.Optional(
      t.Number({
        example: 30,
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      }),
    ),
    volumes: t.Optional(
      t.Array(SandboxVolumeSchema, { description: 'Array of volumes attached to the sandbox' }),
    ),
    buildInfo: t.Optional(BuildInfoSchema),
    createdAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The creation timestamp of the sandbox',
      }),
    ),
    updatedAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last update timestamp of the sandbox',
      }),
    ),
    lastActivityAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last activity timestamp of the sandbox',
      }),
    ),
    sandboxClass: t.Optional(
      t.UnionEnum(['linux-vm', 'container', 'android', 'windows'], {
        example: 'linux-vm',
        description: 'The class of the sandbox',
        default: undefined,
      }),
    ),
    daemonVersion: t.Optional(
      t.String({
        example: '1.0.0',
        description: 'The version of the daemon running in the sandbox',
      }),
    ),
    runnerId: t.Optional(
      t.String({ example: 'runner123', description: 'The runner ID of the sandbox' }),
    ),
    linkedSandboxId: t.Optional(
      t.String({
        example: 'sandbox123',
        description:
          'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
      }),
    ),
    toolboxProxyUrl: t.String({
      example: 'https://proxy.app.daytona.io/toolbox',
      description: 'The toolbox proxy URL for the sandbox',
    }),
  },
  {
    example: {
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
  },
)

export const PaginatedSandboxesDeprecatedSchema = t.Object(
  { items: t.Array(SandboxSchema), total: t.Number(), page: t.Number(), totalPages: t.Number() },
  {
    example: {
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
  },
)

export const CreateBuildInfoSchema = t.Object({
  dockerfileContent: t.String({
    example: 'FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]',
    description: 'The Dockerfile content used for the build',
  }),
  contextHashes: t.Optional(
    t.Array(t.String(), {
      example: ['hash1', 'hash2'],
      description: 'The context hashes used for the build',
    }),
  ),
})

export const CreateSandboxSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'MySandbox',
        description:
          'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
      }),
    ),
    snapshot: t.Optional(
      t.String({
        example: 'ubuntu-4vcpu-8ram-100gb',
        description: 'The ID or name of the snapshot used for the sandbox',
      }),
    ),
    user: t.Optional(
      t.String({ example: 'daytona', description: 'The user associated with the project' }),
    ),
    env: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { NODE_ENV: 'production' },
        description: 'Environment variables for the sandbox',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { 'daytona.io/public': 'true' },
        description: 'Labels for the sandbox',
      }),
    ),
    public: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the sandbox http preview is publicly accessible',
      }),
    ),
    networkBlockAll: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to block all network access for the sandbox',
      }),
    ),
    networkAllowList: t.Optional(
      t.String({
        example: '192.168.1.0/16,10.0.0.0/24',
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      }),
    ),
    domainAllowList: t.Optional(
      t.String({
        example: 'example.com,*.daytona.io',
        description: 'Comma-separated list of allowed domains for the sandbox',
      }),
    ),
    target: t.Optional(
      t.String({
        example: 'us',
        description: 'The target (region) where the sandbox will be created',
      }),
    ),
    cpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'CPU cores allocated to the sandbox',
      }),
    ),
    gpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'GPU units allocated to the sandbox',
      }),
    ),
    gpuType: t.Optional(
      t.Array(GpuTypeSchema, {
        example: ['H100'],
        description:
          'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
      }),
    ),
    memory: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Memory allocated to the sandbox in GB',
      }),
    ),
    disk: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Disk space allocated to the sandbox in GB',
      }),
    ),
    autoStopInterval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description: 'Auto-stop interval in minutes (0 means disabled)',
      }),
    ),
    autoArchiveInterval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10080,
        description: 'Auto-archive interval in minutes (0 means the maximum interval will be used)',
      }),
    ),
    autoDeleteInterval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 30,
        description:
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      }),
    ),
    volumes: t.Optional(
      t.Array(SandboxVolumeSchema, { description: 'Array of volumes to attach to the sandbox' }),
    ),
    buildInfo: t.Optional(CreateBuildInfoSchema),
    linkedSandbox: t.Optional(
      t.String({
        example: 'sandbox123',
        description:
          'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const ResizeSandboxSchema = t.Object(
  {
    cpu: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 2,
        description: 'CPU cores to allocate to the sandbox (minimum: 1)',
      }),
    ),
    memory: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 4,
        description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
      }),
    ),
    disk: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 20,
        description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
      }),
    ),
  },
  { example: { disk: 20, memory: 4, cpu: 2 } },
)

export const SandboxLabelsSchema = t.Object(
  {
    labels: t.Record(t.String(), t.String(), {
      example: { environment: 'dev', team: 'backend' },
      description: 'Key-value pairs of labels',
    }),
  },
  { example: { labels: { environment: 'dev', team: 'backend' } } },
)

export const UpdateSandboxStateDtoSchema = t.Object(
  {
    state: t.UnionEnum(
      [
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
      ],
      { example: 'started', description: 'The new state for the sandbox', default: undefined },
    ),
    errorReason: t.Optional(
      t.String({
        example: 'Failed to pull snapshot image',
        description: 'Optional error message when reporting an error state',
      }),
    ),
    recoverable: t.Optional(
      t.Boolean({ example: true, description: 'Whether the sandbox is recoverable' }),
    ),
  },
  {
    example: { errorReason: 'Failed to pull snapshot image', recoverable: true, state: 'started' },
  },
)

export const CreateSandboxSnapshotSchema = t.Object(
  {
    name: t.String({ example: 'my-dev-env-v1', description: 'Name for the new snapshot' }),
    includeMemory: t.Optional(
      t.Boolean({
        description:
          "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
        default: false,
      }),
    ),
  },
  { example: { includeMemory: false, name: 'my-dev-env-v1' } },
)

export const ForkSandboxSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'my-forked-sandbox',
        description:
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
      }),
    ),
  },
  { example: { name: 'my-forked-sandbox' } },
)

export const UpdateSandboxNetworkSettingsSchema = t.Object(
  {
    networkBlockAll: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to block all network access for the sandbox',
      }),
    ),
    networkAllowList: t.Optional(
      t.String({
        example: '192.168.1.0/16,10.0.0.0/24',
        description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      }),
    ),
    domainAllowList: t.Optional(
      t.String({
        example: 'example.com,*.daytona.io',
        description: 'Comma-separated list of allowed domains for the sandbox',
      }),
    ),
  },
  {
    example: {
      networkBlockAll: false,
      domainAllowList: 'example.com,*.daytona.io',
      networkAllowList: '192.168.1.0/16,10.0.0.0/24',
    },
  },
)

export const PortPreviewUrlSchema = t.Object(
  {
    sandboxId: t.String({ example: '123456', description: 'ID of the sandbox' }),
    url: t.String({
      example: 'https://{port}-{sandboxId}.{proxyDomain}',
      description: 'Preview url',
    }),
    token: t.String({ example: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l', description: 'Access token' }),
  },
  {
    example: {
      sandboxId: '123456',
      url: 'https://{port}-{sandboxId}.{proxyDomain}',
      token: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l',
    },
  },
)

export const SignedPortPreviewUrlSchema = t.Object(
  {
    sandboxId: t.String({ example: '123456', description: 'ID of the sandbox' }),
    port: t.Integer({
      maximum: 9007199254740991,
      example: 3000,
      description: 'Port number of the signed preview URL',
    }),
    token: t.String({ example: 'jl6wb9z5o3eii', description: 'Token of the signed preview URL' }),
    url: t.String({
      example: 'https://{port}-{token}.{proxyDomain}',
      description: 'Signed preview url',
    }),
  },
  {
    example: {
      port: 3000,
      sandboxId: '123456',
      url: 'https://{port}-{token}.{proxyDomain}',
      token: 'jl6wb9z5o3eii',
    },
  },
)

export const UrlSchema = t.Object(
  { url: t.String({ description: 'URL response' }) },
  { example: { url: 'url' } },
)

export const SshAccessDtoSchema = t.Object(
  {
    id: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Unique identifier for the SSH access',
    }),
    sandboxId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'ID of the sandbox this SSH access is for',
    }),
    token: t.String({
      example: 'abc123def456ghi789jkl012mno345pqr678stu901vwx234yz',
      description: 'SSH access token',
    }),
    expiresAt: t.Date({
      example: '2025-01-01T12:00:00Z',
      description: 'When the SSH access expires',
    }),
    createdAt: t.Date({
      example: '2025-01-01T11:00:00Z',
      description: 'When the SSH access was created',
    }),
    updatedAt: t.Date({
      example: '2025-01-01T11:00:00Z',
      description: 'When the SSH access was last updated',
    }),
    sshCommand: t.String({
      example: 'ssh -p 2222 token@localhost',
      description: 'SSH command to connect to the sandbox',
    }),
  },
  {
    example: {
      createdAt: '2025-01-01T11:00:00Z',
      sshCommand: 'ssh -p 2222 token@localhost',
      sandboxId: '123e4567-e89b-12d3-a456-426614174000',
      id: '123e4567-e89b-12d3-a456-426614174000',
      expiresAt: '2025-01-01T12:00:00Z',
      token: 'abc123def456ghi789jkl012mno345pqr678stu901vwx234yz',
      updatedAt: '2025-01-01T11:00:00Z',
    },
  },
)

export const SshAccessValidationDtoSchema = t.Object(
  {
    valid: t.Boolean({ example: true, description: 'Whether the SSH access token is valid' }),
    sandboxId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'ID of the sandbox this SSH access is for',
    }),
  },
  { example: { valid: true, sandboxId: '123e4567-e89b-12d3-a456-426614174000' } },
)

export const ToolboxProxyUrlSchema = t.Object(
  {
    url: t.String({
      example: 'https://proxy.app.daytona.io/toolbox',
      description: 'The toolbox proxy URL for the sandbox',
    }),
  },
  { example: { url: 'https://proxy.app.daytona.io/toolbox' } },
)

export const RegionQuotaSchema = t.Object(
  {
    organizationId: t.String(),
    regionId: t.String(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: t.Number(),
    totalMemoryQuota: t.Number(),
    totalDiskQuota: t.Number(),
    totalGpuQuota: t.Number(),
    allowedGpuTypes: t.Optional(t.Array(GpuTypeSchema)),
    maxCpuPerSandbox: t.Union([t.Number(), t.Null()]),
    maxMemoryPerSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerNonEphemeralSandbox: t.Union([t.Number(), t.Null()]),
    maxCpuPerGpuSandbox: t.Union([t.Number(), t.Null()]),
    maxMemoryPerGpuSandbox: t.Union([t.Number(), t.Null()]),
    maxDiskPerGpuSandbox: t.Union([t.Number(), t.Null()]),
  },
  {
    example: {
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
  },
)

export const CreateRunnerSchema = t.Object(
  {
    regionId: t.String(),
    name: t.String(),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['gpu', 'us-east'],
        description: 'Tags to associate with the runner',
      }),
    ),
  },
  { example: { regionId: 'regionId', name: 'name', tags: ['gpu', 'us-east'] } },
)

export const CreateRunnerResponseSchema = t.Object(
  {
    id: t.String({ example: 'runner123', description: 'The ID of the runner' }),
    apiKey: t.String({ example: 'dtn_1234567890', description: 'The API key for the runner' }),
  },
  { example: { apiKey: 'dtn_1234567890', id: 'runner123' } },
)

export const RunnerStateSchema = t.UnionEnum(
  ['initializing', 'ready', 'disabled', 'decommissioned', 'unresponsive'],
  { description: 'The state of the runner', default: undefined },
)

export const RunnerClassSchema = t.Literal('container', {
  description:
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
})

export const RunnerFullSchema = t.Object(
  {
    id: t.String({ example: 'runner123', description: 'The ID of the runner' }),
    domain: t.Optional(
      t.String({ example: 'runner1.example.com', description: 'The domain of the runner' }),
    ),
    apiUrl: t.Optional(
      t.String({
        example: 'https://api.runner1.example.com',
        description: 'The API URL of the runner',
      }),
    ),
    proxyUrl: t.Optional(
      t.String({
        example: 'https://proxy.runner1.example.com',
        description: 'The proxy URL of the runner',
      }),
    ),
    cpu: t.Number({ example: 8, description: 'The CPU capacity of the runner' }),
    memory: t.Number({ example: 16, description: 'The memory capacity of the runner in GiB' }),
    disk: t.Number({ example: 100, description: 'The disk capacity of the runner in GiB' }),
    gpu: t.Optional(t.Number({ example: 1, description: 'The GPU capacity of the runner' })),
    gpuType: t.Optional(t.String({ description: 'The type of GPU' })),
    sandboxClass: t.Optional(SandboxClassSchema),
    currentCpuUsagePercentage: t.Optional(
      t.Number({ example: 45.6, description: 'Current CPU usage percentage' }),
    ),
    currentMemoryUsagePercentage: t.Optional(
      t.Number({ example: 68.2, description: 'Current RAM usage percentage' }),
    ),
    currentDiskUsagePercentage: t.Optional(
      t.Number({ example: 33.8, description: 'Current disk usage percentage' }),
    ),
    currentAllocatedCpu: t.Optional(
      t.Number({ example: 4000, description: 'Current allocated CPU' }),
    ),
    currentAllocatedMemoryGiB: t.Optional(
      t.Number({ example: 8000, description: 'Current allocated memory in GiB' }),
    ),
    currentAllocatedDiskGiB: t.Optional(
      t.Number({ example: 50000, description: 'Current allocated disk in GiB' }),
    ),
    currentSnapshotCount: t.Optional(
      t.Number({ example: 12, description: 'Current snapshot count' }),
    ),
    currentStartedSandboxes: t.Optional(
      t.Number({ example: 5, description: 'Current number of started sandboxes' }),
    ),
    availabilityScore: t.Optional(
      t.Number({ example: 85, description: 'Runner availability score' }),
    ),
    region: t.String({ example: 'us', description: 'The region of the runner' }),
    name: t.String({ example: 'runner1', description: 'The name of the runner' }),
    state: RunnerStateSchema,
    lastChecked: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last time the runner was checked',
      }),
    ),
    unschedulable: t.Boolean({
      example: false,
      description: 'Whether the runner is unschedulable',
    }),
    tags: t.Array(t.String(), {
      example: ['gpu', 'us-east'],
      description: 'Tags associated with the runner',
    }),
    createdAt: t.String({
      example: '2023-10-01T12:00:00Z',
      description: 'The creation timestamp of the runner',
    }),
    updatedAt: t.String({
      example: '2023-10-01T12:00:00Z',
      description: 'The last update timestamp of the runner',
    }),
    version: t.String({
      example: '0',
      description: 'The version of the runner (deprecated in favor of apiVersion)',
      deprecated: true,
    }),
    apiVersion: t.String({
      example: '0',
      description: 'The api version of the runner',
      deprecated: true,
    }),
    runnerClass: RunnerClassSchema,
    appVersion: t.Optional(
      t.String({
        example: 'v0.0.0-dev',
        description: 'The app version of the runner',
        deprecated: true,
      }),
    ),
    apiKey: t.String({ example: 'dtn_1234567890', description: 'The API key for the runner' }),
    regionType: t.Optional(RegionTypeSchema),
  },
  {
    example: {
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
  },
)

export const RunnerSnapshotDtoSchema = t.Object(
  {
    runnerSnapshotId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Runner snapshot ID',
    }),
    runnerId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Runner ID',
    }),
    runnerDomain: t.Optional(
      t.String({ example: 'runner.example.com', description: 'Runner domain' }),
    ),
  },
  {
    example: {
      runnerDomain: 'runner.example.com',
      runnerId: '123e4567-e89b-12d3-a456-426614174000',
      runnerSnapshotId: '123e4567-e89b-12d3-a456-426614174000',
    },
  },
)

export const RunnerSchema = t.Object(
  {
    id: t.String({ example: 'runner123', description: 'The ID of the runner' }),
    domain: t.Optional(
      t.String({ example: 'runner1.example.com', description: 'The domain of the runner' }),
    ),
    apiUrl: t.Optional(
      t.String({
        example: 'https://api.runner1.example.com',
        description: 'The API URL of the runner',
      }),
    ),
    proxyUrl: t.Optional(
      t.String({
        example: 'https://proxy.runner1.example.com',
        description: 'The proxy URL of the runner',
      }),
    ),
    cpu: t.Number({ example: 8, description: 'The CPU capacity of the runner' }),
    memory: t.Number({ example: 16, description: 'The memory capacity of the runner in GiB' }),
    disk: t.Number({ example: 100, description: 'The disk capacity of the runner in GiB' }),
    gpu: t.Optional(t.Number({ example: 1, description: 'The GPU capacity of the runner' })),
    gpuType: t.Optional(t.String({ description: 'The type of GPU' })),
    sandboxClass: t.Optional(SandboxClassSchema),
    currentCpuUsagePercentage: t.Optional(
      t.Number({ example: 45.6, description: 'Current CPU usage percentage' }),
    ),
    currentMemoryUsagePercentage: t.Optional(
      t.Number({ example: 68.2, description: 'Current RAM usage percentage' }),
    ),
    currentDiskUsagePercentage: t.Optional(
      t.Number({ example: 33.8, description: 'Current disk usage percentage' }),
    ),
    currentAllocatedCpu: t.Optional(
      t.Number({ example: 4000, description: 'Current allocated CPU' }),
    ),
    currentAllocatedMemoryGiB: t.Optional(
      t.Number({ example: 8000, description: 'Current allocated memory in GiB' }),
    ),
    currentAllocatedDiskGiB: t.Optional(
      t.Number({ example: 50000, description: 'Current allocated disk in GiB' }),
    ),
    currentSnapshotCount: t.Optional(
      t.Number({ example: 12, description: 'Current snapshot count' }),
    ),
    currentStartedSandboxes: t.Optional(
      t.Number({ example: 5, description: 'Current number of started sandboxes' }),
    ),
    availabilityScore: t.Optional(
      t.Number({ example: 85, description: 'Runner availability score' }),
    ),
    region: t.String({ example: 'us', description: 'The region of the runner' }),
    name: t.String({ example: 'runner1', description: 'The name of the runner' }),
    state: RunnerStateSchema,
    lastChecked: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last time the runner was checked',
      }),
    ),
    unschedulable: t.Boolean({
      example: false,
      description: 'Whether the runner is unschedulable',
    }),
    tags: t.Array(t.String(), {
      example: ['gpu', 'us-east'],
      description: 'Tags associated with the runner',
    }),
    createdAt: t.String({
      example: '2023-10-01T12:00:00Z',
      description: 'The creation timestamp of the runner',
    }),
    updatedAt: t.String({
      example: '2023-10-01T12:00:00Z',
      description: 'The last update timestamp of the runner',
    }),
    version: t.String({
      example: '0',
      description: 'The version of the runner (deprecated in favor of apiVersion)',
      deprecated: true,
    }),
    apiVersion: t.String({
      example: '0',
      description: 'The api version of the runner',
      deprecated: true,
    }),
    runnerClass: RunnerClassSchema,
    appVersion: t.Optional(
      t.String({
        example: 'v0.0.0-dev',
        description: 'The app version of the runner',
        deprecated: true,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const RunnerHealthMetricsSchema = t.Object({
  currentCpuLoadAverage: t.Number({ example: 0.98, description: 'Current CPU load average' }),
  currentCpuUsagePercentage: t.Number({
    example: 45.5,
    description: 'Current CPU usage percentage',
  }),
  currentMemoryUsagePercentage: t.Number({
    example: 60.2,
    description: 'Current memory usage percentage',
  }),
  currentDiskUsagePercentage: t.Number({
    example: 35.8,
    description: 'Current disk usage percentage',
  }),
  currentAllocatedCpu: t.Number({ example: 8, description: 'Currently allocated CPU cores' }),
  currentAllocatedMemoryGiB: t.Number({
    example: 16,
    description: 'Currently allocated memory in GiB',
  }),
  currentAllocatedDiskGiB: t.Number({
    example: 100,
    description: 'Currently allocated disk in GiB',
  }),
  currentSnapshotCount: t.Number({
    example: 5,
    description: 'Number of snapshots currently stored',
  }),
  currentStartedSandboxes: t.Number({ example: 10, description: 'Number of started sandboxes' }),
  cpu: t.Number({ example: 8, description: 'Total CPU cores on the runner' }),
  memoryGiB: t.Number({ example: 16, description: 'Total RAM in GiB on the runner' }),
  diskGiB: t.Number({ example: 100, description: 'Total disk space in GiB on the runner' }),
  gpu: t.Optional(t.Number({ example: 4, description: 'Total number of GPUs on the runner' })),
  gpuType: t.Optional(
    t.String({ example: 'NVIDIA H100 80GB HBM3', description: 'GPU model name' }),
  ),
})

export const RunnerServiceHealthSchema = t.Object(
  {
    serviceName: t.String({ example: 'runner', description: 'Name of the service being checked' }),
    healthy: t.Boolean({ example: false, description: 'Whether the service is healthy' }),
    errorReason: t.Optional(
      t.String({
        example: 'Cannot connect to the runner',
        description: 'Error reason if the service is unhealthy',
      }),
    ),
  },
  {
    example: { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
  },
)

export const RunnerHealthcheckSchema = t.Object(
  {
    metrics: t.Optional(RunnerHealthMetricsSchema),
    serviceHealth: t.Optional(
      t.Array(RunnerServiceHealthSchema, {
        description: 'Health status of individual services on the runner',
      }),
    ),
    domain: t.Optional(
      t.String({ example: 'runner-123.daytona.example.com', description: 'Runner domain' }),
    ),
    proxyUrl: t.Optional(
      t.String({
        example: 'http://proxy.daytona.example.com:8080',
        description: 'Runner proxy URL',
      }),
    ),
    apiUrl: t.Optional(
      t.String({ example: 'http://api.daytona.example.com:8080', description: 'Runner API URL' }),
    ),
    appVersion: t.String({ example: 'v0.0.0-dev', description: 'Runner app version' }),
  },
  {
    example: {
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
  },
)

export const ProjectDirResponseSchema = t.Object(
  { dir: t.Optional(t.String()) },
  { example: { dir: 'dir' } },
)

export const UserHomeDirResponseSchema = t.Object(
  { dir: t.Optional(t.String()) },
  { example: { dir: 'dir' } },
)

export const WorkDirResponseSchema = t.Object(
  { dir: t.Optional(t.String()) },
  { example: { dir: 'dir' } },
)

export const FileInfoSchema = t.Object(
  {
    name: t.String(),
    isDir: t.Boolean(),
    size: t.Number(),
    modTime: t.String(),
    mode: t.String(),
    permissions: t.String(),
    owner: t.String(),
    group: t.String(),
  },
  {
    example: {
      mode: 'mode',
      owner: 'owner',
      size: 0.8008281904610115,
      modTime: 'modTime',
      permissions: 'permissions',
      name: 'name',
      isDir: true,
      group: 'group',
    },
  },
)

export const DownloadFilesSchema = t.Object(
  { paths: t.Array(t.String(), { description: 'List of remote file paths to download' }) },
  { example: { paths: ['paths', 'paths'] } },
)

export const MatchSchema = t.Object(
  { file: t.String(), line: t.Number(), content: t.String() },
  { example: { file: 'file', line: 0.8008281904610115, content: 'content' } },
)

export const ReplaceRequestSchema = t.Object(
  { files: t.Array(t.String()), pattern: t.String(), newValue: t.String() },
  { example: { newValue: 'newValue', pattern: 'pattern', files: ['files', 'files'] } },
)

export const ReplaceResultSchema = t.Object(
  { file: t.Optional(t.String()), success: t.Optional(t.Boolean()), error: t.Optional(t.String()) },
  { example: { file: 'file', success: true, error: 'error' } },
)

export const SearchFilesResponseSchema = t.Object(
  { files: t.Array(t.String()) },
  { example: { files: ['files', 'files'] } },
)

export const UploadFileSchema = t.Object({ file: t.File(), path: t.String() })

export const GitAddRequestSchema = t.Object(
  {
    path: t.String(),
    files: t.Array(t.String(), { description: 'files to add (use . for all files)' }),
  },
  { example: { path: 'path', files: ['files', 'files'] } },
)

export const ListBranchResponseSchema = t.Object(
  { branches: t.Array(t.String()) },
  { example: { branches: ['branches', 'branches'] } },
)

export const GitBranchRequestSchema = t.Object(
  { path: t.String(), name: t.String() },
  { example: { path: 'path', name: 'name' } },
)

export const GitDeleteBranchRequestSchema = t.Object(
  { path: t.String(), name: t.String() },
  { example: { path: 'path', name: 'name' } },
)

export const GitCloneRequestSchema = t.Object(
  {
    url: t.String(),
    path: t.String(),
    username: t.Optional(t.String()),
    password: t.Optional(t.String()),
    branch: t.Optional(t.String()),
    commit_id: t.Optional(t.String()),
  },
  {
    example: {
      path: 'path',
      password: 'password',
      branch: 'branch',
      commit_id: 'commit_id',
      url: 'url',
      username: 'username',
    },
  },
)

export const GitCommitRequestSchema = t.Object(
  {
    path: t.String(),
    message: t.String(),
    author: t.String(),
    email: t.String(),
    allow_empty: t.Optional(
      t.Boolean({
        description: 'Allow creating an empty commit when no changes are staged',
        default: false,
      }),
    ),
  },
  {
    example: {
      path: 'path',
      author: 'author',
      message: 'message',
      email: 'email',
      allow_empty: false,
    },
  },
)

export const GitCommitResponseSchema = t.Object({ hash: t.String() }, { example: { hash: 'hash' } })

export const GitCommitInfoSchema = t.Object(
  {
    hash: t.String(),
    message: t.String(),
    author: t.String(),
    email: t.String(),
    timestamp: t.String(),
  },
  {
    example: {
      author: 'author',
      message: 'message',
      hash: 'hash',
      email: 'email',
      timestamp: 'timestamp',
    },
  },
)

export const GitRepoRequestSchema = t.Object(
  { path: t.String(), username: t.Optional(t.String()), password: t.Optional(t.String()) },
  { example: { path: 'path', password: 'password', username: 'username' } },
)

export const GitCheckoutRequestSchema = t.Object(
  { path: t.String(), branch: t.String() },
  { example: { path: 'path', branch: 'branch' } },
)

export const FileStatusSchema = t.Object(
  { name: t.String(), staging: t.String(), worktree: t.String(), extra: t.String() },
  { example: { extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' } },
)

export const GitStatusSchema = t.Object(
  {
    currentBranch: t.String(),
    fileStatus: t.Array(FileStatusSchema),
    ahead: t.Optional(t.Number()),
    behind: t.Optional(t.Number()),
    branchPublished: t.Optional(t.Boolean()),
  },
  {
    example: {
      behind: 6.027456183070403,
      fileStatus: [
        { extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' },
        { extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' },
      ],
      ahead: 0.8008281904610115,
      branchPublished: true,
      currentBranch: 'currentBranch',
    },
  },
)

export const ExecuteRequestSchema = t.Object(
  {
    command: t.String(),
    cwd: t.Optional(t.String({ description: 'Current working directory' })),
    timeout: t.Optional(t.Number({ description: 'Timeout in seconds, defaults to 10 seconds' })),
  },
  { example: { cwd: 'cwd', command: 'command', timeout: 0.8008281904610115 } },
)

export const ExecuteResponseSchema = t.Object(
  {
    exitCode: t.Number({ example: 0, description: 'Exit code' }),
    result: t.String({ example: 'Command output here', description: 'Command output' }),
  },
  { example: { result: 'Command output here', exitCode: 0 } },
)

export const CommandSchema = t.Object(
  {
    id: t.String({ example: 'cmd-123', description: 'The ID of the command' }),
    command: t.String({ example: 'ls -la', description: 'The command that was executed' }),
    exitCode: t.Optional(t.Number({ example: 0, description: 'The exit code of the command' })),
  },
  { example: { exitCode: 0, id: 'cmd-123', command: 'ls -la' } },
)

export const SessionSchema = t.Object(
  {
    sessionId: t.String({ example: 'session-123', description: 'The ID of the session' }),
    commands: t.Union([
      t.Array(CommandSchema, { description: 'The list of commands executed in this session' }),
      t.Null(),
    ]),
  },
  {
    example: {
      sessionId: 'session-123',
      commands: [
        { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
        { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
      ],
    },
  },
)

export const CreateSessionRequestSchema = t.Object(
  { sessionId: t.String({ example: 'session-123', description: 'The ID of the session' }) },
  { example: { sessionId: 'session-123' } },
)

export const SessionExecuteRequestSchema = t.Object(
  {
    command: t.String({ example: 'ls -la', description: 'The command to execute' }),
    runAsync: t.Optional(
      t.Boolean({ example: false, description: 'Whether to execute the command asynchronously' }),
    ),
    async: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        deprecated: true,
      }),
    ),
  },
  { example: { async: false, command: 'ls -la', runAsync: false } },
)

export const SessionExecuteResponseSchema = t.Object(
  {
    cmdId: t.Optional(
      t.String({ example: 'cmd-123', description: 'The ID of the executed command' }),
    ),
    output: t.Optional(
      t.String({
        example: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
        description: 'The output of the executed command marked with stdout and stderr prefixes',
      }),
    ),
    exitCode: t.Optional(
      t.Number({ example: 0, description: 'The exit code of the executed command' }),
    ),
  },
  {
    example: {
      output: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
      cmdId: 'cmd-123',
      exitCode: 0,
    },
  },
)

export const PtySessionInfoSchema = t.Object(
  {
    id: t.String({
      example: 'pty-session-12345',
      description: 'The unique identifier for the PTY session',
    }),
    cwd: t.String({
      example: '/home/user',
      description:
        "Starting directory for the PTY session, defaults to the sandbox's working directory",
    }),
    envs: t.Object(
      {},
      {
        example: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
        description: 'Environment variables for the PTY session',
      },
    ),
    cols: t.Number({ example: 80, description: 'Number of terminal columns' }),
    rows: t.Number({ example: 24, description: 'Number of terminal rows' }),
    createdAt: t.String({
      example: '2024-01-15T10:30:45Z',
      description: 'When the PTY session was created',
    }),
    active: t.Boolean({
      example: true,
      description: 'Whether the PTY session is currently active',
    }),
    lazyStart: t.Boolean({
      example: false,
      description:
        'Whether the PTY session uses lazy start (only start when first client connects)',
      default: false,
    }),
  },
  {
    example: {
      cwd: '/home/user',
      createdAt: '2024-01-15T10:30:45Z',
      lazyStart: false,
      envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
      active: true,
      id: 'pty-session-12345',
      rows: 24,
      cols: 80,
    },
  },
)

export const PtyListResponseSchema = t.Object(
  { sessions: t.Array(PtySessionInfoSchema, { description: 'List of active PTY sessions' }) },
  {
    example: {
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
  },
)

export const PtyCreateRequestSchema = t.Object(
  {
    id: t.String({
      example: 'pty-session-12345',
      description: 'The unique identifier for the PTY session',
    }),
    cwd: t.Optional(
      t.String({
        example: '/home/user',
        description:
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
      }),
    ),
    envs: t.Optional(
      t.Object(
        {},
        {
          example: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
          description: 'Environment variables for the PTY session',
        },
      ),
    ),
    cols: t.Optional(t.Number({ example: 80, description: 'Number of terminal columns' })),
    rows: t.Optional(t.Number({ example: 24, description: 'Number of terminal rows' })),
    lazyStart: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether to start the PTY session lazily (only start when first client connects)',
        default: false,
      }),
    ),
  },
  {
    example: {
      cwd: '/home/user',
      lazyStart: false,
      envs: { TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' },
      id: 'pty-session-12345',
      rows: 24,
      cols: 80,
    },
  },
)

export const PtyCreateResponseSchema = t.Object(
  {
    sessionId: t.String({
      example: 'pty-session-12345',
      description: 'The unique identifier for the created PTY session',
    }),
  },
  { example: { sessionId: 'pty-session-12345' } },
)

export const PtyResizeRequestSchema = t.Object(
  {
    cols: t.Number({ example: 80, description: 'Number of terminal columns' }),
    rows: t.Number({ example: 24, description: 'Number of terminal rows' }),
  },
  { example: { rows: 24, cols: 80 } },
)

export const PositionSchema = t.Object(
  { line: t.Number(), character: t.Number() },
  { example: { character: 6.027456183070403, line: 0.8008281904610115 } },
)

export const CompletionContextSchema = t.Object(
  { triggerKind: t.Number(), triggerCharacter: t.Optional(t.String()) },
  { example: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 } },
)

export const LspCompletionParamsSchema = t.Object(
  {
    languageId: t.String({ description: 'Language identifier' }),
    pathToProject: t.String({ description: 'Path to the project' }),
    uri: t.String({ description: 'Document URI' }),
    position: PositionSchema,
    context: t.Optional(CompletionContextSchema),
  },
  {
    example: {
      pathToProject: 'pathToProject',
      languageId: 'languageId',
      context: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 },
      position: { character: 6.027456183070403, line: 0.8008281904610115 },
      uri: 'uri',
    },
  },
)

export const CompletionItemSchema = t.Object(
  {
    label: t.String(),
    kind: t.Optional(t.Number()),
    detail: t.Optional(t.String()),
    documentation: t.Optional(t.Object({})),
    sortText: t.Optional(t.String()),
    filterText: t.Optional(t.String()),
    insertText: t.Optional(t.String()),
  },
  {
    example: {
      insertText: 'insertText',
      kind: 0.8008281904610115,
      sortText: 'sortText',
      documentation: '{}',
      label: 'label',
      detail: 'detail',
      filterText: 'filterText',
    },
  },
)

export const CompletionListSchema = t.Object(
  { isIncomplete: t.Boolean(), items: t.Array(CompletionItemSchema) },
  {
    example: {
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
  },
)

export const LspDocumentRequestSchema = t.Object(
  {
    languageId: t.String({ description: 'Language identifier' }),
    pathToProject: t.String({ description: 'Path to the project' }),
    uri: t.String({ description: 'Document URI' }),
  },
  { example: { pathToProject: 'pathToProject', languageId: 'languageId', uri: 'uri' } },
)

export const RangeSchema = t.Object(
  { start: PositionSchema, end: PositionSchema },
  {
    example: {
      start: { character: 6.027456183070403, line: 0.8008281904610115 },
      end: { character: 6.027456183070403, line: 0.8008281904610115 },
    },
  },
)

export const LspLocationSchema = t.Object(
  { range: RangeSchema, uri: t.String() },
  {
    example: {
      range: {
        start: { character: 6.027456183070403, line: 0.8008281904610115 },
        end: { character: 6.027456183070403, line: 0.8008281904610115 },
      },
      uri: 'uri',
    },
  },
)

export const LspSymbolSchema = t.Object(
  { kind: t.Number(), location: LspLocationSchema, name: t.String() },
  {
    example: {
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
  },
)

export const LspServerRequestSchema = t.Object(
  {
    languageId: t.String({ description: 'Language identifier' }),
    pathToProject: t.String({ description: 'Path to the project' }),
  },
  { example: { pathToProject: 'pathToProject', languageId: 'languageId' } },
)

export const ComputerUseStartResponseSchema = t.Object(
  {
    message: t.String({
      example: 'Computer use processes started successfully',
      description: 'A message indicating the result of starting computer use processes',
    }),
    status: t.Object(
      {},
      {
        example: {
          xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
          xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
          x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
          novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
        },
        description: 'Status information about all VNC desktop processes after starting',
      },
    ),
  },
  {
    example: {
      message: 'Computer use processes started successfully',
      status: {
        xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
        xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
        x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
        novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
      },
    },
  },
)

export const ComputerUseStopResponseSchema = t.Object(
  {
    message: t.String({
      example: 'Computer use processes stopped successfully',
      description: 'A message indicating the result of stopping computer use processes',
    }),
    status: t.Object(
      {},
      {
        example: {
          xvfb: { running: false, priority: 100, autoRestart: true },
          xfce4: { running: false, priority: 200, autoRestart: true },
          x11vnc: { running: false, priority: 300, autoRestart: true },
          novnc: { running: false, priority: 400, autoRestart: true },
        },
        description: 'Status information about all VNC desktop processes after stopping',
      },
    ),
  },
  {
    example: {
      message: 'Computer use processes stopped successfully',
      status: {
        xvfb: { running: false, priority: 100, autoRestart: true },
        xfce4: { running: false, priority: 200, autoRestart: true },
        x11vnc: { running: false, priority: 300, autoRestart: true },
        novnc: { running: false, priority: 400, autoRestart: true },
      },
    },
  },
)

export const ComputerUseStatusResponseSchema = t.Object(
  {
    status: t.UnionEnum(['active', 'partial', 'inactive', 'error'], {
      example: 'active',
      description: 'Status of computer use services (active, partial, inactive, error)',
      default: undefined,
    }),
  },
  { example: { status: 'active' } },
)

export const ProcessStatusResponseSchema = t.Object(
  {
    processName: t.String({
      example: 'xfce4',
      description: 'The name of the VNC process being checked',
    }),
    running: t.Boolean({
      example: true,
      description: 'Whether the specified VNC process is currently running',
    }),
  },
  { example: { running: true, processName: 'xfce4' } },
)

export const ProcessRestartResponseSchema = t.Object(
  {
    message: t.String({
      example: 'Process xfce4 restarted successfully',
      description: 'A message indicating the result of restarting the process',
    }),
    processName: t.String({
      example: 'xfce4',
      description: 'The name of the VNC process that was restarted',
    }),
  },
  { example: { processName: 'xfce4', message: 'Process xfce4 restarted successfully' } },
)

export const ProcessLogsResponseSchema = t.Object(
  {
    processName: t.String({
      example: 'novnc',
      description: 'The name of the VNC process whose logs were retrieved',
    }),
    logs: t.String({
      example: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080',
      description: 'The log output from the specified VNC process',
    }),
  },
  {
    example: {
      processName: 'novnc',
      logs: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080',
    },
  },
)

export const ProcessErrorsResponseSchema = t.Object(
  {
    processName: t.String({
      example: 'x11vnc',
      description: 'The name of the VNC process whose error logs were retrieved',
    }),
    errors: t.String({
      example: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901',
      description: 'The error log output from the specified VNC process',
    }),
  },
  {
    example: {
      processName: 'x11vnc',
      errors: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901',
    },
  },
)

export const MousePositionSchema = t.Object(
  {
    x: t.Number({ example: 100, description: 'The X coordinate of the mouse cursor position' }),
    y: t.Number({ example: 200, description: 'The Y coordinate of the mouse cursor position' }),
  },
  { example: { x: 100, y: 200 } },
)

export const MouseMoveRequestSchema = t.Object(
  {
    x: t.Number({
      example: 150,
      description: 'The target X coordinate to move the mouse cursor to',
    }),
    y: t.Number({
      example: 250,
      description: 'The target Y coordinate to move the mouse cursor to',
    }),
  },
  { example: { x: 150, y: 250 } },
)

export const MouseMoveResponseSchema = t.Object(
  {
    x: t.Number({
      example: 150,
      description: 'The actual X coordinate where the mouse cursor ended up',
    }),
    y: t.Number({
      example: 250,
      description: 'The actual Y coordinate where the mouse cursor ended up',
    }),
  },
  { example: { x: 150, y: 250 } },
)

export const MouseClickRequestSchema = t.Object(
  {
    x: t.Number({ example: 100, description: 'The X coordinate where to perform the mouse click' }),
    y: t.Number({ example: 200, description: 'The Y coordinate where to perform the mouse click' }),
    button: t.Optional(
      t.String({
        example: 'left',
        description: 'The mouse button to click (left, right, middle). Defaults to left',
      }),
    ),
    double: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether to perform a double-click instead of a single click',
      }),
    ),
  },
  { example: { button: 'left', double: false, x: 100, y: 200 } },
)

export const MouseClickResponseSchema = t.Object(
  {
    x: t.Number({ example: 100, description: 'The actual X coordinate where the click occurred' }),
    y: t.Number({ example: 200, description: 'The actual Y coordinate where the click occurred' }),
  },
  { example: { x: 100, y: 200 } },
)

export const MouseDragRequestSchema = t.Object(
  {
    startX: t.Number({
      example: 100,
      description: 'The starting X coordinate for the drag operation',
    }),
    startY: t.Number({
      example: 200,
      description: 'The starting Y coordinate for the drag operation',
    }),
    endX: t.Number({ example: 300, description: 'The ending X coordinate for the drag operation' }),
    endY: t.Number({ example: 400, description: 'The ending Y coordinate for the drag operation' }),
    button: t.Optional(
      t.String({
        example: 'left',
        description: 'The mouse button to use for dragging (left, right, middle). Defaults to left',
      }),
    ),
  },
  { example: { button: 'left', endY: 400, endX: 300, startY: 200, startX: 100 } },
)

export const MouseDragResponseSchema = t.Object(
  {
    x: t.Number({ example: 300, description: 'The actual X coordinate where the drag ended' }),
    y: t.Number({ example: 400, description: 'The actual Y coordinate where the drag ended' }),
  },
  { example: { x: 300, y: 400 } },
)

export const MouseScrollRequestSchema = t.Object(
  {
    x: t.Number({
      example: 100,
      description: 'The X coordinate where to perform the scroll operation',
    }),
    y: t.Number({
      example: 200,
      description: 'The Y coordinate where to perform the scroll operation',
    }),
    direction: t.String({ example: 'down', description: 'The scroll direction (up, down)' }),
    amount: t.Optional(
      t.Number({ example: 3, description: 'The number of scroll units to scroll. Defaults to 1' }),
    ),
  },
  { example: { amount: 3, x: 100, y: 200, direction: 'down' } },
)

export const MouseScrollResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Whether the mouse scroll operation was successful',
    }),
  },
  { example: { success: true } },
)

export const KeyboardTypeRequestSchema = t.Object(
  {
    text: t.String({
      example: 'Hello, World!',
      description: 'The text to type using the keyboard',
    }),
    delay: t.Optional(
      t.Number({
        example: 100,
        description: 'Delay in milliseconds between keystrokes. Defaults to 0',
      }),
    ),
  },
  { example: { delay: 100, text: 'Hello, World!' } },
)

export const KeyboardPressRequestSchema = t.Object(
  {
    key: t.String({
      example: 'enter',
      description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
    }),
    modifiers: t.Optional(
      t.Array(t.String(), {
        example: ['ctrl', 'shift'],
        description:
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
      }),
    ),
  },
  { example: { modifiers: ['ctrl', 'shift'], key: 'enter' } },
)

export const KeyboardHotkeyRequestSchema = t.Object(
  {
    keys: t.String({
      example: 'ctrl+c',
      description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
    }),
  },
  { example: { keys: 'ctrl+c' } },
)

export const ScreenshotResponseSchema = t.Object(
  {
    screenshot: t.String({
      example:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      description: 'Base64 encoded screenshot image data',
    }),
    cursorPosition: t.Optional(
      t.Object(
        {},
        {
          example: { x: 500, y: 300 },
          description: 'The current cursor position when the screenshot was taken',
        },
      ),
    ),
    sizeBytes: t.Optional(
      t.Number({ example: 24576, description: 'The size of the screenshot data in bytes' }),
    ),
  },
  {
    example: {
      cursorPosition: { x: 500, y: 300 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 24576,
    },
  },
)

export const RegionScreenshotResponseSchema = t.Object(
  {
    screenshot: t.String({
      example:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      description: 'Base64 encoded screenshot image data of the specified region',
    }),
    cursorPosition: t.Optional(
      t.Object(
        {},
        {
          example: { x: 500, y: 300 },
          description: 'The current cursor position when the region screenshot was taken',
        },
      ),
    ),
    sizeBytes: t.Optional(
      t.Number({ example: 24576, description: 'The size of the screenshot data in bytes' }),
    ),
  },
  {
    example: {
      cursorPosition: { x: 500, y: 300 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 24576,
    },
  },
)

export const CompressedScreenshotResponseSchema = t.Object(
  {
    screenshot: t.String({
      example:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      description: 'Base64 encoded compressed screenshot image data',
    }),
    cursorPosition: t.Optional(
      t.Object(
        {},
        {
          example: { x: 250, y: 150 },
          description: 'The current cursor position when the compressed screenshot was taken',
        },
      ),
    ),
    sizeBytes: t.Optional(
      t.Number({
        example: 12288,
        description: 'The size of the compressed screenshot data in bytes',
      }),
    ),
  },
  {
    example: {
      cursorPosition: { x: 250, y: 150 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 12288,
    },
  },
)

export const DisplayInfoResponseSchema = t.Object(
  {
    displays: t.Array(t.Object({}), {
      example: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }],
      description: 'Array of display information for all connected displays',
    }),
  },
  { example: { displays: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }] } },
)

export const WindowsResponseSchema = t.Object(
  {
    windows: t.Array(t.Object({}), {
      example: [{ id: 12345, title: 'Terminal' }],
      description: 'Array of window information for all visible windows',
    }),
    count: t.Number({ example: 5, description: 'The total number of windows found' }),
  },
  { example: { count: 5, windows: [{ id: 12345, title: 'Terminal' }] } },
)

export const CreateSnapshotSchema = t.Object(
  {
    name: t.String({ example: 'ubuntu-4vcpu-8ram-100gb', description: 'The name of the snapshot' }),
    imageName: t.Optional(
      t.String({ example: 'ubuntu:22.04', description: 'The image name of the snapshot' }),
    ),
    entrypoint: t.Optional(
      t.Array(t.String(), {
        example: 'sleep infinity',
        description: 'The entrypoint command for the snapshot',
      }),
    ),
    cpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'CPU cores allocated to the resulting sandbox',
      }),
    ),
    gpu: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'GPU units allocated to the resulting sandbox',
      }),
    ),
    gpuType: t.Optional(
      t.Array(GpuTypeSchema, {
        example: ['H100'],
        description: 'Preferred GPU type for the resulting sandbox.',
      }),
    ),
    memory: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Memory allocated to the resulting sandbox in GB',
      }),
    ),
    disk: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Disk space allocated to the sandbox in GB',
      }),
    ),
    buildInfo: t.Optional(CreateBuildInfoSchema),
    regionId: t.Optional(
      t.String({
        description:
          'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
      }),
    ),
    sandboxClass: t.Optional(SandboxClassSchema),
  },
  {
    example: {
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
  },
)

export const SnapshotStateSchema = t.UnionEnum(
  ['building', 'pending', 'pulling', 'active', 'inactive', 'error', 'build_failed', 'removing'],
  { default: undefined },
)

export const SnapshotDtoSchema = t.Object(
  {
    id: t.String(),
    organizationId: t.Optional(t.String()),
    general: t.Boolean(),
    name: t.String(),
    imageName: t.Optional(t.String()),
    state: SnapshotStateSchema,
    size: t.Union([t.Number(), t.Null()]),
    entrypoint: t.Union([t.Array(t.String()), t.Null()]),
    cpu: t.Number(),
    gpu: t.Number(),
    gpuType: t.Optional(GpuTypeSchema),
    mem: t.Number(),
    disk: t.Number(),
    errorReason: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    updatedAt: t.Date(),
    lastUsedAt: t.Union([t.Date(), t.Null()]),
    buildInfo: t.Optional(BuildInfoSchema),
    regionIds: t.Optional(
      t.Array(t.String(), { description: 'IDs of regions where the snapshot is available' }),
    ),
    initialRunnerId: t.Optional(
      t.String({ example: 'runner123', description: 'The initial runner ID of the snapshot' }),
    ),
    ref: t.Optional(
      t.String({ example: 'daytonaio/sandbox:latest', description: 'The snapshot reference' }),
    ),
    sandboxClass: t.Optional(
      t.UnionEnum(['linux-vm', 'container', 'android', 'windows'], {
        example: 'linux-vm',
        description: 'The sandbox class of the snapshot',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PaginatedSnapshotsSchema = t.Object(
  {
    items: t.Array(SnapshotDtoSchema),
    total: t.Number(),
    page: t.Number(),
    totalPages: t.Number(),
  },
  {
    example: {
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
  },
)

export const VolumeStateSchema = t.UnionEnum(
  ['creating', 'ready', 'pending_create', 'pending_delete', 'deleting', 'deleted', 'error'],
  { description: 'Volume state', default: undefined },
)

export const VolumeDtoSchema = t.Object(
  {
    id: t.String({ example: 'vol-12345678', description: 'Volume ID' }),
    name: t.String({ example: 'my-volume', description: 'Volume name' }),
    organizationId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Organization ID',
    }),
    state: VolumeStateSchema,
    createdAt: t.String({ example: '2023-01-01T00:00:00.000Z', description: 'Creation timestamp' }),
    updatedAt: t.String({
      example: '2023-01-01T00:00:00.000Z',
      description: 'Last update timestamp',
    }),
    lastUsedAt: t.Optional(
      t.Union([
        t.String({ example: '2023-01-01T00:00:00.000Z', description: 'Last used timestamp' }),
        t.Null(),
      ]),
    ),
    errorReason: t.Union([
      t.String({
        example: 'Error processing volume',
        description: 'The error reason of the volume',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      organizationId: '123e4567-e89b-12d3-a456-426614174000',
      createdAt: '2023-01-01T00:00:00.000Z',
      lastUsedAt: '2023-01-01T00:00:00.000Z',
      errorReason: 'Error processing volume',
      name: 'my-volume',
      id: 'vol-12345678',
      state: 'ready',
      updatedAt: '2023-01-01T00:00:00.000Z',
    },
  },
)

export const CreateVolumeSchema = t.Object({ name: t.String() }, { example: { name: 'name' } })

export const JobStatusSchema = t.UnionEnum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'], {
  default: undefined,
})

export const JobTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The type of the job', default: undefined },
)

export const JobSchema = t.Object(
  {
    id: t.String({ example: 'job123', description: 'The ID of the job' }),
    type: JobTypeSchema,
    status: JobStatusSchema,
    resourceType: t.UnionEnum(['SANDBOX', 'SNAPSHOT', 'BACKUP'], {
      example: 'SANDBOX',
      description: 'The type of resource this job operates on',
      default: undefined,
    }),
    resourceId: t.String({
      example: 'sandbox123',
      description: 'The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)',
    }),
    payload: t.Optional(
      t.String({ description: 'Job-specific JSON-encoded payload data (operational metadata)' }),
    ),
    traceContext: t.Optional(
      t.Object(
        {},
        {
          example: { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' },
          description:
            'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
        },
      ),
    ),
    errorMessage: t.Optional(
      t.String({
        example: 'Failed to create sandbox',
        description: 'Error message if the job failed',
      }),
    ),
    createdAt: t.String({
      example: '2024-10-01T12:00:00Z',
      description: 'The creation timestamp of the job',
    }),
    updatedAt: t.Optional(
      t.String({
        example: '2024-10-01T12:00:00Z',
        description: 'The last update timestamp of the job',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PaginatedJobsSchema = t.Object(
  { items: t.Array(JobSchema), total: t.Number(), page: t.Number(), totalPages: t.Number() },
  {
    example: {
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
          traceContext: { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' },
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
          traceContext: { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' },
          status: 'PENDING',
          resourceType: 'SANDBOX',
          updatedAt: '2024-10-01T12:00:00Z',
        },
      ],
    },
  },
)

export const PollJobsResponseSchema = t.Object(
  { jobs: t.Array(JobSchema, { description: 'List of jobs' }) },
  {
    example: {
      jobs: [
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
  },
)

export const UpdateJobStatusSchema = t.Object(
  {
    status: JobStatusSchema,
    errorMessage: t.Optional(
      t.String({
        example: 'Failed to create sandbox',
        description: 'Error message if the job failed',
      }),
    ),
    resultMetadata: t.Optional(t.String({ description: 'Result metadata for the job' })),
  },
  {
    example: {
      resultMetadata: 'resultMetadata',
      errorMessage: 'Failed to create sandbox',
      status: 'IN_PROGRESS',
    },
  },
)

export const CreateDockerRegistrySchema = t.Object(
  {
    name: t.String({ description: 'Registry name' }),
    url: t.String({ description: 'Registry URL' }),
    username: t.String({ description: 'Registry username' }),
    password: t.String({ description: 'Registry password' }),
    project: t.Optional(t.String({ description: 'Registry project' })),
  },
  {
    example: {
      password: 'password',
      name: 'name',
      project: 'project',
      url: 'url',
      username: 'username',
    },
  },
)

export const DockerRegistrySchema = t.Object(
  {
    id: t.String({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'Registry ID' }),
    name: t.String({ example: 'My Docker Hub', description: 'Registry name' }),
    url: t.String({ example: 'https://registry.hub.docker.com', description: 'Registry URL' }),
    username: t.String({ example: 'username', description: 'Registry username' }),
    project: t.String({ example: 'my-project', description: 'Registry project' }),
    registryType: t.UnionEnum(['internal', 'organization', 'transient', 'backup'], {
      example: 'internal',
      description: 'Registry type',
      default: undefined,
    }),
    createdAt: t.Date({ example: '2024-01-31T12:00:00Z', description: 'Creation timestamp' }),
    updatedAt: t.Date({ example: '2024-01-31T12:00:00Z', description: 'Last update timestamp' }),
  },
  {
    example: {
      registryType: 'internal',
      createdAt: '2024-01-31T12:00:00Z',
      name: 'My Docker Hub',
      project: 'my-project',
      id: '123e4567-e89b-12d3-a456-426614174000',
      url: 'https://registry.hub.docker.com',
      username: 'username',
      updatedAt: '2024-01-31T12:00:00Z',
    },
  },
)

export const RegistryPushAccessDtoSchema = t.Object(
  {
    username: t.String({
      example: 'temp-user-123',
      description: 'Temporary username for registry authentication',
    }),
    secret: t.String({
      example: 'eyJhbGciOiJIUzI1NiIs...',
      description: 'Temporary secret for registry authentication',
    }),
    registryUrl: t.String({ example: 'registry.example.com', description: 'Registry URL' }),
    registryId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Registry ID',
    }),
    project: t.String({ example: 'library', description: 'Registry project ID' }),
    expiresAt: t.String({
      example: '2023-12-31T23:59:59Z',
      description: 'Token expiration time in ISO format',
    }),
  },
  {
    example: {
      registryUrl: 'registry.example.com',
      registryId: '123e4567-e89b-12d3-a456-426614174000',
      project: 'library',
      secret: 'eyJhbGciOiJIUzI1NiIs...',
      expiresAt: '2023-12-31T23:59:59Z',
      username: 'temp-user-123',
    },
  },
)

export const UpdateDockerRegistrySchema = t.Object(
  {
    name: t.String({ description: 'Registry name' }),
    url: t.String({ description: 'Registry URL' }),
    username: t.String({ description: 'Registry username' }),
    password: t.Optional(t.String({ description: 'Registry password' })),
    project: t.Optional(t.String({ description: 'Registry project' })),
  },
  {
    example: {
      password: 'password',
      name: 'name',
      project: 'project',
      url: 'url',
      username: 'username',
    },
  },
)

export const AdminCreateRunnerSchema = t.Object(
  {
    regionId: t.String(),
    name: t.String(),
    tags: t.Optional(
      t.Array(t.String(), {
        example: ['gpu', 'us-east'],
        description: 'Tags to associate with the runner',
      }),
    ),
    apiKey: t.String(),
    apiVersion: t.String({
      pattern: '^(0|2)$',
      example: '2',
      description: 'The api version of the runner to create',
    }),
    domain: t.Optional(
      t.String({ example: 'runner1.example.com', description: 'The domain of the runner' }),
    ),
    apiUrl: t.Optional(
      t.String({
        example: 'https://api.runner1.example.com',
        description: 'The API URL of the runner',
      }),
    ),
    proxyUrl: t.Optional(
      t.String({
        example: 'https://proxy.runner1.example.com',
        description: 'The proxy URL of the runner',
      }),
    ),
    cpu: t.Optional(t.Number({ example: 8, description: 'The CPU capacity of the runner' })),
    memoryGiB: t.Optional(
      t.Number({ example: 16, description: 'The memory capacity of the runner in GiB' }),
    ),
    diskGiB: t.Optional(
      t.Number({ example: 100, description: 'The disk capacity of the runner in GiB' }),
    ),
  },
  {
    example: {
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
  },
)

export const CreateOrganizationQuotaSchema = t.Object(
  {
    totalCpuQuota: t.Optional(t.Number()),
    totalMemoryQuota: t.Optional(t.Number()),
    totalDiskQuota: t.Optional(t.Number()),
    maxCpuPerSandbox: t.Optional(t.Number()),
    maxMemoryPerSandbox: t.Optional(t.Number()),
    maxDiskPerSandbox: t.Optional(t.Number()),
    snapshotQuota: t.Optional(t.Number()),
    maxSnapshotSize: t.Optional(t.Number()),
    volumeQuota: t.Optional(t.Number()),
  },
  {
    example: {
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
  },
)

export const CreateUserSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    email: t.Optional(t.String()),
    personalOrganizationQuota: t.Optional(CreateOrganizationQuotaSchema),
    personalOrganizationDefaultRegionId: t.Optional(t.String()),
    role: t.Optional(t.UnionEnum(['admin', 'user'], { default: undefined })),
    emailVerified: t.Optional(t.Boolean()),
  },
  {
    example: {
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
  },
)

export const WebhookEventSchema = t.UnionEnum(
  [
    'sandbox.created',
    'sandbox.state.updated',
    'snapshot.created',
    'snapshot.state.updated',
    'snapshot.removed',
    'volume.created',
    'volume.state.updated',
  ],
  { description: 'The type of event being sent', default: undefined },
)

export const SendWebhookDtoSchema = t.Object(
  {
    eventType: WebhookEventSchema,
    payload: t.Object(
      {},
      {
        example: { id: 'sandbox-123', name: 'My Sandbox' },
        description: 'The payload data to send',
      },
    ),
    eventId: t.Optional(
      t.String({
        example: 'evt_1234567890abcdef',
        description: 'Optional event ID for idempotency',
      }),
    ),
  },
  {
    example: {
      eventId: 'evt_1234567890abcdef',
      payload: { id: 'sandbox-123', name: 'My Sandbox' },
      eventType: 'sandbox.created',
    },
  },
)

export const SetSnapshotGeneralStatusDtoSchema = t.Object(
  { general: t.Boolean({ example: true, description: 'Whether the snapshot is general' }) },
  { example: { general: true } },
)

export const AuditLogSchema = t.Object(
  {
    id: t.String(),
    actorId: t.String(),
    actorEmail: t.String(),
    actorApiKeyPrefix: t.Optional(t.String()),
    actorApiKeySuffix: t.Optional(t.String()),
    organizationId: t.Optional(t.String()),
    action: t.String(),
    targetType: t.Optional(t.String()),
    targetId: t.Optional(t.String()),
    statusCode: t.Optional(t.Number()),
    errorMessage: t.Optional(t.String()),
    ipAddress: t.Optional(t.String()),
    userAgent: t.Optional(t.String()),
    source: t.Optional(t.String()),
    metadata: t.Optional(t.Object({})),
    createdAt: t.Date(),
  },
  {
    example: {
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
  },
)

export const PaginatedAuditLogsSchema = t.Object(
  {
    items: t.Array(AuditLogSchema),
    total: t.Number(),
    page: t.Number(),
    totalPages: t.Number(),
    nextToken: t.Optional(
      t.String({ description: 'Token for next page in cursor-based pagination' }),
    ),
  },
  {
    example: {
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
  },
)

export const CreateOrganizationRegionQuotaSchema = t.Object(
  {
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: t.Number(),
    totalMemoryQuota: t.Number(),
    totalDiskQuota: t.Number(),
    totalGpuQuota: t.Number(),
    allowedGpuTypes: t.Optional(t.Union([t.Array(GpuTypeSchema), t.Null()])),
    maxCpuPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxMemoryPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerNonEphemeralSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxCpuPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxMemoryPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
    maxDiskPerGpuSandbox: t.Optional(t.Union([t.Number(), t.Null()])),
  },
  {
    example: {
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
  },
)

export const WebhookAppPortalAccessSchema = t.Object(
  {
    token: t.String({
      example: 'appsk_...',
      description: 'The authentication token for the Svix consumer app portal',
    }),
    url: t.String({
      example: 'https://app.svix.com/app_1234567890',
      description: 'The URL to the webhook app portal',
    }),
  },
  { example: { url: 'https://app.svix.com/app_1234567890', token: 'appsk_...' } },
)

export const WebhookInitializationStatusSchema = t.Object(
  {
    organizationId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Organization ID',
    }),
    svixApplicationId: t.Union([
      t.String({ example: 'app_1234567890', description: 'The ID of the Svix application' }),
      t.Null(),
    ]),
    lastError: t.Union([
      t.String({
        example: 'Failed to create Svix application',
        description: 'The error reason for the last initialization attempt',
      }),
      t.Null(),
    ]),
    retryCount: t.Number({
      example: 3,
      description: 'The number of times the initialization has been attempted',
    }),
    createdAt: t.String({
      example: '2023-01-01T00:00:00.000Z',
      description: 'When the webhook initialization was created',
    }),
    updatedAt: t.String({
      example: '2023-01-01T00:00:00.000Z',
      description: 'When the webhook initialization was last updated',
    }),
  },
  {
    example: {
      organizationId: '123e4567-e89b-12d3-a456-426614174000',
      createdAt: '2023-01-01T00:00:00.000Z',
      lastError: 'Failed to create Svix application',
      retryCount: 3,
      svixApplicationId: 'app_1234567890',
      updatedAt: '2023-01-01T00:00:00.000Z',
    },
  },
)

export const StorageAccessDtoSchema = t.Object(
  {
    accessKey: t.String({
      example: 'temp-user-123',
      description: 'Access key for storage authentication',
    }),
    secret: t.String({
      example: 'abchbGciOiJIUzI1NiIs...',
      description: 'Secret key for storage authentication',
    }),
    sessionToken: t.String({
      example: 'eyJhbGciOiJIUzI1NiIs...',
      description: 'Session token for storage authentication',
    }),
    storageUrl: t.String({ example: 'storage.example.com', description: 'Storage URL' }),
    organizationId: t.String({
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Organization ID',
    }),
    bucket: t.String({ example: 'daytona', description: 'S3 bucket name' }),
  },
  {
    example: {
      organizationId: '123e4567-e89b-12d3-a456-426614174000',
      bucket: 'daytona',
      accessKey: 'temp-user-123',
      sessionToken: 'eyJhbGciOiJIUzI1NiIs...',
      secret: 'abchbGciOiJIUzI1NiIs...',
      storageUrl: 'storage.example.com',
    },
  },
)

export const LogEntrySchema = t.Object(
  {
    timestamp: t.String({ description: 'Timestamp of the log entry' }),
    body: t.String({ description: 'Log message body' }),
    severityText: t.String({ description: 'Severity level text (e.g., INFO, WARN, ERROR)' }),
    severityNumber: t.Optional(t.Number({ description: 'Severity level number' })),
    serviceName: t.String({ description: 'Service name that generated the log' }),
    resourceAttributes: t.Record(t.String(), t.String(), {
      description: 'Resource attributes from OTEL',
    }),
    logAttributes: t.Record(t.String(), t.String(), { description: 'Log-specific attributes' }),
    traceId: t.Optional(t.String({ description: 'Associated trace ID if available' })),
    spanId: t.Optional(t.String({ description: 'Associated span ID if available' })),
  },
  {
    example: {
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
  },
)

export const PaginatedLogsSchema = t.Object(
  {
    items: t.Array(LogEntrySchema, { description: 'List of log entries' }),
    total: t.Number({ description: 'Total number of log entries matching the query' }),
    page: t.Number({ description: 'Current page number' }),
    totalPages: t.Number({ description: 'Total number of pages' }),
  },
  {
    example: {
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
  },
)

export const TraceSummarySchema = t.Object(
  {
    traceId: t.String({ description: 'Unique trace identifier' }),
    rootSpanName: t.String({ description: 'Name of the root span' }),
    startTime: t.String({ description: 'Trace start time' }),
    endTime: t.String({ description: 'Trace end time' }),
    durationMs: t.Number({ description: 'Total duration in milliseconds' }),
    spanCount: t.Number({ description: 'Number of spans in this trace' }),
    statusCode: t.Optional(t.String({ description: 'Status code of the trace' })),
  },
  {
    example: {
      traceId: 'traceId',
      spanCount: 6.027456183070403,
      rootSpanName: 'rootSpanName',
      startTime: 'startTime',
      endTime: 'endTime',
      durationMs: 0.8008281904610115,
      statusCode: 'statusCode',
    },
  },
)

export const PaginatedTracesSchema = t.Object(
  {
    items: t.Array(TraceSummarySchema, { description: 'List of trace summaries' }),
    total: t.Number({ description: 'Total number of traces matching the query' }),
    page: t.Number({ description: 'Current page number' }),
    totalPages: t.Number({ description: 'Total number of pages' }),
  },
  {
    example: {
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
  },
)

export const TraceSpanSchema = t.Object(
  {
    traceId: t.String({ description: 'Trace identifier' }),
    spanId: t.String({ description: 'Span identifier' }),
    parentSpanId: t.Optional(t.String({ description: 'Parent span identifier' })),
    spanName: t.String({ description: 'Span name' }),
    timestamp: t.String({ description: 'Span start timestamp' }),
    durationNs: t.Number({ description: 'Span duration in nanoseconds' }),
    spanAttributes: t.Record(t.String(), t.String(), { description: 'Span attributes' }),
    statusCode: t.Optional(t.String({ description: 'Status code of the span' })),
    statusMessage: t.Optional(t.String({ description: 'Status message' })),
  },
  {
    example: {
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
  },
)

export const MetricDataPointSchema = t.Object(
  {
    timestamp: t.String({ description: 'Timestamp of the data point' }),
    value: t.Number({ description: 'Value at this timestamp' }),
  },
  { example: { value: 0.8008281904610115, timestamp: 'timestamp' } },
)

export const MetricSeriesSchema = t.Object(
  {
    metricName: t.String({ description: 'Name of the metric' }),
    dataPoints: t.Array(MetricDataPointSchema, { description: 'Data points for this metric' }),
  },
  {
    example: {
      metricName: 'metricName',
      dataPoints: [
        { value: 0.8008281904610115, timestamp: 'timestamp' },
        { value: 0.8008281904610115, timestamp: 'timestamp' },
      ],
    },
  },
)

export const MetricsResponseSchema = t.Object(
  { series: t.Array(MetricSeriesSchema, { description: 'List of metric series' }) },
  {
    example: {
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
  },
)

export const UploadFileDeprecatedRequestSchema = t.Object({ file: t.Optional(t.File()) })

export const AdminGetWebhookStatus200ResponseSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  { example: { enabled: true } },
)

export const HealthControllerCheck200ResponseInfoValueSchema = t.Object({ status: t.String() })

export const HealthControllerCheck200ResponseSchema = t.Object(
  {
    status: t.Optional(t.String({ example: 'ok' })),
    info: t.Optional(
      t.Union([
        t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          example: { database: { status: 'up' } },
        }),
        t.Null(),
      ]),
    ),
    error: t.Optional(
      t.Union([
        t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, { example: {} }),
        t.Null(),
      ]),
    ),
    details: t.Optional(
      t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, {
        example: { database: { status: 'up' } },
      }),
    ),
  },
  {
    example: {
      details: { database: { status: 'up' } },
      error: {},
      status: 'ok',
      info: { database: { status: 'up' } },
    },
  },
)

export const HealthControllerCheck503ResponseSchema = t.Object(
  {
    status: t.Optional(t.String({ example: 'error' })),
    info: t.Optional(
      t.Union([
        t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          example: { database: { status: 'up' } },
        }),
        t.Null(),
      ]),
    ),
    error: t.Optional(
      t.Union([
        t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, {
          example: { redis: { status: 'down', message: 'Could not connect' } },
        }),
        t.Null(),
      ]),
    ),
    details: t.Optional(
      t.Record(t.String(), HealthControllerCheck200ResponseInfoValueSchema, {
        example: {
          database: { status: 'up' },
          redis: { status: 'down', message: 'Could not connect' },
        },
      }),
    ),
  },
  {
    example: {
      details: {
        database: { status: 'up' },
        redis: { status: 'down', message: 'Could not connect' },
      },
      error: { redis: { status: 'down', message: 'Could not connect' } },
      status: 'error',
      info: { database: { status: 'up' } },
    },
  },
)
