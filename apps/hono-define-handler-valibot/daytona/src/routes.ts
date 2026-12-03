import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AnnouncementSchema = v.object({
  text: v.pipe(
    v.string(),
    v.description('The announcement text'),
    v.metadata({ examples: ['New feature available!'] }),
  ),
  learnMoreUrl: v.optional(
    v.pipe(
      v.string(),
      v.description('URL to learn more about the announcement'),
      v.metadata({ examples: ['https://example.com/learn-more'] }),
    ),
  ),
})

export type Announcement = v.InferOutput<typeof AnnouncementSchema>

export const PosthogConfigSchema = v.object({
  apiKey: v.pipe(
    v.string(),
    v.description('PostHog API key'),
    v.metadata({ examples: ['phc_abc123'] }),
  ),
  host: v.pipe(
    v.string(),
    v.description('PostHog host URL'),
    v.metadata({ examples: ['https://app.posthog.com'] }),
  ),
})

export type PosthogConfig = v.InferOutput<typeof PosthogConfigSchema>

export const OidcConfigSchema = v.object({
  issuer: v.pipe(
    v.string(),
    v.description('OIDC issuer'),
    v.metadata({ examples: ['https://auth.example.com'] }),
  ),
  clientId: v.pipe(
    v.string(),
    v.description('OIDC client ID'),
    v.metadata({ examples: ['daytona-client'] }),
  ),
  audience: v.pipe(
    v.string(),
    v.description('OIDC audience'),
    v.metadata({ examples: ['daytona-api'] }),
  ),
})

export type OidcConfig = v.InferOutput<typeof OidcConfigSchema>

export const RateLimitEntrySchema = v.partial(
  v.object({
    ttl: v.pipe(
      v.number(),
      v.description('Rate limit TTL in seconds'),
      v.metadata({ examples: [60] }),
    ),
    limit: v.pipe(
      v.number(),
      v.description('Rate limit max requests'),
      v.metadata({ examples: [100] }),
    ),
  }),
)

export type RateLimitEntry = v.InferOutput<typeof RateLimitEntrySchema>

export const RateLimitConfigSchema = v.partial(
  v.object({
    failedAuth: v.pipe(RateLimitEntrySchema, v.description('Failed authentication rate limit')),
    authenticated: v.pipe(RateLimitEntrySchema, v.description('Authenticated rate limit')),
    sandboxCreate: v.pipe(RateLimitEntrySchema, v.description('Sandbox create rate limit')),
    sandboxLifecycle: v.pipe(RateLimitEntrySchema, v.description('Sandbox lifecycle rate limit')),
  }),
)

export type RateLimitConfig = v.InferOutput<typeof RateLimitConfigSchema>

export const DaytonaConfigurationSchema = v.pipe(
  v.object({
    version: v.pipe(
      v.string(),
      v.description('Daytona version'),
      v.metadata({ examples: ['0.0.1'] }),
    ),
    posthog: v.optional(v.pipe(PosthogConfigSchema, v.description('PostHog configuration'))),
    oidc: v.pipe(OidcConfigSchema, v.description('OIDC configuration')),
    linkedAccountsEnabled: v.pipe(
      v.boolean(),
      v.description('Whether linked accounts are enabled'),
      v.metadata({ examples: [true] }),
    ),
    announcements: v.pipe(
      v.record(v.string(), AnnouncementSchema),
      v.description('System announcements'),
      v.metadata({
        examples: [
          {
            'feature-update': {
              text: 'New feature available!',
              learnMoreUrl: 'https://example.com',
            },
          },
        ],
      }),
    ),
    pylonAppId: v.optional(
      v.pipe(
        v.string(),
        v.description('Pylon application ID'),
        v.metadata({ examples: ['pylon-app-123'] }),
      ),
    ),
    proxyTemplateUrl: v.pipe(
      v.string(),
      v.description('Proxy template URL'),
      v.metadata({ examples: ['https://{{PORT}}-{{sandboxId}}.proxy.example.com'] }),
    ),
    proxyToolboxUrl: v.pipe(
      v.string(),
      v.description('Toolbox template URL'),
      v.metadata({ examples: ['https://proxy.example.com/toolbox'] }),
    ),
    defaultSnapshot: v.pipe(
      v.string(),
      v.description('Default snapshot for sandboxes'),
      v.metadata({ examples: ['ubuntu:22.04'] }),
    ),
    dashboardUrl: v.pipe(
      v.string(),
      v.description('Dashboard URL'),
      v.metadata({ examples: ['https://dashboard.example.com'] }),
    ),
    maxAutoArchiveInterval: v.pipe(
      v.number(),
      v.description('Maximum auto-archive interval in minutes'),
      v.metadata({ examples: [43200] }),
    ),
    maintananceMode: v.pipe(
      v.boolean(),
      v.description('Whether maintenance mode is enabled'),
      v.metadata({ examples: [false] }),
    ),
    environment: v.pipe(
      v.string(),
      v.description('Current environment'),
      v.metadata({ examples: ['production'] }),
    ),
    billingApiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Billing API URL'),
        v.metadata({ examples: ['https://billing.example.com'] }),
      ),
    ),
    analyticsApiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Analytics API URL'),
        v.metadata({ examples: ['https://analytics.example.com'] }),
      ),
    ),
    sshGatewayCommand: v.optional(
      v.pipe(
        v.string(),
        v.description('SSH Gateway command'),
        v.metadata({ examples: ['ssh -p 2222 {{TOKEN}}@localhost'] }),
      ),
    ),
    sshGatewayPublicKey: v.optional(
      v.pipe(
        v.string(),
        v.description('Base64 encoded SSH Gateway public key'),
        v.metadata({ examples: ['ssh-gateway-public-key'] }),
      ),
    ),
    rateLimit: v.optional(v.pipe(RateLimitConfigSchema, v.description('Rate limit configuration'))),
  }),
  v.metadata({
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
  }),
)

export type DaytonaConfiguration = v.InferOutput<typeof DaytonaConfigurationSchema>

export const CreateApiKeySchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the API key'),
      v.metadata({ examples: ['My API Key'] }),
    ),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description(
        'The list of organization resource permissions explicitly assigned to the API key',
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('When the API key expires'),
        v.metadata({ examples: ['2025-06-09T12:00:00Z'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  }),
)

export type CreateApiKey = v.InferOutput<typeof CreateApiKeySchema>

export const ApiKeyResponseSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the API key'),
      v.metadata({ examples: ['My API Key'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The API key value'),
      v.metadata({ examples: ['bb_sk_1234567890abcdef'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the API key was created'),
      v.metadata({ examples: ['2024-03-14T12:00:00Z'] }),
    ),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The list of organization resource permissions assigned to the API key'),
    ),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the API key expires'),
      v.metadata({ examples: ['2025-06-09T12:00:00Z'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        createdAt: '2024-03-14T12:00:00Z',
        permissions: ['write:registries', 'write:registries'],
        name: 'My API Key',
        value: 'bb_sk_1234567890abcdef',
        expiresAt: '2025-06-09T12:00:00Z',
      },
    ],
  }),
)

export type ApiKeyResponse = v.InferOutput<typeof ApiKeyResponseSchema>

export const ApiKeyListSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the API key'),
      v.metadata({ examples: ['My API Key'] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The masked API key value'),
      v.metadata({ examples: ['bb_********************def'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the API key was created'),
      v.metadata({ examples: ['2024-03-14T12:00:00Z'] }),
    ),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The list of organization resource permissions assigned to the API key'),
    ),
    lastUsedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the API key was last used'),
      v.metadata({ examples: ['2024-03-14T12:00:00Z'] }),
    ),
    expiresAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the API key expires'),
      v.metadata({ examples: ['2024-03-14T12:00:00Z'] }),
    ),
    userId: v.pipe(
      v.string(),
      v.description('The user ID of the user who created the API key'),
      v.metadata({ examples: ['123'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type ApiKeyList = v.InferOutput<typeof ApiKeyListSchema>

export const OrganizationRoleSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Role ID')),
    name: v.pipe(v.string(), v.description('Role name')),
    description: v.pipe(v.string(), v.description('Role description')),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('Roles assigned to the user'),
    ),
    isGlobal: v.pipe(v.boolean(), v.description('Global role flag')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
    ),
  }),
  v.metadata({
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
  }),
)

export type OrganizationRole = v.InferOutput<typeof OrganizationRoleSchema>

export const OrganizationInvitationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Invitation ID')),
    email: v.pipe(v.string(), v.description('Email address of the invitee')),
    invitedBy: v.pipe(v.string(), v.description('Email address of the inviter')),
    organizationId: v.pipe(v.string(), v.description('Organization ID')),
    organizationName: v.pipe(v.string(), v.description('Organization name')),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Expiration date of the invitation'),
    ),
    status: v.pipe(
      v.picklist(['pending', 'accepted', 'declined', 'cancelled']),
      v.description('Invitation status'),
    ),
    role: v.pipe(v.picklist(['owner', 'member']), v.description('Member role')),
    assignedRoles: v.pipe(v.array(OrganizationRoleSchema), v.description('Assigned roles')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
    ),
  }),
  v.metadata({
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
  }),
)

export type OrganizationInvitation = v.InferOutput<typeof OrganizationInvitationSchema>

export const CreateOrganizationSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of organization'),
      v.metadata({ examples: ['My Organization'] }),
    ),
    defaultRegionId: v.pipe(
      v.string(),
      v.description('The ID of the default region for the organization'),
      v.metadata({ examples: ['us'] }),
    ),
  }),
  v.metadata({ examples: [{ defaultRegionId: 'us', name: 'My Organization' }] }),
)

export type CreateOrganization = v.InferOutput<typeof CreateOrganizationSchema>

export const OtelConfigSchema = v.pipe(
  v.object({
    endpoint: v.pipe(v.string(), v.description('Endpoint')),
    headers: v.optional(
      v.pipe(
        v.nullable(v.record(v.string(), v.string())),
        v.description('Headers'),
        v.metadata({ examples: [{ 'x-api-key': 'my-api-key' }] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ headers: { 'x-api-key': 'my-api-key' }, endpoint: 'endpoint' }] }),
)

export type OtelConfig = v.InferOutput<typeof OtelConfigSchema>

export const OrganizationSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Organization ID')),
    name: v.pipe(v.string(), v.description('Organization name')),
    createdBy: v.pipe(v.string(), v.description('User ID of the organization creator')),
    personal: v.pipe(v.boolean(), v.description('Personal organization flag')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
    ),
    suspended: v.pipe(v.boolean(), v.description('Suspended flag')),
    suspendedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Suspended at'),
    ),
    suspensionReason: v.pipe(v.string(), v.description('Suspended reason')),
    suspendedUntil: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Suspended until'),
    ),
    suspensionCleanupGracePeriodHours: v.pipe(
      v.number(),
      v.description('Suspension cleanup grace period hours'),
    ),
    maxCpuPerSandbox: v.pipe(v.number(), v.description('Max CPU per sandbox')),
    maxMemoryPerSandbox: v.pipe(v.number(), v.description('Max memory per sandbox')),
    maxDiskPerSandbox: v.pipe(v.number(), v.description('Max disk per sandbox')),
    snapshotDeactivationTimeoutMinutes: v.pipe(
      v.optional(v.number(), 20160),
      v.description('Time in minutes before an unused snapshot is deactivated'),
    ),
    sandboxLimitedNetworkEgress: v.pipe(
      v.boolean(),
      v.description('Sandbox default network block all'),
    ),
    defaultRegionId: v.optional(v.pipe(v.string(), v.description('Default region ID'))),
    authenticatedRateLimit: v.pipe(
      v.nullable(v.number()),
      v.description('Authenticated rate limit per minute'),
    ),
    sandboxCreateRateLimit: v.pipe(
      v.nullable(v.number()),
      v.description('Sandbox create rate limit per minute'),
    ),
    sandboxLifecycleRateLimit: v.pipe(
      v.nullable(v.number()),
      v.description('Sandbox lifecycle rate limit per minute'),
    ),
    experimentalConfig: v.pipe(v.object({}), v.description('Experimental configuration')),
    otelConfig: v.pipe(
      v.nullable(OtelConfigSchema),
      v.description('OpenTelemetry collection configuration'),
    ),
    authenticatedRateLimitTtlSeconds: v.pipe(
      v.nullable(v.number()),
      v.description('Authenticated rate limit TTL in seconds'),
    ),
    sandboxCreateRateLimitTtlSeconds: v.pipe(
      v.nullable(v.number()),
      v.description('Sandbox create rate limit TTL in seconds'),
    ),
    sandboxLifecycleRateLimitTtlSeconds: v.pipe(
      v.nullable(v.number()),
      v.description('Sandbox lifecycle rate limit TTL in seconds'),
    ),
  }),
  v.metadata({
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
  }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const UpdateOrganizationDefaultRegionSchema = v.pipe(
  v.object({
    defaultRegionId: v.pipe(
      v.string(),
      v.description('The ID of the default region for the organization'),
      v.metadata({ examples: ['us'] }),
    ),
  }),
  v.metadata({ examples: [{ defaultRegionId: 'us' }] }),
)

export type UpdateOrganizationDefaultRegion = v.InferOutput<
  typeof UpdateOrganizationDefaultRegionSchema
>

export const SandboxClassSchema = v.picklist(['linux-vm', 'container', 'android', 'windows'])

export type SandboxClass = v.InferOutput<typeof SandboxClassSchema>

export const GpuTypeSchema = v.picklist(['H100', 'RTX-PRO-6000'])

export type GpuType = v.InferOutput<typeof GpuTypeSchema>

export const RegionUsageOverviewSchema = v.pipe(
  v.object({
    regionId: v.string(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: v.number(),
    currentCpuUsage: v.number(),
    totalMemoryQuota: v.number(),
    currentMemoryUsage: v.number(),
    totalDiskQuota: v.number(),
    currentDiskUsage: v.number(),
    totalGpuQuota: v.number(),
    currentGpuUsage: v.number(),
    allowedGpuTypes: v.optional(v.array(GpuTypeSchema)),
    maxCpuPerSandbox: v.nullable(v.number()),
    maxMemoryPerSandbox: v.nullable(v.number()),
    maxDiskPerSandbox: v.nullable(v.number()),
    maxDiskPerNonEphemeralSandbox: v.nullable(v.number()),
    maxCpuPerGpuSandbox: v.nullable(v.number()),
    maxMemoryPerGpuSandbox: v.nullable(v.number()),
    maxDiskPerGpuSandbox: v.nullable(v.number()),
  }),
  v.metadata({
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
  }),
)

export type RegionUsageOverview = v.InferOutput<typeof RegionUsageOverviewSchema>

export const OrganizationUsageOverviewSchema = v.pipe(
  v.object({
    regionUsage: v.array(RegionUsageOverviewSchema),
    totalSnapshotQuota: v.number(),
    currentSnapshotUsage: v.number(),
    totalVolumeQuota: v.number(),
    currentVolumeUsage: v.number(),
  }),
  v.metadata({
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
  }),
)

export type OrganizationUsageOverview = v.InferOutput<typeof OrganizationUsageOverviewSchema>

export const UpdateOrganizationQuotaSchema = v.pipe(
  v.object({
    maxCpuPerSandbox: v.nullable(v.number()),
    maxMemoryPerSandbox: v.nullable(v.number()),
    maxDiskPerSandbox: v.nullable(v.number()),
    snapshotQuota: v.nullable(v.number()),
    maxSnapshotSize: v.nullable(v.number()),
    volumeQuota: v.nullable(v.number()),
    authenticatedRateLimit: v.nullable(v.number()),
    sandboxCreateRateLimit: v.nullable(v.number()),
    sandboxLifecycleRateLimit: v.nullable(v.number()),
    authenticatedRateLimitTtlSeconds: v.nullable(v.number()),
    sandboxCreateRateLimitTtlSeconds: v.nullable(v.number()),
    sandboxLifecycleRateLimitTtlSeconds: v.nullable(v.number()),
    snapshotDeactivationTimeoutMinutes: v.pipe(
      v.nullable(v.number()),
      v.description('Time in minutes before an unused snapshot is deactivated'),
    ),
  }),
  v.metadata({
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
  }),
)

export type UpdateOrganizationQuota = v.InferOutput<typeof UpdateOrganizationQuotaSchema>

export const UpdateOrganizationRegionQuotaSchema = v.pipe(
  v.object({
    sandboxClass: v.optional(SandboxClassSchema),
    totalCpuQuota: v.nullable(v.number()),
    totalMemoryQuota: v.nullable(v.number()),
    totalDiskQuota: v.nullable(v.number()),
    totalGpuQuota: v.nullable(v.number()),
    allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
    maxCpuPerSandbox: v.optional(v.nullable(v.number())),
    maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
    maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
    maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
  }),
  v.metadata({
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
  }),
)

export type UpdateOrganizationRegionQuota = v.InferOutput<
  typeof UpdateOrganizationRegionQuotaSchema
>

export const OrganizationSuspensionSchema = v.pipe(
  v.object({
    reason: v.pipe(v.string(), v.description('Suspension reason')),
    until: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Suspension until'),
    ),
    suspensionCleanupGracePeriodHours: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Suspension cleanup grace period hours'),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        reason: 'reason',
        until: '2000-01-23T04:56:07.000+00:00',
        suspensionCleanupGracePeriodHours: 0.08008281904610115,
      },
    ],
  }),
)

export type OrganizationSuspension = v.InferOutput<typeof OrganizationSuspensionSchema>

export const OrganizationSandboxDefaultLimitedNetworkEgressSchema = v.pipe(
  v.object({
    sandboxDefaultLimitedNetworkEgress: v.pipe(
      v.boolean(),
      v.description('Sandbox default limited network egress'),
    ),
  }),
  v.metadata({ examples: [{ sandboxDefaultLimitedNetworkEgress: true }] }),
)

export type OrganizationSandboxDefaultLimitedNetworkEgress = v.InferOutput<
  typeof OrganizationSandboxDefaultLimitedNetworkEgressSchema
>

export const CreateOrganizationRoleSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the role'),
      v.metadata({ examples: ['Maintainer'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the role'),
      v.metadata({ examples: ['Can manage all resources'] }),
    ),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The list of permissions assigned to the role'),
    ),
  }),
  v.metadata({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  }),
)

export type CreateOrganizationRole = v.InferOutput<typeof CreateOrganizationRoleSchema>

export const UpdateOrganizationRoleSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the role'),
      v.metadata({ examples: ['Maintainer'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the role'),
      v.metadata({ examples: ['Can manage all resources'] }),
    ),
    permissions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The list of permissions assigned to the role'),
    ),
  }),
  v.metadata({
    examples: [
      {
        permissions: ['write:registries', 'write:registries'],
        name: 'Maintainer',
        description: 'Can manage all resources',
      },
    ],
  }),
)

