import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AnnouncementSchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'The announcement text',
    jsonSchemaExamples: ['New feature available!'],
  }),
  learnMoreUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to learn more about the announcement',
      jsonSchemaExamples: ['https://example.com/learn-more'],
    }),
  ),
})

export type Announcement = Schema.Schema.Type<typeof AnnouncementSchema>

export const PosthogConfigSchema = Schema.Struct({
  apiKey: Schema.String.annotate({
    description: 'PostHog API key',
    jsonSchemaExamples: ['phc_abc123'],
  }),
  host: Schema.String.annotate({
    description: 'PostHog host URL',
    jsonSchemaExamples: ['https://app.posthog.com'],
  }),
})

export type PosthogConfig = Schema.Schema.Type<typeof PosthogConfigSchema>

export const OidcConfigSchema = Schema.Struct({
  issuer: Schema.String.annotate({
    description: 'OIDC issuer',
    jsonSchemaExamples: ['https://auth.example.com'],
  }),
  clientId: Schema.String.annotate({
    description: 'OIDC client ID',
    jsonSchemaExamples: ['daytona-client'],
  }),
  audience: Schema.String.annotate({
    description: 'OIDC audience',
    jsonSchemaExamples: ['daytona-api'],
  }),
})

export type OidcConfig = Schema.Schema.Type<typeof OidcConfigSchema>

export const RateLimitEntrySchema = Schema.Struct({
  ttl: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate limit TTL in seconds', jsonSchemaExamples: [60] }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Rate limit max requests', jsonSchemaExamples: [100] }),
  ),
})

export type RateLimitEntry = Schema.Schema.Type<typeof RateLimitEntrySchema>

export const RateLimitConfigSchema = Schema.Struct({
  failedAuth: Schema.optionalKey(
    RateLimitEntrySchema.annotate({ description: 'Failed authentication rate limit' }),
  ),
  authenticated: Schema.optionalKey(
    RateLimitEntrySchema.annotate({ description: 'Authenticated rate limit' }),
  ),
  sandboxCreate: Schema.optionalKey(
    RateLimitEntrySchema.annotate({ description: 'Sandbox create rate limit' }),
  ),
  sandboxLifecycle: Schema.optionalKey(
    RateLimitEntrySchema.annotate({ description: 'Sandbox lifecycle rate limit' }),
  ),
})

export type RateLimitConfig = Schema.Schema.Type<typeof RateLimitConfigSchema>

export const DaytonaConfigurationSchema = Schema.Struct({
  version: Schema.String.annotate({
    description: 'Daytona version',
    jsonSchemaExamples: ['0.0.1'],
  }),
  posthog: Schema.optionalKey(
    PosthogConfigSchema.annotate({ description: 'PostHog configuration' }),
  ),
  oidc: OidcConfigSchema.annotate({ description: 'OIDC configuration' }),
  linkedAccountsEnabled: Schema.Boolean.annotate({
    description: 'Whether linked accounts are enabled',
    jsonSchemaExamples: [true],
  }),
  announcements: Schema.Record(Schema.String, AnnouncementSchema).annotate({
    description: 'System announcements',
    jsonSchemaExamples: [
      { 'feature-update': { text: 'New feature available!', learnMoreUrl: 'https://example.com' } },
    ],
  }),
  pylonAppId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pylon application ID',
      jsonSchemaExamples: ['pylon-app-123'],
    }),
  ),
  proxyTemplateUrl: Schema.String.annotate({
    description: 'Proxy template URL',
    jsonSchemaExamples: ['https://{{PORT}}-{{sandboxId}}.proxy.example.com'],
  }),
  proxyToolboxUrl: Schema.String.annotate({
    description: 'Toolbox template URL',
    jsonSchemaExamples: ['https://proxy.example.com/toolbox'],
  }),
  defaultSnapshot: Schema.String.annotate({
    description: 'Default snapshot for sandboxes',
    jsonSchemaExamples: ['ubuntu:22.04'],
  }),
  dashboardUrl: Schema.String.annotate({
    description: 'Dashboard URL',
    jsonSchemaExamples: ['https://dashboard.example.com'],
  }),
  maxAutoArchiveInterval: Schema.Number.annotate({
    description: 'Maximum auto-archive interval in minutes',
    jsonSchemaExamples: [43200],
  }),
  maintananceMode: Schema.Boolean.annotate({
    description: 'Whether maintenance mode is enabled',
    jsonSchemaExamples: [false],
  }),
  environment: Schema.String.annotate({
    description: 'Current environment',
    jsonSchemaExamples: ['production'],
  }),
  billingApiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Billing API URL',
      jsonSchemaExamples: ['https://billing.example.com'],
    }),
  ),
  analyticsApiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Analytics API URL',
      jsonSchemaExamples: ['https://analytics.example.com'],
    }),
  ),
  sshGatewayCommand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SSH Gateway command',
      jsonSchemaExamples: ['ssh -p 2222 {{TOKEN}}@localhost'],
    }),
  ),
  sshGatewayPublicKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Base64 encoded SSH Gateway public key',
      jsonSchemaExamples: ['ssh-gateway-public-key'],
    }),
  ),
  rateLimit: Schema.optionalKey(
    RateLimitConfigSchema.annotate({ description: 'Rate limit configuration' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type DaytonaConfiguration = Schema.Schema.Type<typeof DaytonaConfigurationSchema>

export const CreateApiKeySchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the API key',
    jsonSchemaExamples: ['My API Key'],
  }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({
    description: 'The list of organization resource permissions explicitly assigned to the API key',
  }),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When the API key expires',
      jsonSchemaExamples: ['2025-06-09T12:00:00Z'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      permissions: ['write:registries', 'write:registries'],
      name: 'My API Key',
      expiresAt: '2025-06-09T12:00:00Z',
    },
  ],
})

export type CreateApiKey = Schema.Schema.Type<typeof CreateApiKeySchema>

export const ApiKeyResponseSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the API key',
    jsonSchemaExamples: ['My API Key'],
  }),
  value: Schema.String.annotate({
    description: 'The API key value',
    jsonSchemaExamples: ['bb_sk_1234567890abcdef'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the API key was created',
    jsonSchemaExamples: ['2024-03-14T12:00:00Z'],
  }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({
    description: 'The list of organization resource permissions assigned to the API key',
  }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the API key expires',
    jsonSchemaExamples: ['2025-06-09T12:00:00Z'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      createdAt: '2024-03-14T12:00:00Z',
      permissions: ['write:registries', 'write:registries'],
      name: 'My API Key',
      value: 'bb_sk_1234567890abcdef',
      expiresAt: '2025-06-09T12:00:00Z',
    },
  ],
})

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const ApiKeyListSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the API key',
    jsonSchemaExamples: ['My API Key'],
  }),
  value: Schema.String.annotate({
    description: 'The masked API key value',
    jsonSchemaExamples: ['bb_********************def'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the API key was created',
    jsonSchemaExamples: ['2024-03-14T12:00:00Z'],
  }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({
    description: 'The list of organization resource permissions assigned to the API key',
  }),
  lastUsedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the API key was last used',
    jsonSchemaExamples: ['2024-03-14T12:00:00Z'],
  }),
  expiresAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({
    description: 'When the API key expires',
    jsonSchemaExamples: ['2024-03-14T12:00:00Z'],
  }),
  userId: Schema.String.annotate({
    description: 'The user ID of the user who created the API key',
    jsonSchemaExamples: ['123'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type ApiKeyList = Schema.Schema.Type<typeof ApiKeyListSchema>

export const OrganizationRoleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Role ID' }),
  name: Schema.String.annotate({ description: 'Role name' }),
  description: Schema.String.annotate({ description: 'Role description' }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({ description: 'Roles assigned to the user' }),
  isGlobal: Schema.Boolean.annotate({ description: 'Global role flag' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp' }),
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationRole = Schema.Schema.Type<typeof OrganizationRoleSchema>

export const OrganizationInvitationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Invitation ID' }),
  email: Schema.String.annotate({ description: 'Email address of the invitee' }),
  invitedBy: Schema.String.annotate({ description: 'Email address of the inviter' }),
  organizationId: Schema.String.annotate({ description: 'Organization ID' }),
  organizationName: Schema.String.annotate({ description: 'Organization name' }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Expiration date of the invitation' }),
  status: Schema.Literals(['pending', 'accepted', 'declined', 'cancelled']).annotate({
    description: 'Invitation status',
  }),
  role: Schema.Literals(['owner', 'member']).annotate({ description: 'Member role' }),
  assignedRoles: Schema.Array(OrganizationRoleSchema).annotate({ description: 'Assigned roles' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp' }),
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationInvitation = Schema.Schema.Type<typeof OrganizationInvitationSchema>

export const CreateOrganizationSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of organization',
    jsonSchemaExamples: ['My Organization'],
  }),
  defaultRegionId: Schema.String.annotate({
    description: 'The ID of the default region for the organization',
    jsonSchemaExamples: ['us'],
  }),
}).annotate({ jsonSchemaExamples: [{ defaultRegionId: 'us', name: 'My Organization' }] })

export type CreateOrganization = Schema.Schema.Type<typeof CreateOrganizationSchema>

export const OtelConfigSchema = Schema.Struct({
  endpoint: Schema.String.annotate({ description: 'Endpoint' }),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
      description: 'Headers',
      jsonSchemaExamples: [{ 'x-api-key': 'my-api-key' }],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ headers: { 'x-api-key': 'my-api-key' }, endpoint: 'endpoint' }],
})

export type OtelConfig = Schema.Schema.Type<typeof OtelConfigSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Organization ID' }),
  name: Schema.String.annotate({ description: 'Organization name' }),
  createdBy: Schema.String.annotate({ description: 'User ID of the organization creator' }),
  personal: Schema.Boolean.annotate({ description: 'Personal organization flag' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp' }),
  suspended: Schema.Boolean.annotate({ description: 'Suspended flag' }),
  suspendedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Suspended at' }),
  suspensionReason: Schema.String.annotate({ description: 'Suspended reason' }),
  suspendedUntil: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Suspended until' }),
  suspensionCleanupGracePeriodHours: Schema.Number.annotate({
    description: 'Suspension cleanup grace period hours',
  }),
  maxCpuPerSandbox: Schema.Number.annotate({ description: 'Max CPU per sandbox' }),
  maxMemoryPerSandbox: Schema.Number.annotate({ description: 'Max memory per sandbox' }),
  maxDiskPerSandbox: Schema.Number.annotate({ description: 'Max disk per sandbox' }),
  snapshotDeactivationTimeoutMinutes: Schema.Number.pipe(
    Schema.withDecodingDefault(Effect.succeed(20160)),
  ).annotate({ description: 'Time in minutes before an unused snapshot is deactivated' }),
  sandboxLimitedNetworkEgress: Schema.Boolean.annotate({
    description: 'Sandbox default network block all',
  }),
  defaultRegionId: Schema.optionalKey(Schema.String.annotate({ description: 'Default region ID' })),
  authenticatedRateLimit: Schema.NullOr(Schema.Number).annotate({
    description: 'Authenticated rate limit per minute',
  }),
  sandboxCreateRateLimit: Schema.NullOr(Schema.Number).annotate({
    description: 'Sandbox create rate limit per minute',
  }),
  sandboxLifecycleRateLimit: Schema.NullOr(Schema.Number).annotate({
    description: 'Sandbox lifecycle rate limit per minute',
  }),
  experimentalConfig: Schema.Struct({}).annotate({ description: 'Experimental configuration' }),
  otelConfig: Schema.NullOr(OtelConfigSchema).annotate({
    description: 'OpenTelemetry collection configuration',
  }),
  authenticatedRateLimitTtlSeconds: Schema.NullOr(Schema.Number).annotate({
    description: 'Authenticated rate limit TTL in seconds',
  }),
  sandboxCreateRateLimitTtlSeconds: Schema.NullOr(Schema.Number).annotate({
    description: 'Sandbox create rate limit TTL in seconds',
  }),
  sandboxLifecycleRateLimitTtlSeconds: Schema.NullOr(Schema.Number).annotate({
    description: 'Sandbox lifecycle rate limit TTL in seconds',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const UpdateOrganizationDefaultRegionSchema = Schema.Struct({
  defaultRegionId: Schema.String.annotate({
    description: 'The ID of the default region for the organization',
    jsonSchemaExamples: ['us'],
  }),
}).annotate({ jsonSchemaExamples: [{ defaultRegionId: 'us' }] })

export type UpdateOrganizationDefaultRegion = Schema.Schema.Type<
  typeof UpdateOrganizationDefaultRegionSchema
>

export const SandboxClassSchema = Schema.Literals(['linux-vm', 'container', 'android', 'windows'])

export type SandboxClass = Schema.Schema.Type<typeof SandboxClassSchema>

export const GpuTypeSchema = Schema.Literals(['H100', 'RTX-PRO-6000'])

export type GpuType = Schema.Schema.Type<typeof GpuTypeSchema>

export const RegionUsageOverviewSchema = Schema.Struct({
  regionId: Schema.String,
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: Schema.Number,
  currentCpuUsage: Schema.Number,
  totalMemoryQuota: Schema.Number,
  currentMemoryUsage: Schema.Number,
  totalDiskQuota: Schema.Number,
  currentDiskUsage: Schema.Number,
  totalGpuQuota: Schema.Number,
  currentGpuUsage: Schema.Number,
  allowedGpuTypes: Schema.optionalKey(Schema.Array(GpuTypeSchema)),
  maxCpuPerSandbox: Schema.NullOr(Schema.Number),
  maxMemoryPerSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerNonEphemeralSandbox: Schema.NullOr(Schema.Number),
  maxCpuPerGpuSandbox: Schema.NullOr(Schema.Number),
  maxMemoryPerGpuSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerGpuSandbox: Schema.NullOr(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type RegionUsageOverview = Schema.Schema.Type<typeof RegionUsageOverviewSchema>

export const OrganizationUsageOverviewSchema = Schema.Struct({
  regionUsage: Schema.Array(RegionUsageOverviewSchema),
  totalSnapshotQuota: Schema.Number,
  currentSnapshotUsage: Schema.Number,
  totalVolumeQuota: Schema.Number,
  currentVolumeUsage: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationUsageOverview = Schema.Schema.Type<typeof OrganizationUsageOverviewSchema>

export const UpdateOrganizationQuotaSchema = Schema.Struct({
  maxCpuPerSandbox: Schema.NullOr(Schema.Number),
  maxMemoryPerSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerSandbox: Schema.NullOr(Schema.Number),
  snapshotQuota: Schema.NullOr(Schema.Number),
  maxSnapshotSize: Schema.NullOr(Schema.Number),
  volumeQuota: Schema.NullOr(Schema.Number),
  authenticatedRateLimit: Schema.NullOr(Schema.Number),
  sandboxCreateRateLimit: Schema.NullOr(Schema.Number),
  sandboxLifecycleRateLimit: Schema.NullOr(Schema.Number),
  authenticatedRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
  sandboxCreateRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
  sandboxLifecycleRateLimitTtlSeconds: Schema.NullOr(Schema.Number),
  snapshotDeactivationTimeoutMinutes: Schema.NullOr(Schema.Number).annotate({
    description: 'Time in minutes before an unused snapshot is deactivated',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type UpdateOrganizationQuota = Schema.Schema.Type<typeof UpdateOrganizationQuotaSchema>

export const UpdateOrganizationRegionQuotaSchema = Schema.Struct({
  sandboxClass: Schema.optionalKey(SandboxClassSchema),
  totalCpuQuota: Schema.NullOr(Schema.Number),
  totalMemoryQuota: Schema.NullOr(Schema.Number),
  totalDiskQuota: Schema.NullOr(Schema.Number),
  totalGpuQuota: Schema.NullOr(Schema.Number),
  allowedGpuTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(GpuTypeSchema))),
  maxCpuPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxMemoryPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerNonEphemeralSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxCpuPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxMemoryPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({
  jsonSchemaExamples: [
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

export type UpdateOrganizationRegionQuota = Schema.Schema.Type<
  typeof UpdateOrganizationRegionQuotaSchema
>

export const OrganizationSuspensionSchema = Schema.Struct({
  reason: Schema.String.annotate({ description: 'Suspension reason' }),
  until: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Suspension until' }),
  suspensionCleanupGracePeriodHours: Schema.optionalKey(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Suspension cleanup grace period hours',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      reason: 'reason',
      until: '2000-01-23T04:56:07.000+00:00',
      suspensionCleanupGracePeriodHours: 0.08008281904610115,
    },
  ],
})

export type OrganizationSuspension = Schema.Schema.Type<typeof OrganizationSuspensionSchema>

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = Schema.Struct({
  sandboxDefaultLimitedNetworkEgress: Schema.Boolean.annotate({
    description: 'Sandbox default limited network egress',
  }),
}).annotate({ jsonSchemaExamples: [{ sandboxDefaultLimitedNetworkEgress: true }] })

export type OrganizationSandboxDefaultLimitedNetworkEgress = Schema.Schema.Type<
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema
>

export const CreateOrganizationRoleSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the role',
    jsonSchemaExamples: ['Maintainer'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the role',
    jsonSchemaExamples: ['Can manage all resources'],
  }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({ description: 'The list of permissions assigned to the role' }),
}).annotate({
  jsonSchemaExamples: [
    {
      permissions: ['write:registries', 'write:registries'],
      name: 'Maintainer',
      description: 'Can manage all resources',
    },
  ],
})

export type CreateOrganizationRole = Schema.Schema.Type<typeof CreateOrganizationRoleSchema>

export const UpdateOrganizationRoleSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the role',
    jsonSchemaExamples: ['Maintainer'],
  }),
  description: Schema.String.annotate({
    description: 'The description of the role',
    jsonSchemaExamples: ['Can manage all resources'],
  }),
  permissions: Schema.Array(
    Schema.Literals([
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
  ).annotate({ description: 'The list of permissions assigned to the role' }),
}).annotate({
  jsonSchemaExamples: [
    {
      permissions: ['write:registries', 'write:registries'],
      name: 'Maintainer',
      description: 'Can manage all resources',
    },
  ],
})

export type UpdateOrganizationRole = Schema.Schema.Type<typeof UpdateOrganizationRoleSchema>

export const OrganizationUserSchema = Schema.Struct({
  userId: Schema.String.annotate({ description: 'User ID' }),
  organizationId: Schema.String.annotate({ description: 'Organization ID' }),
  name: Schema.String.annotate({ description: 'User name' }),
  email: Schema.String.annotate({ description: 'User email' }),
  role: Schema.Literals(['owner', 'member']).annotate({ description: 'Member role' }),
  assignedRoles: Schema.Array(OrganizationRoleSchema).annotate({
    description: 'Roles assigned to the user',
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Last update timestamp' }),
}).annotate({
  jsonSchemaExamples: [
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

export type OrganizationUser = Schema.Schema.Type<typeof OrganizationUserSchema>

export const UpdateOrganizationMemberAccessSchema = Schema.Struct({
  role: Schema.Literals(['owner', 'member'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
    .annotate({ description: 'Organization member role' }),
  assignedRoleIds: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(['00000000-0000-0000-0000-000000000001'])))
    .annotate({ description: 'Array of assigned role IDs' }),
}).annotate({
  jsonSchemaExamples: [{ role: 'member', assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'] }],
})

export type UpdateOrganizationMemberAccess = Schema.Schema.Type<
  typeof UpdateOrganizationMemberAccessSchema
>

export const CreateOrganizationInvitationSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address of the invitee',
    jsonSchemaExamples: ['mail@example.com'],
  }),
  role: Schema.Literals(['owner', 'member'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('member')))
    .annotate({ description: 'Organization member role for the invitee' }),
  assignedRoleIds: Schema.Array(Schema.String)
    .pipe(Schema.withDecodingDefault(Effect.succeed(['00000000-0000-0000-0000-000000000001'])))
    .annotate({ description: 'Array of assigned role IDs for the invitee' }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Expiration date of the invitation',
      jsonSchemaExamples: ['2021-12-31T23:59:59Z'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      role: 'member',
      assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
      email: 'mail@example.com',
      expiresAt: '2021-12-31T23:59:59Z',
    },
  ],
})

export type CreateOrganizationInvitation = Schema.Schema.Type<
  typeof CreateOrganizationInvitationSchema
>

export const UpdateOrganizationInvitationSchema = Schema.Struct({
  role: Schema.Literals(['owner', 'member']).annotate({ description: 'Organization member role' }),
  assignedRoleIds: Schema.Array(Schema.String).annotate({ description: 'Array of role IDs' }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Expiration date of the invitation',
      jsonSchemaExamples: ['2021-12-31T23:59:59Z'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      role: 'owner',
      assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
      expiresAt: '2021-12-31T23:59:59Z',
    },
  ],
})

export type UpdateOrganizationInvitation = Schema.Schema.Type<
  typeof UpdateOrganizationInvitationSchema
>

export const RegionTypeSchema = Schema.Literals(['shared', 'dedicated', 'custom']).annotate({
  description: 'The type of the region',
})

export type RegionType = Schema.Schema.Type<typeof RegionTypeSchema>

export const RegionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Region ID', jsonSchemaExamples: ['123456789012'] }),
  name: Schema.String.annotate({ description: 'Region name', jsonSchemaExamples: ['us-east-1'] }),
  organizationId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Organization ID',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
  regionType: RegionTypeSchema.annotate({
    description: 'The type of the region',
    jsonSchemaExamples: ['shared'],
  }),
  createdAt: Schema.String.annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
  proxyUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Proxy URL for the region',
      jsonSchemaExamples: ['https://proxy.example.com'],
    }),
  ),
  sshGatewayUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'SSH Gateway URL for the region',
      jsonSchemaExamples: ['http://ssh-gateway.example.com'],
    }),
  ),
  snapshotManagerUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Snapshot Manager URL for the region',
      jsonSchemaExamples: ['http://snapshot-manager.example.com'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Region = Schema.Schema.Type<typeof RegionSchema>

export const CreateRegionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Region name', jsonSchemaExamples: ['us-east-1'] }),
  proxyUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Proxy URL for the region',
      jsonSchemaExamples: ['https://proxy.example.com'],
    }),
  ),
  sshGatewayUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'SSH Gateway URL for the region',
      jsonSchemaExamples: ['ssh://ssh-gateway.example.com'],
    }),
  ),
  snapshotManagerUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Snapshot Manager URL for the region',
      jsonSchemaExamples: ['https://snapshot-manager.example.com'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      snapshotManagerUrl: 'https://snapshot-manager.example.com',
      proxyUrl: 'https://proxy.example.com',
      name: 'us-east-1',
      sshGatewayUrl: 'ssh://ssh-gateway.example.com',
    },
  ],
})

export type CreateRegion = Schema.Schema.Type<typeof CreateRegionSchema>

export const CreateRegionResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'ID of the created region',
    jsonSchemaExamples: ['region_12345'],
  }),
  proxyApiKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Proxy API key for the region',
      jsonSchemaExamples: ['proxy-api-key-xyz'],
    }),
  ),
  sshGatewayApiKey: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'SSH Gateway API key for the region',
      jsonSchemaExamples: ['ssh-gateway-api-key-abc'],
    }),
  ),
  snapshotManagerUsername: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Snapshot Manager username for the region',
      jsonSchemaExamples: ['daytona'],
    }),
  ),
  snapshotManagerPassword: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Snapshot Manager password for the region',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      proxyApiKey: 'proxy-api-key-xyz',
      snapshotManagerUsername: 'daytona',
      snapshotManagerPassword: 'snapshotManagerPassword',
      id: 'region_12345',
      sshGatewayApiKey: 'ssh-gateway-api-key-abc',
    },
  ],
})

