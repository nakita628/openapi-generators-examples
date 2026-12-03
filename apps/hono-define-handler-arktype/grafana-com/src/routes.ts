import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RealmsInnerAnyOfSchema = type({ type: "'org'", identifier: 'string' })

export type RealmsInnerAnyOf = typeof RealmsInnerAnyOfSchema.infer

export const RealmsInnerAnyOf1Schema = type({ type: "'stack'", identifier: 'string' })

export type RealmsInnerAnyOf1 = typeof RealmsInnerAnyOf1Schema.infer

export const RealmsInnerSchema = type(RealmsInnerAnyOfSchema).or(RealmsInnerAnyOf1Schema)

export type RealmsInner = typeof RealmsInnerSchema.infer

export const ScopesInnerSchema = type({
  name: 'string',
  description: 'string',
  'requiresRealmType?': 'string',
})

export type ScopesInner = typeof ScopesInnerSchema.infer

export const SetsInnerSchema = type({ name: 'string', 'scopes?': 'string[]' })

export type SetsInner = typeof SetsInnerSchema.infer

export const AccessPoliciesConfigSchema = type({
  realms: type(RealmsInnerSchema).array(),
  scopes: type(ScopesInnerSchema).array(),
  sets: type(SetsInnerSchema).array(),
})

export type AccessPoliciesConfig = typeof AccessPoliciesConfigSchema.infer

export const PaginationSchema = type({
  'pageCursor?': 'string | null',
  'nextPage?': 'string | null',
  pageSize: 'number',
})

export type Pagination = typeof PaginationSchema.infer

export const MetadataSchema = type({ pagination: PaginationSchema })

export type Metadata = typeof MetadataSchema.infer

export const AccessPolicyListResponseSchema = type({
  items: type(type({})).array(),
  metadata: MetadataSchema,
})

export type AccessPolicyListResponse = typeof AccessPolicyListResponseSchema.infer

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = type({
  'selector?': type('string').describe('Label selector'),
})

export type AuthAccessPolicyRealmsInnerLabelPoliciesInner =
  typeof AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema.infer

export const AuthAccessPolicyRealmsInnerSchema = type({
  'type?': type("'org' | 'stack' | 'system'").describe('Type of the realm'),
  'identifier?': type('string').describe('The unique identifier of a realm (org or stack).'),
  'labelPolicies?': type(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema).array(),
})

export type AuthAccessPolicyRealmsInner = typeof AuthAccessPolicyRealmsInnerSchema.infer

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = type('string | string')

export type AuthAccessPolicyConditionsAllowedSubnetsInner =
  typeof AuthAccessPolicyConditionsAllowedSubnetsInnerSchema.infer

export const AuthAccessPolicyConditionsSchema = type({
  'allowedSubnets?': type(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema)
    .array()
    .describe(
      'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
    ),
}).describe(
  'A set of criteria that is used to restrict access of the Access Policy and Tokens. Providing an empty object ("{}") results in the complete removal of the `conditions` object.\n',
)

export type AuthAccessPolicyConditions = typeof AuthAccessPolicyConditionsSchema.infer

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = type({
  'queryTimeout?': type('string').describe(
    'String which represents a duration. For example "10s", "2w", "5h".',
  ),
  'maxEntriesLimitPerQuery?': type('number.integer').describe('Ordinary integer.'),
  'maxQueryLookback?': type('string').describe(
    'String which represents a duration. For example "10s", "2w", "5h".',
  ),
  'maxQueryLength?': type('string').describe(
    'String which represents a duration. For example "10s", "2w", "5h".',
  ),
})

export type AuthAccessPolicyAttributesLokiQueryPolicy =
  typeof AuthAccessPolicyAttributesLokiQueryPolicySchema.infer

export const AuthAccessPolicyAttributesPdcConfigurationSchema = type({
  'limitedHosts?': type(
    type('string').describe('Hostname and port of host PDC is limited to access.'),
  )
    .array()
    .describe(
      'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
    ),
})

export type AuthAccessPolicyAttributesPdcConfiguration =
  typeof AuthAccessPolicyAttributesPdcConfigurationSchema.infer

export const AuthAccessPolicyAttributesSchema = type({
  'lokiQueryPolicy?': AuthAccessPolicyAttributesLokiQueryPolicySchema,
  'allowedScopes?': type('string[]').describe(
    'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
  ),
  'pdcConfiguration?': AuthAccessPolicyAttributesPdcConfigurationSchema,
  'allowedAudiences?': type('string[]').describe(
    'List of audience claims allowed to be included when signing access tokens.\n',
  ),
}).describe(
  'A set of criteria that can be to the backend service via headers through the gateway, or used to make authentication decisions.\n',
)

export type AuthAccessPolicyAttributes = typeof AuthAccessPolicyAttributesSchema.infer

export const AuthAccessPolicySchema = type({
  'id?': 'string.uuid',
  'orgId?': 'string',
  name: 'string',
  'displayName?': type('string').describe('Will be set to `name` if not provided.'),
  'source?': type("'user' | 'cloud'").describe(
    'Source of the Access Policy (requires system token).',
  ),
  scopes: type(
    type.enumerated(
      'accesspolicies:read',
      'accesspolicies:write',
      'accesspolicies:delete',
      'billing-metrics:read',
      'metrics:read',
      'metrics:write',
      'metrics:delete',
      'metrics:import',
      'logs:read',
      'logs:write',
      'logs:delete',
      'traces:read',
      'traces:write',
      'traces:delete',
      'alerts:read',
      'alerts:write',
      'rules:read',
      'rules:write',
    ),
  ).array(),
  realms: type(AuthAccessPolicyRealmsInnerSchema).array(),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'conditions?': AuthAccessPolicyConditionsSchema,
  'attributes?': AuthAccessPolicyAttributesSchema,
  'status?': type("'active' | 'inactive'").describe('The status of the access policy.'),
})

export type AuthAccessPolicy = typeof AuthAccessPolicySchema.infer

export const AuthTokenSchema = type({
  'id?': 'string',
  accessPolicyId: 'string',
  name: 'string',
  'displayName?': type('string').describe('Will be set to `name` if not provided.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Token does not expire if not provided.'),
  'firstUsedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastUsedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'orgId?': 'string',
})

export type AuthToken = typeof AuthTokenSchema.infer

export const AuthTokenWithSecretSchema = type(
  type({
    'id?': 'string',
    accessPolicyId: 'string',
    name: 'string',
    'displayName?': type('string').describe('Will be set to `name` if not provided.'),
    'expiresAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Token does not expire if not provided.'),
    'firstUsedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'lastUsedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'orgId?': 'string',
  }),
).and(
  type({
    'token?': type('string').describe('This token is auto generated and will be shown only once.'),
  }),
)

export type AuthTokenWithSecret = typeof AuthTokenWithSecretSchema.infer

export const CreditsInnerSchema = type({
  amount: 'number',
  dimensionId: 'string',
  dimensionName: 'string',
})

export type CreditsInner = typeof CreditsInnerSchema.infer

export const UsagesInnerSchema = type({
  'activeSeries?': 'number',
  'activeUsers?': 'number',
  'anonymousUsers?': 'number',
  'attributedCost?': 'number',
  'attributedUsage?': 'number',
  'browserUsage?': 'number',
  'credits?': type(CreditsInnerSchema).array(),
  'dpm?': 'number',
  'grafanaUsage?': 'number',
  id: 'number',
  'incidentUsage?': 'number',
  'ingestUsage?': 'number',
  isProrated: 'boolean',
  'onCallUsage?': 'number',
  periodEnd: 'string',
  periodStart: 'string',
  'protocolUsage?': 'number',
  'queryUsage?': 'number',
  stackId: 'number',
  totalUsage: 'number',
  stackName: 'string',
  stackLabels: type({}),
})

export type UsagesInner = typeof UsagesInnerSchema.infer

export const BilledUsageSchema = type({
  id: 'number',
  periodStart: 'string',
  periodEnd: 'string',
  notes: 'string',
  description: 'string',
  overage: 'number',
  dimensionId: type.enumerated(
    'agent-generations',
    'ai-tokens',
    'app-o11y',
    'assistant',
    'db-o11y-hosts',
    'fe-o11y',
    'fe-o11y-session-replay',
    'ge-instances',
    'ge-users',
    'hg',
    'hg-plugin-users',
    'hl',
    'hl-process',
    'hl-query',
    'hl-retention',
    'hm',
    'hm-graphite',
    'hm-query',
    'hp',
    'hp-process',
    'hp-retention',
    'ht',
    'ht-process',
    'ht-retention',
    'infra-o11y-containers',
    'infra-o11y-hosts',
    'irm',
    'k6-ip',
    'k6-vuh',
    'marketplace-plugin-users',
    'sm',
    'sm-browser',
  ),
  orgRates: 'unknown',
  totalUsage: 'number',
  amountDue: 'number',
  dimensionName: 'string',
  includedUsage: 'number',
  unit: 'string',
  usages: type(UsagesInnerSchema).array(),
})

export type BilledUsage = typeof BilledUsageSchema.infer

export const ErrorConflictSchema = type({ 'message?': 'string', 'code?': "'Conflict'" })

export type ErrorConflict = typeof ErrorConflictSchema.infer

export const ErrorForbiddenSchema = type({ 'message?': 'string', 'code?': "'Forbidden'" })

export type ErrorForbidden = typeof ErrorForbiddenSchema.infer

export const ErrorInvalidCredentialsSchema = type({
  'message?': 'string',
  'code?': "'InvalidCredentials'",
})

export type ErrorInvalidCredentials = typeof ErrorInvalidCredentialsSchema.infer

export const ErrorNotFoundSchema = type({ 'message?': 'string', 'code?': "'NotFound'" })

export type ErrorNotFound = typeof ErrorNotFoundSchema.infer

export const ErrorServiceUnavailableSchema = type({
  'message?': 'string',
  'code?': "'ServiceUnavailable'",
})

export type ErrorServiceUnavailable = typeof ErrorServiceUnavailableSchema.infer

export const LinksInnerSchema = type({ rel: 'string', href: 'string' })

export type LinksInner = typeof LinksInnerSchema.infer