export type UpdateOrganizationRole = v.InferOutput<typeof UpdateOrganizationRoleSchema>

export const OrganizationUserSchema = v.pipe(
  v.object({
    userId: v.pipe(v.string(), v.description('User ID')),
    organizationId: v.pipe(v.string(), v.description('Organization ID')),
    name: v.pipe(v.string(), v.description('User name')),
    email: v.pipe(v.string(), v.description('User email')),
    role: v.pipe(v.picklist(['owner', 'member']), v.description('Member role')),
    assignedRoles: v.pipe(
      v.array(OrganizationRoleSchema),
      v.description('Roles assigned to the user'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
    ),
  }),
  v.metadata({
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
  }),
)

export type OrganizationUser = v.InferOutput<typeof OrganizationUserSchema>

export const UpdateOrganizationMemberAccessSchema = v.pipe(
  v.object({
    role: v.pipe(
      v.optional(v.picklist(['owner', 'member']), 'member'),
      v.description('Organization member role'),
    ),
    assignedRoleIds: v.pipe(
      v.optional(v.array(v.string()), ['00000000-0000-0000-0000-000000000001']),
      v.description('Array of assigned role IDs'),
    ),
  }),
  v.metadata({
    examples: [{ role: 'member', assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'] }],
  }),
)

export type UpdateOrganizationMemberAccess = v.InferOutput<
  typeof UpdateOrganizationMemberAccessSchema
>

export const CreateOrganizationInvitationSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address of the invitee'),
      v.metadata({ examples: ['mail@example.com'] }),
    ),
    role: v.pipe(
      v.optional(v.picklist(['owner', 'member']), 'member'),
      v.description('Organization member role for the invitee'),
    ),
    assignedRoleIds: v.pipe(
      v.optional(v.array(v.string()), ['00000000-0000-0000-0000-000000000001']),
      v.description('Array of assigned role IDs for the invitee'),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the invitation'),
        v.metadata({ examples: ['2021-12-31T23:59:59Z'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        role: 'member',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        email: 'mail@example.com',
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  }),
)

export type CreateOrganizationInvitation = v.InferOutput<typeof CreateOrganizationInvitationSchema>

export const UpdateOrganizationInvitationSchema = v.pipe(
  v.object({
    role: v.pipe(v.picklist(['owner', 'member']), v.description('Organization member role')),
    assignedRoleIds: v.pipe(v.array(v.string()), v.description('Array of role IDs')),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Expiration date of the invitation'),
        v.metadata({ examples: ['2021-12-31T23:59:59Z'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        role: 'owner',
        assignedRoleIds: ['assignedRoleIds', 'assignedRoleIds'],
        expiresAt: '2021-12-31T23:59:59Z',
      },
    ],
  }),
)

export type UpdateOrganizationInvitation = v.InferOutput<typeof UpdateOrganizationInvitationSchema>

export const RegionTypeSchema = v.pipe(
  v.picklist(['shared', 'dedicated', 'custom']),
  v.description('The type of the region'),
)

export type RegionType = v.InferOutput<typeof RegionTypeSchema>

export const RegionSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Region ID'), v.metadata({ examples: ['123456789012'] })),
    name: v.pipe(v.string(), v.description('Region name'), v.metadata({ examples: ['us-east-1'] })),
    organizationId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Organization ID'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
    regionType: v.pipe(
      RegionTypeSchema,
      v.description('The type of the region'),
      v.metadata({ examples: ['shared'] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('Last update timestamp'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
    proxyUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Proxy URL for the region'),
        v.metadata({ examples: ['https://proxy.example.com'] }),
      ),
    ),
    sshGatewayUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('SSH Gateway URL for the region'),
        v.metadata({ examples: ['http://ssh-gateway.example.com'] }),
      ),
    ),
    snapshotManagerUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Snapshot Manager URL for the region'),
        v.metadata({ examples: ['http://snapshot-manager.example.com'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Region = v.InferOutput<typeof RegionSchema>

export const CreateRegionSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Region name'), v.metadata({ examples: ['us-east-1'] })),
    proxyUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Proxy URL for the region'),
        v.metadata({ examples: ['https://proxy.example.com'] }),
      ),
    ),
    sshGatewayUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('SSH Gateway URL for the region'),
        v.metadata({ examples: ['ssh://ssh-gateway.example.com'] }),
      ),
    ),
    snapshotManagerUrl: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Snapshot Manager URL for the region'),
        v.metadata({ examples: ['https://snapshot-manager.example.com'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        name: 'us-east-1',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  }),
)

export type CreateRegion = v.InferOutput<typeof CreateRegionSchema>

export const CreateRegionResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('ID of the created region'),
      v.metadata({ examples: ['region_12345'] }),
    ),
    proxyApiKey: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Proxy API key for the region'),
        v.metadata({ examples: ['proxy-api-key-xyz'] }),
      ),
    ),
    sshGatewayApiKey: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('SSH Gateway API key for the region'),
        v.metadata({ examples: ['ssh-gateway-api-key-abc'] }),
      ),
    ),
    snapshotManagerUsername: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Snapshot Manager username for the region'),
        v.metadata({ examples: ['daytona'] }),
      ),
    ),
    snapshotManagerPassword: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Snapshot Manager password for the region')),
    ),
  }),
  v.metadata({
    examples: [
      {
        proxyApiKey: 'proxy-api-key-xyz',
        snapshotManagerUsername: 'daytona',
        snapshotManagerPassword: 'snapshotManagerPassword',
        id: 'region_12345',
        sshGatewayApiKey: 'ssh-gateway-api-key-abc',
      },
    ],
  }),
)

export type CreateRegionResponse = v.InferOutput<typeof CreateRegionResponseSchema>

export const RegenerateApiKeyResponseSchema = v.pipe(
  v.object({
    apiKey: v.pipe(
      v.string(),
      v.description('The newly generated API key'),
      v.metadata({ examples: ['api-key-xyz123'] }),
    ),
  }),
  v.metadata({ examples: [{ apiKey: 'api-key-xyz123' }] }),
)

export type RegenerateApiKeyResponse = v.InferOutput<typeof RegenerateApiKeyResponseSchema>

export const UpdateRegionSchema = v.pipe(
  v.partial(
    v.object({
      proxyUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Proxy URL for the region'),
        v.metadata({ examples: ['https://proxy.example.com'] }),
      ),
      sshGatewayUrl: v.pipe(
        v.nullable(v.string()),
        v.description('SSH Gateway URL for the region'),
        v.metadata({ examples: ['ssh://ssh-gateway.example.com'] }),
      ),
      snapshotManagerUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Snapshot Manager URL for the region'),
        v.metadata({ examples: ['https://snapshot-manager.example.com'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        snapshotManagerUrl: 'https://snapshot-manager.example.com',
        proxyUrl: 'https://proxy.example.com',
        sshGatewayUrl: 'ssh://ssh-gateway.example.com',
      },
    ],
  }),
)

export type UpdateRegion = v.InferOutput<typeof UpdateRegionSchema>

export const SnapshotManagerCredentialsSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.string(),
      v.description('Snapshot Manager username for the region'),
      v.metadata({ examples: ['daytona'] }),
    ),
    password: v.pipe(v.string(), v.description('Snapshot Manager password for the region')),
  }),
  v.metadata({ examples: [{ password: 'password', username: 'daytona' }] }),
)

export type SnapshotManagerCredentials = v.InferOutput<typeof SnapshotManagerCredentialsSchema>

export const UserPublicKeySchema = v.pipe(
  v.object({
    key: v.pipe(v.string(), v.description('Public key')),
    name: v.pipe(v.string(), v.description('Key name')),
  }),
  v.metadata({ examples: [{ name: 'name', key: 'key' }] }),
)

export type UserPublicKey = v.InferOutput<typeof UserPublicKeySchema>

export const UserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('User ID')),
    name: v.pipe(v.string(), v.description('User name')),
    email: v.pipe(v.string(), v.description('User email')),
    publicKeys: v.pipe(v.array(UserPublicKeySchema), v.description('User public keys')),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
    ),
  }),
  v.metadata({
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
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AccountProviderSchema = v.pipe(
  v.object({ name: v.string(), displayName: v.string() }),
  v.metadata({ examples: [{ displayName: 'displayName', name: 'name' }] }),
)

export type AccountProvider = v.InferOutput<typeof AccountProviderSchema>

export const CreateLinkedAccountSchema = v.pipe(
  v.object({
    provider: v.pipe(
      v.string(),
      v.description('The authentication provider of the secondary account'),
    ),
    userId: v.pipe(v.string(), v.description('The user ID of the secondary account')),
  }),
  v.metadata({ examples: [{ provider: 'provider', userId: 'userId' }] }),
)

export type CreateLinkedAccount = v.InferOutput<typeof CreateLinkedAccountSchema>

export const SandboxStateSchema = v.picklist([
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

export type SandboxState = v.InferOutput<typeof SandboxStateSchema>

export const SandboxListSortFieldSchema = v.picklist([
  'name',
  'cpu',
  'memoryGib',
  'diskGib',
  'lastActivityAt',
  'createdAt',
])

export type SandboxListSortField = v.InferOutput<typeof SandboxListSortFieldSchema>

export const SandboxListSortDirectionSchema = v.picklist(['asc', 'desc'])

export type SandboxListSortDirection = v.InferOutput<typeof SandboxListSortDirectionSchema>

export const SandboxDesiredStateSchema = v.pipe(
  v.picklist(['destroyed', 'started', 'stopped', 'resized', 'archived', 'paused']),
  v.description('The desired state of the sandbox'),
)

export type SandboxDesiredState = v.InferOutput<typeof SandboxDesiredStateSchema>

export const SandboxListItemSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the sandbox'),
      v.metadata({ examples: ['sandbox123'] }),
    ),
    organizationId: v.pipe(
      v.string(),
      v.description('The organization ID of the sandbox'),
      v.metadata({ examples: ['organization123'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the sandbox'),
      v.metadata({ examples: ['MySandbox'] }),
    ),
    target: v.pipe(
      v.string(),
      v.description('The target environment for the sandbox'),
      v.metadata({ examples: ['local'] }),
    ),
    runnerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The runner ID of the sandbox'),
        v.metadata({ examples: ['runner123'] }),
      ),
    ),
    sandboxClass: v.optional(
      v.pipe(
        SandboxClassSchema,
        v.description('The class of the sandbox'),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
    state: v.optional(
      v.pipe(
        SandboxStateSchema,
        v.description('The state of the sandbox'),
        v.metadata({ examples: ['creating'] }),
      ),
    ),
    desiredState: v.optional(
      v.pipe(
        SandboxDesiredStateSchema,
        v.description('The desired state of the sandbox'),
        v.metadata({ examples: ['destroyed'] }),
      ),
    ),
    snapshot: v.optional(
      v.pipe(
        v.string(),
        v.description('The snapshot used for the sandbox'),
        v.metadata({ examples: ['daytonaio/sandbox:latest'] }),
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description('The user associated with the project'),
      v.metadata({ examples: ['daytona'] }),
    ),
    errorReason: v.optional(
      v.pipe(
        v.string(),
        v.description('The error reason of the sandbox'),
        v.metadata({ examples: ['The sandbox is not running'] }),
      ),
    ),
    recoverable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the sandbox error is recoverable.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    public: v.pipe(
      v.boolean(),
      v.description('Whether the sandbox http preview is public'),
      v.metadata({ examples: [false] }),
    ),
    cpu: v.pipe(
      v.number(),
      v.description('The CPU quota for the sandbox'),
      v.metadata({ examples: [2] }),
    ),
    gpu: v.pipe(
      v.number(),
      v.description('The GPU quota for the sandbox'),
      v.metadata({ examples: [0] }),
    ),
    gpuType: v.optional(
      v.pipe(
        GpuTypeSchema,
        v.description('The GPU type assigned to the sandbox'),
        v.metadata({ examples: ['H100'] }),
      ),
    ),
    memory: v.pipe(
      v.number(),
      v.description('The memory quota for the sandbox'),
      v.metadata({ examples: [4] }),
    ),
    disk: v.pipe(
      v.number(),
      v.description('The disk quota for the sandbox'),
      v.metadata({ examples: [10] }),
    ),
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Labels for the sandbox'),
      v.metadata({ examples: [{ 'daytona.io/public': 'true' }] }),
    ),
    backupState: v.optional(
      v.pipe(
        v.picklist(['None', 'Pending', 'InProgress', 'Completed', 'Error']),
        v.description('The state of the backup'),
        v.metadata({ examples: ['None'] }),
      ),
    ),
    autoStopInterval: v.optional(
      v.pipe(
        v.number(),
        v.description('Auto-stop interval in minutes (0 means disabled)'),
        v.metadata({ examples: [30] }),
      ),
    ),
    autoArchiveInterval: v.optional(
      v.pipe(
        v.number(),
        v.description('Auto-archive interval in minutes'),
        v.metadata({ examples: [10080] }),
      ),
    ),
    autoDeleteInterval: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The creation timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The last update timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    lastActivityAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The last activity timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    daemonVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The version of the daemon running in the sandbox'),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    ),
    toolboxProxyUrl: v.pipe(
      v.string(),
      v.description('The toolbox proxy URL for the sandbox'),
      v.metadata({ examples: ['https://proxy.app.daytona.io/toolbox'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type SandboxListItem = v.InferOutput<typeof SandboxListItemSchema>

export const ListSandboxesResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(SandboxListItemSchema),
      v.description('List of results for the current page'),
    ),
    nextCursor: v.pipe(
      v.nullable(v.string()),
      v.description('Cursor for the next page of results'),
    ),
  }),
  v.metadata({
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
  }),
)

export type ListSandboxesResponse = v.InferOutput<typeof ListSandboxesResponseSchema>

export const SandboxVolumeSchema = v.pipe(
  v.object({
    volumeId: v.pipe(
      v.string(),
      v.description('The ID or name of the volume. Resolved to the volume ID on sandbox create.'),
      v.metadata({ examples: ['3fa85f64-5717-4562-b3fc-2c963f66afa6'] }),
    ),
    mountPath: v.pipe(
      v.string(),
      v.description('The mount path for the volume'),
      v.metadata({ examples: ['/data'] }),
    ),
    subpath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional subpath within the volume to mount. When specified, only this S3 prefix will be accessible. When omitted, the entire volume is mounted.',
        ),
        v.metadata({ examples: ['users/alice'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        mountPath: '/data',
        volumeId: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
        subpath: 'users/alice',
      },
    ],
  }),
)

export type SandboxVolume = v.InferOutput<typeof SandboxVolumeSchema>

export const BuildInfoSchema = v.object({
  dockerfileContent: v.optional(
    v.pipe(
      v.string(),
      v.description('The Dockerfile content used for the build'),
      v.metadata({
        examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
      }),
    ),
  ),
  contextHashes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The context hashes used for the build'),
      v.metadata({ examples: [['hash1', 'hash2']] }),
    ),
  ),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The creation timestamp'),
  ),
  updatedAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('The last update timestamp'),
  ),
  snapshotRef: v.pipe(
    v.string(),
    v.description('The snapshot reference'),
    v.metadata({ examples: ['daytonaio/sandbox:latest'] }),
  ),
})

export type BuildInfo = v.InferOutput<typeof BuildInfoSchema>

export const SandboxSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the sandbox'),
      v.metadata({ examples: ['sandbox123'] }),
    ),
    organizationId: v.pipe(
      v.string(),
      v.description('The organization ID of the sandbox'),
      v.metadata({ examples: ['organization123'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the sandbox'),
      v.metadata({ examples: ['MySandbox'] }),
    ),
    snapshot: v.optional(
      v.pipe(
        v.string(),
        v.description('The snapshot used for the sandbox'),
        v.metadata({ examples: ['daytonaio/sandbox:latest'] }),
      ),
    ),
    user: v.pipe(
      v.string(),
      v.description('The user associated with the project'),
      v.metadata({ examples: ['daytona'] }),
    ),
    env: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Environment variables for the sandbox'),
      v.metadata({ examples: [{ NODE_ENV: 'production' }] }),
    ),
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Labels for the sandbox'),
      v.metadata({ examples: [{ 'daytona.io/public': 'true' }] }),
    ),
    public: v.pipe(
      v.boolean(),
      v.description('Whether the sandbox http preview is public'),
      v.metadata({ examples: [false] }),
    ),
    networkBlockAll: v.pipe(
      v.boolean(),
      v.description('Whether to block all network access for the sandbox'),
      v.metadata({ examples: [false] }),
    ),
    networkAllowList: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed CIDR network addresses for the sandbox'),
        v.metadata({ examples: ['192.168.1.0/16,10.0.0.0/24'] }),
      ),
    ),
    domainAllowList: v.optional(
      v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed domains for the sandbox'),
        v.metadata({ examples: ['example.com,*.daytona.io'] }),
      ),
    ),
    target: v.pipe(
      v.string(),
      v.description('The target environment for the sandbox'),
      v.metadata({ examples: ['local'] }),
    ),
    cpu: v.pipe(
      v.number(),
      v.description('The CPU quota for the sandbox'),
      v.metadata({ examples: [2] }),
    ),
    gpu: v.pipe(
      v.number(),
      v.description('The GPU quota for the sandbox'),
      v.metadata({ examples: [0] }),
    ),
    gpuType: v.optional(
      v.pipe(
        GpuTypeSchema,
        v.description('The GPU type assigned to the sandbox'),
        v.metadata({ examples: ['H100'] }),
      ),
    ),
    memory: v.pipe(
      v.number(),
      v.description('The memory quota for the sandbox'),
      v.metadata({ examples: [4] }),
    ),
    disk: v.pipe(
      v.number(),
      v.description('The disk quota for the sandbox'),
      v.metadata({ examples: [10] }),
    ),
    state: v.optional(
      v.pipe(
        SandboxStateSchema,
        v.description('The state of the sandbox'),
        v.metadata({ examples: ['creating'] }),
      ),
    ),
    desiredState: v.optional(
      v.pipe(
        SandboxDesiredStateSchema,
        v.description('The desired state of the sandbox'),
        v.metadata({ examples: ['destroyed'] }),
      ),
    ),
    errorReason: v.optional(
      v.pipe(
        v.string(),
        v.description('The error reason of the sandbox'),
        v.metadata({ examples: ['The sandbox is not running'] }),
      ),
    ),
    recoverable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the sandbox error is recoverable.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    backupState: v.optional(
      v.pipe(
        v.picklist(['None', 'Pending', 'InProgress', 'Completed', 'Error']),
        v.description('The state of the backup'),
        v.metadata({ examples: ['None'] }),
      ),
    ),
    backupCreatedAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The creation timestamp of the last backup'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    autoStopInterval: v.optional(
      v.pipe(
        v.number(),
        v.description('Auto-stop interval in minutes (0 means disabled)'),
        v.metadata({ examples: [30] }),
      ),
    ),
    autoArchiveInterval: v.optional(
      v.pipe(
        v.number(),
        v.description('Auto-archive interval in minutes'),
        v.metadata({ examples: [10080] }),
      ),
    ),
    autoDeleteInterval: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    volumes: v.optional(
      v.pipe(
        v.array(SandboxVolumeSchema),
        v.description('Array of volumes attached to the sandbox'),
      ),
    ),
    buildInfo: v.optional(
      v.pipe(BuildInfoSchema, v.description('Build information for the sandbox')),
    ),
    createdAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The creation timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The last update timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    lastActivityAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The last activity timestamp of the sandbox'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    sandboxClass: v.optional(
      v.pipe(
        v.picklist(['linux-vm', 'container', 'android', 'windows']),
        v.description('The class of the sandbox'),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
    daemonVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The version of the daemon running in the sandbox'),
        v.metadata({ examples: ['1.0.0'] }),
      ),
    ),
    runnerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The runner ID of the sandbox'),
        v.metadata({ examples: ['runner123'] }),
      ),
    ),
    linkedSandboxId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ID of the sandbox this sandbox is linked to. When set, the sandbox is co-located on the same runner as the linked sandbox.',
        ),
        v.metadata({ examples: ['sandbox123'] }),
      ),
    ),
    toolboxProxyUrl: v.pipe(
      v.string(),
      v.description('The toolbox proxy URL for the sandbox'),
      v.metadata({ examples: ['https://proxy.app.daytona.io/toolbox'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type Sandbox = v.InferOutput<typeof SandboxSchema>

export const PaginatedSandboxesDeprecatedSchema = v.pipe(
  v.object({
    items: v.array(SandboxSchema),
    total: v.number(),
    page: v.number(),
    totalPages: v.number(),
  }),
  v.metadata({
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
  }),
)

export type PaginatedSandboxesDeprecated = v.InferOutput<typeof PaginatedSandboxesDeprecatedSchema>

export const CreateBuildInfoSchema = v.object({
  dockerfileContent: v.pipe(
    v.string(),
    v.description('The Dockerfile content used for the build'),
    v.metadata({
      examples: ['FROM node:14\nWORKDIR /app\nCOPY . .\nRUN npm install\nCMD ["npm", "start"]'],
    }),
  ),
  contextHashes: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('The context hashes used for the build'),
      v.metadata({ examples: [['hash1', 'hash2']] }),
    ),
  ),
})

export type CreateBuildInfo = v.InferOutput<typeof CreateBuildInfoSchema>

export const CreateSandboxSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the sandbox. If not provided, the sandbox ID will be used as the name',
        ),
        v.metadata({ examples: ['MySandbox'] }),
      ),
      snapshot: v.pipe(
        v.string(),
        v.description('The ID or name of the snapshot used for the sandbox'),
        v.metadata({ examples: ['ubuntu-4vcpu-8ram-100gb'] }),
      ),
      user: v.pipe(
        v.string(),
        v.description('The user associated with the project'),
        v.metadata({ examples: ['daytona'] }),
      ),
      env: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Environment variables for the sandbox'),
        v.metadata({ examples: [{ NODE_ENV: 'production' }] }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Labels for the sandbox'),
        v.metadata({ examples: [{ 'daytona.io/public': 'true' }] }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description('Whether the sandbox http preview is publicly accessible'),
        v.metadata({ examples: [false] }),
      ),
      networkBlockAll: v.pipe(
        v.boolean(),
        v.description('Whether to block all network access for the sandbox'),
        v.metadata({ examples: [false] }),
      ),
      networkAllowList: v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed CIDR network addresses for the sandbox'),
        v.metadata({ examples: ['192.168.1.0/16,10.0.0.0/24'] }),
      ),
      domainAllowList: v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed domains for the sandbox'),
        v.metadata({ examples: ['example.com,*.daytona.io'] }),
      ),
      target: v.pipe(
        v.string(),
        v.description('The target (region) where the sandbox will be created'),
        v.metadata({ examples: ['us'] }),
      ),
      cpu: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CPU cores allocated to the sandbox'),
        v.metadata({ examples: [2] }),
      ),
      gpu: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('GPU units allocated to the sandbox'),
        v.metadata({ examples: [1] }),
      ),
      gpuType: v.pipe(
        v.array(GpuTypeSchema),
        v.description(
          'Preferred GPU type for the sandbox. Accepts a single value or an ordered preference list — the scheduler tries each in order and pins the sandbox to the first that has capacity.',
        ),
        v.metadata({ examples: [['H100']] }),
      ),
      memory: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Memory allocated to the sandbox in GB'),
        v.metadata({ examples: [1] }),
      ),
      disk: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Disk space allocated to the sandbox in GB'),
        v.metadata({ examples: [3] }),
      ),
      autoStopInterval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Auto-stop interval in minutes (0 means disabled)'),
        v.metadata({ examples: [30] }),
      ),
      autoArchiveInterval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Auto-archive interval in minutes (0 means the maximum interval will be used)',
        ),
        v.metadata({ examples: [10080] }),
      ),
      autoDeleteInterval: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Auto-delete interval in minutes (negative value means disabled, 0 means delete immediately upon stopping)',
        ),
        v.metadata({ examples: [30] }),
      ),
      volumes: v.pipe(
        v.array(SandboxVolumeSchema),
        v.description('Array of volumes to attach to the sandbox'),
      ),
      buildInfo: v.pipe(CreateBuildInfoSchema, v.description('Build information for the sandbox')),
      linkedSandbox: v.pipe(
        v.string(),
        v.description(
          'ID or name of an existing sandbox to link the new sandbox to. The new sandbox will be scheduled on the same runner as the linked sandbox so a local network can be established between them. Linked sandboxes must be ephemeral (autoDeleteInterval=0) and cannot themselves be linked to another sandbox.',
        ),
        v.metadata({ examples: ['sandbox123'] }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateSandbox = v.InferOutput<typeof CreateSandboxSchema>

export const ResizeSandboxSchema = v.pipe(
  v.partial(
    v.object({
      cpu: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('CPU cores to allocate to the sandbox (minimum: 1)'),
        v.metadata({ examples: [2] }),
      ),
      memory: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Memory in GB to allocate to the sandbox (minimum: 1)'),
        v.metadata({ examples: [4] }),
      ),
      disk: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Disk space in GB to allocate to the sandbox (can only be increased)'),
        v.metadata({ examples: [20] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ disk: 20, memory: 4, cpu: 2 }] }),
)

export type ResizeSandbox = v.InferOutput<typeof ResizeSandboxSchema>

export const SandboxLabelsSchema = v.pipe(
  v.object({
    labels: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Key-value pairs of labels'),
      v.metadata({ examples: [{ environment: 'dev', team: 'backend' }] }),
    ),
  }),
  v.metadata({ examples: [{ labels: { environment: 'dev', team: 'backend' } }] }),
)