export type CreateRegionResponse = Schema.Schema.Type<typeof CreateRegionResponseSchema>

export const RegenerateApiKeyResponseSchema = Schema.Struct({
  apiKey: Schema.String.annotate({
    description: 'The newly generated API key',
    jsonSchemaExamples: ['api-key-xyz123'],
  }),
}).annotate({ jsonSchemaExamples: [{ apiKey: 'api-key-xyz123' }] })

export type RegenerateApiKeyResponse = Schema.Schema.Type<typeof RegenerateApiKeyResponseSchema>

export const UpdateRegionSchema = Schema.Struct({
  proxyUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Proxy URL for the region',
      jsonSchemaExamples: ['https://proxy.example.com'],
    }),
  ),
  sshGatewayUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'SSH Gateway URL for the region',
      jsonSchemaExamples: ['ssh://ssh-gateway.example.com'],
    }),
  ),
  snapshotManagerUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Snapshot Manager URL for the region',
      jsonSchemaExamples: ['https://snapshot-manager.example.com'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      snapshotManagerUrl: 'https://snapshot-manager.example.com',
      proxyUrl: 'https://proxy.example.com',
      sshGatewayUrl: 'ssh://ssh-gateway.example.com',
    },
  ],
})

export type UpdateRegion = Schema.Schema.Type<typeof UpdateRegionSchema>

export const SnapshotManagerCredentialsSchema = Schema.Struct({
  username: Schema.String.annotate({
    description: 'Snapshot Manager username for the region',
    jsonSchemaExamples: ['daytona'],
  }),
  password: Schema.String.annotate({ description: 'Snapshot Manager password for the region' }),
}).annotate({ jsonSchemaExamples: [{ password: 'password', username: 'daytona' }] })

export type SnapshotManagerCredentials = Schema.Schema.Type<typeof SnapshotManagerCredentialsSchema>

export const UserPublicKeySchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Public key' }),
  name: Schema.String.annotate({ description: 'Key name' }),
}).annotate({ jsonSchemaExamples: [{ name: 'name', key: 'key' }] })

export type UserPublicKey = Schema.Schema.Type<typeof UserPublicKeySchema>

export const UserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'User ID' }),
  name: Schema.String.annotate({ description: 'User name' }),
  email: Schema.String.annotate({ description: 'User email' }),
  publicKeys: Schema.Array(UserPublicKeySchema).annotate({ description: 'User public keys' }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp' }),
}).annotate({
  jsonSchemaExamples: [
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

export type User = Schema.Schema.Type<typeof UserSchema>

export const AccountProviderSchema = Schema.Struct({
  name: Schema.String,
  displayName: Schema.String,
}).annotate({ jsonSchemaExamples: [{ displayName: 'displayName', name: 'name' }] })

export type AccountProvider = Schema.Schema.Type<typeof AccountProviderSchema>

export const CreateLinkedAccountSchema = Schema.Struct({
  provider: Schema.String.annotate({
    description: 'The authentication provider of the secondary account',
  }),
  userId: Schema.String.annotate({ description: 'The user ID of the secondary account' }),
}).annotate({ jsonSchemaExamples: [{ provider: 'provider', userId: 'userId' }] })

export type CreateLinkedAccount = Schema.Schema.Type<typeof CreateLinkedAccountSchema>

export const SandboxStateSchema = Schema.Literals([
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

export type SandboxState = Schema.Schema.Type<typeof SandboxStateSchema>

export const SandboxListSortFieldSchema = Schema.Literals([
  'name',
  'cpu',
  'memoryGib',
  'diskGib',
  'lastActivityAt',
  'createdAt',
])

export type SandboxListSortField = Schema.Schema.Type<typeof SandboxListSortFieldSchema>

export const SandboxListSortDirectionSchema = Schema.Literals(['asc', 'desc'])

export type SandboxListSortDirection = Schema.Schema.Type<typeof SandboxListSortDirectionSchema>

export const SandboxDesiredStateSchema = Schema.Literals([
  'destroyed',
  'started',
  'stopped',
  'resized',
  'archived',
  'paused',
]).annotate({ description: 'The desired state of the sandbox' })

export type SandboxDesiredState = Schema.Schema.Type<typeof SandboxDesiredStateSchema>

export const SandboxListItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the sandbox',
    jsonSchemaExamples: ['sandbox123'],
  }),
  organizationId: Schema.String.annotate({
    description: 'The organization ID of the sandbox',
    jsonSchemaExamples: ['organization123'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the sandbox',
    jsonSchemaExamples: ['MySandbox'],
  }),
  target: Schema.String.annotate({
    description: 'The target environment for the sandbox',
    jsonSchemaExamples: ['local'],
  }),
  runnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The runner ID of the sandbox',
      jsonSchemaExamples: ['runner123'],
    }),
  ),
  sandboxClass: Schema.optionalKey(
    SandboxClassSchema.annotate({
      description: 'The class of the sandbox',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
  state: Schema.optionalKey(
    SandboxStateSchema.annotate({
      description: 'The state of the sandbox',
      jsonSchemaExamples: ['creating'],
    }),
  ),
  desiredState: Schema.optionalKey(
    SandboxDesiredStateSchema.annotate({
      description: 'The desired state of the sandbox',
      jsonSchemaExamples: ['destroyed'],
    }),
  ),
  snapshot: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The snapshot used for the sandbox',
      jsonSchemaExamples: ['daytonaio/sandbox:latest'],
    }),
  ),
  user: Schema.String.annotate({
    description: 'The user associated with the project',
    jsonSchemaExamples: ['daytona'],
  }),
  errorReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error reason of the sandbox',
      jsonSchemaExamples: ['The sandbox is not running'],
    }),
  ),
  recoverable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the sandbox error is recoverable.',
      jsonSchemaExamples: [true],
    }),
  ),
  public: Schema.Boolean.annotate({
    description: 'Whether the sandbox http preview is public',
    jsonSchemaExamples: [false],
  }),
  cpu: Schema.Number.annotate({
    description: 'The CPU quota for the sandbox',
    jsonSchemaExamples: [2],
  }),
  gpu: Schema.Number.annotate({
    description: 'The GPU quota for the sandbox',
    jsonSchemaExamples: [0],
  }),
  gpuType: Schema.optionalKey(
    GpuTypeSchema.annotate({
      description: 'The GPU type assigned to the sandbox',
      jsonSchemaExamples: ['H100'],
    }),
  ),
  memory: Schema.Number.annotate({
    description: 'The memory quota for the sandbox',
    jsonSchemaExamples: [4],
  }),
  disk: Schema.Number.annotate({
    description: 'The disk quota for the sandbox',
    jsonSchemaExamples: [10],
  }),
  labels: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Labels for the sandbox',
    jsonSchemaExamples: [{ 'daytona.io/public': 'true' }],
  }),
  backupState: Schema.optionalKey(
    Schema.Literals(['None', 'Pending', 'InProgress', 'Completed', 'Error']).annotate({
      description: 'The state of the backup',
      jsonSchemaExamples: ['None'],
    }),
  ),
  autoStopInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Auto-stop interval in minutes (0 means disabled)',
      jsonSchemaExamples: [30],
    }),
  ),
  autoArchiveInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Auto-archive interval in minutes',
      jsonSchemaExamples: [10080],
    }),
  ),
  autoDeleteInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      jsonSchemaExamples: [30],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creation timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last update timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  lastActivityAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last activity timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  daemonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the daemon running in the sandbox',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  toolboxProxyUrl: Schema.String.annotate({
    description: 'The toolbox proxy URL for the sandbox',
    jsonSchemaExamples: ['https://proxy.app.daytona.io/toolbox'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type SandboxListItem = Schema.Schema.Type<typeof SandboxListItemSchema>

export const ListSandboxesResponseSchema = Schema.Struct({
  items: Schema.Array(SandboxListItemSchema).annotate({
    description: 'List of results for the current page',
  }),
  nextCursor: Schema.NullOr(Schema.String).annotate({
    description: 'Cursor for the next page of results',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type ListSandboxesResponse = Schema.Schema.Type<typeof ListSandboxesResponseSchema>

export const SandboxVolumeSchema = Schema.Struct({
  volumeId: Schema.String.annotate({
    description: 'The ID or name of the volume. Resolved to the volume ID on sandbox create.',
    jsonSchemaExamples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'],
  }),
  mountPath: Schema.String.annotate({
    description: 'The mount path for the volume',
    jsonSchemaExamples: ['/data'],
  }),
  subpath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
      jsonSchemaExamples: ['users/alice'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      mountPath: '/data',
      volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
      subpath: 'users/alice',
    },
  ],
})

export type SandboxVolume = Schema.Schema.Type<typeof SandboxVolumeSchema>

export const BuildInfoSchema = Schema.Struct({
  dockerfileContent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The Dockerfile content used for the build',
      jsonSchemaExamples: [
        'FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]',
      ],
    }),
  ),
  contextHashes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The context hashes used for the build',
      jsonSchemaExamples: [['hash1', 'hash2']],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The creation timestamp' }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The last update timestamp' }),
  snapshotRef: Schema.String.annotate({
    description: 'The snapshot reference',
    jsonSchemaExamples: ['daytonaio/sandbox:latest'],
  }),
})

export type BuildInfo = Schema.Schema.Type<typeof BuildInfoSchema>