export const FormattedApiInstanceSchema = type({
  alertCnt: 'number',
  alertQuota: 'number',
  amInstanceGeneratorUrl: 'string',
  amInstanceGeneratorUrlDatasource: 'string',
  amInstanceId: 'number.integer',
  amInstanceName: 'string',
  amInstanceStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  amInstanceUrl: 'string',
  amInstanceClusterId: 'number.integer',
  billingActiveUsers: 'number',
  billingEndDate: 'string | null',
  billingGrafanaActiveUsers: 'number',
  billingOnCallActiveUsers: 'number',
  billingStartDate: 'string',
  clusterId: 'number.integer',
  clusterName: 'string',
  clusterSlug: 'string',
  createdAt: 'string',
  createdBy: 'string',
  currentActiveAdminUsers: 'number',
  currentActiveEditorUsers: 'number',
  currentActiveUsers: 'number',
  currentActiveViewerUsers: 'number',
  customAuth: 'boolean',
  customDomain: 'boolean',
  dailyAdminCnt: 'number',
  dailyEditorCnt: 'number',
  dailyUserCnt: 'number',
  dailyViewerCnt: 'number',
  dashboardCnt: 'number',
  dashboardQuota: 'number',
  datasourceCnts: type({}),
  description: 'string',
  gateway: 'string',
  hlInstanceCurrentUsage: 'number',
  hlInstanceBillingUsage: 'number',
  hlInstanceId: 'number.integer',
  hlInstanceName: 'string',
  hlInstanceStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  hlInstanceUrl: 'string',
  hlInstanceClusterId: 'number.integer',
  hmInstanceGraphiteCurrentUsage: 'number',
  hmInstanceGraphiteBillingUsage: 'number',
  hmInstanceGraphiteId: 'number.integer',
  hmInstanceGraphiteName: 'string',
  hmInstanceGraphiteStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  hmInstanceGraphiteType: 'string',
  hmInstanceGraphiteUrl: 'string',
  hmInstancePromClusterId: 'number.integer',
  hmInstancePromCurrentActiveSeries: 'number | null',
  hmInstancePromCurrentUsage: 'number',
  hmInstancePromBillingUsage: 'number',
  hmInstancePromId: 'number.integer',
  hmInstancePromName: 'string',
  hmInstancePromStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  hmInstancePromUrl: 'string',
  hmInstanceGraphiteClusterId: 'number.integer',
  htInstanceId: 'number.integer',
  htInstanceName: 'string',
  htInstanceStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  htInstanceUrl: 'string',
  htInstanceClusterId: 'number.integer',
  htInstanceCurrentUsage: 'number',
  htInstanceBillingUsage: 'number',
  hpInstanceId: 'number.integer',
  hpInstanceName: 'string',
  hpInstanceStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  hpInstanceUrl: 'string',
  hpInstanceClusterId: 'number.integer',
  hpInstanceCurrentUsage: 'number',
  hpInstanceBillingUsage: 'number',
  id: 'number.integer',
  incident: 'number',
  'labels?': type({}),
  machineLearning: 'number',
  name: 'string',
  orgId: 'number.integer',
  orgName: 'string',
  orgSlug: 'string',
  orgCreatedAt: 'string',
  plan: "'advanced' | 'basic' | 'basic-prom' | 'bundled' | 'enterprise' | 'fedramp' | 'fog' | 'free' | 'free-trial' | 'gcloud' | 'logsdemo' | 'payg' | 'starter' | 'starter-prom' | 'trial'",
  planName: 'string',
  regionId: 'number.integer',
  regionSlug: 'string',
  regionPublicName: 'string',
  provider: 'string',
  providerRegion: 'string',
  runningVersion: 'string',
  slug: 'string',
  ssl: 'boolean',
  status:
    "'active' | 'archived' | 'archiving' | 'deleted' | 'deleting' | 'migrated' | 'migrating' | 'paused' | 'pending' | 'restoring' | 'starting' | 'suspended' | 'suspending' | 'unknown'",
  support: 'boolean',
  trial: 'number',
  trialExpiresAt: 'string | null',
  updatedAt: 'string | null',
  updatedBy: 'string | null',
  'statusUpdatedAt?': 'string | null',
  url: 'string',
  userQuota: 'number',
  version: 'string',
  'versionIssueLink?': 'string',
  agentManagementInstanceId: 'number.integer',
  agentManagementInstanceUrl: 'string',
  agentManagementInstanceName: 'string',
  agentManagementInstanceStatus: "'active' | 'deleted' | 'suspended' | 'unknown'",
  agentManagementInstanceClusterId: 'number.integer',
  'config?': type({}),
  type: "'grafana'",
  stackType: 'string',
  k6OrgId: 'number.integer | null',
  machineLearningLogsToken: 'string',
  usageStatsId: 'string',
  regionStackStateServiceUrl: 'string',
  regionSyntheticMonitoringApiUrl: 'string',
  regionInsightsApiUrl: 'string',
  regionIntegrationsApiUrl: 'string',
  regionHostedExportersApiUrl: 'string',
  regionMachineLearningApiUrl: 'string',
  regionLLMGatewayUrl: 'string',
  regionAssistantUrl: 'string',
  regionSigilUrl: 'string',
  regionAgentO11YUrl: 'string',
  links: type(LinksInnerSchema).array(),
  deleteProtection: 'boolean',
})

export type FormattedApiInstance = typeof FormattedApiInstanceSchema.infer

export const LinksInner1Schema = type({ rel: 'string', href: 'string' })

export type LinksInner1 = typeof LinksInner1Schema.infer

export const FormattedApiInstancePluginSchema = type({
  id: 'number',
  instanceId: 'number',
  instanceUrl: 'string',
  instanceSlug: 'string',
  pluginId: 'number',
  pluginSlug: 'string',
  pluginName: 'string',
  version: 'string',
  latestVersion: 'string',
  createdAt: 'string',
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  links: type(LinksInner1Schema).array(),
})

export type FormattedApiInstancePlugin = typeof FormattedApiInstancePluginSchema.infer

export const FormattedApiInstanceReadinessSchema = type({ ready: 'boolean' })

export type FormattedApiInstanceReadiness = typeof FormattedApiInstanceReadinessSchema.infer

export const FormattedApiOrgPublicAllowGCloudTrialSchema = type('boolean | number')

export type FormattedApiOrgPublicAllowGCloudTrial =
  typeof FormattedApiOrgPublicAllowGCloudTrialSchema.infer

export const CurrentSchema = type({
  product: 'unknown | null',
  isTrial: 'boolean',
  startDate: 'unknown | null',
  endDate: 'unknown | null',
  payload: type({}),
  plan: 'unknown | null',
  publicName: 'unknown | null',
  enterprisePluginsAdded: 'boolean',
  planBillingCycle: 'unknown | null',
})

export type Current = typeof CurrentSchema.infer

export const SubscriptionsAnyOfSchema = type({ current: CurrentSchema, next: 'unknown | null' })

export type SubscriptionsAnyOf = typeof SubscriptionsAnyOfSchema.infer

export const PayloadSchema = type({
  'withAddons?': 'string[]',
  'licenseAllPlugins?': 'boolean',
  'caseId?': 'string',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['withAddons', 'licenseAllPlugins', 'caseId'].includes(key) || type('unknown').allows(value),
  ),
)

export type Payload = typeof PayloadSchema.infer

export const Current1Schema = type({
  product:
    "'grafana-cloud-advanced' | 'grafana-cloud-fedramp' | 'grafana-cloud-free' | 'grafana-cloud-pro' | 'grafana-cloud-ss-advanced'",
  isTrial: 'boolean',
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  payload: PayloadSchema,
  plan: 'string | null',
  publicName: 'string | null',
  enterprisePluginsAdded: 'boolean',
  planBillingCycle: 'string',
})

export type Current1 = typeof Current1Schema.infer

export const NextSchema = type({
  product:
    "'grafana-cloud-advanced' | 'grafana-cloud-fedramp' | 'grafana-cloud-free' | 'grafana-cloud-pro' | 'grafana-cloud-ss-advanced'",
  payload: PayloadSchema,
  plan: 'string | null',
  publicName: 'string | null',
})

export type Next = typeof NextSchema.infer

export const SubscriptionsAnyOf1Schema = type({ current: Current1Schema, next: NextSchema })

export type SubscriptionsAnyOf1 = typeof SubscriptionsAnyOf1Schema.infer

export const Current2Schema = type({
  product:
    "'grafana-cloud-advanced' | 'grafana-cloud-fedramp' | 'grafana-cloud-free' | 'grafana-cloud-pro' | 'grafana-cloud-ss-advanced'",
  isTrial: 'boolean',
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  endDate: 'unknown | null',
  payload: PayloadSchema,
  plan: 'string | null',
  publicName: 'string | null',
  enterprisePluginsAdded: 'boolean',
  planBillingCycle: 'string',
})

export type Current2 = typeof Current2Schema.infer

export const SubscriptionsAnyOf2Schema = type({ current: Current2Schema, next: 'unknown | null' })

export type SubscriptionsAnyOf2 = typeof SubscriptionsAnyOf2Schema.infer

export const SubscriptionsSchema = type(
  type(SubscriptionsAnyOfSchema).or(SubscriptionsAnyOf1Schema),
).or(SubscriptionsAnyOf2Schema)

export type Subscriptions = typeof SubscriptionsSchema.infer

export const FormattedApiOrgPublicSchema = type({
  id: 'number.integer',
  slug: 'string',
  name: 'string',
  url: 'string',
  createdAt: 'string',
  createdBy: 'string | null',
  updatedAt: 'string | null',
  updatedBy: 'string | null',
  avatar: 'string | null',
  isource: 'string | null',
  osource: 'string | null',
  isStaff: 'boolean',
  checksPerMonth: 'number',
  wpPlan: 'string',
  hgInstanceLimit: 'number',
  hmInstanceLimit: 'number',
  hlInstanceLimit: 'number',
  userQuota: 'number',
  supportPlan: 'string',
  creditApproved: 'number',
  msaSignedAt: 'string | null',
  msaSignedBy: 'string | null',
  enterprisePlugins: 'number',
  licenseProducts: 'string[]',
  grafanaCloud: '0 | 1 | 11 | 2 | 31 | 4 | 41 | 6 | 9',
  privacy: 'string',
  reseller: 'string',
  resellerId: 'number | null',
  resellerName: 'string | null',
  emergencySupport: 'boolean',
  gcloudMonthlyCost: 'number',
  hgUsage: 'number',
  hgCurrentActiveUsers: 'number',
  hgGrafanaUsage: 'number',
  hgOnCallUsage: 'number',
  hmUsage: 'number',
  hmCurrentUsage: 'number',
  hmGraphiteUsage: 'number',
  hlUsage: 'number',
  hlRetentionUsage: 'number',
  htUsage: 'number',
  hpUsage: 'number',
  irmUsage: 'number',
  k6VuhUsage: 'number',
  k6IPUsage: 'number',
  feO11YUsage: 'number',
  appO11YUsage: 'number',
  smUsage: 'number',
  infraO11YHostsUsage: 'number',
  infraO11YContainersUsage: 'number',
  geUsersUsage: 'number',
  geInstancesUsage: 'number',
  smBrowserUsage: 'number',
  awsMarketplaceSupport: 'number',
  trialStartDate: 'string | null',
  trialEndDate: 'string | null',
  trialLengthDays: 'number | null',
  trialNoticeDate: 'string | null',
  cancellationDate: 'string | null',
  retainedStackId: 'number.integer',
  allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
  pluginSignatureType: 'string',
  contractType: 'string',
  contractTypeId: '0 | 1 | 2',
  liveChatEnabled: 'boolean',
  kapaDeflectorEnabled: 'boolean',
  disableTokenExpirationEmails: 'boolean',
  maxTokenExpirationDays: 'number',
  'mfaRequired?': 'boolean',
  'mfaAdminRecoveryOnly?': 'boolean',
  links: type(LinksInnerSchema).array(),
  subscriptions: SubscriptionsSchema,
})

export type FormattedApiOrgPublic = typeof FormattedApiOrgPublicSchema.infer