export type SandboxLabels = v.InferOutput<typeof SandboxLabelsSchema>

export const UpdateSandboxStateDtoSchema = v.pipe(
  v.object({
    state: v.pipe(
      v.picklist([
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
      ]),
      v.description('The new state for the sandbox'),
      v.metadata({ examples: ['started'] }),
    ),
    errorReason: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional error message when reporting an error state'),
        v.metadata({ examples: ['Failed to pull snapshot image'] }),
      ),
    ),
    recoverable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the sandbox is recoverable'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      { errorReason: 'Failed to pull snapshot image', recoverable: true, state: 'started' },
    ],
  }),
)

export type UpdateSandboxStateDto = v.InferOutput<typeof UpdateSandboxStateDtoSchema>

export const CreateSandboxSnapshotSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name for the new snapshot'),
      v.metadata({ examples: ['my-dev-env-v1'] }),
    ),
    includeMemory: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Include the VM's memory in the snapshot. VM sandboxes only. When true the sandbox must be STARTED; when false (default) VM sandboxes must be STOPPED. Container sandboxes do not support memory snapshots.",
      ),
    ),
  }),
  v.metadata({ examples: [{ includeMemory: false, name: 'my-dev-env-v1' }] }),
)

export type CreateSandboxSnapshot = v.InferOutput<typeof CreateSandboxSnapshotSchema>

export const ForkSandboxSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The name for the forked sandbox. If not provided, a unique name will be generated.',
        ),
        v.metadata({ examples: ['my-forked-sandbox'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'my-forked-sandbox' }] }),
)

export type ForkSandbox = v.InferOutput<typeof ForkSandboxSchema>