export const SandboxSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the sandbox',
    jsonSchemaExamples: ['sandbox123'],
  }),
  organizationId: Schema.String.annotate({
    description: 'The organization ID of the sandbox',
    jsonSchemaExamples: ['organization123'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the sandbox',
    jsonSchemaExamples: ['MySandbox'],
  }),
  snapshot: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The snapshot used for the sandbox',
      jsonSchemaExamples: ['daytonaio/sandbox:latest'],
    }),
  ),
  user: Schema.String.annotate({
    description: 'The user associated with the project',
    jsonSchemaExamples: ['daytona'],
  }),
  env: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Environment variables for the sandbox',
    jsonSchemaExamples: [{ NODE_ENV: 'production' }],
  }),
  labels: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Labels for the sandbox',
    jsonSchemaExamples: [{ 'daytona.io/public': 'true' }],
  }),
  public: Schema.Boolean.annotate({
    description: 'Whether the sandbox http preview is public',
    jsonSchemaExamples: [false],
  }),
  networkBlockAll: Schema.Boolean.annotate({
    description: 'Whether to block all network access for the sandbox',
    jsonSchemaExamples: [false],
  }),
  networkAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      jsonSchemaExamples: ['192.168.1.0/16,10.0.0.0/24'],
    }),
  ),
  domainAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed domains for the sandbox',
      jsonSchemaExamples: ['example.com,*.daytona.io'],
    }),
  ),
  target: Schema.String.annotate({
    description: 'The target environment for the sandbox',
    jsonSchemaExamples: ['local'],
  }),
  cpu: Schema.Number.annotate({
    description: 'The CPU quota for the sandbox',
    jsonSchemaExamples: [2],
  }),
  gpu: Schema.Number.annotate({
    description: 'The GPU quota for the sandbox',
    jsonSchemaExamples: [0],
  }),
  gpuType: Schema.optionalKey(
    GpuTypeSchema.annotate({
      description: 'The GPU type assigned to the sandbox',
      jsonSchemaExamples: ['H100'],
    }),
  ),
  memory: Schema.Number.annotate({
    description: 'The memory quota for the sandbox',
    jsonSchemaExamples: [4],
  }),
  disk: Schema.Number.annotate({
    description: 'The disk quota for the sandbox',
    jsonSchemaExamples: [10],
  }),
  state: Schema.optionalKey(
    SandboxStateSchema.annotate({
      description: 'The state of the sandbox',
      jsonSchemaExamples: ['creating'],
    }),
  ),
  desiredState: Schema.optionalKey(
    SandboxDesiredStateSchema.annotate({
      description: 'The desired state of the sandbox',
      jsonSchemaExamples: ['destroyed'],
    }),
  ),
  errorReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The error reason of the sandbox',
      jsonSchemaExamples: ['The sandbox is not running'],
    }),
  ),
  recoverable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the sandbox error is recoverable.',
      jsonSchemaExamples: [true],
    }),
  ),
  backupState: Schema.optionalKey(
    Schema.Literals(['None', 'Pending', 'InProgress', 'Completed', 'Error']).annotate({
      description: 'The state of the backup',
      jsonSchemaExamples: ['None'],
    }),
  ),
  backupCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creation timestamp of the last backup',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  autoStopInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Auto-stop interval in minutes (0 means disabled)',
      jsonSchemaExamples: [30],
    }),
  ),
  autoArchiveInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Auto-archive interval in minutes',
      jsonSchemaExamples: [10080],
    }),
  ),
  autoDeleteInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      jsonSchemaExamples: [30],
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(SandboxVolumeSchema).annotate({
      description: 'Array of volumes attached to the sandbox',
    }),
  ),
  buildInfo: Schema.optionalKey(
    BuildInfoSchema.annotate({ description: 'Build information for the sandbox' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The creation timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last update timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  lastActivityAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last activity timestamp of the sandbox',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  sandboxClass: Schema.optionalKey(
    Schema.Literals(['linux-vm', 'container', 'android', 'windows']).annotate({
      description: 'The class of the sandbox',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
  daemonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the daemon running in the sandbox',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  runnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The runner ID of the sandbox',
      jsonSchemaExamples: ['runner123'],
    }),
  ),
  linkedSandboxId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
      jsonSchemaExamples: ['sandbox123'],
    }),
  ),
  toolboxProxyUrl: Schema.String.annotate({
    description: 'The toolbox proxy URL for the sandbox',
    jsonSchemaExamples: ['https://proxy.app.daytona.io/toolbox'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type Sandbox = Schema.Schema.Type<typeof SandboxSchema>

export const PaginatedSandboxesDeprecatedSchema = Schema.Struct({
  items: Schema.Array(SandboxSchema),
  total: Schema.Number,
  page: Schema.Number,
  totalPages: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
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

export type PaginatedSandboxesDeprecated = Schema.Schema.Type<
  typeof PaginatedSandboxesDeprecatedSchema
>

export const CreateBuildInfoSchema = Schema.Struct({
  dockerfileContent: Schema.String.annotate({
    description: 'The Dockerfile content used for the build',
    jsonSchemaExamples: [
      'FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]',
    ],
  }),
  contextHashes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The context hashes used for the build',
      jsonSchemaExamples: [['hash1', 'hash2']],
    }),
  ),
})

export type CreateBuildInfo = Schema.Schema.Type<typeof CreateBuildInfoSchema>

export const CreateSandboxSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
      jsonSchemaExamples: ['MySandbox'],
    }),
  ),
  snapshot: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID or name of the snapshot used for the sandbox',
      jsonSchemaExamples: ['ubuntu-4vcpu-8ram-100gb'],
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user associated with the project',
      jsonSchemaExamples: ['daytona'],
    }),
  ),
  env: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Environment variables for the sandbox',
      jsonSchemaExamples: [{ NODE_ENV: 'production' }],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Labels for the sandbox',
      jsonSchemaExamples: [{ 'daytona.io/public': 'true' }],
    }),
  ),
  public: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the sandbox http preview is publicly accessible',
      jsonSchemaExamples: [false],
    }),
  ),
  networkBlockAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to block all network access for the sandbox',
      jsonSchemaExamples: [false],
    }),
  ),
  networkAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      jsonSchemaExamples: ['192.168.1.0/16,10.0.0.0/24'],
    }),
  ),
  domainAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed domains for the sandbox',
      jsonSchemaExamples: ['example.com,*.daytona.io'],
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target (region) where the sandbox will be created',
      jsonSchemaExamples: ['us'],
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'CPU cores allocated to the sandbox',
      jsonSchemaExamples: [2],
    }),
  ),
  gpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'GPU units allocated to the sandbox',
      jsonSchemaExamples: [1],
    }),
  ),
  gpuType: Schema.optionalKey(
    Schema.Array(GpuTypeSchema).annotate({
      description:
        'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
      jsonSchemaExamples: [['H100']],
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Memory allocated to the sandbox in GB',
      jsonSchemaExamples: [1],
    }),
  ),
  disk: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Disk space allocated to the sandbox in GB',
      jsonSchemaExamples: [3],
    }),
  ),
  autoStopInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Auto-stop interval in minutes (0 means disabled)',
      jsonSchemaExamples: [30],
    }),
  ),
  autoArchiveInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Auto-archive interval in minutes (0 means the maximum interval will be used)',
      jsonSchemaExamples: [10080],
    }),
  ),
  autoDeleteInterval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
      jsonSchemaExamples: [30],
    }),
  ),
  volumes: Schema.optionalKey(
    Schema.Array(SandboxVolumeSchema).annotate({
      description: 'Array of volumes to attach to the sandbox',
    }),
  ),
  buildInfo: Schema.optionalKey(
    CreateBuildInfoSchema.annotate({ description: 'Build information for the sandbox' }),
  ),
  linkedSandbox: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
      jsonSchemaExamples: ['sandbox123'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateSandbox = Schema.Schema.Type<typeof CreateSandboxSchema>

export const ResizeSandboxSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'CPU cores to allocate to the sandbox (minimum: 1)',
      jsonSchemaExamples: [2],
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Memory in GB to allocate to the sandbox (minimum: 1)',
      jsonSchemaExamples: [4],
    }),
  ),
  disk: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Disk space in GB to allocate to the sandbox (can only be increased)',
      jsonSchemaExamples: [20],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ disk: 20, memory: 4, cpu: 2 }] })

export type ResizeSandbox = Schema.Schema.Type<typeof ResizeSandboxSchema>

export const SandboxLabelsSchema = Schema.Struct({
  labels: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Key-value pairs of labels',
    jsonSchemaExamples: [{ environment: 'dev', team: 'backend' }],
  }),
}).annotate({ jsonSchemaExamples: [{ labels: { environment: 'dev', team: 'backend' } }] })

export type SandboxLabels = Schema.Schema.Type<typeof SandboxLabelsSchema>

export const UpdateSandboxStateDtoSchema = Schema.Struct({
  state: Schema.Literals([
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
  ]).annotate({ description: 'The new state for the sandbox', jsonSchemaExamples: ['started'] }),
  errorReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional error message when reporting an error state',
      jsonSchemaExamples: ['Failed to pull snapshot image'],
    }),
  ),
  recoverable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the sandbox is recoverable',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { errorReason: 'Failed to pull snapshot image', recoverable: true, state: 'started' },
  ],
})

export type UpdateSandboxStateDto = Schema.Schema.Type<typeof UpdateSandboxStateDtoSchema>

export const CreateSandboxSnapshotSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name for the new snapshot',
    jsonSchemaExamples: ['my-dev-env-v1'],
  }),
  includeMemory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
  }),
}).annotate({ jsonSchemaExamples: [{ includeMemory: false, name: 'my-dev-env-v1' }] })

export type CreateSandboxSnapshot = Schema.Schema.Type<typeof CreateSandboxSnapshotSchema>

export const ForkSandboxSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name for the forked sandbox. If not provided, a unique name will be generated.',
      jsonSchemaExamples: ['my-forked-sandbox'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'my-forked-sandbox' }] })

export type ForkSandbox = Schema.Schema.Type<typeof ForkSandboxSchema>

export const UpdateSandboxNetworkSettingsSchema = Schema.Struct({
  networkBlockAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to block all network access for the sandbox',
      jsonSchemaExamples: [false],
    }),
  ),
  networkAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed CIDR network addresses for the sandbox',
      jsonSchemaExamples: ['192.168.1.0/16,10.0.0.0/24'],
    }),
  ),
  domainAllowList: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of allowed domains for the sandbox',
      jsonSchemaExamples: ['example.com,*.daytona.io'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      networkBlockAll: false,
      domainAllowList: 'example.com,*.daytona.io',
      networkAllowList: '192.168.1.0/16,10.0.0.0/24',
    },
  ],
})

export type UpdateSandboxNetworkSettings = Schema.Schema.Type<
  typeof UpdateSandboxNetworkSettingsSchema
>

export const PortPreviewUrlSchema = Schema.Struct({
  sandboxId: Schema.String.annotate({
    description: 'ID of the sandbox',
    jsonSchemaExamples: ['123456'],
  }),
  url: Schema.String.annotate({
    description: 'Preview url',
    jsonSchemaExamples: ['https://{port}-{sandboxId}.{proxyDomain}'],
  }),
  token: Schema.String.annotate({
    description: 'Access token',
    jsonSchemaExamples: ['ul67qtv-jl6wb9z5o3eii-ljqt9qed6l'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      sandboxId: '123456',
      url: 'https://{port}-{sandboxId}.{proxyDomain}',
      token: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l',
    },
  ],
})

export type PortPreviewUrl = Schema.Schema.Type<typeof PortPreviewUrlSchema>

export const SignedPortPreviewUrlSchema = Schema.Struct({
  sandboxId: Schema.String.annotate({
    description: 'ID of the sandbox',
    jsonSchemaExamples: ['123456'],
  }),
  port: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Port number of the signed preview URL',
    jsonSchemaExamples: [3000],
  }),
  token: Schema.String.annotate({
    description: 'Token of the signed preview URL',
    jsonSchemaExamples: ['jl6wb9z5o3eii'],
  }),
  url: Schema.String.annotate({
    description: 'Signed preview url',
    jsonSchemaExamples: ['https://{port}-{token}.{proxyDomain}'],
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      port: 3000,
      sandboxId: '123456',
      url: 'https://{port}-{token}.{proxyDomain}',
      token: 'jl6wb9z5o3eii',
    },
  ],
})

export type SignedPortPreviewUrl = Schema.Schema.Type<typeof SignedPortPreviewUrlSchema>

export const UrlSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL response' }),
}).annotate({ jsonSchemaExamples: [{ url: 'url' }] })

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const SshAccessDtoSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the SSH access',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  sandboxId: Schema.String.annotate({
    description: 'ID of the sandbox this SSH access is for',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  token: Schema.String.annotate({
    description: 'SSH access token',
    jsonSchemaExamples: ['abc123def456ghi789jkl012mno345pqr678stu901vwx234yz'],
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the SSH access expires',
    jsonSchemaExamples: ['2025-01-01T12:00:00Z'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the SSH access was created',
    jsonSchemaExamples: ['2025-01-01T11:00:00Z'],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'When the SSH access was last updated',
    jsonSchemaExamples: ['2025-01-01T11:00:00Z'],
  }),
  sshCommand: Schema.String.annotate({
    description: 'SSH command to connect to the sandbox',
    jsonSchemaExamples: ['ssh -p 2222 token@localhost'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type SshAccessDto = Schema.Schema.Type<typeof SshAccessDtoSchema>

export const SshAccessValidationDtoSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description: 'Whether the SSH access token is valid',
    jsonSchemaExamples: [true],
  }),
  sandboxId: Schema.String.annotate({
    description: 'ID of the sandbox this SSH access is for',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
}).annotate({
  jsonSchemaExamples: [{ valid: true, sandboxId: '123e4567-e89b-12d3-a456-426614174000' }],
})

export type SshAccessValidationDto = Schema.Schema.Type<typeof SshAccessValidationDtoSchema>

export const ToolboxProxyUrlSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The toolbox proxy URL for the sandbox',
    jsonSchemaExamples: ['https://proxy.app.daytona.io/toolbox'],
  }),
}).annotate({ jsonSchemaExamples: [{ url: 'https://proxy.app.daytona.io/toolbox' }] })

export type ToolboxProxyUrl = Schema.Schema.Type<typeof ToolboxProxyUrlSchema>

export const RegionQuotaSchema = Schema.Struct({
  organizationId: Schema.String,
  regionId: Schema.String,
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: Schema.Number,
  totalMemoryQuota: Schema.Number,
  totalDiskQuota: Schema.Number,
  totalGpuQuota: Schema.Number,
  allowedGpuTypes: Schema.optionalKey(Schema.Array(GpuTypeSchema)),
  maxCpuPerSandbox: Schema.NullOr(Schema.Number),
  maxMemoryPerSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerNonEphemeralSandbox: Schema.NullOr(Schema.Number),
  maxCpuPerGpuSandbox: Schema.NullOr(Schema.Number),
  maxMemoryPerGpuSandbox: Schema.NullOr(Schema.Number),
  maxDiskPerGpuSandbox: Schema.NullOr(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type RegionQuota = Schema.Schema.Type<typeof RegionQuotaSchema>

export const CreateRunnerSchema = Schema.Struct({
  regionId: Schema.String,
  name: Schema.String,
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags to associate with the runner',
      jsonSchemaExamples: [['gpu', 'us-east']],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ regionId: 'regionId', name: 'name', tags: ['gpu', 'us-east'] }],
})

export type CreateRunner = Schema.Schema.Type<typeof CreateRunnerSchema>

export const CreateRunnerResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the runner',
    jsonSchemaExamples: ['runner123'],
  }),
  apiKey: Schema.String.annotate({
    description: 'The API key for the runner',
    jsonSchemaExamples: ['dtn_1234567890'],
  }),
}).annotate({ jsonSchemaExamples: [{ apiKey: 'dtn_1234567890', id: 'runner123' }] })

export type CreateRunnerResponse = Schema.Schema.Type<typeof CreateRunnerResponseSchema>

export const RunnerStateSchema = Schema.Literals([
  'initializing',
  'ready',
  'disabled',
  'decommissioned',
  'unresponsive',
]).annotate({ description: 'The state of the runner' })

export type RunnerState = Schema.Schema.Type<typeof RunnerStateSchema>

export const RunnerClassSchema = Schema.Literal('container').annotate({
  description:
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
})

export type RunnerClass = Schema.Schema.Type<typeof RunnerClassSchema>