export const FormattedApiOrgSettingsSchema = type({
  'aiDataSharingOptOut?': 'boolean | null',
  'disableTokenExpirationEmails?': 'boolean | null',
  'maxTokenExpirationDays?': 'number | null',
  'mfaAdminRecoveryOnly?': 'boolean | null',
  'mfaRequired?': 'boolean | null',
  'allowedInviteDomains?': 'string[] | null',
})

export type FormattedApiOrgSettings = typeof FormattedApiOrgSettingsSchema.infer

export const FormattedApiOrgStackRegionSchema = type({
  id: 'number',
  stackRegionId: 'number',
  orgId: 'number',
  createdAt: 'string',
  updatedAt: 'string | null',
})

export type FormattedApiOrgStackRegion = typeof FormattedApiOrgStackRegionSchema.infer

export const AuthorSchema = type({
  'name?': type('string').describe("Author's name."),
  'email?': type('string').describe("Author's name."),
  'url?': type('string').describe("Link to author's website."),
}).describe('Information about the plugin author.')

export type Author = typeof AuthorSchema.infer

export const BuildSchema = type({
  'time?': type('number').describe('Time when the plugin was built, as a Unix timestamp.'),
  'repo?': 'string',
  'branch?': type('string').describe('Git branch the plugin was built from.'),
  'hash?': type('string').describe('Git hash of the commit the plugin was built from'),
  'number?': 'number',
  'pr?': type('number').describe('GitHub pull request the plugin was built from'),
  'build?': type('number').describe('Build job number used to build this plugin.'),
}).describe('Build information.')

export type Build = typeof BuildSchema.infer

export const LinksInner2Schema = type({
  'name?': type('string').describe(
    'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
  ),
  'url?': type('string').describe('URL value to use for this specific link.'),
  'target?': type("'_blank' | '_parent' | '_self' | '_top'").describe(
    'A string that indicates where to display the linked resource',
  ),
})

export type LinksInner2 = typeof LinksInner2Schema.infer

export const LogosSchema = type({
  small: type('string').describe(
    'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
  ),
  large: type('string').describe(
    'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
  ),
}).describe('SVG images that are used as plugin icons.')

export type Logos = typeof LogosSchema.infer

export const ScreenshotsInnerSchema = type({ 'name?': 'string', 'path?': 'string' })

export type ScreenshotsInner = typeof ScreenshotsInnerSchema.infer

export const InfoSchema = type({
  'author?': AuthorSchema,
  'build?': BuildSchema,
  'description?': type('string').describe(
    'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
  ),
  keywords: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Array of plugin keywords. Used for search on grafana.com.'),
  'links?': type(LinksInner2Schema)
    .array()
    .describe(
      "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
    ),
  logos: LogosSchema,
  'screenshots?': type(ScreenshotsInnerSchema)
    .array()
    .describe(
      "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
    ),
  updated: type('string').describe('Date when this plugin was built.'),
  version: type('string').describe(
    '[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.',
  ),
}).describe(
  "Metadata for the plugin. **Some fields are mandatory**, since they're used on the plugins page in Grafana and/or on grafana.com if the plugin is published. Read the [info section](#info) in detail.",
)

export type Info = typeof InfoSchema.infer

export const PluginsInnerSchema = type({
  id: 'string',
  type: "'app' | 'datasource' | 'panel'",
  name: 'string',
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['id', 'type', 'name'].includes(key) || type('unknown').allows(value),
  ),
)

export type PluginsInner = typeof PluginsInnerSchema.infer