export const UpdateSandboxNetworkSettingsSchema = v.pipe(
  v.partial(
    v.object({
      networkBlockAll: v.pipe(
        v.boolean(),
        v.description('Whether to block all network access for the sandbox'),
        v.metadata({ examples: [false] }),
      ),
      networkAllowList: v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed CIDR network addresses for the sandbox'),
        v.metadata({ examples: ['192.168.1.0/16,10.0.0.0/24'] }),
      ),
      domainAllowList: v.pipe(
        v.string(),
        v.description('Comma-separated list of allowed domains for the sandbox'),
        v.metadata({ examples: ['example.com,*.daytona.io'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        networkBlockAll: false,
        domainAllowList: 'example.com,*.daytona.io',
        networkAllowList: '192.168.1.0/16,10.0.0.0/24',
      },
    ],
  }),
)

export type UpdateSandboxNetworkSettings = v.InferOutput<typeof UpdateSandboxNetworkSettingsSchema>

export const PortPreviewUrlSchema = v.pipe(
  v.object({
    sandboxId: v.pipe(
      v.string(),
      v.description('ID of the sandbox'),
      v.metadata({ examples: ['123456'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Preview url'),
      v.metadata({ examples: ['https://{port}-{sandboxId}.{proxyDomain}'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('Access token'),
      v.metadata({ examples: ['ul67qtv-jl6wb9z5o3eii-ljqt9qed6l'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        sandboxId: '123456',
        url: 'https://{port}-{sandboxId}.{proxyDomain}',
        token: 'ul67qtv-jl6wb9z5o3eii-ljqt9qed6l',
      },
    ],
  }),
)

export type PortPreviewUrl = v.InferOutput<typeof PortPreviewUrlSchema>

export const SignedPortPreviewUrlSchema = v.pipe(
  v.object({
    sandboxId: v.pipe(
      v.string(),
      v.description('ID of the sandbox'),
      v.metadata({ examples: ['123456'] }),
    ),
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Port number of the signed preview URL'),
      v.metadata({ examples: [3000] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('Token of the signed preview URL'),
      v.metadata({ examples: ['jl6wb9z5o3eii'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Signed preview url'),
      v.metadata({ examples: ['https://{port}-{token}.{proxyDomain}'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        port: 3000,
        sandboxId: '123456',
        url: 'https://{port}-{token}.{proxyDomain}',
        token: 'jl6wb9z5o3eii',
      },
    ],
  }),
)

export type SignedPortPreviewUrl = v.InferOutput<typeof SignedPortPreviewUrlSchema>

export const UrlSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('URL response')) }),
  v.metadata({ examples: [{ url: 'url' }] }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const SshAccessDtoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the SSH access'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    sandboxId: v.pipe(
      v.string(),
      v.description('ID of the sandbox this SSH access is for'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('SSH access token'),
      v.metadata({ examples: ['abc123def456ghi789jkl012mno345pqr678stu901vwx234yz'] }),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the SSH access expires'),
      v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the SSH access was created'),
      v.metadata({ examples: ['2025-01-01T11:00:00Z'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the SSH access was last updated'),
      v.metadata({ examples: ['2025-01-01T11:00:00Z'] }),
    ),
    sshCommand: v.pipe(
      v.string(),
      v.description('SSH command to connect to the sandbox'),
      v.metadata({ examples: ['ssh -p 2222 token@localhost'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type SshAccessDto = v.InferOutput<typeof SshAccessDtoSchema>

export const SshAccessValidationDtoSchema = v.pipe(
  v.object({
    valid: v.pipe(
      v.boolean(),
      v.description('Whether the SSH access token is valid'),
      v.metadata({ examples: [true] }),
    ),
    sandboxId: v.pipe(
      v.string(),
      v.description('ID of the sandbox this SSH access is for'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
  }),
  v.metadata({ examples: [{ valid: true, sandboxId: '123e4567-e89b-12d3-a456-426614174000' }] }),
)

export type SshAccessValidationDto = v.InferOutput<typeof SshAccessValidationDtoSchema>

export const ToolboxProxyUrlSchema = v.pipe(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The toolbox proxy URL for the sandbox'),
      v.metadata({ examples: ['https://proxy.app.daytona.io/toolbox'] }),
    ),
  }),
  v.metadata({ examples: [{ url: 'https://proxy.app.daytona.io/toolbox' }] }),
)

export type ToolboxProxyUrl = v.InferOutput<typeof ToolboxProxyUrlSchema>

export const RegionQuotaSchema = v.pipe(
  v.object({
    organizationId: v.string(),
    regionId: v.string(),
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: v.number(),
    totalMemoryQuota: v.number(),
    totalDiskQuota: v.number(),
    totalGpuQuota: v.number(),
    allowedGpuTypes: v.optional(v.array(GpuTypeSchema)),
    maxCpuPerSandbox: v.nullable(v.number()),
    maxMemoryPerSandbox: v.nullable(v.number()),
    maxDiskPerSandbox: v.nullable(v.number()),
    maxDiskPerNonEphemeralSandbox: v.nullable(v.number()),
    maxCpuPerGpuSandbox: v.nullable(v.number()),
    maxMemoryPerGpuSandbox: v.nullable(v.number()),
    maxDiskPerGpuSandbox: v.nullable(v.number()),
  }),
  v.metadata({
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
  }),
)

export type RegionQuota = v.InferOutput<typeof RegionQuotaSchema>

export const CreateRunnerSchema = v.pipe(
  v.object({
    regionId: v.string(),
    name: v.string(),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags to associate with the runner'),
        v.metadata({ examples: [['gpu', 'us-east']] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ regionId: 'regionId', name: 'name', tags: ['gpu', 'us-east'] }] }),
)

export type CreateRunner = v.InferOutput<typeof CreateRunnerSchema>

export const CreateRunnerResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the runner'),
      v.metadata({ examples: ['runner123'] }),
    ),
    apiKey: v.pipe(
      v.string(),
      v.description('The API key for the runner'),
      v.metadata({ examples: ['dtn_1234567890'] }),
    ),
  }),
  v.metadata({ examples: [{ apiKey: 'dtn_1234567890', id: 'runner123' }] }),
)

export type CreateRunnerResponse = v.InferOutput<typeof CreateRunnerResponseSchema>

export const RunnerStateSchema = v.pipe(
  v.picklist(['initializing', 'ready', 'disabled', 'decommissioned', 'unresponsive']),
  v.description('The state of the runner'),
)

export type RunnerState = v.InferOutput<typeof RunnerStateSchema>

export const RunnerClassSchema = v.pipe(
  v.literal('container'),
  v.description(
    'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
  ),
)

export type RunnerClass = v.InferOutput<typeof RunnerClassSchema>

export const RunnerFullSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the runner'),
      v.metadata({ examples: ['runner123'] }),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description('The domain of the runner'),
        v.metadata({ examples: ['runner1.example.com'] }),
      ),
    ),
    apiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The API URL of the runner'),
        v.metadata({ examples: ['https://api.runner1.example.com'] }),
      ),
    ),
    proxyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The proxy URL of the runner'),
        v.metadata({ examples: ['https://proxy.runner1.example.com'] }),
      ),
    ),
    cpu: v.pipe(
      v.number(),
      v.description('The CPU capacity of the runner'),
      v.metadata({ examples: [8] }),
    ),
    memory: v.pipe(
      v.number(),
      v.description('The memory capacity of the runner in GiB'),
      v.metadata({ examples: [16] }),
    ),
    disk: v.pipe(
      v.number(),
      v.description('The disk capacity of the runner in GiB'),
      v.metadata({ examples: [100] }),
    ),
    gpu: v.optional(
      v.pipe(
        v.number(),
        v.description('The GPU capacity of the runner'),
        v.metadata({ examples: [1] }),
      ),
    ),
    gpuType: v.optional(v.pipe(v.string(), v.description('The type of GPU'))),
    sandboxClass: v.optional(
      v.pipe(
        SandboxClassSchema,
        v.description('The sandbox class supported by this runner'),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
    currentCpuUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current CPU usage percentage'),
        v.metadata({ examples: [45.6] }),
      ),
    ),
    currentMemoryUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current RAM usage percentage'),
        v.metadata({ examples: [68.2] }),
      ),
    ),
    currentDiskUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current disk usage percentage'),
        v.metadata({ examples: [33.8] }),
      ),
    ),
    currentAllocatedCpu: v.optional(
      v.pipe(v.number(), v.description('Current allocated CPU'), v.metadata({ examples: [4000] })),
    ),
    currentAllocatedMemoryGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('Current allocated memory in GiB'),
        v.metadata({ examples: [8000] }),
      ),
    ),
    currentAllocatedDiskGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('Current allocated disk in GiB'),
        v.metadata({ examples: [50000] }),
      ),
    ),
    currentSnapshotCount: v.optional(
      v.pipe(v.number(), v.description('Current snapshot count'), v.metadata({ examples: [12] })),
    ),
    currentStartedSandboxes: v.optional(
      v.pipe(
        v.number(),
        v.description('Current number of started sandboxes'),
        v.metadata({ examples: [5] }),
      ),
    ),
    availabilityScore: v.optional(
      v.pipe(
        v.number(),
        v.description('Runner availability score'),
        v.metadata({ examples: [85] }),
      ),
    ),
    region: v.pipe(
      v.string(),
      v.description('The region of the runner'),
      v.metadata({ examples: ['us'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the runner'),
      v.metadata({ examples: ['runner1'] }),
    ),
    state: v.pipe(
      RunnerStateSchema,
      v.description('The state of the runner'),
      v.metadata({ examples: ['initializing'] }),
    ),
    lastChecked: v.optional(
      v.pipe(
        v.string(),
        v.description('The last time the runner was checked'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    unschedulable: v.pipe(
      v.boolean(),
      v.description('Whether the runner is unschedulable'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags associated with the runner'),
      v.metadata({ examples: [['gpu', 'us-east']] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('The creation timestamp of the runner'),
      v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('The last update timestamp of the runner'),
      v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
    ),
    version: v.pipe(
      v.string(),
      v.description('The version of the runner (deprecated in favor of apiVersion)'),
      v.metadata({ examples: ['0'], deprecated: true }),
    ),
    apiVersion: v.pipe(
      v.string(),
      v.description('The api version of the runner'),
      v.metadata({ examples: ['0'], deprecated: true }),
    ),
    runnerClass: v.pipe(
      RunnerClassSchema,
      v.description(
        'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
      ),
      v.metadata({ examples: ['container'], deprecated: true }),
    ),
    appVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The app version of the runner'),
        v.metadata({ examples: ['v0.0.0-dev'], deprecated: true }),
      ),
    ),
    apiKey: v.pipe(
      v.string(),
      v.description('The API key for the runner'),
      v.metadata({ examples: ['dtn_1234567890'] }),
    ),
    regionType: v.optional(
      v.pipe(
        RegionTypeSchema,
        v.description('The region type of the runner'),
        v.metadata({ examples: ['shared'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type RunnerFull = v.InferOutput<typeof RunnerFullSchema>

export const RunnerSnapshotDtoSchema = v.pipe(
  v.object({
    runnerSnapshotId: v.pipe(
      v.string(),
      v.description('Runner snapshot ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    runnerId: v.pipe(
      v.string(),
      v.description('Runner ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    runnerDomain: v.optional(
      v.pipe(
        v.string(),
        v.description('Runner domain'),
        v.metadata({ examples: ['runner.example.com'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        runnerDomain: 'runner.example.com',
        runnerId: '123e4567-e89b-12d3-a456-426614174000',
        runnerSnapshotId: '123e4567-e89b-12d3-a456-426614174000',
      },
    ],
  }),
)

export type RunnerSnapshotDto = v.InferOutput<typeof RunnerSnapshotDtoSchema>

export const RunnerSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the runner'),
      v.metadata({ examples: ['runner123'] }),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description('The domain of the runner'),
        v.metadata({ examples: ['runner1.example.com'] }),
      ),
    ),
    apiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The API URL of the runner'),
        v.metadata({ examples: ['https://api.runner1.example.com'] }),
      ),
    ),
    proxyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The proxy URL of the runner'),
        v.metadata({ examples: ['https://proxy.runner1.example.com'] }),
      ),
    ),
    cpu: v.pipe(
      v.number(),
      v.description('The CPU capacity of the runner'),
      v.metadata({ examples: [8] }),
    ),
    memory: v.pipe(
      v.number(),
      v.description('The memory capacity of the runner in GiB'),
      v.metadata({ examples: [16] }),
    ),
    disk: v.pipe(
      v.number(),
      v.description('The disk capacity of the runner in GiB'),
      v.metadata({ examples: [100] }),
    ),
    gpu: v.optional(
      v.pipe(
        v.number(),
        v.description('The GPU capacity of the runner'),
        v.metadata({ examples: [1] }),
      ),
    ),
    gpuType: v.optional(v.pipe(v.string(), v.description('The type of GPU'))),
    sandboxClass: v.optional(
      v.pipe(
        SandboxClassSchema,
        v.description('The sandbox class supported by this runner'),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
    currentCpuUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current CPU usage percentage'),
        v.metadata({ examples: [45.6] }),
      ),
    ),
    currentMemoryUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current RAM usage percentage'),
        v.metadata({ examples: [68.2] }),
      ),
    ),
    currentDiskUsagePercentage: v.optional(
      v.pipe(
        v.number(),
        v.description('Current disk usage percentage'),
        v.metadata({ examples: [33.8] }),
      ),
    ),
    currentAllocatedCpu: v.optional(
      v.pipe(v.number(), v.description('Current allocated CPU'), v.metadata({ examples: [4000] })),
    ),
    currentAllocatedMemoryGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('Current allocated memory in GiB'),
        v.metadata({ examples: [8000] }),
      ),
    ),
    currentAllocatedDiskGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('Current allocated disk in GiB'),
        v.metadata({ examples: [50000] }),
      ),
    ),
    currentSnapshotCount: v.optional(
      v.pipe(v.number(), v.description('Current snapshot count'), v.metadata({ examples: [12] })),
    ),
    currentStartedSandboxes: v.optional(
      v.pipe(
        v.number(),
        v.description('Current number of started sandboxes'),
        v.metadata({ examples: [5] }),
      ),
    ),
    availabilityScore: v.optional(
      v.pipe(
        v.number(),
        v.description('Runner availability score'),
        v.metadata({ examples: [85] }),
      ),
    ),
    region: v.pipe(
      v.string(),
      v.description('The region of the runner'),
      v.metadata({ examples: ['us'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the runner'),
      v.metadata({ examples: ['runner1'] }),
    ),
    state: v.pipe(
      RunnerStateSchema,
      v.description('The state of the runner'),
      v.metadata({ examples: ['initializing'] }),
    ),
    lastChecked: v.optional(
      v.pipe(
        v.string(),
        v.description('The last time the runner was checked'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
    unschedulable: v.pipe(
      v.boolean(),
      v.description('Whether the runner is unschedulable'),
      v.metadata({ examples: [false] }),
    ),
    tags: v.pipe(
      v.array(v.string()),
      v.description('Tags associated with the runner'),
      v.metadata({ examples: [['gpu', 'us-east']] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('The creation timestamp of the runner'),
      v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('The last update timestamp of the runner'),
      v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
    ),
    version: v.pipe(
      v.string(),
      v.description('The version of the runner (deprecated in favor of apiVersion)'),
      v.metadata({ examples: ['0'], deprecated: true }),
    ),
    apiVersion: v.pipe(
      v.string(),
      v.description('The api version of the runner'),
      v.metadata({ examples: ['0'], deprecated: true }),
    ),
    runnerClass: v.pipe(
      RunnerClassSchema,
      v.description(
        'The class of the runner. Deprecated and always returns "container" for backward compatibility - use sandboxClass instead.',
      ),
      v.metadata({ examples: ['container'], deprecated: true }),
    ),
    appVersion: v.optional(
      v.pipe(
        v.string(),
        v.description('The app version of the runner'),
        v.metadata({ examples: ['v0.0.0-dev'], deprecated: true }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Runner = v.InferOutput<typeof RunnerSchema>

export const RunnerHealthMetricsSchema = v.object({
  currentCpuLoadAverage: v.pipe(
    v.number(),
    v.description('Current CPU load average'),
    v.metadata({ examples: [0.98] }),
  ),
  currentCpuUsagePercentage: v.pipe(
    v.number(),
    v.description('Current CPU usage percentage'),
    v.metadata({ examples: [45.5] }),
  ),
  currentMemoryUsagePercentage: v.pipe(
    v.number(),
    v.description('Current memory usage percentage'),
    v.metadata({ examples: [60.2] }),
  ),
  currentDiskUsagePercentage: v.pipe(
    v.number(),
    v.description('Current disk usage percentage'),
    v.metadata({ examples: [35.8] }),
  ),
  currentAllocatedCpu: v.pipe(
    v.number(),
    v.description('Currently allocated CPU cores'),
    v.metadata({ examples: [8] }),
  ),
  currentAllocatedMemoryGiB: v.pipe(
    v.number(),
    v.description('Currently allocated memory in GiB'),
    v.metadata({ examples: [16] }),
  ),
  currentAllocatedDiskGiB: v.pipe(
    v.number(),
    v.description('Currently allocated disk in GiB'),
    v.metadata({ examples: [100] }),
  ),
  currentSnapshotCount: v.pipe(
    v.number(),
    v.description('Number of snapshots currently stored'),
    v.metadata({ examples: [5] }),
  ),
  currentStartedSandboxes: v.pipe(
    v.number(),
    v.description('Number of started sandboxes'),
    v.metadata({ examples: [10] }),
  ),
  cpu: v.pipe(
    v.number(),
    v.description('Total CPU cores on the runner'),
    v.metadata({ examples: [8] }),
  ),
  memoryGiB: v.pipe(
    v.number(),
    v.description('Total RAM in GiB on the runner'),
    v.metadata({ examples: [16] }),
  ),
  diskGiB: v.pipe(
    v.number(),
    v.description('Total disk space in GiB on the runner'),
    v.metadata({ examples: [100] }),
  ),
  gpu: v.optional(
    v.pipe(
      v.number(),
      v.description('Total number of GPUs on the runner'),
      v.metadata({ examples: [4] }),
    ),
  ),
  gpuType: v.optional(
    v.pipe(
      v.string(),
      v.description('GPU model name'),
      v.metadata({ examples: ['NVIDIA H100 80GB HBM3'] }),
    ),
  ),
})

export type RunnerHealthMetrics = v.InferOutput<typeof RunnerHealthMetricsSchema>

export const RunnerServiceHealthSchema = v.pipe(
  v.object({
    serviceName: v.pipe(
      v.string(),
      v.description('Name of the service being checked'),
      v.metadata({ examples: ['runner'] }),
    ),
    healthy: v.pipe(
      v.boolean(),
      v.description('Whether the service is healthy'),
      v.metadata({ examples: [false] }),
    ),
    errorReason: v.optional(
      v.pipe(
        v.string(),
        v.description('Error reason if the service is unhealthy'),
        v.metadata({ examples: ['Cannot connect to the runner'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      { healthy: false, errorReason: 'Cannot connect to the runner', serviceName: 'runner' },
    ],
  }),
)

export type RunnerServiceHealth = v.InferOutput<typeof RunnerServiceHealthSchema>

export const RunnerHealthcheckSchema = v.pipe(
  v.object({
    metrics: v.optional(v.pipe(RunnerHealthMetricsSchema, v.description('Runner metrics'))),
    serviceHealth: v.optional(
      v.pipe(
        v.array(RunnerServiceHealthSchema),
        v.description('Health status of individual services on the runner'),
      ),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description('Runner domain'),
        v.metadata({ examples: ['runner-123.daytona.example.com'] }),
      ),
    ),
    proxyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Runner proxy URL'),
        v.metadata({ examples: ['http://proxy.daytona.example.com:8080'] }),
      ),
    ),
    apiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('Runner API URL'),
        v.metadata({ examples: ['http://api.daytona.example.com:8080'] }),
      ),
    ),
    appVersion: v.pipe(
      v.string(),
      v.description('Runner app version'),
      v.metadata({ examples: ['v0.0.0-dev'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type RunnerHealthcheck = v.InferOutput<typeof RunnerHealthcheckSchema>

export const ProjectDirResponseSchema = v.pipe(
  v.partial(v.object({ dir: v.string() })),
  v.metadata({ examples: [{ dir: 'dir' }] }),
)

export type ProjectDirResponse = v.InferOutput<typeof ProjectDirResponseSchema>

export const UserHomeDirResponseSchema = v.pipe(
  v.partial(v.object({ dir: v.string() })),
  v.metadata({ examples: [{ dir: 'dir' }] }),
)

export type UserHomeDirResponse = v.InferOutput<typeof UserHomeDirResponseSchema>

export const WorkDirResponseSchema = v.pipe(
  v.partial(v.object({ dir: v.string() })),
  v.metadata({ examples: [{ dir: 'dir' }] }),
)

export type WorkDirResponse = v.InferOutput<typeof WorkDirResponseSchema>

export const FileInfoSchema = v.pipe(
  v.object({
    name: v.string(),
    isDir: v.boolean(),
    size: v.number(),
    modTime: v.string(),
    mode: v.string(),
    permissions: v.string(),
    owner: v.string(),
    group: v.string(),
  }),
  v.metadata({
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
  }),
)

export type FileInfo = v.InferOutput<typeof FileInfoSchema>

export const DownloadFilesSchema = v.pipe(
  v.object({
    paths: v.pipe(v.array(v.string()), v.description('List of remote file paths to download')),
  }),
  v.metadata({ examples: [{ paths: ['paths', 'paths'] }] }),
)

export type DownloadFiles = v.InferOutput<typeof DownloadFilesSchema>

export const MatchSchema = v.pipe(
  v.object({ file: v.string(), line: v.number(), content: v.string() }),
  v.metadata({ examples: [{ file: 'file', line: 0.8008281904610115, content: 'content' }] }),
)

export type Match = v.InferOutput<typeof MatchSchema>

export const ReplaceRequestSchema = v.pipe(
  v.object({ files: v.array(v.string()), pattern: v.string(), newValue: v.string() }),
  v.metadata({
    examples: [{ newValue: 'newValue', pattern: 'pattern', files: ['files', 'files'] }],
  }),
)

export type ReplaceRequest = v.InferOutput<typeof ReplaceRequestSchema>

export const ReplaceResultSchema = v.pipe(
  v.partial(v.object({ file: v.string(), success: v.boolean(), error: v.string() })),
  v.metadata({ examples: [{ file: 'file', success: true, error: 'error' }] }),
)

export type ReplaceResult = v.InferOutput<typeof ReplaceResultSchema>

export const SearchFilesResponseSchema = v.pipe(
  v.object({ files: v.array(v.string()) }),
  v.metadata({ examples: [{ files: ['files', 'files'] }] }),
)

export type SearchFilesResponse = v.InferOutput<typeof SearchFilesResponseSchema>

export const UploadFileSchema = v.object({ file: v.file(), path: v.string() })

export type UploadFile = v.InferOutput<typeof UploadFileSchema>

export const GitAddRequestSchema = v.pipe(
  v.object({
    path: v.string(),
    files: v.pipe(v.array(v.string()), v.description('files to add (use . for all files)')),
  }),
  v.metadata({ examples: [{ path: 'path', files: ['files', 'files'] }] }),
)

export type GitAddRequest = v.InferOutput<typeof GitAddRequestSchema>

export const ListBranchResponseSchema = v.pipe(
  v.object({ branches: v.array(v.string()) }),
  v.metadata({ examples: [{ branches: ['branches', 'branches'] }] }),
)

export type ListBranchResponse = v.InferOutput<typeof ListBranchResponseSchema>

export const GitBranchRequestSchema = v.pipe(
  v.object({ path: v.string(), name: v.string() }),
  v.metadata({ examples: [{ path: 'path', name: 'name' }] }),
)

export type GitBranchRequest = v.InferOutput<typeof GitBranchRequestSchema>

export const GitDeleteBranchRequestSchema = v.pipe(
  v.object({ path: v.string(), name: v.string() }),
  v.metadata({ examples: [{ path: 'path', name: 'name' }] }),
)

export type GitDeleteBranchRequest = v.InferOutput<typeof GitDeleteBranchRequestSchema>

export const GitCloneRequestSchema = v.pipe(
  v.object({
    url: v.string(),
    path: v.string(),
    username: v.optional(v.string()),
    password: v.optional(v.string()),
    branch: v.optional(v.string()),
    commit_id: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type GitCloneRequest = v.InferOutput<typeof GitCloneRequestSchema>

export const GitCommitRequestSchema = v.pipe(
  v.object({
    path: v.string(),
    message: v.string(),
    author: v.string(),
    email: v.string(),
    allow_empty: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allow creating an empty commit when no changes are staged'),
    ),
  }),
  v.metadata({
    examples: [
      { path: 'path', author: 'author', message: 'message', email: 'email', allow_empty: false },
    ],
  }),
)

export type GitCommitRequest = v.InferOutput<typeof GitCommitRequestSchema>

export const GitCommitResponseSchema = v.pipe(
  v.object({ hash: v.string() }),
  v.metadata({ examples: [{ hash: 'hash' }] }),
)

export type GitCommitResponse = v.InferOutput<typeof GitCommitResponseSchema>

export const GitCommitInfoSchema = v.pipe(
  v.object({
    hash: v.string(),
    message: v.string(),
    author: v.string(),
    email: v.string(),
    timestamp: v.string(),
  }),
  v.metadata({
    examples: [
      {
        author: 'author',
        message: 'message',
        hash: 'hash',
        email: 'email',
        timestamp: 'timestamp',
      },
    ],
  }),
)

export type GitCommitInfo = v.InferOutput<typeof GitCommitInfoSchema>

export const GitRepoRequestSchema = v.pipe(
  v.object({
    path: v.string(),
    username: v.optional(v.string()),
    password: v.optional(v.string()),
  }),
  v.metadata({ examples: [{ path: 'path', password: 'password', username: 'username' }] }),
)

export type GitRepoRequest = v.InferOutput<typeof GitRepoRequestSchema>

export const GitCheckoutRequestSchema = v.pipe(
  v.object({ path: v.string(), branch: v.string() }),
  v.metadata({ examples: [{ path: 'path', branch: 'branch' }] }),
)

export type GitCheckoutRequest = v.InferOutput<typeof GitCheckoutRequestSchema>

export const FileStatusSchema = v.pipe(
  v.object({ name: v.string(), staging: v.string(), worktree: v.string(), extra: v.string() }),
  v.metadata({
    examples: [{ extra: 'extra', name: 'name', staging: 'staging', worktree: 'worktree' }],
  }),
)

export type FileStatus = v.InferOutput<typeof FileStatusSchema>

export const GitStatusSchema = v.pipe(
  v.object({
    currentBranch: v.string(),
    fileStatus: v.array(FileStatusSchema),
    ahead: v.optional(v.number()),
    behind: v.optional(v.number()),
    branchPublished: v.optional(v.boolean()),
  }),
  v.metadata({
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
  }),
)

export type GitStatus = v.InferOutput<typeof GitStatusSchema>

export const ExecuteRequestSchema = v.pipe(
  v.object({
    command: v.string(),
    cwd: v.optional(v.pipe(v.string(), v.description('Current working directory'))),
    timeout: v.optional(
      v.pipe(v.number(), v.description('Timeout in seconds, defaults to 10 seconds')),
    ),
  }),
  v.metadata({ examples: [{ cwd: 'cwd', command: 'command', timeout: 0.8008281904610115 }] }),
)

export type ExecuteRequest = v.InferOutput<typeof ExecuteRequestSchema>

export const ExecuteResponseSchema = v.pipe(
  v.object({
    exitCode: v.pipe(v.number(), v.description('Exit code'), v.metadata({ examples: [0] })),
    result: v.pipe(
      v.string(),
      v.description('Command output'),
      v.metadata({ examples: ['Command output here'] }),
    ),
  }),
  v.metadata({ examples: [{ result: 'Command output here', exitCode: 0 }] }),
)

export type ExecuteResponse = v.InferOutput<typeof ExecuteResponseSchema>

export const CommandSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the command'),
      v.metadata({ examples: ['cmd-123'] }),
    ),
    command: v.pipe(
      v.string(),
      v.description('The command that was executed'),
      v.metadata({ examples: ['ls -la'] }),
    ),
    exitCode: v.optional(
      v.pipe(
        v.number(),
        v.description('The exit code of the command'),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ exitCode: 0, id: 'cmd-123', command: 'ls -la' }] }),
)

export type Command = v.InferOutput<typeof CommandSchema>

export const SessionSchema = v.pipe(
  v.object({
    sessionId: v.pipe(
      v.string(),
      v.description('The ID of the session'),
      v.metadata({ examples: ['session-123'] }),
    ),
    commands: v.pipe(
      v.nullable(v.array(CommandSchema)),
      v.description('The list of commands executed in this session'),
    ),
  }),
  v.metadata({
    examples: [
      {
        sessionId: 'session-123',
        commands: [
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
          { exitCode: 0, id: 'cmd-123', command: 'ls -la' },
        ],
      },
    ],
  }),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const CreateSessionRequestSchema = v.pipe(
  v.object({
    sessionId: v.pipe(
      v.string(),
      v.description('The ID of the session'),
      v.metadata({ examples: ['session-123'] }),
    ),
  }),
  v.metadata({ examples: [{ sessionId: 'session-123' }] }),
)

export type CreateSessionRequest = v.InferOutput<typeof CreateSessionRequestSchema>

export const SessionExecuteRequestSchema = v.pipe(
  v.object({
    command: v.pipe(
      v.string(),
      v.description('The command to execute'),
      v.metadata({ examples: ['ls -la'] }),
    ),
    runAsync: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to execute the command asynchronously'),
        v.metadata({ examples: [false] }),
      ),
    ),
    async: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Deprecated: Use runAsync instead. Whether to execute the command asynchronously',
        ),
        v.metadata({ examples: [false], deprecated: true }),
      ),
    ),
  }),
  v.metadata({ examples: [{ async: false, command: 'ls -la', runAsync: false }] }),
)

export type SessionExecuteRequest = v.InferOutput<typeof SessionExecuteRequestSchema>

export const SessionExecuteResponseSchema = v.pipe(
  v.partial(
    v.object({
      cmdId: v.pipe(
        v.string(),
        v.description('The ID of the executed command'),
        v.metadata({ examples: ['cmd-123'] }),
      ),
      output: v.pipe(
        v.string(),
        v.description('The output of the executed command marked with stdout and stderr prefixes'),
        v.metadata({ examples: ['total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .'] }),
      ),
      exitCode: v.pipe(
        v.number(),
        v.description('The exit code of the executed command'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        output: 'total 20\ndrwxr-xr-x  4 user group  128 Mar 15 10:30 .',
        cmdId: 'cmd-123',
        exitCode: 0,
      },
    ],
  }),
)

export type SessionExecuteResponse = v.InferOutput<typeof SessionExecuteResponseSchema>

export const PtySessionInfoSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the PTY session'),
      v.metadata({ examples: ['pty-session-12345'] }),
    ),
    cwd: v.pipe(
      v.string(),
      v.description(
        "Starting directory for the PTY session, defaults to the sandbox's working directory",
      ),
      v.metadata({ examples: ['/home/user'] }),
    ),
    envs: v.pipe(
      v.object({}),
      v.description('Environment variables for the PTY session'),
      v.metadata({ examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }] }),
    ),
    cols: v.pipe(
      v.number(),
      v.description('Number of terminal columns'),
      v.metadata({ examples: [80] }),
    ),
    rows: v.pipe(
      v.number(),
      v.description('Number of terminal rows'),
      v.metadata({ examples: [24] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('When the PTY session was created'),
      v.metadata({ examples: ['2024-01-15T10:30:45Z'] }),
    ),
    active: v.pipe(
      v.boolean(),
      v.description('Whether the PTY session is currently active'),
      v.metadata({ examples: [true] }),
    ),
    lazyStart: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether the PTY session uses lazy start (only start when first client connects)',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PtySessionInfo = v.InferOutput<typeof PtySessionInfoSchema>

export const PtyListResponseSchema = v.pipe(
  v.object({
    sessions: v.pipe(v.array(PtySessionInfoSchema), v.description('List of active PTY sessions')),
  }),
  v.metadata({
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
  }),
)

export type PtyListResponse = v.InferOutput<typeof PtyListResponseSchema>

export const PtyCreateRequestSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the PTY session'),
      v.metadata({ examples: ['pty-session-12345'] }),
    ),
    cwd: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Starting directory for the PTY session, defaults to the sandbox's working directory",
        ),
        v.metadata({ examples: ['/home/user'] }),
      ),
    ),
    envs: v.optional(
      v.pipe(
        v.object({}),
        v.description('Environment variables for the PTY session'),
        v.metadata({ examples: [{ TERM: 'xterm-256color', PS1: '\\u@daytona:\\w$ ' }] }),
      ),
    ),
    cols: v.optional(
      v.pipe(
        v.number(),
        v.description('Number of terminal columns'),
        v.metadata({ examples: [80] }),
      ),
    ),
    rows: v.optional(
      v.pipe(v.number(), v.description('Number of terminal rows'), v.metadata({ examples: [24] })),
    ),
    lazyStart: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Whether to start the PTY session lazily (only start when first client connects)',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type PtyCreateRequest = v.InferOutput<typeof PtyCreateRequestSchema>

export const PtyCreateResponseSchema = v.pipe(
  v.object({
    sessionId: v.pipe(
      v.string(),
      v.description('The unique identifier for the created PTY session'),
      v.metadata({ examples: ['pty-session-12345'] }),
    ),
  }),
  v.metadata({ examples: [{ sessionId: 'pty-session-12345' }] }),
)

export type PtyCreateResponse = v.InferOutput<typeof PtyCreateResponseSchema>

export const PtyResizeRequestSchema = v.pipe(
  v.object({
    cols: v.pipe(
      v.number(),
      v.description('Number of terminal columns'),
      v.metadata({ examples: [80] }),
    ),
    rows: v.pipe(
      v.number(),
      v.description('Number of terminal rows'),
      v.metadata({ examples: [24] }),
    ),
  }),
  v.metadata({ examples: [{ rows: 24, cols: 80 }] }),
)

export type PtyResizeRequest = v.InferOutput<typeof PtyResizeRequestSchema>

export const PositionSchema = v.pipe(
  v.object({ line: v.number(), character: v.number() }),
  v.metadata({ examples: [{ character: 6.027456183070403, line: 0.8008281904610115 }] }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const CompletionContextSchema = v.pipe(
  v.object({ triggerKind: v.number(), triggerCharacter: v.optional(v.string()) }),
  v.metadata({
    examples: [{ triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 }],
  }),
)

export type CompletionContext = v.InferOutput<typeof CompletionContextSchema>

export const LspCompletionParamsSchema = v.pipe(
  v.object({
    languageId: v.pipe(v.string(), v.description('Language identifier')),
    pathToProject: v.pipe(v.string(), v.description('Path to the project')),
    uri: v.pipe(v.string(), v.description('Document URI')),
    position: PositionSchema,
    context: v.optional(CompletionContextSchema),
  }),
  v.metadata({
    examples: [
      {
        pathToProject: 'pathToProject',
        languageId: 'languageId',
        context: { triggerCharacter: 'triggerCharacter', triggerKind: 1.4658129805029452 },
        position: { character: 6.027456183070403, line: 0.8008281904610115 },
        uri: 'uri',
      },
    ],
  }),
)

export type LspCompletionParams = v.InferOutput<typeof LspCompletionParamsSchema>

export const CompletionItemSchema = v.pipe(
  v.object({
    label: v.string(),
    kind: v.optional(v.number()),
    detail: v.optional(v.string()),
    documentation: v.optional(v.object({})),
    sortText: v.optional(v.string()),
    filterText: v.optional(v.string()),
    insertText: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type CompletionItem = v.InferOutput<typeof CompletionItemSchema>

export const CompletionListSchema = v.pipe(
  v.object({ isIncomplete: v.boolean(), items: v.array(CompletionItemSchema) }),
  v.metadata({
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
  }),
)

export type CompletionList = v.InferOutput<typeof CompletionListSchema>

export const LspDocumentRequestSchema = v.pipe(
  v.object({
    languageId: v.pipe(v.string(), v.description('Language identifier')),
    pathToProject: v.pipe(v.string(), v.description('Path to the project')),
    uri: v.pipe(v.string(), v.description('Document URI')),
  }),
  v.metadata({
    examples: [{ pathToProject: 'pathToProject', languageId: 'languageId', uri: 'uri' }],
  }),
)

export type LspDocumentRequest = v.InferOutput<typeof LspDocumentRequestSchema>

export const RangeSchema = v.pipe(
  v.object({ start: PositionSchema, end: PositionSchema }),
  v.metadata({
    examples: [
      {
        start: { character: 6.027456183070403, line: 0.8008281904610115 },
        end: { character: 6.027456183070403, line: 0.8008281904610115 },
      },
    ],
  }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const LspLocationSchema = v.pipe(
  v.object({ range: RangeSchema, uri: v.string() }),
  v.metadata({
    examples: [
      {
        range: {
          start: { character: 6.027456183070403, line: 0.8008281904610115 },
          end: { character: 6.027456183070403, line: 0.8008281904610115 },
        },
        uri: 'uri',
      },
    ],
  }),
)

export type LspLocation = v.InferOutput<typeof LspLocationSchema>

export const LspSymbolSchema = v.pipe(
  v.object({ kind: v.number(), location: LspLocationSchema, name: v.string() }),
  v.metadata({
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
  }),
)

export type LspSymbol = v.InferOutput<typeof LspSymbolSchema>

export const LspServerRequestSchema = v.pipe(
  v.object({
    languageId: v.pipe(v.string(), v.description('Language identifier')),
    pathToProject: v.pipe(v.string(), v.description('Path to the project')),
  }),
  v.metadata({ examples: [{ pathToProject: 'pathToProject', languageId: 'languageId' }] }),
)

export type LspServerRequest = v.InferOutput<typeof LspServerRequestSchema>

export const ComputerUseStartResponseSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('A message indicating the result of starting computer use processes'),
      v.metadata({ examples: ['Computer use processes started successfully'] }),
    ),
    status: v.pipe(
      v.object({}),
      v.description('Status information about all VNC desktop processes after starting'),
      v.metadata({
        examples: [
          {
            xvfb: { running: true, priority: 100, autoRestart: true, pid: 12345 },
            xfce4: { running: true, priority: 200, autoRestart: true, pid: 12346 },
            x11vnc: { running: true, priority: 300, autoRestart: true, pid: 12347 },
            novnc: { running: true, priority: 400, autoRestart: true, pid: 12348 },
          },
        ],
      }),
    ),
  }),
  v.metadata({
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
  }),
)

export type ComputerUseStartResponse = v.InferOutput<typeof ComputerUseStartResponseSchema>

export const ComputerUseStopResponseSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('A message indicating the result of stopping computer use processes'),
      v.metadata({ examples: ['Computer use processes stopped successfully'] }),
    ),
    status: v.pipe(
      v.object({}),
      v.description('Status information about all VNC desktop processes after stopping'),
      v.metadata({
        examples: [
          {
            xvfb: { running: false, priority: 100, autoRestart: true },
            xfce4: { running: false, priority: 200, autoRestart: true },
            x11vnc: { running: false, priority: 300, autoRestart: true },
            novnc: { running: false, priority: 400, autoRestart: true },
          },
        ],
      }),
    ),
  }),
  v.metadata({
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
  }),
)

export type ComputerUseStopResponse = v.InferOutput<typeof ComputerUseStopResponseSchema>

export const ComputerUseStatusResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.picklist(['active', 'partial', 'inactive', 'error']),
      v.description('Status of computer use services (active, partial, inactive, error)'),
      v.metadata({ examples: ['active'] }),
    ),
  }),
  v.metadata({ examples: [{ status: 'active' }] }),
)

export type ComputerUseStatusResponse = v.InferOutput<typeof ComputerUseStatusResponseSchema>

export const ProcessStatusResponseSchema = v.pipe(
  v.object({
    processName: v.pipe(
      v.string(),
      v.description('The name of the VNC process being checked'),
      v.metadata({ examples: ['xfce4'] }),
    ),
    running: v.pipe(
      v.boolean(),
      v.description('Whether the specified VNC process is currently running'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ examples: [{ running: true, processName: 'xfce4' }] }),
)

export type ProcessStatusResponse = v.InferOutput<typeof ProcessStatusResponseSchema>

export const ProcessRestartResponseSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.string(),
      v.description('A message indicating the result of restarting the process'),
      v.metadata({ examples: ['Process xfce4 restarted successfully'] }),
    ),
    processName: v.pipe(
      v.string(),
      v.description('The name of the VNC process that was restarted'),
      v.metadata({ examples: ['xfce4'] }),
    ),
  }),
  v.metadata({
    examples: [{ processName: 'xfce4', message: 'Process xfce4 restarted successfully' }],
  }),
)

export type ProcessRestartResponse = v.InferOutput<typeof ProcessRestartResponseSchema>

export const ProcessLogsResponseSchema = v.pipe(
  v.object({
    processName: v.pipe(
      v.string(),
      v.description('The name of the VNC process whose logs were retrieved'),
      v.metadata({ examples: ['novnc'] }),
    ),
    logs: v.pipe(
      v.string(),
      v.description('The log output from the specified VNC process'),
      v.metadata({ examples: ['2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080'] }),
    ),
  }),
  v.metadata({
    examples: [
      {
        processName: 'novnc',
        logs: '2024-01-15 10:30:45 [INFO] NoVNC server started on port 6080',
      },
    ],
  }),
)

export type ProcessLogsResponse = v.InferOutput<typeof ProcessLogsResponseSchema>

export const ProcessErrorsResponseSchema = v.pipe(
  v.object({
    processName: v.pipe(
      v.string(),
      v.description('The name of the VNC process whose error logs were retrieved'),
      v.metadata({ examples: ['x11vnc'] }),
    ),
    errors: v.pipe(
      v.string(),
      v.description('The error log output from the specified VNC process'),
      v.metadata({ examples: ['2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901'] }),
    ),
  }),
  v.metadata({
    examples: [
      { processName: 'x11vnc', errors: '2024-01-15 10:30:45 [ERROR] Failed to bind to port 5901' },
    ],
  }),
)

export type ProcessErrorsResponse = v.InferOutput<typeof ProcessErrorsResponseSchema>

export const MousePositionSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The X coordinate of the mouse cursor position'),
      v.metadata({ examples: [100] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The Y coordinate of the mouse cursor position'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ examples: [{ x: 100, y: 200 }] }),
)

export type MousePosition = v.InferOutput<typeof MousePositionSchema>

export const MouseMoveRequestSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The target X coordinate to move the mouse cursor to'),
      v.metadata({ examples: [150] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The target Y coordinate to move the mouse cursor to'),
      v.metadata({ examples: [250] }),
    ),
  }),
  v.metadata({ examples: [{ x: 150, y: 250 }] }),
)

export type MouseMoveRequest = v.InferOutput<typeof MouseMoveRequestSchema>

export const MouseMoveResponseSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The actual X coordinate where the mouse cursor ended up'),
      v.metadata({ examples: [150] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The actual Y coordinate where the mouse cursor ended up'),
      v.metadata({ examples: [250] }),
    ),
  }),
  v.metadata({ examples: [{ x: 150, y: 250 }] }),
)

export type MouseMoveResponse = v.InferOutput<typeof MouseMoveResponseSchema>

export const MouseClickRequestSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The X coordinate where to perform the mouse click'),
      v.metadata({ examples: [100] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The Y coordinate where to perform the mouse click'),
      v.metadata({ examples: [200] }),
    ),
    button: v.optional(
      v.pipe(
        v.string(),
        v.description('The mouse button to click (left, right, middle). Defaults to left'),
        v.metadata({ examples: ['left'] }),
      ),
    ),
    double: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether to perform a double-click instead of a single click'),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ button: 'left', double: false, x: 100, y: 200 }] }),
)

export type MouseClickRequest = v.InferOutput<typeof MouseClickRequestSchema>

export const MouseClickResponseSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The actual X coordinate where the click occurred'),
      v.metadata({ examples: [100] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The actual Y coordinate where the click occurred'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ examples: [{ x: 100, y: 200 }] }),
)

export type MouseClickResponse = v.InferOutput<typeof MouseClickResponseSchema>

export const MouseDragRequestSchema = v.pipe(
  v.object({
    startX: v.pipe(
      v.number(),
      v.description('The starting X coordinate for the drag operation'),
      v.metadata({ examples: [100] }),
    ),
    startY: v.pipe(
      v.number(),
      v.description('The starting Y coordinate for the drag operation'),
      v.metadata({ examples: [200] }),
    ),
    endX: v.pipe(
      v.number(),
      v.description('The ending X coordinate for the drag operation'),
      v.metadata({ examples: [300] }),
    ),
    endY: v.pipe(
      v.number(),
      v.description('The ending Y coordinate for the drag operation'),
      v.metadata({ examples: [400] }),
    ),
    button: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The mouse button to use for dragging (left, right, middle). Defaults to left',
        ),
        v.metadata({ examples: ['left'] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ button: 'left', endY: 400, endX: 300, startY: 200, startX: 100 }] }),
)

export type MouseDragRequest = v.InferOutput<typeof MouseDragRequestSchema>

export const MouseDragResponseSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The actual X coordinate where the drag ended'),
      v.metadata({ examples: [300] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The actual Y coordinate where the drag ended'),
      v.metadata({ examples: [400] }),
    ),
  }),
  v.metadata({ examples: [{ x: 300, y: 400 }] }),
)

export type MouseDragResponse = v.InferOutput<typeof MouseDragResponseSchema>

export const MouseScrollRequestSchema = v.pipe(
  v.object({
    x: v.pipe(
      v.number(),
      v.description('The X coordinate where to perform the scroll operation'),
      v.metadata({ examples: [100] }),
    ),
    y: v.pipe(
      v.number(),
      v.description('The Y coordinate where to perform the scroll operation'),
      v.metadata({ examples: [200] }),
    ),
    direction: v.pipe(
      v.string(),
      v.description('The scroll direction (up, down)'),
      v.metadata({ examples: ['down'] }),
    ),
    amount: v.optional(
      v.pipe(
        v.number(),
        v.description('The number of scroll units to scroll. Defaults to 1'),
        v.metadata({ examples: [3] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ amount: 3, x: 100, y: 200, direction: 'down' }] }),
)

export type MouseScrollRequest = v.InferOutput<typeof MouseScrollRequestSchema>

export const MouseScrollResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Whether the mouse scroll operation was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ examples: [{ success: true }] }),
)

export type MouseScrollResponse = v.InferOutput<typeof MouseScrollResponseSchema>

export const KeyboardTypeRequestSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.string(),
      v.description('The text to type using the keyboard'),
      v.metadata({ examples: ['Hello, World!'] }),
    ),
    delay: v.optional(
      v.pipe(
        v.number(),
        v.description('Delay in milliseconds between keystrokes. Defaults to 0'),
        v.metadata({ examples: [100] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ delay: 100, text: 'Hello, World!' }] }),
)