export const RunnerFullSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the runner',
    jsonSchemaExamples: ['runner123'],
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the runner',
      jsonSchemaExamples: ['runner1.example.com'],
    }),
  ),
  apiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API URL of the runner',
      jsonSchemaExamples: ['https://api.runner1.example.com'],
    }),
  ),
  proxyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The proxy URL of the runner',
      jsonSchemaExamples: ['https://proxy.runner1.example.com'],
    }),
  ),
  cpu: Schema.Number.annotate({
    description: 'The CPU capacity of the runner',
    jsonSchemaExamples: [8],
  }),
  memory: Schema.Number.annotate({
    description: 'The memory capacity of the runner in GiB',
    jsonSchemaExamples: [16],
  }),
  disk: Schema.Number.annotate({
    description: 'The disk capacity of the runner in GiB',
    jsonSchemaExamples: [100],
  }),
  gpu: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The GPU capacity of the runner',
      jsonSchemaExamples: [1],
    }),
  ),
  gpuType: Schema.optionalKey(Schema.String.annotate({ description: 'The type of GPU' })),
  sandboxClass: Schema.optionalKey(
    SandboxClassSchema.annotate({
      description: 'The sandbox class supported by this runner',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
  currentCpuUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current CPU usage percentage',
      jsonSchemaExamples: [45.6],
    }),
  ),
  currentMemoryUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current RAM usage percentage',
      jsonSchemaExamples: [68.2],
    }),
  ),
  currentDiskUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current disk usage percentage',
      jsonSchemaExamples: [33.8],
    }),
  ),
  currentAllocatedCpu: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current allocated CPU', jsonSchemaExamples: [4000] }),
  ),
  currentAllocatedMemoryGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current allocated memory in GiB',
      jsonSchemaExamples: [8000],
    }),
  ),
  currentAllocatedDiskGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current allocated disk in GiB',
      jsonSchemaExamples: [50000],
    }),
  ),
  currentSnapshotCount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current snapshot count', jsonSchemaExamples: [12] }),
  ),
  currentStartedSandboxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current number of started sandboxes',
      jsonSchemaExamples: [5],
    }),
  ),
  availabilityScore: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Runner availability score', jsonSchemaExamples: [85] }),
  ),
  region: Schema.String.annotate({
    description: 'The region of the runner',
    jsonSchemaExamples: ['us'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the runner',
    jsonSchemaExamples: ['runner1'],
  }),
  state: RunnerStateSchema.annotate({
    description: 'The state of the runner',
    jsonSchemaExamples: ['initializing'],
  }),
  lastChecked: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last time the runner was checked',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  unschedulable: Schema.Boolean.annotate({
    description: 'Whether the runner is unschedulable',
    jsonSchemaExamples: [false],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'Tags associated with the runner',
    jsonSchemaExamples: [['gpu', 'us-east']],
  }),
  createdAt: Schema.String.annotate({
    description: 'The creation timestamp of the runner',
    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'The last update timestamp of the runner',
    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
  }),
  version: Schema.String.annotate({
    description: 'The version of the runner (deprecated in favor of apiVersion)',
    jsonSchemaExamples: ['0'],
    jsonSchemaDeprecated: true,
  }),
  apiVersion: Schema.String.annotate({
    description: 'The api version of the runner',
    jsonSchemaExamples: ['0'],
    jsonSchemaDeprecated: true,
  }),
  runnerClass: RunnerClassSchema.annotate({
    description:
      'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
    jsonSchemaExamples: ['container'],
    jsonSchemaDeprecated: true,
  }),
  appVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The app version of the runner',
      jsonSchemaExamples: ['v0.0.0-dev'],
      jsonSchemaDeprecated: true,
    }),
  ),
  apiKey: Schema.String.annotate({
    description: 'The API key for the runner',
    jsonSchemaExamples: ['dtn_1234567890'],
  }),
  regionType: Schema.optionalKey(
    RegionTypeSchema.annotate({
      description: 'The region type of the runner',
      jsonSchemaExamples: ['shared'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type RunnerFull = Schema.Schema.Type<typeof RunnerFullSchema>

export const RunnerSnapshotDtoSchema = Schema.Struct({
  runnerSnapshotId: Schema.String.annotate({
    description: 'Runner snapshot ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  runnerId: Schema.String.annotate({
    description: 'Runner ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  runnerDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runner domain',
      jsonSchemaExamples: ['runner.example.com'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      runnerDomain: 'runner.example.com',
      runnerId: '123e4567-e89b-12d3-a456-426614174000',
      runnerSnapshotId: '123e4567-e89b-12d3-a456-426614174000',
    },
  ],
})

export type RunnerSnapshotDto = Schema.Schema.Type<typeof RunnerSnapshotDtoSchema>

export const RunnerSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the runner',
    jsonSchemaExamples: ['runner123'],
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the runner',
      jsonSchemaExamples: ['runner1.example.com'],
    }),
  ),
  apiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API URL of the runner',
      jsonSchemaExamples: ['https://api.runner1.example.com'],
    }),
  ),
  proxyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The proxy URL of the runner',
      jsonSchemaExamples: ['https://proxy.runner1.example.com'],
    }),
  ),
  cpu: Schema.Number.annotate({
    description: 'The CPU capacity of the runner',
    jsonSchemaExamples: [8],
  }),
  memory: Schema.Number.annotate({
    description: 'The memory capacity of the runner in GiB',
    jsonSchemaExamples: [16],
  }),
  disk: Schema.Number.annotate({
    description: 'The disk capacity of the runner in GiB',
    jsonSchemaExamples: [100],
  }),
  gpu: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The GPU capacity of the runner',
      jsonSchemaExamples: [1],
    }),
  ),
  gpuType: Schema.optionalKey(Schema.String.annotate({ description: 'The type of GPU' })),
  sandboxClass: Schema.optionalKey(
    SandboxClassSchema.annotate({
      description: 'The sandbox class supported by this runner',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
  currentCpuUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current CPU usage percentage',
      jsonSchemaExamples: [45.6],
    }),
  ),
  currentMemoryUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current RAM usage percentage',
      jsonSchemaExamples: [68.2],
    }),
  ),
  currentDiskUsagePercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current disk usage percentage',
      jsonSchemaExamples: [33.8],
    }),
  ),
  currentAllocatedCpu: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current allocated CPU', jsonSchemaExamples: [4000] }),
  ),
  currentAllocatedMemoryGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current allocated memory in GiB',
      jsonSchemaExamples: [8000],
    }),
  ),
  currentAllocatedDiskGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current allocated disk in GiB',
      jsonSchemaExamples: [50000],
    }),
  ),
  currentSnapshotCount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Current snapshot count', jsonSchemaExamples: [12] }),
  ),
  currentStartedSandboxes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Current number of started sandboxes',
      jsonSchemaExamples: [5],
    }),
  ),
  availabilityScore: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Runner availability score', jsonSchemaExamples: [85] }),
  ),
  region: Schema.String.annotate({
    description: 'The region of the runner',
    jsonSchemaExamples: ['us'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the runner',
    jsonSchemaExamples: ['runner1'],
  }),
  state: RunnerStateSchema.annotate({
    description: 'The state of the runner',
    jsonSchemaExamples: ['initializing'],
  }),
  lastChecked: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last time the runner was checked',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
  unschedulable: Schema.Boolean.annotate({
    description: 'Whether the runner is unschedulable',
    jsonSchemaExamples: [false],
  }),
  tags: Schema.Array(Schema.String).annotate({
    description: 'Tags associated with the runner',
    jsonSchemaExamples: [['gpu', 'us-east']],
  }),
  createdAt: Schema.String.annotate({
    description: 'The creation timestamp of the runner',
    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'The last update timestamp of the runner',
    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
  }),
  version: Schema.String.annotate({
    description: 'The version of the runner (deprecated in favor of apiVersion)',
    jsonSchemaExamples: ['0'],
    jsonSchemaDeprecated: true,
  }),
  apiVersion: Schema.String.annotate({
    description: 'The api version of the runner',
    jsonSchemaExamples: ['0'],
    jsonSchemaDeprecated: true,
  }),
  runnerClass: RunnerClassSchema.annotate({
    description:
      'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
    jsonSchemaExamples: ['container'],
    jsonSchemaDeprecated: true,
  }),
  appVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The app version of the runner',
      jsonSchemaExamples: ['v0.0.0-dev'],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Runner = Schema.Schema.Type<typeof RunnerSchema>

export const RunnerHealthMetricsSchema = Schema.Struct({
  currentCpuLoadAverage: Schema.Number.annotate({
    description: 'Current CPU load average',
    jsonSchemaExamples: [0.98],
  }),
  currentCpuUsagePercentage: Schema.Number.annotate({
    description: 'Current CPU usage percentage',
    jsonSchemaExamples: [45.5],
  }),
  currentMemoryUsagePercentage: Schema.Number.annotate({
    description: 'Current memory usage percentage',
    jsonSchemaExamples: [60.2],
  }),
  currentDiskUsagePercentage: Schema.Number.annotate({
    description: 'Current disk usage percentage',
    jsonSchemaExamples: [35.8],
  }),
  currentAllocatedCpu: Schema.Number.annotate({
    description: 'Currently allocated CPU cores',
    jsonSchemaExamples: [8],
  }),
  currentAllocatedMemoryGiB: Schema.Number.annotate({
    description: 'Currently allocated memory in GiB',
    jsonSchemaExamples: [16],
  }),
  currentAllocatedDiskGiB: Schema.Number.annotate({
    description: 'Currently allocated disk in GiB',
    jsonSchemaExamples: [100],
  }),
  currentSnapshotCount: Schema.Number.annotate({
    description: 'Number of snapshots currently stored',
    jsonSchemaExamples: [5],
  }),
  currentStartedSandboxes: Schema.Number.annotate({
    description: 'Number of started sandboxes',
    jsonSchemaExamples: [10],
  }),
  cpu: Schema.Number.annotate({
    description: 'Total CPU cores on the runner',
    jsonSchemaExamples: [8],
  }),
  memoryGiB: Schema.Number.annotate({
    description: 'Total RAM in GiB on the runner',
    jsonSchemaExamples: [16],
  }),
  diskGiB: Schema.Number.annotate({
    description: 'Total disk space in GiB on the runner',
    jsonSchemaExamples: [100],
  }),
  gpu: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total number of GPUs on the runner',
      jsonSchemaExamples: [4],
    }),
  ),
  gpuType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'GPU model name',
      jsonSchemaExamples: ['NVIDIA H100 80GB HBM3'],
    }),
  ),
})

export type RunnerHealthMetrics = Schema.Schema.Type<typeof RunnerHealthMetricsSchema>

export const RunnerServiceHealthSchema = Schema.Struct({
  serviceName: Schema.String.annotate({
    description: 'Name of the service being checked',
    jsonSchemaExamples: ['runner'],
  }),
  healthy: Schema.Boolean.annotate({
    description: 'Whether the service is healthy',
    jsonSchemaExamples: [false],
  }),
  errorReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error reason if the service is unhealthy',
      jsonSchemaExamples: ['Cannot connect to the runner'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
  ],
})

export type RunnerServiceHealth = Schema.Schema.Type<typeof RunnerServiceHealthSchema>

export const RunnerHealthcheckSchema = Schema.Struct({
  metrics: Schema.optionalKey(
    RunnerHealthMetricsSchema.annotate({ description: 'Runner metrics' }),
  ),
  serviceHealth: Schema.optionalKey(
    Schema.Array(RunnerServiceHealthSchema).annotate({
      description: 'Health status of individual services on the runner',
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runner domain',
      jsonSchemaExamples: ['runner-123.daytona.example.com'],
    }),
  ),
  proxyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runner proxy URL',
      jsonSchemaExamples: ['http://proxy.daytona.example.com:8080'],
    }),
  ),
  apiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Runner API URL',
      jsonSchemaExamples: ['http://api.daytona.example.com:8080'],
    }),
  ),
  appVersion: Schema.String.annotate({
    description: 'Runner app version',
    jsonSchemaExamples: ['v0.0.0-dev'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type RunnerHealthcheck = Schema.Schema.Type<typeof RunnerHealthcheckSchema>

export const ProjectDirResponseSchema = Schema.Struct({
  dir: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ dir: 'dir' }] })

export type ProjectDirResponse = Schema.Schema.Type<typeof ProjectDirResponseSchema>

export const UserHomeDirResponseSchema = Schema.Struct({
  dir: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ dir: 'dir' }] })

export type UserHomeDirResponse = Schema.Schema.Type<typeof UserHomeDirResponseSchema>

export const WorkDirResponseSchema = Schema.Struct({
  dir: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ dir: 'dir' }] })

export type WorkDirResponse = Schema.Schema.Type<typeof WorkDirResponseSchema>

export const FileInfoSchema = Schema.Struct({
  name: Schema.String,
  isDir: Schema.Boolean,
  size: Schema.Number,
  modTime: Schema.String,
  mode: Schema.String,
  permissions: Schema.String,
  owner: Schema.String,
  group: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type FileInfo = Schema.Schema.Type<typeof FileInfoSchema>

export const DownloadFilesSchema = Schema.Struct({
  paths: Schema.Array(Schema.String).annotate({
    description: 'List of remote file paths to download',
  }),
}).annotate({ jsonSchemaExamples: [{ paths: ['paths', 'paths'] }] })

export type DownloadFiles = Schema.Schema.Type<typeof DownloadFilesSchema>

export const MatchSchema = Schema.Struct({
  file: Schema.String,
  line: Schema.Number,
  content: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ file: 'file', line: 0.8008281904610115, content: 'content' }],
})

export type Match = Schema.Schema.Type<typeof MatchSchema>

export const ReplaceRequestSchema = Schema.Struct({
  files: Schema.Array(Schema.String),
  pattern: Schema.String,
  newValue: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ newValue: 'newValue', pattern: 'pattern', files: ['files', 'files'] }],
})

export type ReplaceRequest = Schema.Schema.Type<typeof ReplaceRequestSchema>

export const ReplaceResultSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String),
  success: Schema.optionalKey(Schema.Boolean),
  error: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ file: 'file', success: true, error: 'error' }] })

export type ReplaceResult = Schema.Schema.Type<typeof ReplaceResultSchema>

export const SearchFilesResponseSchema = Schema.Struct({
  files: Schema.Array(Schema.String),
}).annotate({ jsonSchemaExamples: [{ files: ['files', 'files'] }] })

export type SearchFilesResponse = Schema.Schema.Type<typeof SearchFilesResponseSchema>

export const UploadFileSchema = Schema.Struct({
  file: Schema.instanceOf(File),
  path: Schema.String,
})

export type UploadFile = Schema.Schema.Type<typeof UploadFileSchema>

export const GitAddRequestSchema = Schema.Struct({
  path: Schema.String,
  files: Schema.Array(Schema.String).annotate({
    description: 'files to add (use . for all files)',
  }),
}).annotate({ jsonSchemaExamples: [{ path: 'path', files: ['files', 'files'] }] })

export type GitAddRequest = Schema.Schema.Type<typeof GitAddRequestSchema>

export const ListBranchResponseSchema = Schema.Struct({
  branches: Schema.Array(Schema.String),
}).annotate({ jsonSchemaExamples: [{ branches: ['branches', 'branches'] }] })

export type ListBranchResponse = Schema.Schema.Type<typeof ListBranchResponseSchema>

export const GitBranchRequestSchema = Schema.Struct({
  path: Schema.String,
  name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ path: 'path', name: 'name' }] })

export type GitBranchRequest = Schema.Schema.Type<typeof GitBranchRequestSchema>

export const GitDeleteBranchRequestSchema = Schema.Struct({
  path: Schema.String,
  name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ path: 'path', name: 'name' }] })

export type GitDeleteBranchRequest = Schema.Schema.Type<typeof GitDeleteBranchRequestSchema>

export const GitCloneRequestSchema = Schema.Struct({
  url: Schema.String,
  path: Schema.String,
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(Schema.String),
  commit_id: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type GitCloneRequest = Schema.Schema.Type<typeof GitCloneRequestSchema>

export const GitCommitRequestSchema = Schema.Struct({
  path: Schema.String,
  message: Schema.String,
  author: Schema.String,
  email: Schema.String,
  allow_empty: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Allow creating an empty commit when no changes are staged',
  }),
}).annotate({
  jsonSchemaExamples: [
    { path: 'path', author: 'author', message: 'message', email: 'email', allow_empty: false },
  ],
})

export type GitCommitRequest = Schema.Schema.Type<typeof GitCommitRequestSchema>

export const GitCommitResponseSchema = Schema.Struct({ hash: Schema.String }).annotate({
  jsonSchemaExamples: [{ hash: 'hash' }],
})

export type GitCommitResponse = Schema.Schema.Type<typeof GitCommitResponseSchema>

export const GitCommitInfoSchema = Schema.Struct({
  hash: Schema.String,
  message: Schema.String,
  author: Schema.String,
  email: Schema.String,
  timestamp: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { author: 'author', message: 'message', hash: 'hash', email: 'email', timestamp: 'timestamp' },
  ],
})

export type GitCommitInfo = Schema.Schema.Type<typeof GitCommitInfoSchema>

export const GitRepoRequestSchema = Schema.Struct({
  path: Schema.String,
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ path: 'path', password: 'password', username: 'username' }] })

export type GitRepoRequest = Schema.Schema.Type<typeof GitRepoRequestSchema>