export const ExtensionsSchema = type({
  'exposedComponents?': type('string[]').describe(
    'An array of exposed component ids that this plugin depends on.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['exposedComponents'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Plugin extensions that this plugin depends on.')

export type Extensions = typeof ExtensionsSchema.infer

export const DependenciesSchema = type({
  'grafanaVersion?': type('string').describe(
    '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
  ),
  grafanaDependency: type('string').describe(
    'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
  ),
  'plugins?': type(PluginsInnerSchema)
    .array()
    .describe(
      'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
    ),
  'extensions?': ExtensionsSchema,
}).describe('Dependency information related to Grafana and other plugins.')

export type Dependencies = typeof DependenciesSchema.infer

export const EnterpriseFeaturesSchema = type({
  'healthDiagnosticsErrors?': type('boolean').describe(
    'Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['healthDiagnosticsErrors'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Features specific to Grafana Enterprise.')

export type EnterpriseFeatures = typeof EnterpriseFeaturesSchema.infer

export const IncludesInnerSchema = type({
  'uid?': type('string').describe('Unique identifier of the included resource'),
  type: "'dashboard' | 'datasource' | 'page' | 'panel'",
  'name?': 'string',
  'component?': type('string').describe('(Legacy) The Angular component to use for a page.'),
  'role?': type("'Admin' | 'Editor' | 'Viewer'").describe(
    'The minimum role a user must have to see this page in the navigation menu.',
  ),
  'action?': type('string').describe(
    'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
  ),
  'path?': type('string').describe('Used for app plugins.'),
  'addToNav?': type('boolean').describe('Add the include to the navigation menu.'),
  'defaultNav?': type('boolean').describe(
    'Page or dashboard when user clicks the icon in the side menu.',
  ),
  'icon?': type('string').describe(
    'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
  ),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      [
        'uid',
        'type',
        'name',
        'component',
        'role',
        'action',
        'path',
        'addToNav',
        'defaultNav',
        'icon',
      ].includes(key) || type('unknown').allows(value),
  ),
)

export type IncludesInner = typeof IncludesInnerSchema.infer

export const QueryOptionsSchema = type({
  'maxDataPoints?': type('boolean').describe(
    'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
  ),
  'minInterval?': type('boolean').describe(
    'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
  ),
  'cacheTimeout?': type('boolean').describe(
    'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
  ),
}).describe(
  "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
)

export type QueryOptions = typeof QueryOptionsSchema.infer

export const ParamsSchema = type({
  'grant_type?': type('string').describe('OAuth grant type'),
  'client_id?': type('string').describe('OAuth client ID'),
  'client_secret?': type('string').describe(
    'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
  ),
  'resource?': type('string').describe('OAuth resource'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['grant_type', 'client_id', 'client_secret', 'resource'].includes(key) ||
        type('unknown').allows(value),
    ),
  )
  .describe('Parameters for the token authentication request.')

export type Params = typeof ParamsSchema.infer

export const TokenAuthSchema = type({
  'url?': type('string').describe('URL to fetch the authentication token.'),
  'scopes?': type('string[]').describe(
    'The list of scopes that your application should be granted access to.',
  ),
  'params?': ParamsSchema,
}).describe('For data source plugins. Token authentication section used with an OAuth API.')

export type TokenAuth = typeof TokenAuthSchema.infer

export const Params1Schema = type({
  'token_uri?': 'string',
  'client_email?': 'string',
  'private_key?': 'string',
}).describe('Parameters for the JWT token authentication request.')

export type Params1 = typeof Params1Schema.infer

export const JwtTokenAuthSchema = type({
  'url?': type('string').describe('URL to fetch the JWT token.'),
  'scopes?': type('string[]').describe(
    'The list of scopes that your application should be granted access to.',
  ),
  'params?': Params1Schema,
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['url', 'scopes', 'params'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('For data source plugins. Token authentication section used with an JWT OAuth API.')

export type JwtTokenAuth = typeof JwtTokenAuthSchema.infer

export const UrlParamsInnerSchema = type({
  'name?': type('string').describe('Name of the URL parameter'),
  'content?': type('string').describe('Value of the URL parameter'),
})

export type UrlParamsInner = typeof UrlParamsInnerSchema.infer

export const RoutesInnerSchema = type({
  path: type('string').describe(
    'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
  ),
  'method?': type('string').describe(
    'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
  ),
  'url?': type('string').describe(
    'For data source plugins. Route URL is where the request is proxied to.',
  ),
  'reqSignedIn?': 'boolean',
  'reqRole?': 'string',
  'reqAction?': type('string').describe(
    'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
  ),
  'headers?': type('unknown[]').describe(
    'For data source plugins. Route headers adds HTTP headers to the proxied request.',
  ),
  'body?': type({ '[string]': 'unknown' }).describe(
    'For data source plugins. Route headers set the body content and length to the proxied request.',
  ),
  'tokenAuth?': TokenAuthSchema,
  'jwtTokenAuth?': JwtTokenAuthSchema,
  'urlParams?': type(UrlParamsInnerSchema).array().describe('Add URL parameters to a proxy route'),
})

export type RoutesInner = typeof RoutesInnerSchema.infer

export const PermissionsInnerSchema = type({
  'action?': type('string').describe('Action, for example: `teams:read`.'),
  'scope?': type('string').describe('The scope that the plugin needs to access e.g: `teams:*`.'),
})

export type PermissionsInner = typeof PermissionsInnerSchema.infer

export const IamSchema = type({
  'permissions?': type(PermissionsInnerSchema)
    .array()
    .describe(
      'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
    ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) => ['permissions'].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe(
    "Grafana reads the Identity and Access Management section and initializes a service account for the plugin, with a tailored set of [Grafana RBAC permissions](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/custom-role-actions-scopes/#rbac-permissions-actions-and-scopes). Grafana will share the service account's bearer token with the plugin backend using the `GF_PLUGIN_APP_CLIENT_SECRET` environment variable. Requires Grafana version 10.3.0 or later. Currently, this is behind the `externalServiceAccounts` feature toggle. To try this feature out, follow this [guide](https://grafana.com/developers/plugin-tools/how-to-guides/app-plugins/implement-rbac-in-app-plugins).",
  )

export type Iam = typeof IamSchema.infer

export const PermissionsInner1Schema = type({ 'action?': 'string', 'scope?': 'string' })

export type PermissionsInner1 = typeof PermissionsInner1Schema.infer

export const RoleSchema = type({
  'name?': type('string').describe('Display name of the role.'),
  'description?': type('string').describe('Describes the aim of the role.'),
  'permissions?': type(PermissionsInner1Schema).array().describe('RBAC permission on the plugin.'),
}).describe(
  "A role groups your plugin's related RBAC permissions (ex: `Projects Admin` would group permissions to create, read, write and delete projects). The RBAC actions defined in your role must start with your plugin `id` (ex: `grafana-test-app.projects:read`).",
)

export type Role = typeof RoleSchema.infer

export const RolesInnerSchema = type({
  'role?': RoleSchema,
  'grants?': type('string[]').describe(
    'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
  ),
})

export type RolesInner = typeof RolesInnerSchema.infer

export const AddedComponentsInnerSchema = type({
  targets: type('string[]').describe(
    'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
  ),
  title: type('string').describe('The title of your component extension.'),
  'description?': type('string').describe('Additional information about your component extension.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['targets', 'title', 'description'].includes(key) || type('unknown').allows(value),
  ),
)

export type AddedComponentsInner = typeof AddedComponentsInnerSchema.infer

export const AddedLinksInnerSchema = type({
  targets: type('string[]').describe(
    'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
  ),
  title: type('string').describe('The title of your link extension.'),
  'description?': type('string').describe('Additional information about your link extension.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['targets', 'title', 'description'].includes(key) || type('unknown').allows(value),
  ),
)

export type AddedLinksInner = typeof AddedLinksInnerSchema.infer

export const AddedFunctionsInnerSchema = type({
  targets: type('string[]').describe(
    'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
  ),
  title: type('string').describe('The title of your function extension.'),
  'description?': type('string').describe('Additional information about your function extension.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['targets', 'title', 'description'].includes(key) || type('unknown').allows(value),
  ),
)

export type AddedFunctionsInner = typeof AddedFunctionsInnerSchema.infer

export const ExposedComponentsInnerSchema = type({
  id: type('string').describe(
    'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
  ),
  'title?': type('string').describe('The title of your exposed component.'),
  'description?': type('string').describe('Additional information about your exposed component.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['id', 'title', 'description'].includes(key) || type('unknown').allows(value),
  ),
)

export type ExposedComponentsInner = typeof ExposedComponentsInnerSchema.infer

export const ExtensionPointsInnerSchema = type({
  id: type('string').describe(
    'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
  ),
  'title?': type('string').describe('The title of your extension point.'),
  'description?': type('string').describe('Additional information about your extension point.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) => ['id', 'title', 'description'].includes(key) || type('unknown').allows(value),
  ),
)

export type ExtensionPointsInner = typeof ExtensionPointsInnerSchema.infer

export const Extensions1Schema = type({
  'addedComponents?': type(AddedComponentsInnerSchema)
    .array()
    .describe(
      "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
    ),
  'addedLinks?': type(AddedLinksInnerSchema)
    .array()
    .describe(
      "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
    ),
  'addedFunctions?': type(AddedFunctionsInnerSchema)
    .array()
    .describe(
      "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
    ),
  'exposedComponents?': type(ExposedComponentsInnerSchema)
    .array()
    .describe(
      "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
    ),
  'extensionPoints?': type(ExtensionPointsInnerSchema)
    .array()
    .describe(
      "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
    ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'addedComponents',
          'addedLinks',
          'addedFunctions',
          'exposedComponents',
          'extensionPoints',
        ].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Plugin extensions are a way to extend either the UI of core Grafana or other plugins.')

export type Extensions1 = typeof Extensions1Schema.infer

export const JsonSchema = type({
  id: type('string').describe(
    'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
  ),
  type: type("'app' | 'datasource' | 'panel' | 'renderer'").describe('Plugin type.'),
  info: InfoSchema,
  name: type('string').describe(
    'Human-readable name of the plugin that is shown to the user in the UI.',
  ),
  dependencies: DependenciesSchema,
  '$schema?': type('string').describe(
    'Schema definition for the plugin.json file. Used primarily for schema validation.',
  ),
  'alerting?': type('boolean').describe(
    'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
  ),
  'annotations?': type('boolean').describe(
    'For data source plugins, if the plugin supports annotation queries.',
  ),
  'autoEnabled?': type('boolean').describe(
    'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
  ),
  'backend?': type('boolean').describe('If the plugin has a backend component.'),
  'buildMode?': type('string').describe(
    'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
  ),
  'builtIn?': type('boolean').describe(
    "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
  ),
  'category?': type('string').describe(
    'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
  ),
  'docsPath?': type('string').describe('Path to the directory containing plugin documentation.'),
  'enterpriseFeatures?': EnterpriseFeaturesSchema,
  'executable?': type('string').describe(
    'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
  ),
  'hideFromList?': type('boolean').describe(
    "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
  ),
  'includes?': type(IncludesInnerSchema).array().describe('Resources to include in plugin.'),
  'logs?': type('boolean').describe(
    'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
  ),
  'metrics?': type('boolean').describe(
    'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
  ),
  'mixed?': type('boolean').describe(
    "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
  ),
  'multiValueFilterOperators?': type('boolean').describe(
    'For data source plugins, if the plugin supports multi value operators in filters.',
  ),
  'pascalName?': type('string').describe(
    '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
  ),
  'preload?': type('boolean').describe(
    'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
  ),
  'suggestions?': type('boolean').describe(
    "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
  ),
  'queryOptions?': QueryOptionsSchema,
  'routes?': type(RoutesInnerSchema)
    .array()
    .describe(
      'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
    ),
  'skipDataQuery?': type('boolean').describe('For panel plugins. Hides the query editor.'),
  'skipDefaultQuery?': type('boolean').describe(
    'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
  ),
  'state?': type("'alpha' | 'beta' | 'deprecated' | 'stable'").describe(
    'Describes plugins life cycle status',
  ),
  'streaming?': type('boolean').describe(
    'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
  ),
  'tracing?': type('boolean').describe(
    'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
  ),
  'iam?': IamSchema,
  'roles?': type(RolesInnerSchema)
    .array()
    .describe(
      'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
    ),
  'extensions?': Extensions1Schema,
  'languages?': type('string[]').describe(
    'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
  ),
}).describe(
  'The `plugin.json` file is required for all plugins. When Grafana starts, it scans the plugin folders and mounts every folder that contains a `plugin.json` file unless the folder contains a subfolder named `dist`. In that case, Grafana mounts the `dist` folder instead.',
)

export type Json = typeof JsonSchema.infer

export const ManagedSchema = type({ enabled: 'boolean', 'strategy?': 'string' })

export type Managed = typeof ManagedSchema.infer

export const FormattedApiPluginSchema = type({
  status: 'string',
  id: 'number',
  typeId: 'number',
  typeName: 'string',
  typeCode: 'string',
  slug: 'string',
  name: 'string',
  description: 'string',
  version: 'string',
  versionStatus: 'string',
  versionSignatureType: 'string',
  versionDistributionType: 'string',
  versionSignedByOrg: 'string',
  versionSignedByOrgName: 'string',
  userId: 'number',
  orgId: 'number',
  orgName: 'string',
  orgSlug: 'string',
  orgUrl: 'string',
  url: 'string',
  createdAt: 'string',
  updatedAt: 'string',
  'releaseCountLastYear?': 'number',
  'activeInstances?': 'number | null',
  downloads: 'number',
  verified: 'boolean',
  featured: 'number',
  internal: 'boolean',
  downloadSlug: 'string',
  popularity: 'number',
  'datasourceQueryCount?': 'number | null',
  signatureType: 'string',
  packages: type({}),
  links: type(LinksInnerSchema).array(),
  angularDetected: 'boolean',
  'licenseUrl?': 'string',
  'documentationUrl?': 'string',
  'json?': JsonSchema,
  'category?': 'string',
  'managed?': ManagedSchema,
  'hasDocumentation?': 'boolean',
  'prices?': type({}),
})

export type FormattedApiPlugin = typeof FormattedApiPluginSchema.infer

export const FormattedApiStackRegionAnyOfSchema = type({
  id: 'number',
  status: 'string',
  visibility: 'string',
  slug: 'string',
  name: 'string',
  publicName: 'string',
  description: 'string',
  provider: "'aws' | 'azure' | 'fedramp-palantir' | 'gcp' | 'metal'",
  createdAt: 'string',
  updatedAt: 'string | null',
  sortOrder: 'number',
})

export type FormattedApiStackRegionAnyOf = typeof FormattedApiStackRegionAnyOfSchema.infer

export const PdcPrivateConnectivityInfoAnyOfSchema = type(
  type({
    privateDNS: 'string',
    serviceName: 'string',
    'regions?': 'string[]',
    'endpointName?': 'string',
    'serviceId?': 'string',
    'availabilityZones?': 'string[]',
    'availabilityZoneIds?': 'string[]',
  }),
).or('null')

export type PdcPrivateConnectivityInfoAnyOf = typeof PdcPrivateConnectivityInfoAnyOfSchema.infer

export const PdcPrivateConnectivityInfoAnyOf1Schema = type(
  type({ serviceAttachment: 'string', domainNames: 'string[]', endpointName: 'string' }),
).or('null')

export type PdcPrivateConnectivityInfoAnyOf1 = typeof PdcPrivateConnectivityInfoAnyOf1Schema.infer

export const PdcPrivateConnectivityInfoAnyOf2Schema = type(
  type({ alias: 'string', 'endpointName?': 'string' }),
).or('null')

export type PdcPrivateConnectivityInfoAnyOf2 = typeof PdcPrivateConnectivityInfoAnyOf2Schema.infer

export const ApiAnyOfSchema = type({
  privateDNS: 'string',
  serviceName: 'string',
  'regions?': 'string[]',
  'endpointName?': 'string',
  'serviceId?': 'string',
  'availabilityZones?': 'string[]',
  'availabilityZoneIds?': 'string[]',
})

export type ApiAnyOf = typeof ApiAnyOfSchema.infer

export const ApiAnyOf1Schema = type({
  serviceAttachment: 'string',
  domainNames: 'string[]',
  endpointName: 'string',
})

export type ApiAnyOf1 = typeof ApiAnyOf1Schema.infer

export const ApiAnyOf2Schema = type({ alias: 'string', 'endpointName?': 'string' })

export type ApiAnyOf2 = typeof ApiAnyOf2Schema.infer

export const ApiSchema = type(type(ApiAnyOfSchema).or(ApiAnyOf1Schema)).or(ApiAnyOf2Schema)

export type Api = typeof ApiSchema.infer

export const GatewaySchema = type(type(ApiAnyOfSchema).or(ApiAnyOf1Schema)).or(ApiAnyOf2Schema)

export type Gateway = typeof GatewaySchema.infer

export const PdcPrivateConnectivityInfoAnyOf3Schema = type(
  type({ api: ApiSchema, gateway: GatewaySchema }),
).or('null')

export type PdcPrivateConnectivityInfoAnyOf3 = typeof PdcPrivateConnectivityInfoAnyOf3Schema.infer

export const MimirSchema = type(type(ApiAnyOfSchema).or(ApiAnyOf1Schema)).or(ApiAnyOf2Schema)

export type Mimir = typeof MimirSchema.infer

export const GraphiteSchema = type(type(ApiAnyOfSchema).or(ApiAnyOf1Schema)).or(ApiAnyOf2Schema)

export type Graphite = typeof GraphiteSchema.infer

export const OtlpSchema = type(
  type(PdcPrivateConnectivityInfoAnyOfSchema).or(PdcPrivateConnectivityInfoAnyOf1Schema),
).or(PdcPrivateConnectivityInfoAnyOf2Schema)

export type Otlp = typeof OtlpSchema.infer

export const PdcPrivateConnectivityInfoAnyOf4Schema = type(
  type({ mimir: MimirSchema, 'graphite?': GraphiteSchema, 'otlp?': OtlpSchema }),
).or('null')

export type PdcPrivateConnectivityInfoAnyOf4 = typeof PdcPrivateConnectivityInfoAnyOf4Schema.infer

export const PdcPrivateConnectivityInfoSchema = type(
  type(
    type(type(PdcPrivateConnectivityInfoAnyOfSchema).or(PdcPrivateConnectivityInfoAnyOf1Schema)).or(
      PdcPrivateConnectivityInfoAnyOf2Schema,
    ),
  ).or(PdcPrivateConnectivityInfoAnyOf3Schema),
).or(PdcPrivateConnectivityInfoAnyOf4Schema)

export type PdcPrivateConnectivityInfo = typeof PdcPrivateConnectivityInfoSchema.infer

export const OtlpPrivateConnectivityInfoSchema = type(
  type(
    type(type(PdcPrivateConnectivityInfoAnyOfSchema).or(PdcPrivateConnectivityInfoAnyOf1Schema)).or(
      PdcPrivateConnectivityInfoAnyOf2Schema,
    ),
  ).or(PdcPrivateConnectivityInfoAnyOf3Schema),
).or(PdcPrivateConnectivityInfoAnyOf4Schema)

export type OtlpPrivateConnectivityInfo = typeof OtlpPrivateConnectivityInfoSchema.infer

export const FormattedApiStackRegionAnyOf1Schema = type({
  stackStateServiceUrl: 'string',
  syntheticMonitoringApiUrl: 'string',
  insightsApiUrl: 'string',
  integrationsApiUrl: 'string',
  hostedExportersApiUrl: 'string',
  machineLearningApiUrl: 'string',
  llmGatewayUrl: 'string',
  assistantUrl: 'string',
  sigilUrl: 'string',
  agentO11YUrl: 'string',
  workflowEngineUrl: 'string',
  mobileGatewayUrl: 'string',
  slackServiceUrl: 'string',
  sensitiveDataUrl: 'string',
  incidentApiUrl: 'string',
  oncallApiUrl: 'string',
  faroEndpointUrl: 'string',
  pdcClusterSlug: 'string',
  pdcHostname: 'string',
  pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
  otlpHttpUrl: 'string | null',
  otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
  authApiUrl: 'string',
  authApiTokenSet: 'boolean',
  hgClusterId: 'number',
  hgClusterSlug: 'string',
  hgClusterName: 'string',
  hgClusterUrl: 'string',
  hmPromClusterId: 'number',
  hmPromClusterSlug: 'string',
  hmPromClusterName: 'string',
  hmPromClusterUrl: 'string',
  hmGraphiteClusterId: 'number',
  hmGraphiteClusterSlug: 'string',
  hmGraphiteClusterName: 'string',
  hmGraphiteClusterUrl: 'string',
  hlClusterId: 'number',
  hlClusterSlug: 'string',
  hlClusterName: 'string',
  hlClusterUrl: 'string',
  amClusterId: 'number',
  amClusterSlug: 'string',
  amClusterName: 'string',
  amClusterUrl: 'string',
  htClusterId: 'number',
  htClusterSlug: 'string',
  htClusterName: 'string',
  htClusterUrl: 'string',
  hpClusterId: 'number',
  hpClusterSlug: 'string',
  hpClusterName: 'string',
  hpClusterUrl: 'string',
  agmClusterId: 'number',
  agmClusterSlug: 'string',
  agmClusterName: 'string',
  agmClusterUrl: 'string',
  assertsGraphClusterId: 'number',
  assertsGraphClusterSlug: 'string',
  assertsGraphClusterName: 'string',
  'assertsGraphClusterApiUrl?': 'string | null',
  providerRegion: 'string',
  isStub: 'boolean',
  'geoLocation?': 'number[]',
  'countryCode?': 'string',
  complete: 'boolean',
  readyForStacks: 'boolean',
  'labels?': type({}),
  id: 'number',
  status: 'string',
  visibility: 'string',
  slug: 'string',
  name: 'string',
  publicName: 'string',
  description: 'string',
  provider: "'aws' | 'azure' | 'fedramp-palantir' | 'gcp' | 'metal'",
  createdAt: 'string',
  updatedAt: 'string | null',
  sortOrder: 'number',
})

export type FormattedApiStackRegionAnyOf1 = typeof FormattedApiStackRegionAnyOf1Schema.infer

export const FormattedApiStackRegionSchema = type(FormattedApiStackRegionAnyOfSchema).or(
  FormattedApiStackRegionAnyOf1Schema,
)

export type FormattedApiStackRegion = typeof FormattedApiStackRegionSchema.infer

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = type(
  type({ provider: "'aws' | 'azure' | 'gcp'", isLegacy: 'boolean' }),
).or('null')

export type FormattedOrgMembershipMarketplaceSubscription =
  typeof FormattedOrgMembershipMarketplaceSubscriptionSchema.infer

export const FormattedOrgMembershipGrafanaStaffAccessSchema = type(
  type({
    accessExpiresAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'ticketId?': 'string | null',
    'publicReason?': 'string | null',
  }),
).or('null')

export type FormattedOrgMembershipGrafanaStaffAccess =
  typeof FormattedOrgMembershipGrafanaStaffAccessSchema.infer

export const FormattedOrgMembershipSchema = type({
  id: 'number.integer',
  orgId: 'number.integer',
  userId: 'number.integer',
  status: 'number',
  createdAt: 'string',
  updatedAt: 'string | null',
  defaultOrg: 'number',
  role: "'Admin' | 'Editor' | 'None' | 'SSO Access' | 'Viewer'",
  privacy: 'number',
  billing: 'number',
  security: 'number',
  createdBy: 'string',
  updatedBy: 'string',
  orgName: 'string',
  orgSlug: 'string',
  orgUrl: 'string',
  grafanaCloud: '0 | 1 | 11 | 2 | 31 | 4 | 41 | 6 | 9',
  resellerId: 'number | null',
  contractTypeId: '0 | 1 | 2',
  allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
  hlUsage: 'number',
  hmCurrentGraphiteUsage: 'number',
  hmCurrentPrometheusUsage: 'number',
  hgDatasourceCnts: 'string',
  userFirstName: 'string',
  userLastName: 'string',
  userUsername: 'string',
  'userStatus?': "'active' | 'deleted' | 'pending' | 'unknown'",
  userEmail: 'string',
  userName: 'string',
  subscriptions: SubscriptionsSchema,
  marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
  'mfaEnabled?': 'boolean',
  'extraPermissions?': type(
    "'accesspolicies:write' | 'orgs:read' | 'support-ticket-comments:write' | 'support-tickets:read' | 'support-tickets:write'",
  ).array(),
  'grafanaStaffAccess?': FormattedOrgMembershipGrafanaStaffAccessSchema,
})

export type FormattedOrgMembership = typeof FormattedOrgMembershipSchema.infer

export const MarketplaceLicenseRenewalResponseSchema = type({ token: 'string' })

export type MarketplaceLicenseRenewalResponse = typeof MarketplaceLicenseRenewalResponseSchema.infer

export const ItemsInnerSchema = type({ month: 'number', year: 'number' })

export type ItemsInner = typeof ItemsInnerSchema.infer

export const OrgBilledUsageHistorySchema = type({
  '$schema?': type('string').describe('A URL to the JSON Schema for this object.'),
  items: type(ItemsInnerSchema).array(),
})

export type OrgBilledUsageHistory = typeof OrgBilledUsageHistorySchema.infer

export const ItemsInner1Schema = type({
  id: 'number.integer',
  orgId: 'number.integer',
  userId: 'number.integer',
  status: 'number',
  createdAt: 'string',
  updatedAt: 'string | null',
  defaultOrg: 'number',
  role: "'Admin' | 'Editor' | 'None' | 'SSO Access' | 'Viewer'",
  privacy: 'number',
  billing: 'number',
  security: 'number',
  createdBy: 'string',
  updatedBy: 'string',
  orgName: 'string',
  orgSlug: 'string',
  orgUrl: 'string',
  grafanaCloud: '0 | 1 | 11 | 2 | 31 | 4 | 41 | 6 | 9',
  resellerId: 'number | null',
  contractTypeId: '0 | 1 | 2',
  allowGCloudTrial: 'boolean',
  hlUsage: 'number',
  hmCurrentGraphiteUsage: 'number',
  hmCurrentPrometheusUsage: 'number',
  hgDatasourceCnts: 'string',
  userFirstName: 'string',
  userLastName: 'string',
  userUsername: 'string',
  'userStatus?': "'active' | 'deleted' | 'pending' | 'unknown'",
  userEmail: 'string',
  userName: 'string',
  subscriptions: SubscriptionsSchema,
  marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
  'mfaEnabled?': 'boolean',
  'extraPermissions?': type(
    "'accesspolicies:write' | 'orgs:read' | 'support-ticket-comments:write' | 'support-tickets:read' | 'support-tickets:write'",
  ).array(),
  'grafanaStaffAccess?': FormattedOrgMembershipGrafanaStaffAccessSchema,
})

export type ItemsInner1 = typeof ItemsInner1Schema.infer

export const OrgMemberListResponseSchema = type({
  'total?': 'number',
  'pages?': 'number',
  'page?': 'number',
  'perPage?': 'number',
  'totalCount?': 'number',
  'orderBy?': 'string',
  'direction?': 'string',
  'cursor?': 'number',
  'nextCursor?': 'number',
  items: type(ItemsInner1Schema).array(),
  links: type(LinksInnerSchema).array(),
})

export type OrgMemberListResponse = typeof OrgMemberListResponseSchema.infer

export const StackRegionV1Schema = type({
  description: 'string | null',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of the region'),
  name: 'string',
  provider: 'string',
  publicName: 'string | null',
  slug: type('string').describe('slug of the region'),
  visibility: "'public' | 'private' | 'customer-restricted'",
  '+': 'reject',
})

export type StackRegionV1 = typeof StackRegionV1Schema.infer

export const APIListResponseStackRegionV1Schema = type({
  items: type(type(StackRegionV1Schema).array()).or('null'),
  '+': 'reject',
})

export type APIListResponseStackRegionV1 = typeof APIListResponseStackRegionV1Schema.infer

export const BasicPrivateConnectivityInfoSchema = type({
  'alias?': 'string',
  'availabilityZoneIds?': 'string[] | null',
  'availabilityZones?': 'string[] | null',
  'domainNames?': 'string[] | null',
  'endpointName?': 'string',
  'privateDNS?': 'string',
  'regions?': 'string[] | null',
  'serviceAttachment?': 'string',
  'serviceName?': 'string',
  '+': 'reject',
})

export type BasicPrivateConnectivityInfo = typeof BasicPrivateConnectivityInfoSchema.infer

export const CreateServiceAccountBodyIsDisabledSchema = type(
  'boolean | number.integer | string',
).describe('whether the service account is disabled')

export type CreateServiceAccountBodyIsDisabled =
  typeof CreateServiceAccountBodyIsDisabledSchema.infer

export const CreateServiceAccountBodySchema = type({
  'isDisabled?': CreateServiceAccountBodyIsDisabledSchema,
  name: type('string').describe('service account name'),
  role: type('string').describe("the service account's role"),
  '+': 'reject',
})

export type CreateServiceAccountBody = typeof CreateServiceAccountBodySchema.infer

export const CreateServiceAccountTokenBodySchema = type({
  name: type('string').describe('service account token name'),
  'secondsToLive?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('seconds until expiry; omit for no expiry'),
  '+': 'reject',
})

export type CreateServiceAccountTokenBody = typeof CreateServiceAccountTokenBodySchema.infer

export const ErrorPayloadSchema = type({
  code: 'string',
  message: 'string',
  requestId: 'string',
  statusCode: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type ErrorPayload = typeof ErrorPayloadSchema.infer

export const StackConnectionAppPlatformV1Schema = type({
  'caData?': 'string',
  url: 'string',
  '+': 'reject',
})

export type StackConnectionAppPlatformV1 = typeof StackConnectionAppPlatformV1Schema.infer

export const StackConnectionPdcV1Schema = type({
  api: BasicPrivateConnectivityInfoSchema,
  gateway: BasicPrivateConnectivityInfoSchema,
  '+': 'reject',
})

export type StackConnectionPdcV1 = typeof StackConnectionPdcV1Schema.infer

export const InstanceConnectionTenantSchema = type({
  'allowlistUrl?': type('string').describe('Allowlist API endpoint'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('tenant id'),
  'info?': BasicPrivateConnectivityInfoSchema,
  ipAllowListCNAME: type('string | null').describe('IP allow list CNAME'),
  type: type('string').describe('tenant type'),
  '+': 'reject',
})

export type InstanceConnectionTenant = typeof InstanceConnectionTenantSchema.infer

export const FormattedApiInstancePrivateConnectivityInfoSchema = type({
  'otlp?': BasicPrivateConnectivityInfoSchema,
  'pdc?': StackConnectionPdcV1Schema,
  tenants: type(type(InstanceConnectionTenantSchema).array()).or('null'),
  '+': 'reject',
})

export type FormattedApiInstancePrivateConnectivityInfo =
  typeof FormattedApiInstancePrivateConnectivityInfoSchema.infer

export const FormattedApiInstanceConnectionsSchema = type({
  'appPlatform?': StackConnectionAppPlatformV1Schema,
  'influxUrl?': 'string',
  'oncallApiUrl?': 'string',
  otlpHttpUrl: 'string | null',
  otlpMultiAZ: 'boolean',
  privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
  'syntheticMonitoringApiUrl?': 'string',
  '+': 'reject',
})

export type FormattedApiInstanceConnections = typeof FormattedApiInstanceConnectionsSchema.infer

export const InstanceUserSchema = type({
  createdAt: type('string').describe('when the user was created'),
  email: type('string').describe('email of the user'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of the user'),
  isServiceAccount: type('boolean').describe('whether the user is a service account'),
  lastSeenAt: type('string | null').describe('when the user was last seen, null if never'),
  login: type('string').describe('login/username of the user'),
  name: type('string').describe('full name of the user'),
  role: type('string').describe('role of the user on the instance'),
  updatedAt: type('string').describe('when the user was last updated'),
  '+': 'reject',
})

export type InstanceUser = typeof InstanceUserSchema.infer

export const InstanceUsersResponseSchema = type({
  items: type(type(InstanceUserSchema).array()).or('null').describe("the instance's users"),
  '+': 'reject',
})

export type InstanceUsersResponse = typeof InstanceUsersResponseSchema.infer

export const NewApiKeyResultSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('service account token id'),
  key: type('string').describe('the generated service account token secret'),
  name: type('string').describe('service account token name'),
  '+': 'reject',
})

export type NewApiKeyResult = typeof NewApiKeyResultSchema.infer

export const StackV1Schema = type({
  deleteProtection: type('boolean').describe('protection active or not for the stack'),
  description: type('string | null').describe('description of the stack'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of the stack'),
  labels: type({ '[string]': 'string' }).describe('labels to add to the stack'),
  name: type('string').describe('of the stack'),
  orgId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('id of the org'),
  orgSlug: type('string').describe('org owning the stack'),
  region: type('string').describe('region of the stack'),
  slug: type('string').describe('slug of the stack'),
  url: type('string').describe('url for the stack'),
  '+': 'reject',
})

export type StackV1 = typeof StackV1Schema.infer

export const PaginatedResponseStackV1Schema = type({
  items: type(type(StackV1Schema).array())
    .or('null')
    .describe('items requested for the current page'),
  page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('index of the current page (starting on 1)'),
  pageSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('applied page size'),
  pages: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('number of pages'),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total of amount of items matching the request'),
  '+': 'reject',
})

export type PaginatedResponseStackV1 = typeof PaginatedResponseStackV1Schema.infer

export const ServiceAccountDTOSchema = type({
  'accessControl?': type({ '[string]': 'boolean' }).describe('resolved access control permissions'),
  avatarUrl: type('string').describe("the service account's avatar url"),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('service account id'),
  isDisabled: type('boolean').describe('whether the service account is disabled'),
  'isExternal?': type('boolean').describe('whether the service account is externally managed'),
  login: type('string').describe('service account login'),
  name: type('string').describe('service account name'),
  orgId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('grafana org id the service account belongs to'),
  role: type('string').describe("the service account's role"),
  tokens: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('number of tokens on the service account'),
  'uid?': type('string').describe('service account uid'),
  '+': 'reject',
})

export type ServiceAccountDTO = typeof ServiceAccountDTOSchema.infer

export const ServiceAccountProfileDTOSchema = type({
  'accessControl?': type({ '[string]': 'boolean' }).describe('resolved access control permissions'),
  avatarUrl: type('string').describe("the service account's avatar url"),
  createdAt: type('string').describe('when the service account was created (RFC3339)'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('service account id'),
  isDisabled: type('boolean').describe('whether the service account is disabled'),
  'isExternal?': type('boolean').describe('whether the service account is externally managed'),
  login: type('string').describe('service account login'),
  name: type('string').describe('service account name'),
  orgId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('grafana org id the service account belongs to'),
  'requiredBy?': type('string').describe('the external service requiring this service account'),
  role: type('string').describe("the service account's role"),
  teams: type('string[] | null').describe('names of the teams the service account belongs to'),
  'tokens?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('number of tokens on the service account'),
  'uid?': type('string').describe('service account uid'),
  updatedAt: type('string').describe('when the service account was last updated (RFC3339)'),
  '+': 'reject',
})

export type ServiceAccountProfileDTO = typeof ServiceAccountProfileDTOSchema.infer

export const ServiceAccountSearchResponseSchema = type({
  page: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the current page number'),
  perPage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the number of service accounts per page'),
  serviceAccounts: type(ServiceAccountDTOSchema).array().describe('service accounts on this page'),
  totalCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('total number of service accounts matching the query'),
  '+': 'reject',
})

export type ServiceAccountSearchResponse = typeof ServiceAccountSearchResponseSchema.infer

export const StackCheckReadinessV1Schema = type({
  ready: type('boolean').describe('true if the stack can be used already, false otherwise'),
  '+': 'reject',
})

export type StackCheckReadinessV1 = typeof StackCheckReadinessV1Schema.infer

export const StackCheckRequestV1Schema = type({
  'org?': type('string').describe('org owning the stack'),
  url: type('string').describe('url for the stack'),
  '+': 'reject',
})

export type StackCheckRequestV1 = typeof StackCheckRequestV1Schema.infer

export const StackCheckV1Schema = type({
  slug: type('string').describe('slug of the stack'),
  url: type('string').describe('url for the stack'),
  '+': 'reject',
})

export type StackCheckV1 = typeof StackCheckV1Schema.infer

export const StackConnectionOtlpV1Schema = type({
  multiAZ: type('boolean').describe('whether OTLP is multi-AZ'),
  'privateConnectivityInfo?': BasicPrivateConnectivityInfoSchema,
  'url?': type('string').describe('OTLP HTTP endpoint URL'),
  '+': 'reject',
})

export type StackConnectionOtlpV1 = typeof StackConnectionOtlpV1Schema.infer

export const StackConnectionServicesV1Schema = type({
  'influxUrl?': 'string',
  'oncallApiUrl?': 'string',
  'syntheticMonitoringApiUrl?': 'string',
  '+': 'reject',
})

export type StackConnectionServicesV1 = typeof StackConnectionServicesV1Schema.infer

export const StackConnectionTenantV1Schema = type({
  'allowlistUrl?': type('string').describe('Allowlist API endpoint'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('tenant id'),
  'privateConnectivityInfo?': BasicPrivateConnectivityInfoSchema,
  type: type('string').describe('tenant type'),
  'url?': type('string').describe('URL for the tenant'),
  '+': 'reject',
})

export type StackConnectionTenantV1 = typeof StackConnectionTenantV1Schema.infer

export const StackConnectionsV1Schema = type({
  'appPlatform?': StackConnectionAppPlatformV1Schema,
  'otlp?': StackConnectionOtlpV1Schema,
  'pdc?': StackConnectionPdcV1Schema,
  'services?': StackConnectionServicesV1Schema,
  tenants: type(type(StackConnectionTenantV1Schema).array()).or('null'),
  '+': 'reject',
})

export type StackConnectionsV1 = typeof StackConnectionsV1Schema.infer

export const StackCreateRequestV1Schema = type({
  'deleteProtection?': type('boolean | null').describe('protection active or not for the stack'),
  'description?': type('string | null').describe('description of the stack'),
  'labels?': type({ '[string]': 'string' }).describe('labels to add to the stack'),
  name: type('string').describe('of the stack'),
  org: type('string').describe('org owning the stack'),
  'plugins?': type('string[] | null').describe('plugins to install to the stack'),
  region: type('string').describe('region of the stack'),
  slug: type('string').describe('slug of the stack'),
  'stackType?': type('string').describe('type of the stack'),
  'url?': type('string | null').describe('url for the stack'),
  '+': 'reject',
})

export type StackCreateRequestV1 = typeof StackCreateRequestV1Schema.infer

export const StackUpdateRequestV1Schema = type({
  'deleteProtection?': type('boolean | null').describe('protection active or not for the stack'),
  'description?': type('string | null').describe('description of the stack'),
  'labels?': type({ '[string]': 'string' }).describe('labels to add to the stack'),
  'name?': type('string | null').describe('of the stack'),
  'slug?': type('string | null').describe('slug of the stack'),
  'url?': type('string | null').describe('url for the stack'),
  '+': 'reject',
})

export type StackUpdateRequestV1 = typeof StackUpdateRequestV1Schema.infer

export const TokenDTOSchema = type({
  created: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('when the token was created (RFC3339)'),
  expiration: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('when the token expires (RFC3339)'),
  hasExpired: type('boolean').describe('whether the token has expired'),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('service account token id'),
  isRevoked: type('boolean | null').describe('whether the token has been revoked'),
  lastUsedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('when the token was last used (RFC3339)'),
  name: type('string').describe('service account token name'),
  secondsUntilExpiration: type('number | null').describe('seconds until the token expires'),
  '+': 'reject',
})

export type TokenDTO = typeof TokenDTOSchema.infer

export const FormattedApiApiKeyIdSchema = type('string | number')

export type FormattedApiApiKeyId = typeof FormattedApiApiKeyIdSchema.infer

export const FormattedApiApiKeySchema = type({ 'id?': FormattedApiApiKeyIdSchema })

export type FormattedApiApiKey = typeof FormattedApiApiKeySchema.infer

export const FormattedApiApiKeyListResponseItemsInnerSchema = type({
  'id?': FormattedApiApiKeyIdSchema,
})

export type FormattedApiApiKeyListResponseItemsInner =
  typeof FormattedApiApiKeyListResponseItemsInnerSchema.infer

export const FormattedApiApiKeyListResponseSchema = type({
  'items?': type(FormattedApiApiKeyListResponseItemsInnerSchema).array(),
})

export type FormattedApiApiKeyListResponse = typeof FormattedApiApiKeyListResponseSchema.infer

export const GetInstances200ResponseSchema = type({
  items: type(FormattedApiInstanceSchema).array(),
  orderBy: 'string',
  direction: "'asc' | 'desc'",
  total: 'number',
  pages: 'number',
  pageSize: 'number',
  page: 'number',
})

export type GetInstances200Response = typeof GetInstances200ResponseSchema.infer

export const PostInstancesRequestSchema = type({
  'adminUserInstance?': 'boolean',
  'agmCluster?': 'string',
  'alerts?': 'boolean',
  'amCluster?': 'string',
  'cluster?': 'string',
  'deleteProtection?': 'boolean',
  'description?': 'string',
  'eventsCluster?': 'string',
  'grafanaSqlCluster?': 'string',
  'graphite?': 'boolean',
  'hlCluster?': 'string',
  'hmGraphiteCluster?': 'string',
  'hmPromCluster?': 'string',
  'hosted?': 'boolean',
  'hpCluster?': 'string',
  'htCluster?': 'string',
  'issueLink?': 'string',
  'k6OrgId?': 'number.integer',
  'labels?': type({ '[string]': 'string' }),
  'logs?': 'boolean',
  name: 'string',
  'org?': 'string',
  'plan?':
    "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
  'plugins?': 'string[]',
  'prometheus?': 'boolean',
  'publicInstance?': 'boolean',
  'reasonType?':
    "'bug' | 'securityVulnerability' | 'customerUpgradeShy' | 'customerBreaksUseCase' | 'customerRequest' | 'other'",
  'region?': 'string',
  'slug?': 'string',
  'stackType?': 'string',
  'url?': 'string',
  'usernameOrEmail?': 'string',
  'version?': 'string',
  'waitForReadiness?': 'boolean',
})

export type PostInstancesRequest = typeof PostInstancesRequestSchema.infer

export const PostInstanceRequestSchema = type({
  'alerts?': 'boolean',
  'deleteProtection?': 'boolean',
  'description?': 'string',
  'graphite?': 'boolean',
  'issueLink?': 'string',
  'k6OrgId?': 'number.integer | null',
  'labels?': type({ '[string]': 'string' }),
  'logs?': 'boolean',
  'name?': 'string',
  'plan?':
    "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
  'prometheus?': 'boolean',
  'reasonType?':
    "'bug' | 'securityVulnerability' | 'customerUpgradeShy' | 'customerBreaksUseCase' | 'customerRequest' | 'other'",
  'slug?': 'string',
  'url?': 'string',
  'version?': 'string',
  'waitForReadiness?': 'boolean',
})

export type PostInstanceRequest = typeof PostInstanceRequestSchema.infer

export const GetInstancePlugins200ResponseSchema = type({
  items: type(FormattedApiInstancePluginSchema).array(),
  orderBy: 'string',
  direction: "'asc' | 'desc'",
  total: 'number',
  pages: 'number',
  pageSize: 'number',
  page: 'number',
})

export type GetInstancePlugins200Response = typeof GetInstancePlugins200ResponseSchema.infer

export const PostInstancePluginsRequestSchema = type({
  'noRestart?': 'boolean',
  plugin: 'string',
  'version?': 'string',
})

export type PostInstancePluginsRequest = typeof PostInstancePluginsRequestSchema.infer

export const PostInstancePluginRequestSchema = type({
  'noRestart?': 'boolean',
  'version?': 'string',
})

export type PostInstancePluginRequest = typeof PostInstancePluginRequestSchema.infer

export const GetOrgStackRegions200ResponseSchema = type({
  items: type(FormattedApiOrgStackRegionSchema).array(),
  orderBy: 'string',
  direction: "'asc' | 'desc'",
  total: 'number',
  pages: 'number',
  pageSize: 'number',
  page: 'number',
})

export type GetOrgStackRegions200Response = typeof GetOrgStackRegions200ResponseSchema.infer

export const GetOrgBilledUsage200ResponseSchema = type({
  items: type(BilledUsageSchema).array(),
  orderBy: 'string',
  direction: "'asc' | 'desc'",
  total: 'number',
  pages: 'number',
  pageSize: 'number',
  page: 'number',
})

export type GetOrgBilledUsage200Response = typeof GetOrgBilledUsage200ResponseSchema.infer

export const PostOrgMembersRequestSchema = type({
  'billing?': 'number.integer',
  'privacy?': 'string',
  'role?': 'string',
  'security?': 'number.integer',
  username: 'string',
})

export type PostOrgMembersRequest = typeof PostOrgMembersRequestSchema.infer

export const PostOrgMemberRequestSchema = type({
  'billing?': 'number.integer',
  'defaultOrg?': 'string',
  'privacy?': 'string',
  'role?': 'string',
  'security?': 'number.integer',
})

export type PostOrgMemberRequest = typeof PostOrgMemberRequestSchema.infer

export const UpdateOrgSettingsRequestSchema = type({
  'aiDataSharingOptOut?': 'boolean | null',
  'allowedInviteDomains?': 'string | null',
  'disableTokenExpirationEmails?': 'boolean | null',
  'maxTokenExpirationDays?': 'number.integer | null',
  'mfaAdminRecoveryOnly?': 'boolean | null',
  'mfaRequired?': 'boolean | null',
})

export type UpdateOrgSettingsRequest = typeof UpdateOrgSettingsRequestSchema.infer

export const RenewMarketplaceLicenseRequestSchema = type({
  token: type('string').narrow(
    (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
  ),
})

export type RenewMarketplaceLicenseRequest = typeof RenewMarketplaceLicenseRequestSchema.infer

export const GetStackRegions200ResponseSchema = type({
  items: type(FormattedApiStackRegionSchema).array(),
  orderBy: 'string',
  direction: "'asc' | 'desc'",
  total: 'number',
  pages: 'number',
  pageSize: 'number',
  page: 'number',
})

export type GetStackRegions200Response = typeof GetStackRegions200ResponseSchema.infer

export const GetAccessPolicies200ResponseSchema = type({
  'items?': type(AuthAccessPolicySchema).array(),
})

export type GetAccessPolicies200Response = typeof GetAccessPolicies200ResponseSchema.infer

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = type({
  'maxEntriesLimitPerQuery?': 'number.integer | null',
  'maxQueryBytesRead?': 'string | null',
  'maxQueryInterval?': 'string | null',
  'maxQueryLength?': 'string | null',
  'maxQueryLookback?': 'string | null',
  'maxQueryTime?': 'string | null',
  'minimumLabelsNumber?': 'number.integer | null',
  'requiredLabels?': 'string[] | null',
})

export type PostAccessPoliciesRequestAttributesLokiQueryPolicy =
  typeof PostAccessPoliciesRequestAttributesLokiQueryPolicySchema.infer

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = type({
  'limitedHosts?': 'string[] | null',
})

export type PostAccessPoliciesRequestAttributesPdcConfiguration =
  typeof PostAccessPoliciesRequestAttributesPdcConfigurationSchema.infer

export const PostAccessPoliciesRequestAttributesSchema = type(
  type({
    'lokiQueryPolicy?': PostAccessPoliciesRequestAttributesLokiQueryPolicySchema,
    'pdcConfiguration?': PostAccessPoliciesRequestAttributesPdcConfigurationSchema,
  }),
).or('null')

export type PostAccessPoliciesRequestAttributes =
  typeof PostAccessPoliciesRequestAttributesSchema.infer

export const PostAccessPoliciesRequestConditionsSchema = type(
  type({ 'allowedSubnets?': 'string[] | null' }),
).or('null')

export type PostAccessPoliciesRequestConditions =
  typeof PostAccessPoliciesRequestConditionsSchema.infer

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = type({
  selector: 'string',
})

export type PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner =
  typeof PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema.infer

export const PostAccessPoliciesRequestRealmsInnerSchema = type({
  identifier: 'string',
  'labelPolicies?': type(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema).array(),
  type: "'stack' | 'org'",
})

export type PostAccessPoliciesRequestRealmsInner =
  typeof PostAccessPoliciesRequestRealmsInnerSchema.infer

export const PostAccessPoliciesRequestSchema = type({
  'attributes?': PostAccessPoliciesRequestAttributesSchema,
  'conditions?': PostAccessPoliciesRequestConditionsSchema,
  'displayName?': 'string',
  name: 'string',
  realms: type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
  scopes: 'string[]',
})

export type PostAccessPoliciesRequest = typeof PostAccessPoliciesRequestSchema.infer

export const PostAccessPolicyRequestSchema = type({
  'attributes?': PostAccessPoliciesRequestAttributesSchema,
  'conditions?': PostAccessPoliciesRequestConditionsSchema,
  'displayName?': 'string',
  'realms?': type(PostAccessPoliciesRequestRealmsInnerSchema).array(),
  'scopes?': 'string[]',
  'status?': 'string',
})

export type PostAccessPolicyRequest = typeof PostAccessPolicyRequestSchema.infer

export const PostTokensRequestSchema = type({
  accessPolicyId: 'string',
  'displayName?': 'string',
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  name: 'string',
})

export type PostTokensRequest = typeof PostTokensRequestSchema.infer

export const PostTokenRequestSchema = type({
  'displayName?': 'string',
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
})

export type PostTokenRequest = typeof PostTokenRequestSchema.infer

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'cluster?': 'string',
      'clusterIdIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'direction?': "'asc' | 'desc'",
      'hosted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': 'string',
      'idIn?': 'string',
      'idMin?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'includeLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePromCurrentActiveSeries?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': 'string',
      'nameIn?': 'string',
      'orderBy?':
        "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
      'orgId?': 'string',
      'orgIdIn?': 'string',
      'orgSlug?': 'string',
      'orgSlugIn?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'plan?': 'string',
      'planIn?': 'string',
      'planNot?': 'string',
      'region?': 'string',
      'regionIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'slug?': 'string',
      'slugIn?': 'string',
      'status?': 'string',
      'updatedOrCreatedAtMin?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': 'string',
      'version?': 'string',
      'versionIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versionNot?': 'string',
      'versionNotIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetInstances200ResponseSchema['~standard'] },
})

export const postInstancesHandler = defineHandler({
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostInstancesRequestSchema['~standard'] },
  response: { '~standard': FormattedApiInstanceSchema['~standard'] },
})

export const getInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': FormattedApiInstanceSchema['~standard'] },
})

export const postInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostInstanceRequestSchema['~standard'] },
  response: { '~standard': FormattedApiInstanceSchema['~standard'] },
})

export const deleteInstancesInstanceIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  response: { '~standard': FormattedApiInstanceSchema['~standard'] },
})

export const getInstancesInstanceIdPluginsHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'direction?': "'asc' | 'desc'",
      'orderBy?': "'instanceId' | 'pluginId' | 'pluginSlug' | 'pluginName'",
    })['~standard'],
  },
  response: { '~standard': GetInstancePlugins200ResponseSchema['~standard'] },
})

export const postInstancesInstanceIdPluginsHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostInstancePluginsRequestSchema['~standard'] },
  response: { '~standard': FormattedApiInstancePluginSchema['~standard'] },
})

export const getInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string', pluginSlugOrId: 'string' })['~standard'] },
  response: { '~standard': FormattedApiInstancePluginSchema['~standard'] },
})

export const postInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string', pluginSlugOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostInstancePluginRequestSchema['~standard'] },
  response: { '~standard': FormattedApiInstancePluginSchema['~standard'] },
})

export const deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string', pluginSlugOrId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'noRestart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  response: { '~standard': FormattedApiInstancePluginSchema['~standard'] },
})