export type KeyboardTypeRequest = v.InferOutput<typeof KeyboardTypeRequestSchema>

export const KeyboardPressRequestSchema = v.pipe(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The key to press (e.g., a, b, c, enter, space, etc.)'),
      v.metadata({ examples: ['enter'] }),
    ),
    modifiers: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Array of modifier keys to press along with the main key (ctrl, alt, shift, cmd)',
        ),
        v.metadata({ examples: [['ctrl', 'shift']] }),
      ),
    ),
  }),
  v.metadata({ examples: [{ modifiers: ['ctrl', 'shift'], key: 'enter' }] }),
)

export type KeyboardPressRequest = v.InferOutput<typeof KeyboardPressRequestSchema>

export const KeyboardHotkeyRequestSchema = v.pipe(
  v.object({
    keys: v.pipe(
      v.string(),
      v.description('The hotkey combination to press (e.g., "ctrl+c", "cmd+v", "alt+tab")'),
      v.metadata({ examples: ['ctrl+c'] }),
    ),
  }),
  v.metadata({ examples: [{ keys: 'ctrl+c' }] }),
)

export type KeyboardHotkeyRequest = v.InferOutput<typeof KeyboardHotkeyRequestSchema>

export const ScreenshotResponseSchema = v.pipe(
  v.object({
    screenshot: v.pipe(
      v.string(),
      v.description('Base64 encoded screenshot image data'),
      v.metadata({
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    ),
    cursorPosition: v.optional(
      v.pipe(
        v.object({}),
        v.description('The current cursor position when the screenshot was taken'),
        v.metadata({ examples: [{ x: 500, y: 300 }] }),
      ),
    ),
    sizeBytes: v.optional(
      v.pipe(
        v.number(),
        v.description('The size of the screenshot data in bytes'),
        v.metadata({ examples: [24576] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  }),
)

export type ScreenshotResponse = v.InferOutput<typeof ScreenshotResponseSchema>

export const RegionScreenshotResponseSchema = v.pipe(
  v.object({
    screenshot: v.pipe(
      v.string(),
      v.description('Base64 encoded screenshot image data of the specified region'),
      v.metadata({
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    ),
    cursorPosition: v.optional(
      v.pipe(
        v.object({}),
        v.description('The current cursor position when the region screenshot was taken'),
        v.metadata({ examples: [{ x: 500, y: 300 }] }),
      ),
    ),
    sizeBytes: v.optional(
      v.pipe(
        v.number(),
        v.description('The size of the screenshot data in bytes'),
        v.metadata({ examples: [24576] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        cursorPosition: { x: 500, y: 300 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 24576,
      },
    ],
  }),
)

export type RegionScreenshotResponse = v.InferOutput<typeof RegionScreenshotResponseSchema>

export const CompressedScreenshotResponseSchema = v.pipe(
  v.object({
    screenshot: v.pipe(
      v.string(),
      v.description('Base64 encoded compressed screenshot image data'),
      v.metadata({
        examples: [
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        ],
      }),
    ),
    cursorPosition: v.optional(
      v.pipe(
        v.object({}),
        v.description('The current cursor position when the compressed screenshot was taken'),
        v.metadata({ examples: [{ x: 250, y: 150 }] }),
      ),
    ),
    sizeBytes: v.optional(
      v.pipe(
        v.number(),
        v.description('The size of the compressed screenshot data in bytes'),
        v.metadata({ examples: [12288] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        cursorPosition: { x: 250, y: 150 },
        screenshot:
          'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        sizeBytes: 12288,
      },
    ],
  }),
)

export type CompressedScreenshotResponse = v.InferOutput<typeof CompressedScreenshotResponseSchema>

export const DisplayInfoResponseSchema = v.pipe(
  v.object({
    displays: v.pipe(
      v.array(v.object({})),
      v.description('Array of display information for all connected displays'),
      v.metadata({
        examples: [[{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }]],
      }),
    ),
  }),
  v.metadata({
    examples: [{ displays: [{ id: 0, x: 0, y: 0, width: 1920, height: 1080, is_active: true }] }],
  }),
)

export type DisplayInfoResponse = v.InferOutput<typeof DisplayInfoResponseSchema>

export const WindowsResponseSchema = v.pipe(
  v.object({
    windows: v.pipe(
      v.array(v.object({})),
      v.description('Array of window information for all visible windows'),
      v.metadata({ examples: [[{ id: 12345, title: 'Terminal' }]] }),
    ),
    count: v.pipe(
      v.number(),
      v.description('The total number of windows found'),
      v.metadata({ examples: [5] }),
    ),
  }),
  v.metadata({ examples: [{ count: 5, windows: [{ id: 12345, title: 'Terminal' }] }] }),
)

export type WindowsResponse = v.InferOutput<typeof WindowsResponseSchema>

export const CreateSnapshotSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the snapshot'),
      v.metadata({ examples: ['ubuntu-4vcpu-8ram-100gb'] }),
    ),
    imageName: v.optional(
      v.pipe(
        v.string(),
        v.description('The image name of the snapshot'),
        v.metadata({ examples: ['ubuntu:22.04'] }),
      ),
    ),
    entrypoint: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The entrypoint command for the snapshot'),
        v.metadata({ examples: ['sleep infinity'] }),
      ),
    ),
    cpu: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('CPU cores allocated to the resulting sandbox'),
        v.metadata({ examples: [1] }),
      ),
    ),
    gpu: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('GPU units allocated to the resulting sandbox'),
        v.metadata({ examples: [0] }),
      ),
    ),
    gpuType: v.optional(
      v.pipe(
        v.array(GpuTypeSchema),
        v.description('Preferred GPU type for the resulting sandbox.'),
        v.metadata({ examples: [['H100']] }),
      ),
    ),
    memory: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Memory allocated to the resulting sandbox in GB'),
        v.metadata({ examples: [1] }),
      ),
    ),
    disk: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Disk space allocated to the sandbox in GB'),
        v.metadata({ examples: [3] }),
      ),
    ),
    buildInfo: v.optional(
      v.pipe(CreateBuildInfoSchema, v.description('Build information for the snapshot')),
    ),
    regionId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ID of the region where the snapshot will be available. Defaults to organization default region if not specified.',
        ),
      ),
    ),
    sandboxClass: v.optional(
      v.pipe(
        SandboxClassSchema,
        v.description(
          'Target sandbox class. Determines which runners can host sandboxes created from this snapshot.',
        ),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type CreateSnapshot = v.InferOutput<typeof CreateSnapshotSchema>

export const SnapshotStateSchema = v.picklist([
  'building',
  'pending',
  'pulling',
  'active',
  'inactive',
  'error',
  'build_failed',
  'removing',
])

export type SnapshotState = v.InferOutput<typeof SnapshotStateSchema>

export const SnapshotDtoSchema = v.pipe(
  v.object({
    id: v.string(),
    organizationId: v.optional(v.string()),
    general: v.boolean(),
    name: v.string(),
    imageName: v.optional(v.string()),
    state: SnapshotStateSchema,
    size: v.nullable(v.number()),
    entrypoint: v.nullable(v.array(v.string())),
    cpu: v.number(),
    gpu: v.number(),
    gpuType: v.optional(
      v.pipe(
        GpuTypeSchema,
        v.description('The GPU type assigned to the snapshot'),
        v.metadata({ examples: ['H100'] }),
      ),
    ),
    mem: v.number(),
    disk: v.number(),
    errorReason: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastUsedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    buildInfo: v.optional(
      v.pipe(BuildInfoSchema, v.description('Build information for the snapshot')),
    ),
    regionIds: v.optional(
      v.pipe(v.array(v.string()), v.description('IDs of regions where the snapshot is available')),
    ),
    initialRunnerId: v.optional(
      v.pipe(
        v.string(),
        v.description('The initial runner ID of the snapshot'),
        v.metadata({ examples: ['runner123'] }),
      ),
    ),
    ref: v.optional(
      v.pipe(
        v.string(),
        v.description('The snapshot reference'),
        v.metadata({ examples: ['daytonaio/sandbox:latest'] }),
      ),
    ),
    sandboxClass: v.optional(
      v.pipe(
        v.picklist(['linux-vm', 'container', 'android', 'windows']),
        v.description('The sandbox class of the snapshot'),
        v.metadata({ examples: ['linux-vm'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type SnapshotDto = v.InferOutput<typeof SnapshotDtoSchema>

export const PaginatedSnapshotsSchema = v.pipe(
  v.object({
    items: v.array(SnapshotDtoSchema),
    total: v.number(),
    page: v.number(),
    totalPages: v.number(),
  }),
  v.metadata({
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
  }),
)

export type PaginatedSnapshots = v.InferOutput<typeof PaginatedSnapshotsSchema>

export const VolumeStateSchema = v.pipe(
  v.picklist([
    'creating',
    'ready',
    'pending_create',
    'pending_delete',
    'deleting',
    'deleted',
    'error',
  ]),
  v.description('Volume state'),
)

export type VolumeState = v.InferOutput<typeof VolumeStateSchema>

export const VolumeDtoSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Volume ID'), v.metadata({ examples: ['vol-12345678'] })),
    name: v.pipe(v.string(), v.description('Volume name'), v.metadata({ examples: ['my-volume'] })),
    organizationId: v.pipe(
      v.string(),
      v.description('Organization ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    state: v.pipe(
      VolumeStateSchema,
      v.description('Volume state'),
      v.metadata({ examples: ['ready'] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('Last update timestamp'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
    lastUsedAt: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Last used timestamp'),
        v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
      ),
    ),
    errorReason: v.pipe(
      v.nullable(v.string()),
      v.description('The error reason of the volume'),
      v.metadata({ examples: ['Error processing volume'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type VolumeDto = v.InferOutput<typeof VolumeDtoSchema>

export const CreateVolumeSchema = v.pipe(
  v.object({ name: v.string() }),
  v.metadata({ examples: [{ name: 'name' }] }),
)

export type CreateVolume = v.InferOutput<typeof CreateVolumeSchema>

export const JobStatusSchema = v.picklist(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'])

export type JobStatus = v.InferOutput<typeof JobStatusSchema>

export const JobTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The type of the job'),
)

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const JobSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the job'),
      v.metadata({ examples: ['job123'] }),
    ),
    type: v.pipe(
      JobTypeSchema,
      v.description('The type of the job'),
      v.metadata({ examples: ['CREATE_SANDBOX'] }),
    ),
    status: v.pipe(
      JobStatusSchema,
      v.description('The status of the job'),
      v.metadata({ examples: ['PENDING'] }),
    ),
    resourceType: v.pipe(
      v.picklist(['SANDBOX', 'SNAPSHOT', 'BACKUP']),
      v.description('The type of resource this job operates on'),
      v.metadata({ examples: ['SANDBOX'] }),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description('The ID of the resource this job operates on (sandboxId, snapshotRef, etc.)'),
      v.metadata({ examples: ['sandbox123'] }),
    ),
    payload: v.optional(
      v.pipe(
        v.string(),
        v.description('Job-specific JSON-encoded payload data (operational metadata)'),
      ),
    ),
    traceContext: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'OpenTelemetry trace context for distributed tracing (W3C Trace Context format)',
        ),
        v.metadata({
          examples: [{ traceparent: '00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' }],
        }),
      ),
    ),
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('Error message if the job failed'),
        v.metadata({ examples: ['Failed to create sandbox'] }),
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('The creation timestamp of the job'),
      v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.string(),
        v.description('The last update timestamp of the job'),
        v.metadata({ examples: ['2024-10-01T12:00:00Z'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type Job = v.InferOutput<typeof JobSchema>

export const PaginatedJobsSchema = v.pipe(
  v.object({
    items: v.array(JobSchema),
    total: v.number(),
    page: v.number(),
    totalPages: v.number(),
  }),
  v.metadata({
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
  }),
)

export type PaginatedJobs = v.InferOutput<typeof PaginatedJobsSchema>

export const PollJobsResponseSchema = v.pipe(
  v.object({ jobs: v.pipe(v.array(JobSchema), v.description('List of jobs')) }),
  v.metadata({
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
  }),
)

export type PollJobsResponse = v.InferOutput<typeof PollJobsResponseSchema>

export const UpdateJobStatusSchema = v.pipe(
  v.object({
    status: v.pipe(
      JobStatusSchema,
      v.description('The new status of the job'),
      v.metadata({ examples: ['IN_PROGRESS'] }),
    ),
    errorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description('Error message if the job failed'),
        v.metadata({ examples: ['Failed to create sandbox'] }),
      ),
    ),
    resultMetadata: v.optional(v.pipe(v.string(), v.description('Result metadata for the job'))),
  }),
  v.metadata({
    examples: [
      {
        resultMetadata: 'resultMetadata',
        errorMessage: 'Failed to create sandbox',
        status: 'IN_PROGRESS',
      },
    ],
  }),
)

export type UpdateJobStatus = v.InferOutput<typeof UpdateJobStatusSchema>

export const CreateDockerRegistrySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Registry name')),
    url: v.pipe(v.string(), v.description('Registry URL')),
    username: v.pipe(v.string(), v.description('Registry username')),
    password: v.pipe(v.string(), v.description('Registry password')),
    project: v.optional(v.pipe(v.string(), v.description('Registry project'))),
  }),
  v.metadata({
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  }),
)

export type CreateDockerRegistry = v.InferOutput<typeof CreateDockerRegistrySchema>

export const DockerRegistrySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Registry ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Registry name'),
      v.metadata({ examples: ['My Docker Hub'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('Registry URL'),
      v.metadata({ examples: ['https://registry.hub.docker.com'] }),
    ),
    username: v.pipe(
      v.string(),
      v.description('Registry username'),
      v.metadata({ examples: ['username'] }),
    ),
    project: v.pipe(
      v.string(),
      v.description('Registry project'),
      v.metadata({ examples: ['my-project'] }),
    ),
    registryType: v.pipe(
      v.picklist(['internal', 'organization', 'transient', 'backup']),
      v.description('Registry type'),
      v.metadata({ examples: ['internal'] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Creation timestamp'),
      v.metadata({ examples: ['2024-01-31T12:00:00Z'] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last update timestamp'),
      v.metadata({ examples: ['2024-01-31T12:00:00Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type DockerRegistry = v.InferOutput<typeof DockerRegistrySchema>

export const RegistryPushAccessDtoSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.string(),
      v.description('Temporary username for registry authentication'),
      v.metadata({ examples: ['temp-user-123'] }),
    ),
    secret: v.pipe(
      v.string(),
      v.description('Temporary secret for registry authentication'),
      v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIs...'] }),
    ),
    registryUrl: v.pipe(
      v.string(),
      v.description('Registry URL'),
      v.metadata({ examples: ['registry.example.com'] }),
    ),
    registryId: v.pipe(
      v.string(),
      v.description('Registry ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    project: v.pipe(
      v.string(),
      v.description('Registry project ID'),
      v.metadata({ examples: ['library'] }),
    ),
    expiresAt: v.pipe(
      v.string(),
      v.description('Token expiration time in ISO format'),
      v.metadata({ examples: ['2023-12-31T23:59:59Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type RegistryPushAccessDto = v.InferOutput<typeof RegistryPushAccessDtoSchema>

export const UpdateDockerRegistrySchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Registry name')),
    url: v.pipe(v.string(), v.description('Registry URL')),
    username: v.pipe(v.string(), v.description('Registry username')),
    password: v.optional(v.pipe(v.string(), v.description('Registry password'))),
    project: v.optional(v.pipe(v.string(), v.description('Registry project'))),
  }),
  v.metadata({
    examples: [
      { password: 'password', name: 'name', project: 'project', url: 'url', username: 'username' },
    ],
  }),
)

export type UpdateDockerRegistry = v.InferOutput<typeof UpdateDockerRegistrySchema>

export const AdminCreateRunnerSchema = v.pipe(
  v.object({
    regionId: v.string(),
    name: v.string(),
    tags: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tags to associate with the runner'),
        v.metadata({ examples: [['gpu', 'us-east']] }),
      ),
    ),
    apiKey: v.string(),
    apiVersion: v.pipe(
      v.pipe(v.string(), v.regex(/^(0|2)$/)),
      v.description('The api version of the runner to create'),
      v.metadata({ examples: ['2'] }),
    ),
    domain: v.optional(
      v.pipe(
        v.string(),
        v.description('The domain of the runner'),
        v.metadata({ examples: ['runner1.example.com'] }),
      ),
    ),
    apiUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The API URL of the runner'),
        v.metadata({ examples: ['https://api.runner1.example.com'] }),
      ),
    ),
    proxyUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The proxy URL of the runner'),
        v.metadata({ examples: ['https://proxy.runner1.example.com'] }),
      ),
    ),
    cpu: v.optional(
      v.pipe(
        v.number(),
        v.description('The CPU capacity of the runner'),
        v.metadata({ examples: [8] }),
      ),
    ),
    memoryGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('The memory capacity of the runner in GiB'),
        v.metadata({ examples: [16] }),
      ),
    ),
    diskGiB: v.optional(
      v.pipe(
        v.number(),
        v.description('The disk capacity of the runner in GiB'),
        v.metadata({ examples: [100] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type AdminCreateRunner = v.InferOutput<typeof AdminCreateRunnerSchema>

export const CreateOrganizationQuotaSchema = v.pipe(
  v.partial(
    v.object({
      totalCpuQuota: v.number(),
      totalMemoryQuota: v.number(),
      totalDiskQuota: v.number(),
      maxCpuPerSandbox: v.number(),
      maxMemoryPerSandbox: v.number(),
      maxDiskPerSandbox: v.number(),
      snapshotQuota: v.number(),
      maxSnapshotSize: v.number(),
      volumeQuota: v.number(),
    }),
  ),
  v.metadata({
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
  }),
)

export type CreateOrganizationQuota = v.InferOutput<typeof CreateOrganizationQuotaSchema>

export const CreateUserSchema = v.pipe(
  v.object({
    id: v.string(),
    name: v.string(),
    email: v.optional(v.string()),
    personalOrganizationQuota: v.optional(CreateOrganizationQuotaSchema),
    personalOrganizationDefaultRegionId: v.optional(v.string()),
    role: v.optional(v.picklist(['admin', 'user'])),
    emailVerified: v.optional(v.boolean()),
  }),
  v.metadata({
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
  }),
)

export type CreateUser = v.InferOutput<typeof CreateUserSchema>

export const WebhookEventSchema = v.pipe(
  v.picklist([
    'sandbox.created',
    'sandbox.state.updated',
    'snapshot.created',
    'snapshot.state.updated',
    'snapshot.removed',
    'volume.created',
    'volume.state.updated',
  ]),
  v.description('The type of event being sent'),
)

export type WebhookEvent = v.InferOutput<typeof WebhookEventSchema>

export const SendWebhookDtoSchema = v.pipe(
  v.object({
    eventType: v.pipe(
      WebhookEventSchema,
      v.description('The type of event being sent'),
      v.metadata({ examples: ['sandbox.created'] }),
    ),
    payload: v.pipe(
      v.object({}),
      v.description('The payload data to send'),
      v.metadata({ examples: [{ id: 'sandbox-123', name: 'My Sandbox' }] }),
    ),
    eventId: v.optional(
      v.pipe(
        v.string(),
        v.description('Optional event ID for idempotency'),
        v.metadata({ examples: ['evt_1234567890abcdef'] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        eventId: 'evt_1234567890abcdef',
        payload: { id: 'sandbox-123', name: 'My Sandbox' },
        eventType: 'sandbox.created',
      },
    ],
  }),
)

export type SendWebhookDto = v.InferOutput<typeof SendWebhookDtoSchema>

export const SetSnapshotGeneralStatusDtoSchema = v.pipe(
  v.object({
    general: v.pipe(
      v.boolean(),
      v.description('Whether the snapshot is general'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.metadata({ examples: [{ general: true }] }),
)

export type SetSnapshotGeneralStatusDto = v.InferOutput<typeof SetSnapshotGeneralStatusDtoSchema>

export const AuditLogSchema = v.pipe(
  v.object({
    id: v.string(),
    actorId: v.string(),
    actorEmail: v.string(),
    actorApiKeyPrefix: v.optional(v.string()),
    actorApiKeySuffix: v.optional(v.string()),
    organizationId: v.optional(v.string()),
    action: v.string(),
    targetType: v.optional(v.string()),
    targetId: v.optional(v.string()),
    statusCode: v.optional(v.number()),
    errorMessage: v.optional(v.string()),
    ipAddress: v.optional(v.string()),
    userAgent: v.optional(v.string()),
    source: v.optional(v.string()),
    metadata: v.optional(v.any()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const PaginatedAuditLogsSchema = v.pipe(
  v.object({
    items: v.array(AuditLogSchema),
    total: v.number(),
    page: v.number(),
    totalPages: v.number(),
    nextToken: v.optional(
      v.pipe(v.string(), v.description('Token for next page in cursor-based pagination')),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaginatedAuditLogs = v.InferOutput<typeof PaginatedAuditLogsSchema>

export const CreateOrganizationRegionQuotaSchema = v.pipe(
  v.object({
    sandboxClass: SandboxClassSchema,
    totalCpuQuota: v.number(),
    totalMemoryQuota: v.number(),
    totalDiskQuota: v.number(),
    totalGpuQuota: v.number(),
    allowedGpuTypes: v.optional(v.nullable(v.array(GpuTypeSchema))),
    maxCpuPerSandbox: v.optional(v.nullable(v.number())),
    maxMemoryPerSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerNonEphemeralSandbox: v.optional(v.nullable(v.number())),
    maxCpuPerGpuSandbox: v.optional(v.nullable(v.number())),
    maxMemoryPerGpuSandbox: v.optional(v.nullable(v.number())),
    maxDiskPerGpuSandbox: v.optional(v.nullable(v.number())),
  }),
  v.metadata({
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
  }),
)

export type CreateOrganizationRegionQuota = v.InferOutput<
  typeof CreateOrganizationRegionQuotaSchema
>

export const WebhookAppPortalAccessSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description('The authentication token for the Svix consumer app portal'),
      v.metadata({ examples: ['appsk_...'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL to the webhook app portal'),
      v.metadata({ examples: ['https://app.svix.com/app_1234567890'] }),
    ),
  }),
  v.metadata({ examples: [{ url: 'https://app.svix.com/app_1234567890', token: 'appsk_...' }] }),
)

export type WebhookAppPortalAccess = v.InferOutput<typeof WebhookAppPortalAccessSchema>

export const WebhookInitializationStatusSchema = v.pipe(
  v.object({
    organizationId: v.pipe(
      v.string(),
      v.description('Organization ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    svixApplicationId: v.pipe(
      v.nullable(v.string()),
      v.description('The ID of the Svix application'),
      v.metadata({ examples: ['app_1234567890'] }),
    ),
    lastError: v.pipe(
      v.nullable(v.string()),
      v.description('The error reason for the last initialization attempt'),
      v.metadata({ examples: ['Failed to create Svix application'] }),
    ),
    retryCount: v.pipe(
      v.number(),
      v.description('The number of times the initialization has been attempted'),
      v.metadata({ examples: [3] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('When the webhook initialization was created'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.description('When the webhook initialization was last updated'),
      v.metadata({ examples: ['2023-01-01T00:00:00.000Z'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type WebhookInitializationStatus = v.InferOutput<typeof WebhookInitializationStatusSchema>

export const StorageAccessDtoSchema = v.pipe(
  v.object({
    accessKey: v.pipe(
      v.string(),
      v.description('Access key for storage authentication'),
      v.metadata({ examples: ['temp-user-123'] }),
    ),
    secret: v.pipe(
      v.string(),
      v.description('Secret key for storage authentication'),
      v.metadata({ examples: ['abchbGciOiJIUzI1NiIs...'] }),
    ),
    sessionToken: v.pipe(
      v.string(),
      v.description('Session token for storage authentication'),
      v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIs...'] }),
    ),
    storageUrl: v.pipe(
      v.string(),
      v.description('Storage URL'),
      v.metadata({ examples: ['storage.example.com'] }),
    ),
    organizationId: v.pipe(
      v.string(),
      v.description('Organization ID'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    bucket: v.pipe(
      v.string(),
      v.description('S3 bucket name'),
      v.metadata({ examples: ['daytona'] }),
    ),
  }),
  v.metadata({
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
  }),
)

export type StorageAccessDto = v.InferOutput<typeof StorageAccessDtoSchema>

export const LogEntrySchema = v.pipe(
  v.object({
    timestamp: v.pipe(v.string(), v.description('Timestamp of the log entry')),
    body: v.pipe(v.string(), v.description('Log message body')),
    severityText: v.pipe(
      v.string(),
      v.description('Severity level text (e.g., INFO, WARN, ERROR)'),
    ),
    severityNumber: v.optional(v.pipe(v.number(), v.description('Severity level number'))),
    serviceName: v.pipe(v.string(), v.description('Service name that generated the log')),
    resourceAttributes: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Resource attributes from OTEL'),
    ),
    logAttributes: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Log-specific attributes'),
    ),
    traceId: v.optional(v.pipe(v.string(), v.description('Associated trace ID if available'))),
    spanId: v.optional(v.pipe(v.string(), v.description('Associated span ID if available'))),
  }),
  v.metadata({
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
  }),
)

export type LogEntry = v.InferOutput<typeof LogEntrySchema>

export const PaginatedLogsSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(LogEntrySchema), v.description('List of log entries')),
    total: v.pipe(v.number(), v.description('Total number of log entries matching the query')),
    page: v.pipe(v.number(), v.description('Current page number')),
    totalPages: v.pipe(v.number(), v.description('Total number of pages')),
  }),
  v.metadata({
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
  }),
)

export type PaginatedLogs = v.InferOutput<typeof PaginatedLogsSchema>

export const TraceSummarySchema = v.pipe(
  v.object({
    traceId: v.pipe(v.string(), v.description('Unique trace identifier')),
    rootSpanName: v.pipe(v.string(), v.description('Name of the root span')),
    startTime: v.pipe(v.string(), v.description('Trace start time')),
    endTime: v.pipe(v.string(), v.description('Trace end time')),
    durationMs: v.pipe(v.number(), v.description('Total duration in milliseconds')),
    spanCount: v.pipe(v.number(), v.description('Number of spans in this trace')),
    statusCode: v.optional(v.pipe(v.string(), v.description('Status code of the trace'))),
  }),
  v.metadata({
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
  }),
)

export type TraceSummary = v.InferOutput<typeof TraceSummarySchema>

export const PaginatedTracesSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(TraceSummarySchema), v.description('List of trace summaries')),
    total: v.pipe(v.number(), v.description('Total number of traces matching the query')),
    page: v.pipe(v.number(), v.description('Current page number')),
    totalPages: v.pipe(v.number(), v.description('Total number of pages')),
  }),
  v.metadata({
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
  }),
)

export type PaginatedTraces = v.InferOutput<typeof PaginatedTracesSchema>

export const TraceSpanSchema = v.pipe(
  v.object({
    traceId: v.pipe(v.string(), v.description('Trace identifier')),
    spanId: v.pipe(v.string(), v.description('Span identifier')),
    parentSpanId: v.optional(v.pipe(v.string(), v.description('Parent span identifier'))),
    spanName: v.pipe(v.string(), v.description('Span name')),
    timestamp: v.pipe(v.string(), v.description('Span start timestamp')),
    durationNs: v.pipe(v.number(), v.description('Span duration in nanoseconds')),
    spanAttributes: v.pipe(v.record(v.string(), v.string()), v.description('Span attributes')),
    statusCode: v.optional(v.pipe(v.string(), v.description('Status code of the span'))),
    statusMessage: v.optional(v.pipe(v.string(), v.description('Status message'))),
  }),
  v.metadata({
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
  }),
)

export type TraceSpan = v.InferOutput<typeof TraceSpanSchema>

export const MetricDataPointSchema = v.pipe(
  v.object({
    timestamp: v.pipe(v.string(), v.description('Timestamp of the data point')),
    value: v.pipe(v.number(), v.description('Value at this timestamp')),
  }),
  v.metadata({ examples: [{ value: 0.8008281904610115, timestamp: 'timestamp' }] }),
)

export type MetricDataPoint = v.InferOutput<typeof MetricDataPointSchema>

export const MetricSeriesSchema = v.pipe(
  v.object({
    metricName: v.pipe(v.string(), v.description('Name of the metric')),
    dataPoints: v.pipe(
      v.array(MetricDataPointSchema),
      v.description('Data points for this metric'),
    ),
  }),
  v.metadata({
    examples: [
      {
        metricName: 'metricName',
        dataPoints: [
          { value: 0.8008281904610115, timestamp: 'timestamp' },
          { value: 0.8008281904610115, timestamp: 'timestamp' },
        ],
      },
    ],
  }),
)

export type MetricSeries = v.InferOutput<typeof MetricSeriesSchema>

export const MetricsResponseSchema = v.pipe(
  v.object({ series: v.pipe(v.array(MetricSeriesSchema), v.description('List of metric series')) }),
  v.metadata({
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
  }),
)

export type MetricsResponse = v.InferOutput<typeof MetricsResponseSchema>

export const UploadFileDeprecatedRequestSchema = v.partial(v.object({ file: v.file() }))

export type UploadFileDeprecatedRequest = v.InferOutput<typeof UploadFileDeprecatedRequestSchema>

export const AdminGetWebhookStatus200ResponseSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.metadata({ examples: [{ enabled: true }] }),
)

export type AdminGetWebhookStatus200Response = v.InferOutput<
  typeof AdminGetWebhookStatus200ResponseSchema
>

export const HealthControllerCheck200ResponseInfoValueSchema = v.looseObject({ status: v.string() })

export type HealthControllerCheck200ResponseInfoValue = v.InferOutput<
  typeof HealthControllerCheck200ResponseInfoValueSchema
>

export const HealthControllerCheck200ResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
      info: v.pipe(
        v.nullable(v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema)),
        v.metadata({ examples: [{ database: { status: 'up' } }] }),
      ),
      error: v.pipe(
        v.nullable(v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema)),
        v.metadata({ examples: [{}] }),
      ),
      details: v.pipe(
        v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema),
        v.metadata({ examples: [{ database: { status: 'up' } }] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        details: { database: { status: 'up' } },
        error: {},
        status: 'ok',
        info: { database: { status: 'up' } },
      },
    ],
  }),
)

export type HealthControllerCheck200Response = v.InferOutput<
  typeof HealthControllerCheck200ResponseSchema
>

export const HealthControllerCheck503ResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(v.string(), v.metadata({ examples: ['error'] })),
      info: v.pipe(
        v.nullable(v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema)),
        v.metadata({ examples: [{ database: { status: 'up' } }] }),
      ),
      error: v.pipe(
        v.nullable(v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema)),
        v.metadata({ examples: [{ redis: { status: 'down', message: 'Could not connect' } }] }),
      ),
      details: v.pipe(
        v.record(v.string(), HealthControllerCheck200ResponseInfoValueSchema),
        v.metadata({
          examples: [
            { database: { status: 'up' }, redis: { status: 'down', message: 'Could not connect' } },
          ],
        }),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type HealthControllerCheck503Response = v.InferOutput<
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
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(ApiKeyListSchema),
})

export const postApiKeysHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateApiKeySchema,
  response: ApiKeyResponseSchema,
})

export const getApiKeysCurrentHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ApiKeyListSchema,
})

export const getApiKeysNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ApiKeyListSchema,
})

export const deleteApiKeysNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const deleteApiKeysUserIdNameHandler = defineHandler({
  param: v.object({ userId: v.string(), name: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getOrganizationsInvitationsHandler = defineHandler({
  response: v.array(OrganizationInvitationSchema),
})

export const getOrganizationsInvitationsCountHandler = defineHandler({ response: v.number() })

export const postOrganizationsInvitationsInvitationIdAcceptHandler = defineHandler({
  param: v.object({ invitationId: v.string() }),
  response: OrganizationInvitationSchema,
})

export const postOrganizationsInvitationsInvitationIdDeclineHandler = defineHandler({
  param: v.object({ invitationId: v.string() }),
})

export const getOrganizationsHandler = defineHandler({ response: v.array(OrganizationSchema) })

export const postOrganizationsHandler = defineHandler({
  json: CreateOrganizationSchema,
  response: OrganizationSchema,
})

export const patchOrganizationsOrganizationIdDefaultRegionHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: UpdateOrganizationDefaultRegionSchema,
})

export const getOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationSchema,
})

export const deleteOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const getOrganizationsOrganizationIdUsageHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OrganizationUsageOverviewSchema,
})

export const patchOrganizationsOrganizationIdQuotaHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: UpdateOrganizationQuotaSchema,
})

export const patchOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), regionId: v.string() }),
  json: UpdateOrganizationRegionQuotaSchema,
})

export const postOrganizationsOrganizationIdLeaveHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const postOrganizationsOrganizationIdSuspendHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OrganizationSuspensionSchema,
})

export const postOrganizationsOrganizationIdUnsuspendHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const getOrganizationsOtelConfigBySandboxAuthTokenAuthTokenHandler = defineHandler({
  param: v.object({ authToken: v.string() }),
  response: OtelConfigSchema,
})

export const getOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: OtelConfigSchema,
})

export const putOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: OtelConfigSchema,
})

export const deleteOrganizationsOrganizationIdOtelConfigHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const postOrganizationsOrganizationIdSandboxDefaultLimitedNetworkEgressHandler =
  defineHandler({
    param: v.object({ organizationId: v.string() }),
    json: OrganizationSandboxDefaultLimitedNetworkEgressSchema,
  })

export const putOrganizationsOrganizationIdExperimentalConfigHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: v.pipe(
    v.any(),
    v.metadata({
      examples: [
        { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
      ],
    }),
  ),
})

export const getOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(OrganizationRoleSchema),
})

export const postOrganizationsOrganizationIdRolesHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: CreateOrganizationRoleSchema,
  response: OrganizationRoleSchema,
})

export const putOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), roleId: v.string() }),
  json: UpdateOrganizationRoleSchema,
  response: OrganizationRoleSchema,
})