export const GitCheckoutRequestSchema = Schema.Struct({
  path: Schema.String,
  branch: Schema.String,
}).annotate({ jsonSchemaExamples: [{ path: 'path', branch: 'branch' }] })

export type GitCheckoutRequest = Schema.Schema.Type<typeof GitCheckoutRequestSchema>

export const FileStatusSchema = Schema.Struct({
  name: Schema.String,
  staging: Schema.String,
  worktree: Schema.String,
  extra: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' }],
})

export type FileStatus = Schema.Schema.Type<typeof FileStatusSchema>

export const GitStatusSchema = Schema.Struct({
  currentBranch: Schema.String,
  fileStatus: Schema.Array(FileStatusSchema),
  ahead: Schema.optionalKey(Schema.Number),
  behind: Schema.optionalKey(Schema.Number),
  branchPublished: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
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

export type GitStatus = Schema.Schema.Type<typeof GitStatusSchema>

export const ExecuteRequestSchema = Schema.Struct({
  command: Schema.String,
  cwd: Schema.optionalKey(Schema.String.annotate({ description: 'Current working directory' })),
  timeout: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timeout in seconds, defaults to 10 seconds' }),
  ),
}).annotate({
  jsonSchemaExamples: [{ cwd: 'cwd', command: 'command', timeout: 0.8008281904610115 }],
})

export type ExecuteRequest = Schema.Schema.Type<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = Schema.Struct({
  exitCode: Schema.Number.annotate({ description: 'Exit code', jsonSchemaExamples: [0] }),
  result: Schema.String.annotate({
    description: 'Command output',
    jsonSchemaExamples: ['Command output here'],
  }),
}).annotate({ jsonSchemaExamples: [{ result: 'Command output here', exitCode: 0 }] })

export type ExecuteResponse = Schema.Schema.Type<typeof ExecuteResponseSchema>

export const CommandSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the command',
    jsonSchemaExamples: ['cmd-123'],
  }),
  command: Schema.String.annotate({
    description: 'The command that was executed',
    jsonSchemaExamples: ['ls -la'],
  }),
  exitCode: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The exit code of the command',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ exitCode: 0, id: 'cmd-123', command: 'ls -la' }] })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const SessionSchema = Schema.Struct({
  sessionId: Schema.String.annotate({
    description: 'The ID of the session',
    jsonSchemaExamples: ['session-123'],
  }),
  commands: Schema.NullOr(Schema.Array(CommandSchema)).annotate({
    description: 'The list of commands executed in this session',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      sessionId: 'session-123',
      commands: [
        { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
        { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
      ],
    },
  ],
})

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const CreateSessionRequestSchema = Schema.Struct({
  sessionId: Schema.String.annotate({
    description: 'The ID of the session',
    jsonSchemaExamples: ['session-123'],
  }),
}).annotate({ jsonSchemaExamples: [{ sessionId: 'session-123' }] })

export type CreateSessionRequest = Schema.Schema.Type<typeof CreateSessionRequestSchema>

export const SessionExecuteRequestSchema = Schema.Struct({
  command: Schema.String.annotate({
    description: 'The command to execute',
    jsonSchemaExamples: ['ls -la'],
  }),
  runAsync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to execute the command asynchronously',
      jsonSchemaExamples: [false],
    }),
  ),
  async: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ async: false, command: 'ls -la', runAsync: false }] })

export type SessionExecuteRequest = Schema.Schema.Type<typeof SessionExecuteRequestSchema>

export const SessionExecuteResponseSchema = Schema.Struct({
  cmdId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the executed command',
      jsonSchemaExamples: ['cmd-123'],
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The output of the executed command marked with stdout and stderr prefixes',
      jsonSchemaExamples: ['total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .'],
    }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The exit code of the executed command',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      output: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
      cmdId: 'cmd-123',
      exitCode: 0,
    },
  ],
})

export type SessionExecuteResponse = Schema.Schema.Type<typeof SessionExecuteResponseSchema>

export const PtySessionInfoSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the PTY session',
    jsonSchemaExamples: ['pty-session-12345'],
  }),
  cwd: Schema.String.annotate({
    description:
      "Starting directory for the PTY session, defaults to the sandbox's working directory",
    jsonSchemaExamples: ['/home/user'],
  }),
  envs: Schema.Struct({}).annotate({
    description: 'Environment variables for the PTY session',
    jsonSchemaExamples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
  }),
  cols: Schema.Number.annotate({
    description: 'Number of terminal columns',
    jsonSchemaExamples: [80],
  }),
  rows: Schema.Number.annotate({
    description: 'Number of terminal rows',
    jsonSchemaExamples: [24],
  }),
  createdAt: Schema.String.annotate({
    description: 'When the PTY session was created',
    jsonSchemaExamples: ['2024-01-15T10:30:45Z'],
  }),
  active: Schema.Boolean.annotate({
    description: 'Whether the PTY session is currently active',
    jsonSchemaExamples: [true],
  }),
  lazyStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the PTY session uses lazy start (only start when first client connects)',
    jsonSchemaExamples: [false],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type PtySessionInfo = Schema.Schema.Type<typeof PtySessionInfoSchema>

export const PtyListResponseSchema = Schema.Struct({
  sessions: Schema.Array(PtySessionInfoSchema).annotate({
    description: 'List of active PTY sessions',
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type PtyListResponse = Schema.Schema.Type<typeof PtyListResponseSchema>

export const PtyCreateRequestSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The unique identifier for the PTY session',
    jsonSchemaExamples: ['pty-session-12345'],
  }),
  cwd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Starting directory for the PTY session, defaults to the sandbox's working directory",
      jsonSchemaExamples: ['/home/user'],
    }),
  ),
  envs: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Environment variables for the PTY session',
      jsonSchemaExamples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }],
    }),
  ),
  cols: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of terminal columns', jsonSchemaExamples: [80] }),
  ),
  rows: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of terminal rows', jsonSchemaExamples: [24] }),
  ),
  lazyStart: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to start the PTY session lazily (only start when first client connects)',
    jsonSchemaExamples: [false],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type PtyCreateRequest = Schema.Schema.Type<typeof PtyCreateRequestSchema>

export const PtyCreateResponseSchema = Schema.Struct({
  sessionId: Schema.String.annotate({
    description: 'The unique identifier for the created PTY session',
    jsonSchemaExamples: ['pty-session-12345'],
  }),
}).annotate({ jsonSchemaExamples: [{ sessionId: 'pty-session-12345' }] })

export type PtyCreateResponse = Schema.Schema.Type<typeof PtyCreateResponseSchema>

export const PtyResizeRequestSchema = Schema.Struct({
  cols: Schema.Number.annotate({
    description: 'Number of terminal columns',
    jsonSchemaExamples: [80],
  }),
  rows: Schema.Number.annotate({
    description: 'Number of terminal rows',
    jsonSchemaExamples: [24],
  }),
}).annotate({ jsonSchemaExamples: [{ rows: 24, cols: 80 }] })

export type PtyResizeRequest = Schema.Schema.Type<typeof PtyResizeRequestSchema>

export const PositionSchema = Schema.Struct({
  line: Schema.Number,
  character: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ character: 6.027456183070403, line: 0.8008281904610115 }] })

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const CompletionContextSchema = Schema.Struct({
  triggerKind: Schema.Number,
  triggerCharacter: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [{ triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 }],
})

export type CompletionContext = Schema.Schema.Type<typeof CompletionContextSchema>

export const LspCompletionParamsSchema = Schema.Struct({
  languageId: Schema.String.annotate({ description: 'Language identifier' }),
  pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
  uri: Schema.String.annotate({ description: 'Document URI' }),
  position: PositionSchema,
  context: Schema.optionalKey(CompletionContextSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      pathToProject: 'pathToProject',
      languageId: 'languageId',
      context: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 },
      position: { character: 6.027456183070403, line: 0.8008281904610115 },
      uri: 'uri',
    },
  ],
})

export type LspCompletionParams = Schema.Schema.Type<typeof LspCompletionParamsSchema>

export const CompletionItemSchema = Schema.Struct({
  label: Schema.String,
  kind: Schema.optionalKey(Schema.Number),
  detail: Schema.optionalKey(Schema.String),
  documentation: Schema.optionalKey(Schema.Struct({})),
  sortText: Schema.optionalKey(Schema.String),
  filterText: Schema.optionalKey(Schema.String),
  insertText: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type CompletionItem = Schema.Schema.Type<typeof CompletionItemSchema>

export const CompletionListSchema = Schema.Struct({
  isIncomplete: Schema.Boolean,
  items: Schema.Array(CompletionItemSchema),
}).annotate({
  jsonSchemaExamples: [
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

export type CompletionList = Schema.Schema.Type<typeof CompletionListSchema>

export const LspDocumentRequestSchema = Schema.Struct({
  languageId: Schema.String.annotate({ description: 'Language identifier' }),
  pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
  uri: Schema.String.annotate({ description: 'Document URI' }),
}).annotate({
  jsonSchemaExamples: [{ pathToProject: 'pathToProject', languageId: 'languageId', uri: 'uri' }],
})

export type LspDocumentRequest = Schema.Schema.Type<typeof LspDocumentRequestSchema>

export const RangeSchema = Schema.Struct({ start: PositionSchema, end: PositionSchema }).annotate({
  jsonSchemaExamples: [
    {
      start: { character: 6.027456183070403, line: 0.8008281904610115 },
      end: { character: 6.027456183070403, line: 0.8008281904610115 },
    },
  ],
})

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const LspLocationSchema = Schema.Struct({ range: RangeSchema, uri: Schema.String }).annotate(
  {
    jsonSchemaExamples: [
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

export type LspLocation = Schema.Schema.Type<typeof LspLocationSchema>

export const LspSymbolSchema = Schema.Struct({
  kind: Schema.Number,
  location: LspLocationSchema,
  name: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type LspSymbol = Schema.Schema.Type<typeof LspSymbolSchema>

export const LspServerRequestSchema = Schema.Struct({
  languageId: Schema.String.annotate({ description: 'Language identifier' }),
  pathToProject: Schema.String.annotate({ description: 'Path to the project' }),
}).annotate({ jsonSchemaExamples: [{ pathToProject: 'pathToProject', languageId: 'languageId' }] })

export type LspServerRequest = Schema.Schema.Type<typeof LspServerRequestSchema>

export const ComputerUseStartResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'A message indicating the result of starting computer use processes',
    jsonSchemaExamples: ['Computer use processes started successfully'],
  }),
  status: Schema.Struct({}).annotate({
    description: 'Status information about all VNC desktop processes after starting',
    jsonSchemaExamples: [
      {
        xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
        xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
        x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
        novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
      },
    ],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type ComputerUseStartResponse = Schema.Schema.Type<typeof ComputerUseStartResponseSchema>

export const ComputerUseStopResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'A message indicating the result of stopping computer use processes',
    jsonSchemaExamples: ['Computer use processes stopped successfully'],
  }),
  status: Schema.Struct({}).annotate({
    description: 'Status information about all VNC desktop processes after stopping',
    jsonSchemaExamples: [
      {
        xvfb: { running: false, priority: 100, autoRestart: true },
        xfce4: { running: false, priority: 200, autoRestart: true },
        x11vnc: { running: false, priority: 300, autoRestart: true },
        novnc: { running: false, priority: 400, autoRestart: true },
      },
    ],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type ComputerUseStopResponse = Schema.Schema.Type<typeof ComputerUseStopResponseSchema>

export const ComputerUseStatusResponseSchema = Schema.Struct({
  status: Schema.Literals(['active', 'partial', 'inactive', 'error']).annotate({
    description: 'Status of computer use services (active, partial, inactive, error)',
    jsonSchemaExamples: ['active'],
  }),
}).annotate({ jsonSchemaExamples: [{ status: 'active' }] })

export type ComputerUseStatusResponse = Schema.Schema.Type<typeof ComputerUseStatusResponseSchema>

export const ProcessStatusResponseSchema = Schema.Struct({
  processName: Schema.String.annotate({
    description: 'The name of the VNC process being checked',
    jsonSchemaExamples: ['xfce4'],
  }),
  running: Schema.Boolean.annotate({
    description: 'Whether the specified VNC process is currently running',
    jsonSchemaExamples: [true],
  }),
}).annotate({ jsonSchemaExamples: [{ running: true, processName: 'xfce4' }] })

export type ProcessStatusResponse = Schema.Schema.Type<typeof ProcessStatusResponseSchema>

export const ProcessRestartResponseSchema = Schema.Struct({
  message: Schema.String.annotate({
    description: 'A message indicating the result of restarting the process',
    jsonSchemaExamples: ['Process xfce4 restarted successfully'],
  }),
  processName: Schema.String.annotate({
    description: 'The name of the VNC process that was restarted',
    jsonSchemaExamples: ['xfce4'],
  }),
}).annotate({
  jsonSchemaExamples: [{ processName: 'xfce4', message: 'Process xfce4 restarted successfully' }],
})

export type ProcessRestartResponse = Schema.Schema.Type<typeof ProcessRestartResponseSchema>

export const ProcessLogsResponseSchema = Schema.Struct({
  processName: Schema.String.annotate({
    description: 'The name of the VNC process whose logs were retrieved',
    jsonSchemaExamples: ['novnc'],
  }),
  logs: Schema.String.annotate({
    description: 'The log output from the specified VNC process',
    jsonSchemaExamples: ['2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080'],
  }),
}).annotate({
  jsonSchemaExamples: [
    { processName: 'novnc', logs: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080' },
  ],
})

export type ProcessLogsResponse = Schema.Schema.Type<typeof ProcessLogsResponseSchema>

export const ProcessErrorsResponseSchema = Schema.Struct({
  processName: Schema.String.annotate({
    description: 'The name of the VNC process whose error logs were retrieved',
    jsonSchemaExamples: ['x11vnc'],
  }),
  errors: Schema.String.annotate({
    description: 'The error log output from the specified VNC process',
    jsonSchemaExamples: ['2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901'],
  }),
}).annotate({
  jsonSchemaExamples: [
    { processName: 'x11vnc', errors: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901' },
  ],
})

export type ProcessErrorsResponse = Schema.Schema.Type<typeof ProcessErrorsResponseSchema>

export const MousePositionSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The X coordinate of the mouse cursor position',
    jsonSchemaExamples: [100],
  }),
  y: Schema.Number.annotate({
    description: 'The Y coordinate of the mouse cursor position',
    jsonSchemaExamples: [200],
  }),
}).annotate({ jsonSchemaExamples: [{ x: 100, y: 200 }] })

export type MousePosition = Schema.Schema.Type<typeof MousePositionSchema>

export const MouseMoveRequestSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The target X coordinate to move the mouse cursor to',
    jsonSchemaExamples: [150],
  }),
  y: Schema.Number.annotate({
    description: 'The target Y coordinate to move the mouse cursor to',
    jsonSchemaExamples: [250],
  }),
}).annotate({ jsonSchemaExamples: [{ x: 150, y: 250 }] })

export type MouseMoveRequest = Schema.Schema.Type<typeof MouseMoveRequestSchema>

export const MouseMoveResponseSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The actual X coordinate where the mouse cursor ended up',
    jsonSchemaExamples: [150],
  }),
  y: Schema.Number.annotate({
    description: 'The actual Y coordinate where the mouse cursor ended up',
    jsonSchemaExamples: [250],
  }),
}).annotate({ jsonSchemaExamples: [{ x: 150, y: 250 }] })

export type MouseMoveResponse = Schema.Schema.Type<typeof MouseMoveResponseSchema>

export const MouseClickRequestSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The X coordinate where to perform the mouse click',
    jsonSchemaExamples: [100],
  }),
  y: Schema.Number.annotate({
    description: 'The Y coordinate where to perform the mouse click',
    jsonSchemaExamples: [200],
  }),
  button: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mouse button to click (left, right, middle). Defaults to left',
      jsonSchemaExamples: ['left'],
    }),
  ),
  double: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to perform a double-click instead of a single click',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ button: 'left', double: false, x: 100, y: 200 }] })

export type MouseClickRequest = Schema.Schema.Type<typeof MouseClickRequestSchema>

export const MouseClickResponseSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The actual X coordinate where the click occurred',
    jsonSchemaExamples: [100],
  }),
  y: Schema.Number.annotate({
    description: 'The actual Y coordinate where the click occurred',
    jsonSchemaExamples: [200],
  }),
}).annotate({ jsonSchemaExamples: [{ x: 100, y: 200 }] })

export type MouseClickResponse = Schema.Schema.Type<typeof MouseClickResponseSchema>