export const getInstancesInstanceIdReadinessHandler = defineHandler({
  param: { '~standard': type({ instanceId: 'string' })['~standard'] },
  response: { '~standard': FormattedApiInstanceReadinessSchema['~standard'] },
})

export const getInstancesInstanceIdConnectionsHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: type('string').describe('id or slug of the instance') })[
      '~standard'
    ],
  },
  response: { '~standard': FormattedApiInstanceConnectionsSchema['~standard'] },
})

export const postInstancesInstanceIdApiServiceaccountsHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: type('string').describe('id or slug of the instance') })[
      '~standard'
    ],
  },
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  json: { '~standard': CreateServiceAccountBodySchema['~standard'] },
  response: { '~standard': ServiceAccountDTOSchema['~standard'] },
})

export const getInstancesInstanceIdApiServiceaccountsSearchHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: type('string').describe('id or slug of the instance') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'perpage?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('number of service accounts per page'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page number to return'),
      'query?': type('string').describe('filter by service account name or login'),
    })['~standard'],
  },
  response: { '~standard': ServiceAccountSearchResponseSchema['~standard'] },
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
    })['~standard'],
  },
  response: { '~standard': ServiceAccountProfileDTOSchema['~standard'] },
})

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler({
  param: {
    '~standard': type({
      instanceId: type('string').describe('id or slug of the instance'),
      serviceAccountId: type('string').describe('id of the service account'),
    })['~standard'],
  },
  response: { '~standard': type(TokenDTOSchema).array()['~standard'] },
})

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler(
  {
    param: {
      '~standard': type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
    json: { '~standard': CreateServiceAccountTokenBodySchema['~standard'] },
    response: { '~standard': NewApiKeyResultSchema['~standard'] },
  },
)

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        instanceId: type('string').describe('id or slug of the instance'),
        serviceAccountId: type('string').describe('id of the service account'),
        tokenId: type('string').describe('id of the service account token'),
      })['~standard'],
    },
    header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  })