export const deleteOrganizationsOrganizationIdRolesRoleIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), roleId: v.string() }),
})

export const getOrganizationsOrganizationIdUsersHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(OrganizationUserSchema),
})

export const postOrganizationsOrganizationIdUsersUserIdAccessHandler = defineHandler({
  param: v.object({ organizationId: v.string(), userId: v.string() }),
  json: UpdateOrganizationMemberAccessSchema,
  response: OrganizationUserSchema,
})

export const deleteOrganizationsOrganizationIdUsersUserIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), userId: v.string() }),
})

export const getOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  response: v.array(OrganizationInvitationSchema),
})

export const postOrganizationsOrganizationIdInvitationsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: CreateOrganizationInvitationSchema,
  response: OrganizationInvitationSchema,
})

export const putOrganizationsOrganizationIdInvitationsInvitationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), invitationId: v.string() }),
  json: UpdateOrganizationInvitationSchema,
  response: OrganizationInvitationSchema,
})

export const postOrganizationsOrganizationIdInvitationsInvitationIdCancelHandler = defineHandler({
  param: v.object({ organizationId: v.string(), invitationId: v.string() }),
})

export const getRegionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(RegionSchema),
})

export const postRegionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateRegionSchema,
  response: CreateRegionResponseSchema,
})

export const getRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegionSchema,
})