export const MouseDragRequestSchema = Schema.Struct({
  startX: Schema.Number.annotate({
    description: 'The starting X coordinate for the drag operation',
    jsonSchemaExamples: [100],
  }),
  startY: Schema.Number.annotate({
    description: 'The starting Y coordinate for the drag operation',
    jsonSchemaExamples: [200],
  }),
  endX: Schema.Number.annotate({
    description: 'The ending X coordinate for the drag operation',
    jsonSchemaExamples: [300],
  }),
  endY: Schema.Number.annotate({
    description: 'The ending Y coordinate for the drag operation',
    jsonSchemaExamples: [400],
  }),
  button: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The mouse button to use for dragging (left, right, middle). Defaults to left',
      jsonSchemaExamples: ['left'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ button: 'left', endY: 400, endX: 300, startY: 200, startX: 100 }],
})

export type MouseDragRequest = Schema.Schema.Type<typeof MouseDragRequestSchema>

export const MouseDragResponseSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The actual X coordinate where the drag ended',
    jsonSchemaExamples: [300],
  }),
  y: Schema.Number.annotate({
    description: 'The actual Y coordinate where the drag ended',
    jsonSchemaExamples: [400],
  }),
}).annotate({ jsonSchemaExamples: [{ x: 300, y: 400 }] })

export type MouseDragResponse = Schema.Schema.Type<typeof MouseDragResponseSchema>

export const MouseScrollRequestSchema = Schema.Struct({
  x: Schema.Number.annotate({
    description: 'The X coordinate where to perform the scroll operation',
    jsonSchemaExamples: [100],
  }),
  y: Schema.Number.annotate({
    description: 'The Y coordinate where to perform the scroll operation',
    jsonSchemaExamples: [200],
  }),
  direction: Schema.String.annotate({
    description: 'The scroll direction (up, down)',
    jsonSchemaExamples: ['down'],
  }),
  amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The number of scroll units to scroll. Defaults to 1',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ amount: 3, x: 100, y: 200, direction: 'down' }] })

export type MouseScrollRequest = Schema.Schema.Type<typeof MouseScrollRequestSchema>

export const MouseScrollResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Whether the mouse scroll operation was successful',
    jsonSchemaExamples: [true],
  }),
}).annotate({ jsonSchemaExamples: [{ success: true }] })

export type MouseScrollResponse = Schema.Schema.Type<typeof MouseScrollResponseSchema>

export const KeyboardTypeRequestSchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'The text to type using the keyboard',
    jsonSchemaExamples: ['Hello, World!'],
  }),
  delay: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Delay in milliseconds between keystrokes. Defaults to 0',
      jsonSchemaExamples: [100],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ delay: 100, text: 'Hello, World!' }] })

export type KeyboardTypeRequest = Schema.Schema.Type<typeof KeyboardTypeRequestSchema>

export const KeyboardPressRequestSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: 'The key to press (e.g., a, b, c, enter, space, etc.)',
    jsonSchemaExamples: ['enter'],
  }),
  modifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
      jsonSchemaExamples: [['ctrl', 'shift']],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ modifiers: ['ctrl', 'shift'], key: 'enter' }] })

export type KeyboardPressRequest = Schema.Schema.Type<typeof KeyboardPressRequestSchema>

export const KeyboardHotkeyRequestSchema = Schema.Struct({
  keys: Schema.String.annotate({
    description: 'The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")',
    jsonSchemaExamples: ['ctrl+c'],
  }),
}).annotate({ jsonSchemaExamples: [{ keys: 'ctrl+c' }] })

export type KeyboardHotkeyRequest = Schema.Schema.Type<typeof KeyboardHotkeyRequestSchema>

export const ScreenshotResponseSchema = Schema.Struct({
  screenshot: Schema.String.annotate({
    description: 'Base64 encoded screenshot image data',
    jsonSchemaExamples: [
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    ],
  }),
  cursorPosition: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The current cursor position when the screenshot was taken',
      jsonSchemaExamples: [{ x: 500, y: 300 }],
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the screenshot data in bytes',
      jsonSchemaExamples: [24576],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      cursorPosition: { x: 500, y: 300 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 24576,
    },
  ],
})

export type ScreenshotResponse = Schema.Schema.Type<typeof ScreenshotResponseSchema>

export const RegionScreenshotResponseSchema = Schema.Struct({
  screenshot: Schema.String.annotate({
    description: 'Base64 encoded screenshot image data of the specified region',
    jsonSchemaExamples: [
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    ],
  }),
  cursorPosition: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The current cursor position when the region screenshot was taken',
      jsonSchemaExamples: [{ x: 500, y: 300 }],
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the screenshot data in bytes',
      jsonSchemaExamples: [24576],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      cursorPosition: { x: 500, y: 300 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 24576,
    },
  ],
})

export type RegionScreenshotResponse = Schema.Schema.Type<typeof RegionScreenshotResponseSchema>

export const CompressedScreenshotResponseSchema = Schema.Struct({
  screenshot: Schema.String.annotate({
    description: 'Base64 encoded compressed screenshot image data',
    jsonSchemaExamples: [
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    ],
  }),
  cursorPosition: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The current cursor position when the compressed screenshot was taken',
      jsonSchemaExamples: [{ x: 250, y: 150 }],
    }),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The size of the compressed screenshot data in bytes',
      jsonSchemaExamples: [12288],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      cursorPosition: { x: 250, y: 150 },
      screenshot:
        'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      sizeBytes: 12288,
    },
  ],
})

export type CompressedScreenshotResponse = Schema.Schema.Type<
  typeof CompressedScreenshotResponseSchema
>

export const DisplayInfoResponseSchema = Schema.Struct({
  displays: Schema.Array(Schema.Struct({})).annotate({
    description: 'Array of display information for all connected displays',
    jsonSchemaExamples: [[{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }]],
  }),
}).annotate({
  jsonSchemaExamples: [
    { displays: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }] },
  ],
})

export type DisplayInfoResponse = Schema.Schema.Type<typeof DisplayInfoResponseSchema>

export const WindowsResponseSchema = Schema.Struct({
  windows: Schema.Array(Schema.Struct({})).annotate({
    description: 'Array of window information for all visible windows',
    jsonSchemaExamples: [[{ id: 12345, title: 'Terminal' }]],
  }),
  count: Schema.Number.annotate({
    description: 'The total number of windows found',
    jsonSchemaExamples: [5],
  }),
}).annotate({ jsonSchemaExamples: [{ count: 5, windows: [{ id: 12345, title: 'Terminal' }] }] })

export type WindowsResponse = Schema.Schema.Type<typeof WindowsResponseSchema>

export const CreateSnapshotSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the snapshot',
    jsonSchemaExamples: ['ubuntu-4vcpu-8ram-100gb'],
  }),
  imageName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The image name of the snapshot',
      jsonSchemaExamples: ['ubuntu:22.04'],
    }),
  ),
  entrypoint: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The entrypoint command for the snapshot',
      jsonSchemaExamples: ['sleep infinity'],
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'CPU cores allocated to the resulting sandbox',
      jsonSchemaExamples: [1],
    }),
  ),
  gpu: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'GPU units allocated to the resulting sandbox',
      jsonSchemaExamples: [0],
    }),
  ),
  gpuType: Schema.optionalKey(
    Schema.Array(GpuTypeSchema).annotate({
      description: 'Preferred GPU type for the resulting sandbox.',
      jsonSchemaExamples: [['H100']],
    }),
  ),
  memory: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Memory allocated to the resulting sandbox in GB',
      jsonSchemaExamples: [1],
    }),
  ),
  disk: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Disk space allocated to the sandbox in GB',
      jsonSchemaExamples: [3],
    }),
  ),
  buildInfo: Schema.optionalKey(
    CreateBuildInfoSchema.annotate({ description: 'Build information for the snapshot' }),
  ),
  regionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
    }),
  ),
  sandboxClass: Schema.optionalKey(
    SandboxClassSchema.annotate({
      description:
        'Target sandbox class. Determines which runners can host sandboxes created from this snapshot.',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateSnapshot = Schema.Schema.Type<typeof CreateSnapshotSchema>

export const SnapshotStateSchema = Schema.Literals([
  'building',
  'pending',
  'pulling',
  'active',
  'inactive',
  'error',
  'build_failed',
  'removing',
])

export type SnapshotState = Schema.Schema.Type<typeof SnapshotStateSchema>

export const SnapshotDtoSchema = Schema.Struct({
  id: Schema.String,
  organizationId: Schema.optionalKey(Schema.String),
  general: Schema.Boolean,
  name: Schema.String,
  imageName: Schema.optionalKey(Schema.String),
  state: SnapshotStateSchema,
  size: Schema.NullOr(Schema.Number),
  entrypoint: Schema.NullOr(Schema.Array(Schema.String)),
  cpu: Schema.Number,
  gpu: Schema.Number,
  gpuType: Schema.optionalKey(
    GpuTypeSchema.annotate({
      description: 'The GPU type assigned to the snapshot',
      jsonSchemaExamples: ['H100'],
    }),
  ),
  mem: Schema.Number,
  disk: Schema.Number,
  errorReason: Schema.NullOr(Schema.String),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  lastUsedAt: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  buildInfo: Schema.optionalKey(
    BuildInfoSchema.annotate({ description: 'Build information for the snapshot' }),
  ),
  regionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of regions where the snapshot is available',
    }),
  ),
  initialRunnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The initial runner ID of the snapshot',
      jsonSchemaExamples: ['runner123'],
    }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The snapshot reference',
      jsonSchemaExamples: ['daytonaio/sandbox:latest'],
    }),
  ),
  sandboxClass: Schema.optionalKey(
    Schema.Literals(['linux-vm', 'container', 'android', 'windows']).annotate({
      description: 'The sandbox class of the snapshot',
      jsonSchemaExamples: ['linux-vm'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type SnapshotDto = Schema.Schema.Type<typeof SnapshotDtoSchema>

export const PaginatedSnapshotsSchema = Schema.Struct({
  items: Schema.Array(SnapshotDtoSchema),
  total: Schema.Number,
  page: Schema.Number,
  totalPages: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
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

export type PaginatedSnapshots = Schema.Schema.Type<typeof PaginatedSnapshotsSchema>

export const VolumeStateSchema = Schema.Literals([
  'creating',
  'ready',
  'pending_create',
  'pending_delete',
  'deleting',
  'deleted',
  'error',
]).annotate({ description: 'Volume state' })

export type VolumeState = Schema.Schema.Type<typeof VolumeStateSchema>

export const VolumeDtoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Volume ID', jsonSchemaExamples: ['vol-12345678'] }),
  name: Schema.String.annotate({ description: 'Volume name', jsonSchemaExamples: ['my-volume'] }),
  organizationId: Schema.String.annotate({
    description: 'Organization ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  state: VolumeStateSchema.annotate({ description: 'Volume state', jsonSchemaExamples: ['ready'] }),
  createdAt: Schema.String.annotate({
    description: 'Creation timestamp',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
  lastUsedAt: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last used timestamp',
      jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
    }),
  ),
  errorReason: Schema.NullOr(Schema.String).annotate({
    description: 'The error reason of the volume',
    jsonSchemaExamples: ['Error processing volume'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type VolumeDto = Schema.Schema.Type<typeof VolumeDtoSchema>

export const CreateVolumeSchema = Schema.Struct({ name: Schema.String }).annotate({
  jsonSchemaExamples: [{ name: 'name' }],
})

export type CreateVolume = Schema.Schema.Type<typeof CreateVolumeSchema>

export const JobStatusSchema = Schema.Literals(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type JobStatus = Schema.Schema.Type<typeof JobStatusSchema>

export const JobTypeSchema = Schema.Literals([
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
]).annotate({ description: 'The type of the job' })

export type JobType = Schema.Schema.Type<typeof JobTypeSchema>

export const JobSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the job', jsonSchemaExamples: ['job123'] }),
  type: JobTypeSchema.annotate({
    description: 'The type of the job',
    jsonSchemaExamples: ['CREATE_SANDBOX'],
  }),
  status: JobStatusSchema.annotate({
    description: 'The status of the job',
    jsonSchemaExamples: ['PENDING'],
  }),
  resourceType: Schema.Literals(['SANDBOX', 'SNAPSHOT', 'BACKUP']).annotate({
    description: 'The type of resource this job operates on',
    jsonSchemaExamples: ['SANDBOX'],
  }),
  resourceId: Schema.String.annotate({
    description: 'The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)',
    jsonSchemaExamples: ['sandbox123'],
  }),
  payload: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Job-specific JSON-encoded payload data (operational metadata)',
    }),
  ),
  traceContext: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
      jsonSchemaExamples: [
        { traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' },
      ],
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message if the job failed',
      jsonSchemaExamples: ['Failed to create sandbox'],
    }),
  ),
  createdAt: Schema.String.annotate({
    description: 'The creation timestamp of the job',
    jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last update timestamp of the job',
      jsonSchemaExamples: ['2024-10-01T12:00:00Z'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type Job = Schema.Schema.Type<typeof JobSchema>

export const PaginatedJobsSchema = Schema.Struct({
  items: Schema.Array(JobSchema),
  total: Schema.Number,
  page: Schema.Number,
  totalPages: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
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
  ],
})

export type PaginatedJobs = Schema.Schema.Type<typeof PaginatedJobsSchema>

export const PollJobsResponseSchema = Schema.Struct({
  jobs: Schema.Array(JobSchema).annotate({ description: 'List of jobs' }),
}).annotate({
  jsonSchemaExamples: [
    {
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
  ],
})

export type PollJobsResponse = Schema.Schema.Type<typeof PollJobsResponseSchema>

export const UpdateJobStatusSchema = Schema.Struct({
  status: JobStatusSchema.annotate({
    description: 'The new status of the job',
    jsonSchemaExamples: ['IN_PROGRESS'],
  }),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message if the job failed',
      jsonSchemaExamples: ['Failed to create sandbox'],
    }),
  ),
  resultMetadata: Schema.optionalKey(
    Schema.String.annotate({ description: 'Result metadata for the job' }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      resultMetadata: 'resultMetadata',
      errorMessage: 'Failed to create sandbox',
      status: 'IN_PROGRESS',
    },
  ],
})

export type UpdateJobStatus = Schema.Schema.Type<typeof UpdateJobStatusSchema>

export const CreateDockerRegistrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Registry name' }),
  url: Schema.String.annotate({ description: 'Registry URL' }),
  username: Schema.String.annotate({ description: 'Registry username' }),
  password: Schema.String.annotate({ description: 'Registry password' }),
  project: Schema.optionalKey(Schema.String.annotate({ description: 'Registry project' })),
}).annotate({
  jsonSchemaExamples: [
    { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
  ],
})

export type CreateDockerRegistry = Schema.Schema.Type<typeof CreateDockerRegistrySchema>

export const DockerRegistrySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Registry ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  name: Schema.String.annotate({
    description: 'Registry name',
    jsonSchemaExamples: ['My Docker Hub'],
  }),
  url: Schema.String.annotate({
    description: 'Registry URL',
    jsonSchemaExamples: ['https://registry.hub.docker.com'],
  }),
  username: Schema.String.annotate({
    description: 'Registry username',
    jsonSchemaExamples: ['username'],
  }),
  project: Schema.String.annotate({
    description: 'Registry project',
    jsonSchemaExamples: ['my-project'],
  }),
  registryType: Schema.Literals(['internal', 'organization', 'transient', 'backup']).annotate({
    description: 'Registry type',
    jsonSchemaExamples: ['internal'],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Creation timestamp', jsonSchemaExamples: ['2024-01-31T12:00:00Z'] }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Last update timestamp',
    jsonSchemaExamples: ['2024-01-31T12:00:00Z'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type DockerRegistry = Schema.Schema.Type<typeof DockerRegistrySchema>

export const RegistryPushAccessDtoSchema = Schema.Struct({
  username: Schema.String.annotate({
    description: 'Temporary username for registry authentication',
    jsonSchemaExamples: ['temp-user-123'],
  }),
  secret: Schema.String.annotate({
    description: 'Temporary secret for registry authentication',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIs...'],
  }),
  registryUrl: Schema.String.annotate({
    description: 'Registry URL',
    jsonSchemaExamples: ['registry.example.com'],
  }),
  registryId: Schema.String.annotate({
    description: 'Registry ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  project: Schema.String.annotate({
    description: 'Registry project ID',
    jsonSchemaExamples: ['library'],
  }),
  expiresAt: Schema.String.annotate({
    description: 'Token expiration time in ISO format',
    jsonSchemaExamples: ['2023-12-31T23:59:59Z'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type RegistryPushAccessDto = Schema.Schema.Type<typeof RegistryPushAccessDtoSchema>

export const UpdateDockerRegistrySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Registry name' }),
  url: Schema.String.annotate({ description: 'Registry URL' }),
  username: Schema.String.annotate({ description: 'Registry username' }),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'Registry password' })),
  project: Schema.optionalKey(Schema.String.annotate({ description: 'Registry project' })),
}).annotate({
  jsonSchemaExamples: [
    { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
  ],
})

export type UpdateDockerRegistry = Schema.Schema.Type<typeof UpdateDockerRegistrySchema>

export const AdminCreateRunnerSchema = Schema.Struct({
  regionId: Schema.String,
  name: Schema.String,
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Tags to associate with the runner',
      jsonSchemaExamples: [['gpu', 'us-east']],
    }),
  ),
  apiKey: Schema.String,
  apiVersion: Schema.String.check(Schema.isPattern(/^(0|2)$/)).annotate({
    description: 'The api version of the runner to create',
    jsonSchemaExamples: ['2'],
  }),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the runner',
      jsonSchemaExamples: ['runner1.example.com'],
    }),
  ),
  apiUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API URL of the runner',
      jsonSchemaExamples: ['https://api.runner1.example.com'],
    }),
  ),
  proxyUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The proxy URL of the runner',
      jsonSchemaExamples: ['https://proxy.runner1.example.com'],
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The CPU capacity of the runner',
      jsonSchemaExamples: [8],
    }),
  ),
  memoryGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The memory capacity of the runner in GiB',
      jsonSchemaExamples: [16],
    }),
  ),
  diskGiB: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The disk capacity of the runner in GiB',
      jsonSchemaExamples: [100],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type AdminCreateRunner = Schema.Schema.Type<typeof AdminCreateRunnerSchema>