export const getInstancesInstanceIdUsersHandler = defineHandler({
  param: {
    '~standard': type({ instanceId: type('string').describe('id or slug of the instance') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'active?': type('string').describe(
        'only return users seen in the last month, ignored when activeSince is set',
      ),
      'activeSince?': type('string').describe('only return users seen since this timestamp'),
      'includeInternal?': type('string').describe('include Grafana Labs internal users'),
    })['~standard'],
  },
  response: { '~standard': InstanceUsersResponseSchema['~standard'] },
})

export const getOrgStackRegionsHandler = defineHandler({
  query: {
    '~standard': type({
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'regionSlugOrId?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetOrgStackRegions200ResponseSchema['~standard'] },
})

export const getOrgsOrgSlugOrIdBilledUsageHandler = defineHandler({
  param: { '~standard': type({ orgSlugOrId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      month: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'csv'",
    })['~standard'],
  },
  response: { '~standard': GetOrgBilledUsage200ResponseSchema['~standard'] },
})

export const getOrgsOrgSlugOrIdBilledUsageHistoryHandler = defineHandler({
  param: { '~standard': type({ orgSlugOrId: 'string' })['~standard'] },
  response: { '~standard': OrgBilledUsageHistorySchema['~standard'] },
})

export const getOrgsOrgSlugInstancesHandler = defineHandler({
  param: { '~standard': type({ orgSlug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cluster?': 'string',
      'direction?': "'asc' | 'desc'",
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'idIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'name?': 'string',
      'nameIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orderBy?':
        "'id' | 'name' | 'version' | 'createdAt' | 'runningVersion' | 'billingActiveUsers' | 'billingGrafanaActiveUsers' | 'billingOnCallActiveUsers' | 'currentActiveUsers' | 'currentActiveAdminUsers' | 'currentActiveEditorUsers' | 'currentActiveViewerUsers'",
      'plan?':
        "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
      'planIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'free' | 'free-trial' | 'gcloud' | 'enterprise' | 'advanced' | 'payg' | 'fedramp' | 'trial' | 'logsdemo' | 'starter' | 'starter-prom' | 'basic' | 'basic-prom' | 'bundled' | 'fog'",
        ).array(),
      ),
      'planNot?': 'string',
      'slug?': 'string',
      'slugIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'url?': 'string',
      'urlIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetInstances200ResponseSchema['~standard'] },
})

export const getOrgsSlugOrIdHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
  response: { '~standard': FormattedApiOrgPublicSchema['~standard'] },
})

export const getOrgsSlugOrIdCheckVisibilityHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
})

export const getOrgsSlugOrIdMembersHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'billing?': 'string',
      'direction?': 'string',
      'orderBy?': 'string',
      'privacy?': 'string',
      'privacyIn?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrgMemberListResponseSchema['~standard'] },
})

export const postOrgsSlugOrIdMembersHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostOrgMembersRequestSchema['~standard'] },
  response: { '~standard': FormattedOrgMembershipSchema['~standard'] },
})

export const getOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string', usernameOrId: 'string' })['~standard'] },
  response: { '~standard': FormattedOrgMembershipSchema['~standard'] },
})

export const postOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string', usernameOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostOrgMemberRequestSchema['~standard'] },
  response: { '~standard': FormattedOrgMembershipSchema['~standard'] },
})

export const deleteOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string', usernameOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
})

export const getOrgsSlugOrIdSettingsHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
  response: { '~standard': FormattedApiOrgSettingsSchema['~standard'] },
})

export const postOrgsSlugOrIdSettingsHandler = defineHandler({
  param: { '~standard': type({ slugOrId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': UpdateOrgSettingsRequestSchema['~standard'] },
  response: { '~standard': FormattedApiOrgSettingsSchema['~standard'] },
})

export const postPluginsMarketplaceLicensesRenewHandler = defineHandler({
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': RenewMarketplaceLicenseRequestSchema['~standard'] },
  response: { '~standard': MarketplaceLicenseRenewalResponseSchema['~standard'] },
})

export const getPluginsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  query: { '~standard': type({ 'version?': 'string' })['~standard'] },
  response: { '~standard': FormattedApiPluginSchema['~standard'] },
})

export const getStackRegionsHandler = defineHandler({
  query: {
    '~standard': type({
      'countryCode?': 'string',
      'direction?': "'asc' | 'desc'",
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'idIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orderBy?': "'id' | 'createdAt' | 'updatedAt' | 'sortOrder'",
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
      'providerRegion?': 'string',
      'slug?': 'string',
      'slugIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': GetStackRegions200ResponseSchema['~standard'] },
})

export const getStackRegionsClosestHandler = defineHandler({
  query: {
    '~standard': type({
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': "'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'",
    })['~standard'],
  },
  response: { '~standard': FormattedApiStackRegionSchema['~standard'] },
})

export const getV1AccesspoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      region: 'string',
      'name?': 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageCursor?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'realmIdentifier?': 'string',
      'realmType?': 'string',
      'status?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetAccessPolicies200ResponseSchema['~standard'] },
})

export const postV1AccesspoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostAccessPoliciesRequestSchema['~standard'] },
  response: { '~standard': AuthAccessPolicySchema['~standard'] },
})