export const deleteRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const patchRegionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: UpdateRegionSchema,
})

export const postRegionsIdRegenerateProxyApiKeyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegenerateApiKeyResponseSchema,
})

export const postRegionsIdRegenerateSshGatewayApiKeyHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegenerateApiKeyResponseSchema,
})

export const postRegionsIdRegenerateSnapshotManagerCredentialsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SnapshotManagerCredentialsSchema,
})

export const getUsersMeHandler = defineHandler({ response: UserSchema })

export const getUsersAccountProvidersHandler = defineHandler({
  response: v.array(AccountProviderSchema),
})

export const postUsersLinkedAccountsHandler = defineHandler({ json: CreateLinkedAccountSchema })

export const deleteUsersLinkedAccountsProviderProviderUserIdHandler = defineHandler({
  param: v.object({ provider: v.string(), providerUserId: v.string() }),
})

export const postUsersMfaSmsEnrollHandler = defineHandler({ response: v.string() })

export const getSharedRegionsHandler = defineHandler({ response: v.array(RegionSchema) })

export const getSandboxHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    labels: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] })),
    ),
    includeErroredDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    states: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SandboxStateSchema),
      ),
    ),
    snapshots: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    regionIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sandboxClasses: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SandboxClassSchema),
      ),
    ),
    minCpu: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxCpu: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    minMemoryGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxMemoryGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    minDiskGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxDiskGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    isPublic: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    isRecoverable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    createdAtAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
      ),
    ),
    createdAtBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
      ),
    ),
    lastEventAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
      ),
    ),
    lastEventBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
      ),
    ),
    sort: v.optional(SandboxListSortFieldSchema),
    order: v.optional(SandboxListSortDirectionSchema),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ListSandboxesResponseSchema,
})