export const CreateOrganizationQuotaSchema = Schema.Struct({
  totalCpuQuota: Schema.optionalKey(Schema.Number),
  totalMemoryQuota: Schema.optionalKey(Schema.Number),
  totalDiskQuota: Schema.optionalKey(Schema.Number),
  maxCpuPerSandbox: Schema.optionalKey(Schema.Number),
  maxMemoryPerSandbox: Schema.optionalKey(Schema.Number),
  maxDiskPerSandbox: Schema.optionalKey(Schema.Number),
  snapshotQuota: Schema.optionalKey(Schema.Number),
  maxSnapshotSize: Schema.optionalKey(Schema.Number),
  volumeQuota: Schema.optionalKey(Schema.Number),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateOrganizationQuota = Schema.Schema.Type<typeof CreateOrganizationQuotaSchema>

export const CreateUserSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  email: Schema.optionalKey(Schema.String),
  personalOrganizationQuota: Schema.optionalKey(CreateOrganizationQuotaSchema),
  personalOrganizationDefaultRegionId: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.Literals(['admin', 'user'])),
  emailVerified: Schema.optionalKey(Schema.Boolean),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUser = Schema.Schema.Type<typeof CreateUserSchema>

export const WebhookEventSchema = Schema.Literals([
  'sandbox.created',
  'sandbox.state.updated',
  'snapshot.created',
  'snapshot.state.updated',
  'snapshot.removed',
  'volume.created',
  'volume.state.updated',
]).annotate({ description: 'The type of event being sent' })

export type WebhookEvent = Schema.Schema.Type<typeof WebhookEventSchema>

export const SendWebhookDtoSchema = Schema.Struct({
  eventType: WebhookEventSchema.annotate({
    description: 'The type of event being sent',
    jsonSchemaExamples: ['sandbox.created'],
  }),
  payload: Schema.Struct({}).annotate({
    description: 'The payload data to send',
    jsonSchemaExamples: [{ id: 'sandbox-123', name: 'My Sandbox' }],
  }),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional event ID for idempotency',
      jsonSchemaExamples: ['evt_1234567890abcdef'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      eventId: 'evt_1234567890abcdef',
      payload: { id: 'sandbox-123', name: 'My Sandbox' },
      eventType: 'sandbox.created',
    },
  ],
})

export type SendWebhookDto = Schema.Schema.Type<typeof SendWebhookDtoSchema>

export const SetSnapshotGeneralStatusDtoSchema = Schema.Struct({
  general: Schema.Boolean.annotate({
    description: 'Whether the snapshot is general',
    jsonSchemaExamples: [true],
  }),
}).annotate({ jsonSchemaExamples: [{ general: true }] })

export type SetSnapshotGeneralStatusDto = Schema.Schema.Type<
  typeof SetSnapshotGeneralStatusDtoSchema
>

export const AuditLogSchema = Schema.Struct({
  id: Schema.String,
  actorId: Schema.String,
  actorEmail: Schema.String,
  actorApiKeyPrefix: Schema.optionalKey(Schema.String),
  actorApiKeySuffix: Schema.optionalKey(Schema.String),
  organizationId: Schema.optionalKey(Schema.String),
  action: Schema.String,
  targetType: Schema.optionalKey(Schema.String),
  targetId: Schema.optionalKey(Schema.String),
  statusCode: Schema.optionalKey(Schema.Number),
  errorMessage: Schema.optionalKey(Schema.String),
  ipAddress: Schema.optionalKey(Schema.String),
  userAgent: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Unknown),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const PaginatedAuditLogsSchema = Schema.Struct({
  items: Schema.Array(AuditLogSchema),
  total: Schema.Number,
  page: Schema.Number,
  totalPages: Schema.Number,
  nextToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token for next page in cursor-based pagination' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type PaginatedAuditLogs = Schema.Schema.Type<typeof PaginatedAuditLogsSchema>

export const CreateOrganizationRegionQuotaSchema = Schema.Struct({
  sandboxClass: SandboxClassSchema,
  totalCpuQuota: Schema.Number,
  totalMemoryQuota: Schema.Number,
  totalDiskQuota: Schema.Number,
  totalGpuQuota: Schema.Number,
  allowedGpuTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(GpuTypeSchema))),
  maxCpuPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxMemoryPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerNonEphemeralSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxCpuPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxMemoryPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  maxDiskPerGpuSandbox: Schema.optionalKey(Schema.NullOr(Schema.Number)),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateOrganizationRegionQuota = Schema.Schema.Type<
  typeof CreateOrganizationRegionQuotaSchema
>

export const WebhookAppPortalAccessSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The authentication token for the Svix consumer app portal',
    jsonSchemaExamples: ['appsk_...'],
  }),
  url: Schema.String.annotate({
    description: 'The URL to the webhook app portal',
    jsonSchemaExamples: ['https://app.svix.com/app_1234567890'],
  }),
}).annotate({
  jsonSchemaExamples: [{ url: 'https://app.svix.com/app_1234567890', token: 'appsk_...' }],
})

export type WebhookAppPortalAccess = Schema.Schema.Type<typeof WebhookAppPortalAccessSchema>

export const WebhookInitializationStatusSchema = Schema.Struct({
  organizationId: Schema.String.annotate({
    description: 'Organization ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  svixApplicationId: Schema.NullOr(Schema.String).annotate({
    description: 'The ID of the Svix application',
    jsonSchemaExamples: ['app_1234567890'],
  }),
  lastError: Schema.NullOr(Schema.String).annotate({
    description: 'The error reason for the last initialization attempt',
    jsonSchemaExamples: ['Failed to create Svix application'],
  }),
  retryCount: Schema.Number.annotate({
    description: 'The number of times the initialization has been attempted',
    jsonSchemaExamples: [3],
  }),
  createdAt: Schema.String.annotate({
    description: 'When the webhook initialization was created',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
  updatedAt: Schema.String.annotate({
    description: 'When the webhook initialization was last updated',
    jsonSchemaExamples: ['2023-01-01T00:00:00.000Z'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type WebhookInitializationStatus = Schema.Schema.Type<
  typeof WebhookInitializationStatusSchema
>

export const StorageAccessDtoSchema = Schema.Struct({
  accessKey: Schema.String.annotate({
    description: 'Access key for storage authentication',
    jsonSchemaExamples: ['temp-user-123'],
  }),
  secret: Schema.String.annotate({
    description: 'Secret key for storage authentication',
    jsonSchemaExamples: ['abchbGciOiJIUzI1NiIs...'],
  }),
  sessionToken: Schema.String.annotate({
    description: 'Session token for storage authentication',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIs...'],
  }),
  storageUrl: Schema.String.annotate({
    description: 'Storage URL',
    jsonSchemaExamples: ['storage.example.com'],
  }),
  organizationId: Schema.String.annotate({
    description: 'Organization ID',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  bucket: Schema.String.annotate({
    description: 'S3 bucket name',
    jsonSchemaExamples: ['daytona'],
  }),
}).annotate({
  jsonSchemaExamples: [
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

export type StorageAccessDto = Schema.Schema.Type<typeof StorageAccessDtoSchema>

export const LogEntrySchema = Schema.Struct({
  timestamp: Schema.String.annotate({ description: 'Timestamp of the log entry' }),
  body: Schema.String.annotate({ description: 'Log message body' }),
  severityText: Schema.String.annotate({
    description: 'Severity level text (e.g., INFO, WARN, ERROR)',
  }),
  severityNumber: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Severity level number' }),
  ),
  serviceName: Schema.String.annotate({ description: 'Service name that generated the log' }),
  resourceAttributes: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Resource attributes from OTEL',
  }),
  logAttributes: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Log-specific attributes',
  }),
  traceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Associated trace ID if available' }),
  ),
  spanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Associated span ID if available' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type LogEntry = Schema.Schema.Type<typeof LogEntrySchema>

export const PaginatedLogsSchema = Schema.Struct({
  items: Schema.Array(LogEntrySchema).annotate({ description: 'List of log entries' }),
  total: Schema.Number.annotate({ description: 'Total number of log entries matching the query' }),
  page: Schema.Number.annotate({ description: 'Current page number' }),
  totalPages: Schema.Number.annotate({ description: 'Total number of pages' }),
}).annotate({
  jsonSchemaExamples: [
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

export type PaginatedLogs = Schema.Schema.Type<typeof PaginatedLogsSchema>

export const TraceSummarySchema = Schema.Struct({
  traceId: Schema.String.annotate({ description: 'Unique trace identifier' }),
  rootSpanName: Schema.String.annotate({ description: 'Name of the root span' }),
  startTime: Schema.String.annotate({ description: 'Trace start time' }),
  endTime: Schema.String.annotate({ description: 'Trace end time' }),
  durationMs: Schema.Number.annotate({ description: 'Total duration in milliseconds' }),
  spanCount: Schema.Number.annotate({ description: 'Number of spans in this trace' }),
  statusCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status code of the trace' }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type TraceSummary = Schema.Schema.Type<typeof TraceSummarySchema>

export const PaginatedTracesSchema = Schema.Struct({
  items: Schema.Array(TraceSummarySchema).annotate({ description: 'List of trace summaries' }),
  total: Schema.Number.annotate({ description: 'Total number of traces matching the query' }),
  page: Schema.Number.annotate({ description: 'Current page number' }),
  totalPages: Schema.Number.annotate({ description: 'Total number of pages' }),
}).annotate({
  jsonSchemaExamples: [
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

export type PaginatedTraces = Schema.Schema.Type<typeof PaginatedTracesSchema>

export const TraceSpanSchema = Schema.Struct({
  traceId: Schema.String.annotate({ description: 'Trace identifier' }),
  spanId: Schema.String.annotate({ description: 'Span identifier' }),
  parentSpanId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Parent span identifier' }),
  ),
  spanName: Schema.String.annotate({ description: 'Span name' }),
  timestamp: Schema.String.annotate({ description: 'Span start timestamp' }),
  durationNs: Schema.Number.annotate({ description: 'Span duration in nanoseconds' }),
  spanAttributes: Schema.Record(Schema.String, Schema.String).annotate({
    description: 'Span attributes',
  }),
  statusCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status code of the span' }),
  ),
  statusMessage: Schema.optionalKey(Schema.String.annotate({ description: 'Status message' })),
}).annotate({
  jsonSchemaExamples: [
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

export type TraceSpan = Schema.Schema.Type<typeof TraceSpanSchema>

export const MetricDataPointSchema = Schema.Struct({
  timestamp: Schema.String.annotate({ description: 'Timestamp of the data point' }),
  value: Schema.Number.annotate({ description: 'Value at this timestamp' }),
}).annotate({ jsonSchemaExamples: [{ value: 0.8008281904610115, timestamp: 'timestamp' }] })

export type MetricDataPoint = Schema.Schema.Type<typeof MetricDataPointSchema>

export const MetricSeriesSchema = Schema.Struct({
  metricName: Schema.String.annotate({ description: 'Name of the metric' }),
  dataPoints: Schema.Array(MetricDataPointSchema).annotate({
    description: 'Data points for this metric',
  }),
}).annotate({
  jsonSchemaExamples: [
    {
      metricName: 'metricName',
      dataPoints: [
        { value: 0.8008281904610115, timestamp: 'timestamp' },
        { value: 0.8008281904610115, timestamp: 'timestamp' },
      ],
    },
  ],
})

export type MetricSeries = Schema.Schema.Type<typeof MetricSeriesSchema>

export const MetricsResponseSchema = Schema.Struct({
  series: Schema.Array(MetricSeriesSchema).annotate({ description: 'List of metric series' }),
}).annotate({
  jsonSchemaExamples: [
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

export type MetricsResponse = Schema.Schema.Type<typeof MetricsResponseSchema>

export const UploadFileDeprecatedRequestSchema = Schema.Struct({
  file: Schema.optionalKey(Schema.instanceOf(File)),
})

export type UploadFileDeprecatedRequest = Schema.Schema.Type<
  typeof UploadFileDeprecatedRequestSchema
>

export const AdminGetWebhookStatus200ResponseSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ jsonSchemaExamples: [{ enabled: true }] })

export type AdminGetWebhookStatus200Response = Schema.Schema.Type<
  typeof AdminGetWebhookStatus200ResponseSchema
>

export const HealthControllerCheck200ResponseInfoValueSchema = Schema.Struct({
  status: Schema.String,
})

export type HealthControllerCheck200ResponseInfoValue = Schema.Schema.Type<
  typeof HealthControllerCheck200ResponseInfoValueSchema
>

export const HealthControllerCheck200ResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
  info: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema),
    ).annotate({ jsonSchemaExamples: [{ database: { status: 'up' } }] }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema),
    ).annotate({ jsonSchemaExamples: [{}] }),
  ),
  details: Schema.optionalKey(
    Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema).annotate({
      jsonSchemaExamples: [{ database: { status: 'up' } }],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      details: { database: { status: 'up' } },
      error: {},
      status: 'ok',
      info: { database: { status: 'up' } },
    },
  ],
})

export type HealthControllerCheck200Response = Schema.Schema.Type<
  typeof HealthControllerCheck200ResponseSchema
>

export const HealthControllerCheck503ResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['error'] })),
  info: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema),
    ).annotate({ jsonSchemaExamples: [{ database: { status: 'up' } }] }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(
      Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema),
    ).annotate({
      jsonSchemaExamples: [{ redis: { status: 'down', message: 'Could not connect' } }],
    }),
  ),
  details: Schema.optionalKey(
    Schema.Record(Schema.String, HealthControllerCheck200ResponseInfoValueSchema).annotate({
      jsonSchemaExamples: [
        { database: { status: 'up' }, redis: { status: 'down', message: 'Could not connect' } },
      ],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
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

export type HealthControllerCheck503Response = Schema.Schema.Type<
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

export const getConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DaytonaConfigurationSchema),
})

export const getApiKeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ApiKeyListSchema)),
})

export const postApiKeysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateApiKeySchema),
  response: Schema.toStandardSchemaV1(ApiKeyResponseSchema),
})

export const getApiKeysCurrentHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyListSchema),
})

export const getApiKeysNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ApiKeyListSchema),
})

export const deleteApiKeysNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const deleteApiKeysUserIdNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String, name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getOrganizationsInvitationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)),
})

export const getOrganizationsInvitationsCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Number),
})

export const postOrganizationsInvitationsInvitationIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const postOrganizationsInvitationsInvitationIdDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String })),
})

export const getOrganizationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const postOrganizationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateOrganizationSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const patchOrganizationsOrganizationIdDefaultRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateOrganizationDefaultRegionSchema),
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const getOrganizationsOrganizationIdUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationUsageOverviewSchema),
})

export const patchOrganizationsOrganizationIdQuotaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateOrganizationQuotaSchema),
})

export const patchOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrganizationRegionQuotaSchema),
})

export const postOrganizationsOrganizationIdLeaveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const postOrganizationsOrganizationIdSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OrganizationSuspensionSchema),
})

export const postOrganizationsOrganizationIdUnsuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String })),
  response: Schema.toStandardSchemaV1(OtelConfigSchema),
})

export const getOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(OtelConfigSchema),
})

export const putOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(OtelConfigSchema),
})

export const deleteOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    json: Schema.toStandardSchemaV1(OrganizationSandboxDefaultLimitedNetworkEgressSchema),
  })