export const getV1AccesspoliciesConfigHandler = defineHandler({
  query: {
    '~standard': type({
      region: 'string',
      'includeOrgMetadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccessPoliciesConfigSchema['~standard'] },
})

export const getV1AccesspoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AuthAccessPolicySchema['~standard'] },
})

export const postV1AccesspoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostAccessPolicyRequestSchema['~standard'] },
  response: { '~standard': AuthAccessPolicySchema['~standard'] },
})

export const deleteV1AccesspoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
})

export const getV1TokensHandler = defineHandler({
  query: {
    '~standard': type({
      region: 'string',
      'accessPolicyId?': 'string',
      'accessPolicyIds?': 'string',
      'accessPolicyName?': 'string',
      'accessPolicyRealmIdentifier?': 'string',
      'accessPolicyRealmType?': 'string',
      'accessPolicyStatus?': 'string',
      'expiresAfter?': 'string',
      'expiresBefore?': 'string',
      'includeExpired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageCursor?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccessPolicyListResponseSchema['~standard'] },
})

export const postV1TokensHandler = defineHandler({
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostTokensRequestSchema['~standard'] },
  response: { '~standard': AuthTokenWithSecretSchema['~standard'] },
})

export const getV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AuthTokenSchema['~standard'] },
})

export const postV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  json: { '~standard': PostTokenRequestSchema['~standard'] },
  response: { '~standard': AuthTokenSchema['~standard'] },
})

export const deleteV1TokensIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      region: 'string',
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getV1StacksHandler = defineHandler({
  query: {
    '~standard': type({
      org: type('string').describe('slug of the org to restrict the search to'),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page to retrieve'),
      pageSize: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('page size to retrieve'),
    })['~standard'],
  },
  response: { '~standard': PaginatedResponseStackV1Schema['~standard'] },
})

export const postV1StacksHandler = defineHandler({
  json: { '~standard': StackCreateRequestV1Schema['~standard'] },
  response: { '~standard': StackV1Schema['~standard'] },
})

export const postV1StacksCheckUrlHandler = defineHandler({
  json: { '~standard': StackCheckRequestV1Schema['~standard'] },
  response: { '~standard': StackCheckV1Schema['~standard'] },
})

export const getV1StacksIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({ idOrSlug: type('string').describe('id of the stack to get') })['~standard'],
  },
  response: { '~standard': StackV1Schema['~standard'] },
})

export const postV1StacksIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({ idOrSlug: type('string').describe('id of the stack to update') })[
      '~standard'
    ],
  },
  json: { '~standard': StackUpdateRequestV1Schema['~standard'] },
  response: { '~standard': StackV1Schema['~standard'] },
})

export const deleteV1StacksIdOrSlugHandler = defineHandler({
  param: {
    '~standard': type({ idOrSlug: type('string').describe('id of the stack to delete') })[
      '~standard'
    ],
  },
  response: { '~standard': StackV1Schema['~standard'] },
})

export const getV1StacksIdOrSlugConnectionsHandler = defineHandler({
  param: {
    '~standard': type({ idOrSlug: type('string').describe('id or slug of the stack') })[
      '~standard'
    ],
  },
  response: { '~standard': StackConnectionsV1Schema['~standard'] },
})

export const getV1StacksIdOrSlugReadinessHandler = defineHandler({
  param: {
    '~standard': type({ idOrSlug: type('string').describe('id of the stack to check readiness') })[
      '~standard'
    ],
  },
  response: { '~standard': StackCheckReadinessV1Schema['~standard'] },
})