export const postSandboxHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxPaginatedHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
    labels: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['{"label1": "value1", "label2": "value2"}'] })),
    ),
    includeErroredDeleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    states: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    snapshots: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    regions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    minCpu: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxCpu: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    minMemoryGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxMemoryGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    minDiskGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    maxDiskGiB: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
      ),
    ),
    lastEventAfter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
      ),
    ),
    lastEventBefore: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2024-12-31T23:59:59Z'] }),
      ),
    ),
    sort: v.optional(
      v.picklist([
        'id',
        'name',
        'state',
        'snapshot',
        'region',
        'updatedAt',
        'createdAt',
        'lastActivityAt',
      ]),
      'createdAt',
    ),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PaginatedSandboxesDeprecatedSchema,
})

export const getSandboxForRunnerHandler = defineHandler({
  query: v.partial(
    v.object({
      states: v.string(),
      skipReconcilingSandboxes: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(SandboxSchema),
})

export const getSandboxSandboxIdOrNameHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      verbose: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const deleteSandboxSandboxIdOrNameHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameRecoverHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      skipStart: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameStartHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameStopHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNamePauseHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameResizeHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: ResizeSandboxSchema,
  response: SandboxSchema,
})

export const putSandboxSandboxIdOrNameLabelsHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: SandboxLabelsSchema,
  response: SandboxLabelsSchema,
})

export const putSandboxSandboxIdStateHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: UpdateSandboxStateDtoSchema,
})

export const postSandboxSandboxIdOrNameBackupHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameSnapshotHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateSandboxSnapshotSchema,
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameForkHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: ForkSandboxSchema,
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNameForksHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      includeDestroyed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(SandboxSchema),
})

export const getSandboxSandboxIdOrNameParentHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNameAncestorsHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(SandboxSchema),
})

export const postSandboxSandboxIdOrNamePublicIsPublicHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    isPublic: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdLastActivityHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const postSandboxSandboxIdOrNameAutostopIntervalHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    interval: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameAutoarchiveIntervalHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    interval: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameAutodeleteIntervalHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    interval: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameNetworkSettingsHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: UpdateSandboxNetworkSettingsSchema,
  response: SandboxSchema,
})

export const postSandboxSandboxIdOrNameArchiveHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const getSandboxSandboxIdOrNamePortsPortPreviewUrlHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PortPreviewUrlSchema,
})

export const getSandboxSandboxIdOrNamePortsPortSignedPreviewUrlHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      expiresInSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SignedPortPreviewUrlSchema,
})

export const postSandboxSandboxIdOrNamePortsPortSignedPreviewUrlTokenExpireHandler = defineHandler({
  param: v.object({
    sandboxIdOrName: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    token: v.string(),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getSandboxSandboxIdOrNameBuildLogsHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      follow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getSandboxSandboxIdOrNameBuildLogsUrlHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: UrlSchema,
})

export const postSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(
    v.object({
      expiresInMinutes: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SshAccessDtoSchema,
})

export const deleteSandboxSandboxIdOrNameSshAccessHandler = defineHandler({
  param: v.object({ sandboxIdOrName: v.string() }),
  query: v.partial(v.object({ token: v.string() })),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SandboxSchema,
})

export const getSandboxSshAccessValidateHandler = defineHandler({
  query: v.object({ token: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SshAccessValidationDtoSchema,
})

export const getSandboxSandboxIdToolboxProxyUrlHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ToolboxProxyUrlSchema,
})

export const getSandboxSandboxIdOrganizationHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: OrganizationSchema,
})

export const getSandboxSandboxIdRegionQuotaHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegionQuotaSchema,
})

export const getSandboxSandboxIdTelemetryLogsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    severities: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    search: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PaginatedLogsSchema,
})

export const getSandboxSandboxIdTelemetryTracesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PaginatedTracesSchema,
})

export const getSandboxSandboxIdTelemetryTracesTraceIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), traceId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(TraceSpanSchema),
})

export const getSandboxSandboxIdTelemetryMetricsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    from: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    to: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    metricNames: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: MetricsResponseSchema,
})

export const getRunnersHandler = defineHandler({
  query: v.partial(v.object({ regionId: v.string() })),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(RunnerSchema),
})

export const postRunnersHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateRunnerSchema,
  response: CreateRunnerResponseSchema,
})

export const getRunnersMeHandler = defineHandler({ response: RunnerFullSchema })

export const getRunnersBySandboxSandboxIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  response: RunnerFullSchema,
})

export const getRunnersBySnapshotRefHandler = defineHandler({
  query: v.object({ ref: v.string() }),
  response: v.array(RunnerSnapshotDtoSchema),
})

export const getRunnersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RunnerSchema,
})

export const deleteRunnersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getRunnersIdFullHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RunnerFullSchema,
})

export const patchRunnersIdSchedulingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RunnerSchema,
})

export const patchRunnersIdDrainingHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RunnerSchema,
})

export const postRunnersHealthcheckHandler = defineHandler({ json: RunnerHealthcheckSchema })

export const getToolboxSandboxIdToolboxProjectDirHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ProjectDirResponseSchema,
})

export const getToolboxSandboxIdToolboxUserHomeDirHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: UserHomeDirResponseSchema,
})

export const getToolboxSandboxIdToolboxWorkDirHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: WorkDirResponseSchema,
})

export const getToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.partial(v.object({ path: v.string() })),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(FileInfoSchema),
})

export const deleteToolboxSandboxIdToolboxFilesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    recursive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    path: v.string(),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getToolboxSandboxIdToolboxFilesDownloadHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.file(),
})

export const postToolboxSandboxIdToolboxFilesBulkDownloadHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: DownloadFilesSchema,
  response: v.file(),
})

export const getToolboxSandboxIdToolboxFilesFindHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string(), pattern: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(MatchSchema),
})

export const postToolboxSandboxIdToolboxFilesFolderHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string(), mode: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getToolboxSandboxIdToolboxFilesInfoHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: FileInfoSchema,
})

export const postToolboxSandboxIdToolboxFilesMoveHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ source: v.string(), destination: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const postToolboxSandboxIdToolboxFilesPermissionsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    path: v.string(),
    owner: v.optional(v.string()),
    group: v.optional(v.string()),
    mode: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const postToolboxSandboxIdToolboxFilesReplaceHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: ReplaceRequestSchema,
  response: v.array(ReplaceResultSchema),
})

export const getToolboxSandboxIdToolboxFilesSearchHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string(), pattern: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SearchFilesResponseSchema,
})

export const postToolboxSandboxIdToolboxFilesUploadHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  form: UploadFileDeprecatedRequestSchema,
})

export const postToolboxSandboxIdToolboxFilesBulkUploadHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  form: v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(UploadFileSchema),
  ),
})

export const postToolboxSandboxIdToolboxGitAddHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitAddRequestSchema,
})

export const getToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ListBranchResponseSchema,
})

export const postToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitBranchRequestSchema,
})

export const deleteToolboxSandboxIdToolboxGitBranchesHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitDeleteBranchRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCloneHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitCloneRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCommitHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitCommitRequestSchema,
  response: GitCommitResponseSchema,
})

export const getToolboxSandboxIdToolboxGitHistoryHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(GitCommitInfoSchema),
})

export const postToolboxSandboxIdToolboxGitPullHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitRepoRequestSchema,
})

export const postToolboxSandboxIdToolboxGitPushHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitRepoRequestSchema,
})

export const postToolboxSandboxIdToolboxGitCheckoutHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: GitCheckoutRequestSchema,
})

export const getToolboxSandboxIdToolboxGitStatusHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ path: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: GitStatusSchema,
})

export const postToolboxSandboxIdToolboxProcessExecuteHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: ExecuteRequestSchema,
  response: ExecuteResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(SessionSchema),
})

export const postToolboxSandboxIdToolboxProcessSessionHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateSessionRequestSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SessionSchema,
})

export const deleteToolboxSandboxIdToolboxProcessSessionSessionIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const postToolboxSandboxIdToolboxProcessSessionSessionIdExecHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: SessionExecuteRequestSchema,
  response: SessionExecuteResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdHandler =
  defineHandler({
    param: v.object({ sandboxId: v.string(), sessionId: v.string(), commandId: v.string() }),
    header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
    response: CommandSchema,
  })

export const getToolboxSandboxIdToolboxProcessSessionSessionIdCommandCommandIdLogsHandler =
  defineHandler({
    param: v.object({ sandboxId: v.string(), sessionId: v.string(), commandId: v.string() }),
    query: v.partial(
      v.object({
        follow: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  })

export const getToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PtyListResponseSchema,
})

export const postToolboxSandboxIdToolboxProcessPtyHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: PtyCreateRequestSchema,
  response: PtyCreateResponseSchema,
})

export const getToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PtySessionInfoSchema,
})

export const deleteToolboxSandboxIdToolboxProcessPtySessionIdHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const postToolboxSandboxIdToolboxProcessPtySessionIdResizeHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), sessionId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: PtyResizeRequestSchema,
  response: PtySessionInfoSchema,
})

export const postToolboxSandboxIdToolboxLspCompletionsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: LspCompletionParamsSchema,
  response: CompletionListSchema,
})

export const postToolboxSandboxIdToolboxLspDidCloseHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: LspDocumentRequestSchema,
})

export const postToolboxSandboxIdToolboxLspDidOpenHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: LspDocumentRequestSchema,
})

export const getToolboxSandboxIdToolboxLspDocumentSymbolsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ languageId: v.string(), pathToProject: v.string(), uri: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(LspSymbolSchema),
})

export const postToolboxSandboxIdToolboxLspStartHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: LspServerRequestSchema,
})

export const postToolboxSandboxIdToolboxLspStopHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: LspServerRequestSchema,
})

export const getToolboxSandboxIdToolboxLspWorkspaceSymbolsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({ languageId: v.string(), pathToProject: v.string(), query: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(LspSymbolSchema),
})

export const postToolboxSandboxIdToolboxComputeruseStartHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ComputerUseStartResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseStopHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ComputerUseStopResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseStatusHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ComputerUseStatusResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameStatusHandler = defineHandler({
  param: v.object({ processName: v.string(), sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ProcessStatusResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseProcessProcessNameRestartHandler = defineHandler(
  {
    param: v.object({ processName: v.string(), sandboxId: v.string() }),
    header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
    response: ProcessRestartResponseSchema,
  },
)

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameLogsHandler = defineHandler({
  param: v.object({ processName: v.string(), sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ProcessLogsResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseProcessProcessNameErrorsHandler = defineHandler({
  param: v.object({ processName: v.string(), sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ProcessErrorsResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseMousePositionHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: MousePositionSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseMoveHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: MouseMoveRequestSchema,
  response: MouseMoveResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseClickHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: MouseClickRequestSchema,
  response: MouseClickResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseDragHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: MouseDragRequestSchema,
  response: MouseDragResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseMouseScrollHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: MouseScrollRequestSchema,
  response: MouseScrollResponseSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardTypeHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: KeyboardTypeRequestSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardKeyHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: KeyboardPressRequestSchema,
})

export const postToolboxSandboxIdToolboxComputeruseKeyboardHotkeyHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: KeyboardHotkeyRequestSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.partial(
    v.object({
      show_cursor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: ScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.object({
    show_cursor: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    height: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    width: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    x: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegionScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotCompressedHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  query: v.partial(
    v.object({
      scale: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      quality: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      format: v.string(),
      show_cursor: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: CompressedScreenshotResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseScreenshotRegionCompressedHandler = defineHandler(
  {
    param: v.object({ sandboxId: v.string() }),
    query: v.object({
      scale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      quality: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      format: v.optional(v.string()),
      show_cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      height: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      y: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      x: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
    header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
    response: CompressedScreenshotResponseSchema,
  },
)

export const getToolboxSandboxIdToolboxComputeruseDisplayInfoHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: DisplayInfoResponseSchema,
})

export const getToolboxSandboxIdToolboxComputeruseDisplayWindowsHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: WindowsResponseSchema,
})

export const getSnapshotsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['abc123'] }))),
    sort: v.optional(v.picklist(['name', 'state', 'lastUsedAt', 'createdAt']), 'lastUsedAt'),
    order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
  }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: PaginatedSnapshotsSchema,
})

export const postSnapshotsHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateSnapshotSchema,
  response: SnapshotDtoSchema,
})

export const getSnapshotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SnapshotDtoSchema,
})

export const deleteSnapshotsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getSnapshotsIdBuildLogsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      follow: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getSnapshotsIdBuildLogsUrlHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: UrlSchema,
})

export const postSnapshotsIdActivateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: SnapshotDtoSchema,
})

export const postSnapshotsIdDeactivateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getPreviewSandboxIdPublicHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  response: v.boolean(),
})

export const getPreviewSandboxIdValidateAuthTokenHandler = defineHandler({
  param: v.object({ sandboxId: v.string(), authToken: v.string() }),
  response: v.boolean(),
})

export const getPreviewSandboxIdAccessHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  response: v.boolean(),
})

export const getPreviewSignedPreviewTokenPortSandboxIdHandler = defineHandler({
  param: v.object({
    signedPreviewToken: v.string(),
    port: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.string(),
})

export const getVolumesHandler = defineHandler({
  query: v.partial(
    v.object({
      includeDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(VolumeDtoSchema),
})

export const postVolumesHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateVolumeSchema,
  response: VolumeDtoSchema,
})

export const getVolumesVolumeIdHandler = defineHandler({
  param: v.object({ volumeId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: VolumeDtoSchema,
})

export const deleteVolumesVolumeIdHandler = defineHandler({
  param: v.object({ volumeId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getVolumesByNameNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: VolumeDtoSchema,
})

export const getJobsHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    status: v.optional(JobStatusSchema),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: PaginatedJobsSchema,
})

export const getJobsPollHandler = defineHandler({
  query: v.partial(
    v.object({
      timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: PollJobsResponseSchema,
})

export const getJobsJobIdHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  response: JobSchema,
})

export const postJobsJobIdStatusHandler = defineHandler({
  param: v.object({ jobId: v.string() }),
  json: UpdateJobStatusSchema,
  response: JobSchema,
})

export const getDockerRegistryHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: v.array(DockerRegistrySchema),
})

export const postDockerRegistryHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: CreateDockerRegistrySchema,
  response: DockerRegistrySchema,
})

export const getDockerRegistryRegistryPushAccessHandler = defineHandler({
  query: v.partial(v.object({ regionId: v.string() })),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: RegistryPushAccessDtoSchema,
})

export const getDockerRegistryIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: DockerRegistrySchema,
})

export const deleteDockerRegistryIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const patchDockerRegistryIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  json: UpdateDockerRegistrySchema,
  response: DockerRegistrySchema,
})

export const getAdminRunnersHandler = defineHandler({
  query: v.partial(v.object({ regionId: v.string() })),
  response: v.array(RunnerFullSchema),
})

export const postAdminRunnersHandler = defineHandler({
  json: AdminCreateRunnerSchema,
  response: CreateRunnerResponseSchema,
})

export const getAdminRunnersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RunnerFullSchema,
})

export const deleteAdminRunnersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchAdminRunnersIdSchedulingHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postAdminSandboxSandboxIdRecoverHandler = defineHandler({
  param: v.object({ sandboxId: v.string() }),
  response: SandboxSchema,
})

export const getAdminUsersHandler = defineHandler({})

export const postAdminUsersHandler = defineHandler({ json: CreateUserSchema })

export const postAdminUsersIdRegenerateKeyPairHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getAdminUsersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: UserSchema,
})

export const postAdminWebhooksOrganizationsOrganizationIdSendHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  json: SendWebhookDtoSchema,
})

export const getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttemptsHandler =
  defineHandler({
    param: v.object({ organizationId: v.string(), messageId: v.string() }),
    response: v.array(v.object({})),
  })

export const getAdminWebhooksStatusHandler = defineHandler({
  response: AdminGetWebhookStatus200ResponseSchema,
})

export const postAdminWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
})

export const postAdminDockerRegistryIdSetDefaultHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DockerRegistrySchema,
})

export const getAdminSnapshotsCanCleanupImageHandler = defineHandler({
  query: v.object({ imageName: v.string() }),
  response: v.boolean(),
})

export const patchAdminSnapshotsIdGeneralHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: SetSnapshotGeneralStatusDtoSchema,
  response: SnapshotDtoSchema,
})

export const getAdminAuditHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextToken: v.optional(v.string()),
  }),
  response: PaginatedAuditLogsSchema,
})

export const postAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), regionId: v.string() }),
  json: CreateOrganizationRegionQuotaSchema,
  response: RegionQuotaSchema,
})

export const patchAdminOrganizationsOrganizationIdQuotaRegionIdHandler = defineHandler({
  param: v.object({ organizationId: v.string(), regionId: v.string() }),
  json: UpdateOrganizationRegionQuotaSchema,
})

export const getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler({
  param: v.object({
    organizationId: v.string(),
    regionId: v.string(),
    sandboxClass: SandboxClassSchema,
  }),
  response: RegionQuotaSchema,
})

export const deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClassHandler = defineHandler(
  {
    param: v.object({
      organizationId: v.string(),
      regionId: v.string(),
      sandboxClass: SandboxClassSchema,
    }),
  },
)

export const postWebhooksOrganizationsOrganizationIdAppPortalAccessHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: WebhookAppPortalAccessSchema,
})

export const getWebhooksOrganizationsOrganizationIdInitializationStatusHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: WebhookInitializationStatusSchema,
})

export const postWebhooksOrganizationsOrganizationIdInitializeHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: WebhookInitializationStatusSchema,
})

export const postWebhooksOrganizationsOrganizationIdRefreshEndpointsHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
})

export const getAuditOrganizationsOrganizationIdHandler = defineHandler({
  param: v.object({ organizationId: v.string() }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextToken: v.optional(v.string()),
  }),
  response: PaginatedAuditLogsSchema,
})

export const getObjectStoragePushAccessHandler = defineHandler({
  header: v.partial(v.object({ 'x-daytona-organization-id': v.string() })),
  response: StorageAccessDtoSchema,
})

export const getHealthHandler = defineHandler({})

export const getHealthReadyHandler = defineHandler({
  response: HealthControllerCheck200ResponseSchema,
})