export const putOrganizationsOrganizationIdExperimentalConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Unknown.annotate({
      jsonSchemaExamples: [
        { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
      ],
    }),
  ),
})

export const getOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationRoleSchema)),
})

export const postOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrganizationRoleSchema),
  response: Schema.toStandardSchemaV1(OrganizationRoleSchema),
})

export const putOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrganizationRoleSchema),
  response: Schema.toStandardSchemaV1(OrganizationRoleSchema),
})

export const deleteOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
  ),
})

export const getOrganizationsOrganizationIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationUserSchema)),
})

export const postOrganizationsOrganizationIdUsersUserIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrganizationMemberAccessSchema),
  response: Schema.toStandardSchemaV1(OrganizationUserSchema),
})

export const deleteOrganizationsOrganizationIdUsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
  ),
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationInvitationSchema)),
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrganizationInvitationSchema),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const putOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrganizationInvitationSchema),
  response: Schema.toStandardSchemaV1(OrganizationInvitationSchema),
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
  ),
})

export const getRegionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RegionSchema)),
})

export const postRegionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateRegionSchema),
  response: Schema.toStandardSchemaV1(CreateRegionResponseSchema),
})

export const getRegionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegionSchema),
})

export const deleteRegionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchRegionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateRegionSchema),
})

export const postRegionsIdRegenerateProxyApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema),
})

export const postRegionsIdRegenerateSshGatewayApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegenerateApiKeyResponseSchema),
})

export const postRegionsIdRegenerateSnapshotManagerCredentialsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotManagerCredentialsSchema),
})

export const getUsersMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getUsersAccountProvidersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AccountProviderSchema)),
})

export const postUsersLinkedAccountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateLinkedAccountSchema),
})

export const deleteUsersLinkedAccountsProviderProviderUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ provider: Schema.String, providerUserId: Schema.String }),
  ),
})

export const postUsersMfaSmsEnrollHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getSharedRegionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RegionSchema)),
})

export const getSandboxHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      labels: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
        }),
      ),
      includeErroredDeleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SandboxStateSchema)),
        ),
      ),
      snapshots: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      regionIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sandboxClasses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SandboxClassSchema)),
        ),
      ),
      minCpu: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxCpu: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      minMemoryGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxMemoryGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      minDiskGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxDiskGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      isPublic: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      isRecoverable: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      createdAtAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
      ),
      createdAtBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
      ),
      lastEventAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
      ),
      lastEventBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
      ),
      sort: Schema.optionalKey(SandboxListSortFieldSchema),
      order: Schema.optionalKey(SandboxListSortDirectionSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListSandboxesResponseSchema),
})

export const postSandboxHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxPaginatedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
      labels: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['{"label1": "value1", "label2": "value2"}'],
        }),
      ),
      includeErroredDeleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      states: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
          ),
        ),
      ),
      snapshots: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      regions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      minCpu: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxCpu: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      minMemoryGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxMemoryGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      minDiskGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      maxDiskGiB: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThanOrEqualTo(1)),
      ),
      lastEventAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-01-01T00:00:00Z'] }),
      ),
      lastEventBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2024-12-31T23:59:59Z'] }),
      ),
      sort: Schema.Literals([
        'id',
        'name',
        'state',
        'snapshot',
        'region',
        'updatedAt',
        'createdAt',
        'lastActivityAt',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('createdAt'))),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedSandboxesDeprecatedSchema),
})

export const getSandboxForRunnerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      states: Schema.optionalKey(Schema.String),
      skipReconcilingSandboxes: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)),
})

export const getSandboxSandboxIdOrNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verbose: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const deleteSandboxSandboxIdOrNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      skipStart: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNamePauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ResizeSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const putSandboxSandboxIdOrNameLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SandboxLabelsSchema),
  response: Schema.toStandardSchemaV1(SandboxLabelsSchema),
})

export const putSandboxSandboxIdStateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSandboxStateDtoSchema),
})

export const postSandboxSandboxIdOrNameBackupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSandboxSnapshotSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameForkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ForkSandboxSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxSandboxIdOrNameForksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDestroyed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)),
})

export const getSandboxSandboxIdOrNameParentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxSandboxIdOrNameAncestorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SandboxSchema)),
})

export const postSandboxSandboxIdOrNamePublicIsPublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      isPublic: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdLastActivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postSandboxSandboxIdOrNameAutostopIntervalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      interval: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameAutoarchiveIntervalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      interval: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameAutodeleteIntervalHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      interval: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameNetworkSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSandboxNetworkSettingsSchema),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const postSandboxSandboxIdOrNameArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxSandboxIdOrNamePortsPortPreviewUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      port: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PortPreviewUrlSchema),
})

export const getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiresInSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SignedPortPreviewUrlSchema),
})

export const postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sandboxIdOrName: Schema.String,
      port: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      token: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSandboxSandboxIdOrNameBuildLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSandboxSandboxIdOrNameBuildLogsUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UrlSchema),
})

export const postSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiresInMinutes: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SshAccessDtoSchema),
})

export const deleteSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxIdOrName: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getSandboxSshAccessValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SshAccessValidationDtoSchema),
})

export const getSandboxSandboxIdToolboxProxyUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ToolboxProxyUrlSchema),
})

export const getSandboxSandboxIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getSandboxSandboxIdRegionQuotaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegionQuotaSchema),
})

export const getSandboxSandboxIdTelemetryLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      severities: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      search: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedLogsSchema),
})

export const getSandboxSandboxIdTelemetryTracesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedTracesSchema),
})

export const getSandboxSandboxIdTelemetryTracesTraceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, traceId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TraceSpanSchema)),
})

export const getSandboxSandboxIdTelemetryMetricsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      metricNames: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MetricsResponseSchema),
})

export const getRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RunnerSchema)),
})

export const postRunnersHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateRunnerSchema),
  response: Schema.toStandardSchemaV1(CreateRunnerResponseSchema),
})

export const getRunnersMeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RunnerFullSchema),
})

export const getRunnersBySandboxSandboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  response: Schema.toStandardSchemaV1(RunnerFullSchema),
})

export const getRunnersBySnapshotRefHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(RunnerSnapshotDtoSchema)),
})

export const getRunnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunnerSchema),
})

export const deleteRunnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getRunnersIdFullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RunnerFullSchema),
})

export const patchRunnersIdSchedulingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunnerSchema),
})

export const patchRunnersIdDrainingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RunnerSchema),
})

export const postRunnersHealthcheckHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RunnerHealthcheckSchema),
})

export const getToolboxSandboxIdToolboxProjectDirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectDirResponseSchema),
})

export const getToolboxSandboxIdToolboxUserHomeDirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UserHomeDirResponseSchema),
})

export const getToolboxSandboxIdToolboxWorkDirHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WorkDirResponseSchema),
})

export const getToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FileInfoSchema)),
})

export const deleteToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      recursive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      path: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getToolboxSandboxIdToolboxFilesDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const postToolboxSandboxIdToolboxFilesBulkDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DownloadFilesSchema),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const getToolboxSandboxIdToolboxFilesFindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSchema)),
})

export const postToolboxSandboxIdToolboxFilesFolderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, mode: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getToolboxSandboxIdToolboxFilesInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FileInfoSchema),
})

export const postToolboxSandboxIdToolboxFilesMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ source: Schema.String, destination: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postToolboxSandboxIdToolboxFilesPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      owner: Schema.optionalKey(Schema.String),
      group: Schema.optionalKey(Schema.String),
      mode: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postToolboxSandboxIdToolboxFilesReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ReplaceRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ReplaceResultSchema)),
})

export const getToolboxSandboxIdToolboxFilesSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, pattern: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SearchFilesResponseSchema),
})

export const postToolboxSandboxIdToolboxFilesUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(UploadFileDeprecatedRequestSchema),
})

export const postToolboxSandboxIdToolboxFilesBulkUploadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(UploadFileSchema)),
    ),
  ),
})

export const postToolboxSandboxIdToolboxGitAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitAddRequestSchema),
})

export const getToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListBranchResponseSchema),
})

export const postToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitBranchRequestSchema),
})

export const deleteToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitDeleteBranchRequestSchema),
})

export const postToolboxSandboxIdToolboxGitCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitCloneRequestSchema),
})

export const postToolboxSandboxIdToolboxGitCommitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitCommitRequestSchema),
  response: Schema.toStandardSchemaV1(GitCommitResponseSchema),
})

export const getToolboxSandboxIdToolboxGitHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GitCommitInfoSchema)),
})

export const postToolboxSandboxIdToolboxGitPullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitRepoRequestSchema),
})

export const postToolboxSandboxIdToolboxGitPushHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitRepoRequestSchema),
})

export const postToolboxSandboxIdToolboxGitCheckoutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(GitCheckoutRequestSchema),
})

export const getToolboxSandboxIdToolboxGitStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(GitStatusSchema),
})

export const postToolboxSandboxIdToolboxProcessExecuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ExecuteRequestSchema),
  response: Schema.toStandardSchemaV1(ExecuteResponseSchema),
})

export const getToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const postToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSessionRequestSchema),
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postToolboxSandboxIdToolboxProcessSessionSessionIdExecHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(SessionExecuteRequestSchema),
  response: Schema.toStandardSchemaV1(SessionExecuteResponseSchema),
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sandboxId: Schema.String,
        sessionId: Schema.String,
        commandId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(CommandSchema),
  })

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        sandboxId: Schema.String,
        sessionId: Schema.String,
        commandId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        follow: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
  })

export const getToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PtyListResponseSchema),
})

export const postToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PtyCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PtyCreateResponseSchema),
})

export const getToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PtySessionInfoSchema),
})

export const deleteToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postToolboxSandboxIdToolboxProcessPtySessionIdResizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, sessionId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PtyResizeRequestSchema),
  response: Schema.toStandardSchemaV1(PtySessionInfoSchema),
})

export const postToolboxSandboxIdToolboxLspCompletionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LspCompletionParamsSchema),
  response: Schema.toStandardSchemaV1(CompletionListSchema),
})

export const postToolboxSandboxIdToolboxLspDidCloseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LspDocumentRequestSchema),
})

export const postToolboxSandboxIdToolboxLspDidOpenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LspDocumentRequestSchema),
})

export const getToolboxSandboxIdToolboxLspDocumentSymbolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ languageId: Schema.String, pathToProject: Schema.String, uri: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema)),
})

export const postToolboxSandboxIdToolboxLspStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LspServerRequestSchema),
})

export const postToolboxSandboxIdToolboxLspStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(LspServerRequestSchema),
})

export const getToolboxSandboxIdToolboxLspWorkspaceSymbolsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      languageId: Schema.String,
      pathToProject: Schema.String,
      query: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LspSymbolSchema)),
})

export const postToolboxSandboxIdToolboxComputeruseStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComputerUseStartResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComputerUseStopResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComputerUseStatusResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProcessStatusResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(ProcessRestartResponseSchema),
  },
)

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProcessLogsResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ processName: Schema.String, sandboxId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ProcessErrorsResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseMousePositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MousePositionSchema),
})

export const postToolboxSandboxIdToolboxComputeruseMouseMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MouseMoveRequestSchema),
  response: Schema.toStandardSchemaV1(MouseMoveResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseMouseClickHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MouseClickRequestSchema),
  response: Schema.toStandardSchemaV1(MouseClickResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseMouseDragHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MouseDragRequestSchema),
  response: Schema.toStandardSchemaV1(MouseDragResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseMouseScrollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(MouseScrollRequestSchema),
  response: Schema.toStandardSchemaV1(MouseScrollResponseSchema),
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(KeyboardTypeRequestSchema),
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(KeyboardPressRequestSchema),
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardHotkeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(KeyboardHotkeyRequestSchema),
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ScreenshotResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show_cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      height: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      width: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      y: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      x: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegionScreenshotResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotCompressedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scale: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quality: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      format: Schema.optionalKey(Schema.String),
      show_cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        scale: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        quality: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        ),
        format: Schema.optionalKey(Schema.String),
        show_cursor: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        height: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        width: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        y: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        x: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
    ),
    response: Schema.toStandardSchemaV1(CompressedScreenshotResponseSchema),
  },
)

export const getToolboxSandboxIdToolboxComputeruseDisplayInfoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DisplayInfoResponseSchema),
})

export const getToolboxSandboxIdToolboxComputeruseDisplayWindowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WindowsResponseSchema),
})

export const getSnapshotsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
      sort: Schema.Literals(['name', 'state', 'lastUsedAt', 'createdAt']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('lastUsedAt')),
      ),
      order: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedSnapshotsSchema),
})

export const postSnapshotsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateSnapshotSchema),
  response: Schema.toStandardSchemaV1(SnapshotDtoSchema),
})

export const getSnapshotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotDtoSchema),
})

export const deleteSnapshotsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSnapshotsIdBuildLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      follow: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getSnapshotsIdBuildLogsUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(UrlSchema),
})

export const postSnapshotsIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SnapshotDtoSchema),
})

export const postSnapshotsIdDeactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getPreviewSandboxIdPublicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getPreviewSandboxIdValidateAuthTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ sandboxId: Schema.String, authToken: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getPreviewSandboxIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const getPreviewSignedPreviewTokenPortSandboxIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      signedPreviewToken: Schema.String,
      port: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getVolumesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeDeleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(VolumeDtoSchema)),
})

export const postVolumesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateVolumeSchema),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const getVolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const deleteVolumesVolumeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ volumeId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getVolumesByNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VolumeDtoSchema),
})

export const getJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      status: Schema.optionalKey(JobStatusSchema),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedJobsSchema),
})

export const getJobsPollHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timeout: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PollJobsResponseSchema),
})

export const getJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const postJobsJobIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateJobStatusSchema),
  response: Schema.toStandardSchemaV1(JobSchema),
})

export const getDockerRegistryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DockerRegistrySchema)),
})

export const postDockerRegistryHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateDockerRegistrySchema),
  response: Schema.toStandardSchemaV1(DockerRegistrySchema),
})

export const getDockerRegistryRegistryPushAccessHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(RegistryPushAccessDtoSchema),
})

export const getDockerRegistryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DockerRegistrySchema),
})

export const deleteDockerRegistryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const patchDockerRegistryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(UpdateDockerRegistrySchema),
  response: Schema.toStandardSchemaV1(DockerRegistrySchema),
})

export const getAdminRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(RunnerFullSchema)),
})

export const postAdminRunnersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminCreateRunnerSchema),
  response: Schema.toStandardSchemaV1(CreateRunnerResponseSchema),
})

export const getAdminRunnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RunnerFullSchema),
})

export const deleteAdminRunnersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAdminRunnersIdSchedulingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postAdminSandboxSandboxIdRecoverHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })),
  response: Schema.toStandardSchemaV1(SandboxSchema),
})

export const getAdminUsersHandler = defineHandler({})

export const postAdminUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserSchema),
})

export const postAdminUsersIdRegenerateKeyPairHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getAdminUsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postAdminWebhooksOrganizationsOrganizationIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  json: Schema.toStandardSchemaV1(SendWebhookDtoSchema),
})

export const getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ organizationId: Schema.String, messageId: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
  })

export const getAdminWebhooksStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminGetWebhookStatus200ResponseSchema),
})

export const postAdminWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
})

export const postAdminDockerRegistryIdSetDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DockerRegistrySchema),
})

export const getAdminSnapshotsCanCleanupImageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ imageName: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Boolean),
})

export const patchAdminSnapshotsIdGeneralHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(SetSnapshotGeneralStatusDtoSchema),
  response: Schema.toStandardSchemaV1(SnapshotDtoSchema),
})

export const getAdminAuditHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAuditLogsSchema),
})

export const postAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrganizationRegionQuotaSchema),
  response: Schema.toStandardSchemaV1(RegionQuotaSchema),
})

export const patchAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateOrganizationRegionQuotaSchema),
})

export const getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      organizationId: Schema.String,
      regionId: Schema.String,
      sandboxClass: SandboxClassSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(RegionQuotaSchema),
})

export const deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        organizationId: Schema.String,
        regionId: Schema.String,
        sandboxClass: SandboxClassSchema,
      }),
    ),
  },
)

export const postWebhooksOrganizationsOrganizationIdAppPortalAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookAppPortalAccessSchema),
})

export const getWebhooksOrganizationsOrganizationIdInitializationStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookInitializationStatusSchema),
})

export const postWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WebhookInitializationStatusSchema),
})

export const postWebhooksOrganizationsOrganizationIdRefreshEndpointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getAuditOrganizationsOrganizationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAuditLogsSchema),
})

export const getObjectStoragePushAccessHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StorageAccessDtoSchema),
})

export const getHealthHandler = defineHandler({})

export const getHealthReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthControllerCheck200ResponseSchema),
})
