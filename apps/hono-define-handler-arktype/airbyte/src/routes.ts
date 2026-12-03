import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const FusionUsageWindowSchema = type({
  limit: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe('Resolved allowance; null means unlimited.'),
  used: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  )
    .or('null')
    .describe(
      'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    ),
  windowStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Start of the UTC calendar window.'),
  resetsAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Exclusive end of the UTC calendar window.'),
})

export type FusionUsageWindow = typeof FusionUsageWindowSchema.infer

export const FusionUsageReadSchema = type({
  organizationId: 'string.uuid',
  freeCapsApplicable: type('boolean').describe(
    'Whether free tool-call allowances apply to this organization.',
  ),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
})

export type FusionUsageRead = typeof FusionUsageReadSchema.infer

export const FusionSourceEnablementStateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionSourceEnablementState = typeof FusionSourceEnablementStateSchema.infer

export const FusionSourceEnablementCreateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionSourceEnablementCreate = typeof FusionSourceEnablementCreateSchema.infer

export const FusionSourceEnablementUpdateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  expectedState: FusionSourceEnablementStateSchema,
  '+': 'reject',
})

export type FusionSourceEnablementUpdate = typeof FusionSourceEnablementUpdateSchema.infer

export const ActorTypeSchema = type("'source' | 'destination'")

export type ActorType = typeof ActorTypeSchema.infer

export const FusionSourceEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  actorId: 'string.uuid',
  actorType: ActorTypeSchema,
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionSourceEnablementRead = typeof FusionSourceEnablementReadSchema.infer

export const FusionDestinationEnablementStateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
})

export type FusionDestinationEnablementState = typeof FusionDestinationEnablementStateSchema.infer

export const FusionDestinationEnablementCreateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
})

export type FusionDestinationEnablementCreate = typeof FusionDestinationEnablementCreateSchema.infer

export const FusionDestinationEnablementUpdateSchema = type({
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  expectedState: FusionDestinationEnablementStateSchema,
  '+': 'reject',
})

export type FusionDestinationEnablementUpdate = typeof FusionDestinationEnablementUpdateSchema.infer

export const FusionDestinationEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  actorId: 'string.uuid',
  actorType: ActorTypeSchema,
  enable_agent_access: 'boolean',
  enable_indexing: 'boolean',
  enable_backfill: 'boolean',
  'backfill_start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    ),
  '+': 'reject',
})

export type FusionDestinationEnablementRead = typeof FusionDestinationEnablementReadSchema.infer

export const FusionConnectionEnablementStateSchema = type({
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionConnectionEnablementState = typeof FusionConnectionEnablementStateSchema.infer

export const FusionConnectionEnablementCreateSchema = type({
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionConnectionEnablementCreate = typeof FusionConnectionEnablementCreateSchema.infer

export const FusionConnectionEnablementUpdateSchema = type({
  enable_indexing: 'boolean',
  expectedState: FusionConnectionEnablementStateSchema,
  '+': 'reject',
})

export type FusionConnectionEnablementUpdate = typeof FusionConnectionEnablementUpdateSchema.infer

export const FusionConnectionEnablementReadSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  connectionId: 'string.uuid',
  enable_indexing: 'boolean',
  '+': 'reject',
})

export type FusionConnectionEnablementRead = typeof FusionConnectionEnablementReadSchema.infer

export const FusionEnablementResolveRequestSchema = type({
  organizationId: 'string.uuid',
  workspaceId: 'string.uuid',
  connectionId: 'string.uuid',
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  dataplaneGroupId: 'string.uuid',
  workloadId: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type FusionEnablementResolveRequest = typeof FusionEnablementResolveRequestSchema.infer

export const FusionEnablementResolveResponseSchema = type({
  destinationEnvironment: type({ '[string]': 'string' }),
  injectAwsBootstrapCredentials: 'boolean',
  reason: "'rollout_disabled' | 'not_enabled' | 'enabled'",
})

export type FusionEnablementResolveResponse = typeof FusionEnablementResolveResponseSchema.infer

export const PrivateLinkStatusSchema = type(
  "'creating' | 'pending_acceptance' | 'configuring' | 'available' | 'create_failed' | 'deleting' | 'delete_failed' | 'deleted'",
)

export type PrivateLinkStatus = typeof PrivateLinkStatusSchema.infer

export const PrivateLinkServiceTypeSchema = type("'endpoint' | 'storage'")

export type PrivateLinkServiceType = typeof PrivateLinkServiceTypeSchema.infer

export const WorkspaceIdSchema = type('string.uuid')

export type WorkspaceId = typeof WorkspaceIdSchema.infer

export const EndpointPrivateLinkServiceConfigSchema = type({
  type: "'endpoint'",
  name: type('string')
    .and(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  region: type('string')
    .and(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
})

export type EndpointPrivateLinkServiceConfig = typeof EndpointPrivateLinkServiceConfigSchema.infer

export const StoragePrivateLinkServiceConfigSchema = type({
  type: "'storage'",
  region: type('string')
    .and(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
  bucket: type('string')
    .and(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
})

export type StoragePrivateLinkServiceConfig = typeof StoragePrivateLinkServiceConfigSchema.infer

export const PrivateLinkServiceConfigSchema = type(EndpointPrivateLinkServiceConfigSchema)
  .or(StoragePrivateLinkServiceConfigSchema)
  .describe('Variant config selected by the `type` field (endpoint or storage).')

export type PrivateLinkServiceConfig = typeof PrivateLinkServiceConfigSchema.infer

export const PrivateLinkCreateRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  name: type('string')
    .and(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/)
    .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
  serviceConfig: PrivateLinkServiceConfigSchema,
})

export type PrivateLinkCreateRequestBody = typeof PrivateLinkCreateRequestBodySchema.infer

export const PrivateLinkListRequestBodySchema = type({ workspaceId: WorkspaceIdSchema })

export type PrivateLinkListRequestBody = typeof PrivateLinkListRequestBodySchema.infer

export const PrivateLinkListByStatusRequestBodySchema = type({ status: PrivateLinkStatusSchema })

export type PrivateLinkListByStatusRequestBody =
  typeof PrivateLinkListByStatusRequestBodySchema.infer

export const PrivateLinkIdRequestBodySchema = type({
  privateLinkId: 'string.uuid',
  workspaceId: WorkspaceIdSchema,
})

export type PrivateLinkIdRequestBody = typeof PrivateLinkIdRequestBodySchema.infer

export const PrivateLinkInternalIdRequestBodySchema = type({
  privateLinkId: 'string.uuid',
}).describe('Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).')

export type PrivateLinkInternalIdRequestBody = typeof PrivateLinkInternalIdRequestBodySchema.infer

export const PrivateLinkUpdateRequestBodySchema = type({
  privateLinkId: 'string.uuid',
  'status?': PrivateLinkStatusSchema,
  'endpointId?': 'string',
  'dnsName?': 'string',
  'scopedConfigurationId?': 'string.uuid',
  'clearScopedConfigurationId?': 'boolean',
}).describe(
  'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
)

export type PrivateLinkUpdateRequestBody = typeof PrivateLinkUpdateRequestBodySchema.infer

export const PrivateLinkReadSchema = type({
  id: 'string.uuid',
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: 'string.uuid',
  'dataplaneRegion?': type('string').describe(
    "Region where the private link's VPC endpoint is deployed.",
  ),
  name: 'string',
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  'endpointId?': 'string',
  'dnsName?': 'string',
  'scopedConfigurationId?': 'string.uuid',
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type PrivateLinkRead = typeof PrivateLinkReadSchema.infer

export const PrivateLinkReadListSchema = type({ privateLinks: type(PrivateLinkReadSchema).array() })

export type PrivateLinkReadList = typeof PrivateLinkReadListSchema.infer

export const ScopedConfigurationReadSchema = type({
  'id?': 'string',
  'value?': 'string',
  'value_name?': 'string',
  'description?': 'string',
  'reference_url?': 'string',
  'config_key?': 'string',
  'resource_id?': 'string',
  'resource_name?': 'string',
  'resource_type?': 'string',
  'scope_id?': 'string',
  'scope_type?': 'string',
  'scope_name?': 'string',
  'origin?': 'string',
  'origin_type?': 'string',
  'origin_name?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type ScopedConfigurationRead = typeof ScopedConfigurationReadSchema.infer

export const ScopedConfigurationListRequestBodySchema = type({
  'config_key?': type('string').describe('Key of the configuration to filter by'),
  'origin_type?': type('string').describe('Type of origin to filter by'),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 1)

export type ScopedConfigurationListRequestBody =
  typeof ScopedConfigurationListRequestBodySchema.infer

export const ScopedConfigurationListResponseSchema = type({
  'scopedConfigurations?': type(ScopedConfigurationReadSchema).array(),
})

export type ScopedConfigurationListResponse = typeof ScopedConfigurationListResponseSchema.infer

export const ScopedConfigurationCreateRequestBodySchema = type({
  value: 'string',
  'description?': 'string',
  'reference_url?': 'string',
  config_key: 'string',
  'resource_id?': 'string',
  'resource_type?': 'string',
  scope_id: 'string',
  scope_type: 'string',
  origin: 'string',
  origin_type: 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type ScopedConfigurationCreateRequestBody =
  typeof ScopedConfigurationCreateRequestBodySchema.infer

export const ScopedConfigurationCreateResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
})

export type ScopedConfigurationCreateResponse = typeof ScopedConfigurationCreateResponseSchema.infer

export const ScopedConfigurationContextRequestBodySchema = type({
  config_key: 'string',
  resource_id: 'string.uuid',
  resource_type: 'string',
  scope_id: 'string.uuid',
  scope_type: 'string',
})

export type ScopedConfigurationContextRequestBody =
  typeof ScopedConfigurationContextRequestBodySchema.infer

export const ScopedConfigurationContextResponseSchema = type({
  'activeConfiguration?': ScopedConfigurationReadSchema,
  'ancestorConfigurations?': type(ScopedConfigurationReadSchema)
    .array()
    .describe(
      'List of configurations that have been created that will get overridden by the scope currently being configured.',
    ),
  'descendantConfigurations?': type(ScopedConfigurationReadSchema)
    .array()
    .describe(
      'List of configurations that have been created that will override the scope currently being configured.',
    ),
})

export type ScopedConfigurationContextResponse =
  typeof ScopedConfigurationContextResponseSchema.infer

export const ScopedConfigurationReadRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
})

export type ScopedConfigurationReadRequestBody =
  typeof ScopedConfigurationReadRequestBodySchema.infer

export const ScopedConfigurationReadResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
})

export type ScopedConfigurationReadResponse = typeof ScopedConfigurationReadResponseSchema.infer

export const ScopedConfigurationUpdateRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
  data: ScopedConfigurationCreateRequestBodySchema,
})

export type ScopedConfigurationUpdateRequestBody =
  typeof ScopedConfigurationUpdateRequestBodySchema.infer

export const ScopedConfigurationUpdateResponseSchema = type({
  'data?': ScopedConfigurationReadSchema,
})

export type ScopedConfigurationUpdateResponse = typeof ScopedConfigurationUpdateResponseSchema.infer

export const ScopedConfigurationDeleteRequestBodySchema = type({
  scopedConfigurationId: 'string.uuid',
})

export type ScopedConfigurationDeleteRequestBody =
  typeof ScopedConfigurationDeleteRequestBodySchema.infer

export const ScopedConfigurationDeleteResponseSchema = type({
  'scopedConfigurationId?': 'string.uuid',
})

export type ScopedConfigurationDeleteResponse = typeof ScopedConfigurationDeleteResponseSchema.infer

export const ConnectorRolloutStateSchema = type(
  "'initialized' | 'workflow_started' | 'in_progress' | 'paused' | 'finalizing' | 'succeeded' | 'errored' | 'failed_rolled_back' | 'canceled'",
)

export type ConnectorRolloutState = typeof ConnectorRolloutStateSchema.infer

export const ConnectorRolloutStrategySchema = type("'manual' | 'automated' | 'overridden'")

export type ConnectorRolloutStrategy = typeof ConnectorRolloutStrategySchema.infer

export const ConnectorRolloutActorSelectionInfoSchema = type({
  num_actors: 'number.integer',
  num_actors_eligible_or_already_pinned: 'number.integer',
  num_pinned_to_connector_rollout: 'number.integer',
})

export type ConnectorRolloutActorSelectionInfo =
  typeof ConnectorRolloutActorSelectionInfoSchema.infer

export const ConnectorRolloutActorSyncInfoSchema = type({
  actor_id: 'string.uuid',
  num_succeeded: 'number.integer',
  num_failed: 'number.integer',
  num_connections: 'number.integer',
})

export type ConnectorRolloutActorSyncInfo = typeof ConnectorRolloutActorSyncInfoSchema.infer

export const CustomerTierSchema = type("'TIER_0' | 'TIER_1' | 'TIER_2' | 'ALL'")

export type CustomerTier = typeof CustomerTierSchema.infer

export const ConnectorRolloutReadSchema = type({
  'docker_repository?': 'string',
  'docker_image_tag?': 'string',
  id: 'string.uuid',
  'workflow_run_id?': 'string',
  actor_definition_id: 'string.uuid',
  release_candidate_version_id: 'string.uuid',
  'initial_version_id?': 'string.uuid',
  state: ConnectorRolloutStateSchema,
  'initial_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'current_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'final_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'has_breaking_changes?': 'boolean',
  'max_step_wait_time_mins?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
  'updated_by?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'paused_reason?': 'string',
  'rollout_strategy?': ConnectorRolloutStrategySchema,
  'actor_selection_info?': ConnectorRolloutActorSelectionInfoSchema,
  'actor_syncs?': type({ '[string]': ConnectorRolloutActorSyncInfoSchema }),
  'tier?': CustomerTierSchema,
  'tag?': 'string',
})

export type ConnectorRolloutRead = typeof ConnectorRolloutReadSchema.infer

export const ConnectorRolloutStateTerminalSchema = type(
  "'succeeded' | 'failed_rolled_back' | 'canceled'",
)

export type ConnectorRolloutStateTerminal = typeof ConnectorRolloutStateTerminalSchema.infer

export const ConnectorRolloutTierFilterSchema = type({ 'tier?': CustomerTierSchema })

export type ConnectorRolloutTierFilter = typeof ConnectorRolloutTierFilterSchema.infer

export const ConnectorRolloutJobBypassFilterSchema = type({ 'shouldIgnoreJobs?': 'boolean' })

export type ConnectorRolloutJobBypassFilter = typeof ConnectorRolloutJobBypassFilterSchema.infer

export const ConnectorRolloutFiltersSchema = type({
  'tierFilter?': ConnectorRolloutTierFilterSchema,
  'jobBypassFilter?': ConnectorRolloutJobBypassFilterSchema,
})

export type ConnectorRolloutFilters = typeof ConnectorRolloutFiltersSchema.infer

export const ConnectorRolloutListRequestBodySchema = type({
  'docker_repository?': 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
})

export type ConnectorRolloutListRequestBody = typeof ConnectorRolloutListRequestBodySchema.infer

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = type({
  actor_definition_id: 'string.uuid',
})

export type ConnectorRolloutListByActorDefinitionIdRequestBody =
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema.infer

export const ConnectorRolloutListResponseSchema = type({
  'connectorRollouts?': type(ConnectorRolloutReadSchema).array(),
})

export type ConnectorRolloutListResponse = typeof ConnectorRolloutListResponseSchema.infer

export const ConnectorRolloutReadRequestBodySchema = type({ id: 'string.uuid' })

export type ConnectorRolloutReadRequestBody = typeof ConnectorRolloutReadRequestBodySchema.infer

export const ConnectorRolloutReadResponseSchema = type({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutReadResponse = typeof ConnectorRolloutReadResponseSchema.infer

export const ConnectorRolloutStartRequestBodySchema = type({
  id: 'string.uuid',
  workflow_run_id: 'string',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
  'migrate_pins?': 'boolean',
})

export type ConnectorRolloutStartRequestBody = typeof ConnectorRolloutStartRequestBodySchema.infer

export const ConnectorRolloutStartResponseSchema = type({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutStartResponse = typeof ConnectorRolloutStartResponseSchema.infer

export const ActorIdSchema = type('string.uuid').describe('A unique identifier for an actor.')

export type ActorId = typeof ActorIdSchema.infer

export const ConnectorRolloutRequestBodySchema = type({
  id: 'string.uuid',
  'actor_ids?': type(ActorIdSchema).array(),
  'target_percentage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
})

export type ConnectorRolloutRequestBody = typeof ConnectorRolloutRequestBodySchema.infer

export const ConnectorRolloutResponseSchema = type({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutResponse = typeof ConnectorRolloutResponseSchema.infer

export const ConnectorRolloutUpdateStateRequestBodySchema = type({
  'id?': 'string.uuid',
  'docker_repository?': 'string',
  'docker_image_tag?': 'string',
  'actor_definition_id?': 'string.uuid',
  state: ConnectorRolloutStateSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'paused_reason?': 'string',
  'updated_by?': 'string.uuid',
})

export type ConnectorRolloutUpdateStateRequestBody =
  typeof ConnectorRolloutUpdateStateRequestBodySchema.infer

export const ConnectorRolloutFinalizeRequestBodySchema = type({
  id: 'string.uuid',
  state: ConnectorRolloutStateTerminalSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'updated_by?': 'string.uuid',
  'retain_pins_on_cancellation?': 'boolean',
})

export type ConnectorRolloutFinalizeRequestBody =
  typeof ConnectorRolloutFinalizeRequestBodySchema.infer

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = type({ id: 'string.uuid' })

export type ConnectorRolloutGetActorSyncInfoRequestBody =
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema.infer

export const ConnectorRolloutActorSyncInfoResponseSchema = type({
  data: type({
    'actor_selection_info?': ConnectorRolloutActorSelectionInfoSchema,
    'syncs?': type({ '[string]': ConnectorRolloutActorSyncInfoSchema }),
  }),
})

export type ConnectorRolloutActorSyncInfoResponse =
  typeof ConnectorRolloutActorSyncInfoResponseSchema.infer

export const ConnectorRolloutManualRolloutResponseSchema = type({
  'status?': 'string',
  data: 'unknown',
})

export type ConnectorRolloutManualRolloutResponse =
  typeof ConnectorRolloutManualRolloutResponseSchema.infer

export const ConnectorRolloutManualFinalizeResponseSchema = type({
  'status?': 'string',
  data: 'unknown',
})

export type ConnectorRolloutManualFinalizeResponse =
  typeof ConnectorRolloutManualFinalizeResponseSchema.infer

export const ConnectorRolloutFinalizeResponseSchema = type({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutFinalizeResponse = typeof ConnectorRolloutFinalizeResponseSchema.infer

export const ConnectorRolloutManualStartRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  updated_by: 'string.uuid',
  rollout_strategy: ConnectorRolloutStrategySchema,
  'initial_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'final_target_rollout_pct?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
  'migrate_pins?': 'boolean',
  'filters?': ConnectorRolloutFiltersSchema,
})

export type ConnectorRolloutManualStartRequestBody =
  typeof ConnectorRolloutManualStartRequestBodySchema.infer

export const ConnectorRolloutManualRolloutRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  id: 'string.uuid',
  updated_by: 'string.uuid',
  'actor_ids?': type(ActorIdSchema).array(),
  'target_percentage?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
  'migrate_pins?': 'boolean',
  'filters?': ConnectorRolloutFiltersSchema,
})

export type ConnectorRolloutManualRolloutRequestBody =
  typeof ConnectorRolloutManualRolloutRequestBodySchema.infer

export const ConnectorRolloutManualFinalizeRequestBodySchema = type({
  docker_repository: 'string',
  docker_image_tag: 'string',
  actor_definition_id: 'string.uuid',
  id: 'string.uuid',
  updated_by: 'string.uuid',
  state: ConnectorRolloutStateTerminalSchema,
  'error_msg?': 'string',
  'failed_reason?': 'string',
  'retain_pins_on_cancellation?': 'boolean',
})

export type ConnectorRolloutManualFinalizeRequestBody =
  typeof ConnectorRolloutManualFinalizeRequestBodySchema.infer

export const OrganizationIsEntitledRequestBodySchema = type({
  organization_id: 'string.uuid',
  feature_id: 'string',
})

export type OrganizationIsEntitledRequestBody = typeof OrganizationIsEntitledRequestBodySchema.infer

export const OrganizationIsEntitledResponseSchema = type({
  feature_id: 'string',
  is_entitled: 'boolean',
  'access_denied_reason?': 'string',
  'feature_name?': 'string',
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
    ),
  'is_unlimited?': type('boolean').describe(
    'True when the entitlement is a granted numeric entitlement that is unlimited.',
  ),
})

export type OrganizationIsEntitledResponse = typeof OrganizationIsEntitledResponseSchema.infer

export const GetEntitlementsByOrganizationIdRequestBodySchema = type({
  organization_id: 'string.uuid',
})

export type GetEntitlementsByOrganizationIdRequestBody =
  typeof GetEntitlementsByOrganizationIdRequestBodySchema.infer

export const GetEntitlementsByOrganizationIdResponseSchema = type({
  entitlements: type(OrganizationIsEntitledResponseSchema).array(),
})

export type GetEntitlementsByOrganizationIdResponse =
  typeof GetEntitlementsByOrganizationIdResponseSchema.infer

export const EntitlementPlanInfoSchema = type({ plan_id: 'string', plan_name: 'string' })

export type EntitlementPlanInfo = typeof EntitlementPlanInfoSchema.infer

export const ListAllEntitlementPlansResponseSchema = type({
  plans: type(EntitlementPlanInfoSchema).array(),
})

export type ListAllEntitlementPlansResponse = typeof ListAllEntitlementPlansResponseSchema.infer

export const UpdateOrganizationEntitlementPlanRequestBodySchema = type({
  organization_id: 'string.uuid',
  plan_name:
    "'CORE' | 'STANDARD' | 'STANDARD_TRIAL' | 'PRO' | 'PARTNER' | 'POV' | 'FLEX' | 'EMBEDDED_PAYG' | 'EMBEDDED_ANNUAL_COMMITMENT'",
})

export type UpdateOrganizationEntitlementPlanRequestBody =
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema.infer

export const UpdateOrganizationEntitlementPlanResponseSchema = type({
  organization_id: 'string.uuid',
  plan_name: 'string',
})

export type UpdateOrganizationEntitlementPlanResponse =
  typeof UpdateOrganizationEntitlementPlanResponseSchema.infer

export const DomainVerificationCreateRequestBodySchema = type({
  organizationId: 'string.uuid',
  domain: 'string',
})

export type DomainVerificationCreateRequestBody =
  typeof DomainVerificationCreateRequestBodySchema.infer

export const DomainVerificationResponseSchema = type({
  id: 'string.uuid',
  organizationId: 'string.uuid',
  domain: 'string',
  verificationMethod: "'DNS_TXT' | 'LEGACY'",
  status: "'PENDING' | 'VERIFIED' | 'FAILED' | 'EXPIRED'",
  'dnsRecordName?': 'string | null',
  'dnsRecordValue?': 'string | null',
  attempts: 'number.integer',
  'expiresAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'verifiedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'lastCheckedAt?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DomainVerificationResponse = typeof DomainVerificationResponseSchema.infer

export const DomainVerificationListResponseSchema = type({
  domainVerifications: type(DomainVerificationResponseSchema).array(),
})

export type DomainVerificationListResponse = typeof DomainVerificationListResponseSchema.infer

export const AirbyteReleaseCreateRequestBodySchema = type({
  version: type('string').describe('Published application version, such as 2.1.0.'),
  sourceCommit: type('string').describe('Full commit SHA the release was built from.'),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When chart publication completed.'),
})

export type AirbyteReleaseCreateRequestBody = typeof AirbyteReleaseCreateRequestBodySchema.infer

export const AirbyteReleaseReadSchema = type({
  version: type('string').describe('Published application version, such as 2.1.0.'),
  sourceCommit: type('string').describe('Full commit SHA the release was built from.'),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When chart publication completed.'),
})

export type AirbyteReleaseRead = typeof AirbyteReleaseReadSchema.infer

export const CustomerIdSchema = type('string.uuid')

export type CustomerId = typeof CustomerIdSchema.infer

export const NotificationTypeSchema = type("'slack' | 'customerio'")

export type NotificationType = typeof NotificationTypeSchema.infer

export const SlackNotificationConfigurationSchema = type({ webhook: 'string' })

export type SlackNotificationConfiguration = typeof SlackNotificationConfigurationSchema.infer

export const CustomerioNotificationConfigurationSchema = type({})

export type CustomerioNotificationConfiguration =
  typeof CustomerioNotificationConfigurationSchema.infer

export const NotificationSchema = type({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: 'boolean',
  sendOnFailure: 'boolean',
  'slackConfiguration?': SlackNotificationConfigurationSchema,
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
})

export type Notification = typeof NotificationSchema.infer

export const NotificationItemSchema = type({
  'notificationType?': type(NotificationTypeSchema).array(),
  'slackConfiguration?': SlackNotificationConfigurationSchema,
  'customerioConfiguration?': CustomerioNotificationConfigurationSchema,
})

export type NotificationItem = typeof NotificationItemSchema.infer

export const NotificationSettingsSchema = type({
  'sendOnSuccess?': NotificationItemSchema,
  'sendOnFailure?': NotificationItemSchema,
  'sendOnSyncDisabled?': NotificationItemSchema,
  'sendOnSyncDisabledWarning?': NotificationItemSchema,
  'sendOnConnectionUpdate?': NotificationItemSchema,
  'sendOnConnectionUpdateActionRequired?': NotificationItemSchema,
  'sendOnBreakingChangeWarning?': NotificationItemSchema,
  'sendOnBreakingChangeSyncsDisabled?': NotificationItemSchema,
  'sendOnConnectionSyncQueued?': NotificationItemSchema,
})

export type NotificationSettings = typeof NotificationSettingsSchema.infer

export const WebhookConfigWriteSchema = type({
  'id?': type('string.uuid').describe(
    'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
  ),
  'name?': type('string').describe('human readable name for this webhook e.g. for UI display.'),
  'authToken?': type('string').describe(
    'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
  ),
  'validationUrl?': type('string').describe(
    'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
  ),
  'customDbtHost?': type('string').describe(
    'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
  ),
})

export type WebhookConfigWrite = typeof WebhookConfigWriteSchema.infer

export const OrganizationIdSchema = type('string.uuid')

export type OrganizationId = typeof OrganizationIdSchema.infer

export const WorkspaceCreateSchema = type({
  'email?': 'string.email',
  'anonymousDataCollection?': 'boolean',
  name: 'string',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'displaySetupWizard?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
  organizationId: OrganizationIdSchema,
})

export type WorkspaceCreate = typeof WorkspaceCreateSchema.infer

export const WorkspaceCreateWithIdSchema = type({
  id: 'string.uuid',
  'email?': 'string.email',
  'anonymousDataCollection?': 'boolean',
  name: 'string',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'displaySetupWizard?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigWriteSchema).array(),
  'organizationId?': OrganizationIdSchema.describe(
    "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
  ),
})

export type WorkspaceCreateWithId = typeof WorkspaceCreateWithIdSchema.infer

export const NotificationTriggerSchema = type(
  "'sync_success' | 'sync_failure' | 'sync_disabled' | 'sync_disabled_warning' | 'connection_update' | 'connection_update_action_required' | 'breaking_change_warning' | 'breaking_change_syncs_disabled' | 'connection_sync_queued'",
)

export type NotificationTrigger = typeof NotificationTriggerSchema.infer

export const NotificationReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
})

export type NotificationRead = typeof NotificationReadSchema.infer

export const WorkspaceIdRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'includeTombstone?': 'boolean',
})

export type WorkspaceIdRequestBody = typeof WorkspaceIdRequestBodySchema.infer

export const WorkspaceIdActorDefinitionRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'includeTombstone?': 'boolean',
  'filterByUsed?': 'boolean',
})

export type WorkspaceIdActorDefinitionRequestBody =
  typeof WorkspaceIdActorDefinitionRequestBodySchema.infer

export const PaginationSchema = type({
  'pageSize?': 'number.integer',
  'rowOffset?': 'number.integer',
})

export type Pagination = typeof PaginationSchema.infer

export const TagIdSchema = type('string.uuid')

export type TagId = typeof TagIdSchema.infer

export const ListConnectionsForWorkspacesRequestBodySchema = type({
  workspaceIds: type(WorkspaceIdSchema).array(),
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'includeDeleted?': 'boolean',
  'tagIds?': type(TagIdSchema).array(),
})

export type ListConnectionsForWorkspacesRequestBody =
  typeof ListConnectionsForWorkspacesRequestBodySchema.infer

export const ListResourcesForWorkspacesRequestBodySchema = type({
  workspaceIds: type(WorkspaceIdSchema).array(),
  'includeDeleted?': 'boolean',
  pagination: PaginationSchema,
  'nameContains?': 'string',
})

export type ListResourcesForWorkspacesRequestBody =
  typeof ListResourcesForWorkspacesRequestBodySchema.infer

export const WebhookConfigReadSchema = type({
  id: 'string.uuid',
  'name?': type('string').describe('human-readable name e.g. for display in UI'),
  'customDbtHost?': type('string').describe(
    'If this is a dbt Cloud webhook, this is the custom host',
  ),
}).describe('the readable info for a webhook config; omits sensitive info e.g. auth token')

export type WebhookConfigRead = typeof WebhookConfigReadSchema.infer

export const LimitSchema = type({
  current: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'max?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the dimension has no limit.'),
})

export type Limit = typeof LimitSchema.infer

export const WorkspaceLimitsSchema = type({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
})

export type WorkspaceLimits = typeof WorkspaceLimitsSchema.infer

export const WorkspaceReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  'email?': 'string.email',
  name: 'string',
  slug: 'string',
  initialSetupComplete: 'boolean',
  'displaySetupWizard?': 'boolean',
  'anonymousDataCollection?': 'boolean',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'firstCompletedSync?': 'boolean',
  'feedbackDone?': 'boolean',
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(WebhookConfigReadSchema).array(),
  organizationId: OrganizationIdSchema,
  'tombstone?': 'boolean',
  'workspaceLimits?': WorkspaceLimitsSchema,
})

export type WorkspaceRead = typeof WorkspaceReadSchema.infer

export const WorkspaceReadListSchema = type({
  workspaces: type(WorkspaceReadSchema).array(),
  'total_workspace_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
    ),
})

export type WorkspaceReadList = typeof WorkspaceReadListSchema.infer

export const TimeWindowRequestBodySchema = type({
  timeWindowInHours: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Time window value (in hours), e.g. 48',
  ),
}).describe(
  'Input to filter workspaces with most recently running jobs within the given time window',
)

export type TimeWindowRequestBody = typeof TimeWindowRequestBodySchema.infer

export const WorkspaceIdListSchema = type({
  workspaceIds: type(WorkspaceIdSchema).array(),
}).describe('List of workspace IDs')

export type WorkspaceIdList = typeof WorkspaceIdListSchema.infer

export const WorkspaceUpdateNameSchema = type({ workspaceId: WorkspaceIdSchema, name: 'string' })

export type WorkspaceUpdateName = typeof WorkspaceUpdateNameSchema.infer

export const WorkspaceUpdateOrganizationSchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceUpdateOrganization = typeof WorkspaceUpdateOrganizationSchema.infer

export const EmailNotificationConfigSchema = type({ 'enabled?': 'boolean' }).describe(
  'Configures an email notification.',
)

export type EmailNotificationConfig = typeof EmailNotificationConfigSchema.infer

export const WebhookNotificationConfigSchema = type({
  'enabled?': 'boolean',
  'url?': 'string',
}).describe('Configures a webhook notification.')

export type WebhookNotificationConfig = typeof WebhookNotificationConfigSchema.infer

export const NotificationConfigSchema = type({
  'email?': EmailNotificationConfigSchema,
  'webhook?': WebhookNotificationConfigSchema,
}).describe('Configures a notification.')

export type NotificationConfig = typeof NotificationConfigSchema.infer

export const NotificationsConfigSchema = type({
  'failure?': NotificationConfigSchema,
  'success?': NotificationConfigSchema,
  'connectionUpdate?': NotificationConfigSchema,
  'connectionUpdateActionRequired?': NotificationConfigSchema,
  'syncDisabled?': NotificationConfigSchema,
  'syncDisabledWarning?': NotificationConfigSchema,
}).describe('Configures workspace notifications.')

export type NotificationsConfig = typeof NotificationsConfigSchema.infer

export const WorkspaceUpdateSchema = type({
  workspaceId: WorkspaceIdSchema,
  'name?': 'string',
  'email?': 'string.email',
  'initialSetupComplete?': 'boolean',
  'displaySetupWizard?': 'boolean',
  'anonymousDataCollection?': 'boolean',
  'news?': 'boolean',
  'securityUpdates?': 'boolean',
  'notifications?': type(NotificationSchema).array(),
  'notificationSettings?': NotificationSettingsSchema,
  'notificationsConfig?': NotificationsConfigSchema,
  'dataplaneGroupId?': 'string.uuid',
  'webhookConfigs?': type(type(WebhookConfigWriteSchema).array())
    .or('null')
    .describe(
      'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
    ),
}).describe(
  'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
)

export type WorkspaceUpdate = typeof WorkspaceUpdateSchema.infer

export const WorkspaceGetDbtJobsRequestSchema = type({
  workspaceId: WorkspaceIdSchema,
  dbtConfigId: type('string.uuid').describe(
    'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
  ),
}).describe('Get the available dbt Cloud jobs associated with the given workspace config.')

export type WorkspaceGetDbtJobsRequest = typeof WorkspaceGetDbtJobsRequestSchema.infer

export const DbtCloudJobInfoSchema = type({
  accountId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The account id associated with the job'),
  jobId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The the specific job id returned by the dbt Cloud API'),
  jobName: type('string').describe(
    'The human-readable name of the job returned by the dbt Cloud API',
  ),
}).describe('A dbt Cloud job')

export type DbtCloudJobInfo = typeof DbtCloudJobInfoSchema.infer

export const WorkspaceGetDbtJobsResponseSchema = type({
  availableDbtJobs: type(DbtCloudJobInfoSchema).array(),
}).describe('The available dbt Cloud jobs for the requested workspace config')

export type WorkspaceGetDbtJobsResponse = typeof WorkspaceGetDbtJobsResponseSchema.infer

export const ConsumptionTimeWindowSchema = type("'lastMonth' | 'lastSixMonths' | 'lastYear'")

export type ConsumptionTimeWindow = typeof ConsumptionTimeWindowSchema.infer

export const WorkspaceUsageRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type WorkspaceUsageRequestBody = typeof WorkspaceUsageRequestBodySchema.infer

export const ConnectionIdSchema = type('string.uuid')

export type ConnectionId = typeof ConnectionIdSchema.infer

export const NamespaceDefinitionTypeSchema = type(
  "'source' | 'destination' | 'customformat'",
).describe('Method used for computing final namespace in destination')

export type NamespaceDefinitionType = typeof NamespaceDefinitionTypeSchema.infer

export const SourceIdSchema = type('string.uuid')

export type SourceId = typeof SourceIdSchema.infer

export const DestinationIdSchema = type('string.uuid')

export type DestinationId = typeof DestinationIdSchema.infer

export const OperationIdSchema = type('string.uuid')

export type OperationId = typeof OperationIdSchema.infer

export const StreamJsonSchemaSchema = type({}).describe('Stream schema using Json Schema specs.')

export type StreamJsonSchema = typeof StreamJsonSchemaSchema.infer

export const SyncModeSchema = type("'full_refresh' | 'incremental'")

export type SyncMode = typeof SyncModeSchema.infer

export const AirbyteStreamSchema = type({
  name: type('string').describe("Stream's name."),
  'jsonSchema?': StreamJsonSchemaSchema,
  'supportedSyncModes?': type(SyncModeSchema).array(),
  'sourceDefinedCursor?': type('boolean').describe(
    'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
  ),
  'defaultCursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
  ),
  'sourceDefinedPrimaryKey?': type('string[][]').describe(
    'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
  ),
  'namespace?': type('string').describe(
    'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
  ),
  'isResumable?': 'boolean',
  'isFileBased?': type('boolean').describe('If the stream supports FileReference.'),
  json_schema: 'unknown',
  '+': 'reject',
}).describe('the immutable schema defined by the source')

export type AirbyteStream = typeof AirbyteStreamSchema.infer

export const DestinationSyncModeSchema = type(
  "'append' | 'overwrite' | 'append_dedup' | 'overwrite_dedup' | 'update' | 'soft_delete'",
)

export type DestinationSyncMode = typeof DestinationSyncModeSchema.infer

export const SelectedFieldInfoSchema = type({ 'fieldPath?': 'string[]' }).describe(
  'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
)

export type SelectedFieldInfo = typeof SelectedFieldInfoSchema.infer

export const SelectedFieldsSchema = type(SelectedFieldInfoSchema)
  .array()
  .describe('Paths to the fields that will be included in the configured catalog.')

export type SelectedFields = typeof SelectedFieldsSchema.infer

export const StreamMapperTypeSchema = type(
  "'hashing' | 'field-renaming' | 'row-filtering' | 'encryption' | 'field-filtering'",
)

export type StreamMapperType = typeof StreamMapperTypeSchema.infer

export const HashingMapperConfigurationSchema = type({
  fieldNameSuffix: type('string').describe('The suffix to append to the field name after hashing.'),
  method: type("'MD2' | 'MD5' | 'SHA-1' | 'SHA-224' | 'SHA-256' | 'SHA-384' | 'SHA-512'").describe(
    'The hashing algorithm to use.',
  ),
  targetField: type('string').describe('The name of the field to be hashed.'),
})

export type HashingMapperConfiguration = typeof HashingMapperConfigurationSchema.infer

export const FieldFilteringMapperConfigurationSchema = type({
  targetField: type('string').describe('The name of the field to filter.'),
})

export type FieldFilteringMapperConfiguration = typeof FieldFilteringMapperConfigurationSchema.infer

export const FieldRenamingMapperConfigurationSchema = type({
  newFieldName: type('string').describe('The new name for the field after renaming.'),
  originalFieldName: type('string').describe('The current name of the field to rename.'),
})

export type FieldRenamingMapperConfiguration = typeof FieldRenamingMapperConfigurationSchema.infer

export const RowFilteringOperationTypeSchema = type("'EQUAL' | 'NOT'")

export type RowFilteringOperationType = typeof RowFilteringOperationTypeSchema.infer

export const RowFilteringOperationEqualSchema = type({
  comparisonValue: type('string').describe('The value to compare the field against.'),
  fieldName: type('string').describe('The name of the field to apply the operation on.'),
  type: RowFilteringOperationTypeSchema,
})

export type RowFilteringOperationEqual = typeof RowFilteringOperationEqualSchema.infer

export const RowFilteringOperationSchema = scope({
  RowFilteringOperationEqualSchema: RowFilteringOperationEqualSchema,
  RowFilteringOperationTypeSchema: RowFilteringOperationTypeSchema,
  RowFilteringOperationSchema: [
    ['RowFilteringOperationEqualSchema', '&', { type: "'EQUAL'" }],
    '|',
    ['RowFilteringOperationNotSchema', '&', { type: "'NOT'" }],
  ],
  RowFilteringOperationNotSchema: {
    conditions: [
      ['RowFilteringOperationSchema[]', '&', 'unknown[] >= 1'],
      '@',
      'Conditions to evaluate with the NOT operator.',
    ],
    type: 'RowFilteringOperationTypeSchema',
  },
}).export().RowFilteringOperationSchema

export type RowFilteringOperation = typeof RowFilteringOperationSchema.infer

export const RowFilteringOperationNotSchema = scope({
  RowFilteringOperationEqualSchema: RowFilteringOperationEqualSchema,
  RowFilteringOperationTypeSchema: RowFilteringOperationTypeSchema,
  RowFilteringOperationSchema: [
    ['RowFilteringOperationEqualSchema', '&', { type: "'EQUAL'" }],
    '|',
    ['RowFilteringOperationNotSchema', '&', { type: "'NOT'" }],
  ],
  RowFilteringOperationNotSchema: {
    conditions: [
      ['RowFilteringOperationSchema[]', '&', 'unknown[] >= 1'],
      '@',
      'Conditions to evaluate with the NOT operator.',
    ],
    type: 'RowFilteringOperationTypeSchema',
  },
}).export().RowFilteringOperationNotSchema

export type RowFilteringOperationNot = typeof RowFilteringOperationNotSchema.infer

export const RowFilteringMapperConfigurationSchema = type({
  conditions: RowFilteringOperationSchema,
})

export type RowFilteringMapperConfiguration = typeof RowFilteringMapperConfigurationSchema.infer

export const EncryptionMapperAlgorithmSchema = type("'RSA' | 'AES'")

export type EncryptionMapperAlgorithm = typeof EncryptionMapperAlgorithmSchema.infer

export const EncryptionMapperRSAConfigurationSchema = type({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: 'string',
  publicKey: 'string',
  targetField: 'string',
})

export type EncryptionMapperRSAConfiguration = typeof EncryptionMapperRSAConfigurationSchema.infer

export const EncryptionMapperAESConfigurationSchema = type({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: 'string',
  key: 'string',
  mode: "'CBC' | 'CFB' | 'OFB' | 'CTR' | 'GCM' | 'ECB'",
  padding: "'NoPadding' | 'PKCS5Padding'",
  targetField: 'string',
})

export type EncryptionMapperAESConfiguration = typeof EncryptionMapperAESConfigurationSchema.infer

export const EncryptionMapperConfigurationSchema = type(
  type(EncryptionMapperRSAConfigurationSchema).and({ algorithm: "'RSA'" }),
).or(type(EncryptionMapperAESConfigurationSchema).and({ algorithm: "'AES'" }))

export type EncryptionMapperConfiguration = typeof EncryptionMapperConfigurationSchema.infer

export const MapperConfigurationSchema = type(
  type(
    type(type(HashingMapperConfigurationSchema).or(FieldFilteringMapperConfigurationSchema)).or(
      FieldRenamingMapperConfigurationSchema,
    ),
  ).or(RowFilteringMapperConfigurationSchema),
)
  .or(EncryptionMapperConfigurationSchema)
  .describe('The values required to configure the mapper.')

export type MapperConfiguration = typeof MapperConfigurationSchema.infer

export const ConfiguredStreamMapperSchema = type({
  'id?': 'string.uuid',
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
})

export type ConfiguredStreamMapper = typeof ConfiguredStreamMapperSchema.infer

export const AirbyteStreamConfigurationSchema = type({
  syncMode: SyncModeSchema,
  'cursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
  ),
  destinationSyncMode: DestinationSyncModeSchema,
  'namespace?': type('string').describe('Namespace of the stream.'),
  'primaryKey?': type('string[][]').describe(
    'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
  ),
  'aliasName?': type('string').describe('Alias name to the stream to be used in the destination'),
  'selected?': type('boolean').describe(
    'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
  ),
  'suggested?': type('boolean').describe(
    'Does the connector suggest that this stream be enabled by default?',
  ),
  'destinationObjectName?': type('string').describe(
    'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
  ),
  'includeFiles?': type('boolean').describe(
    'Should the sync move raw files from the source to the destination?',
  ),
  'fieldSelectionEnabled?': type('boolean').describe(
    'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
  ),
  'selectedFields?': SelectedFieldsSchema.describe(
    'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
  ),
  'hashedFields?': SelectedFieldsSchema.describe(
    'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
  ),
  'mappers?': type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
  'minimumGenerationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum generation Id of the stream'),
  'generationId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Generation Id of the stream'),
  'syncId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Sync id of the stream.'),
  '+': 'reject',
}).describe('the mutable part of the stream to configure the destination')

export type AirbyteStreamConfiguration = typeof AirbyteStreamConfigurationSchema.infer

export const AirbyteStreamAndConfigurationSchema = type({
  'stream?': AirbyteStreamSchema,
  'config?': AirbyteStreamConfigurationSchema,
  '+': 'reject',
}).describe(
  'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
)

export type AirbyteStreamAndConfiguration = typeof AirbyteStreamAndConfigurationSchema.infer

export const AirbyteCatalogSchema = type({
  streams: type(AirbyteStreamAndConfigurationSchema).array(),
}).describe('describes the available schema (catalog).')

export type AirbyteCatalog = typeof AirbyteCatalogSchema.infer

export const ConnectionScheduleSchema = type({
  units: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
}).describe('if null, then no schedule is set.')

export type ConnectionSchedule = typeof ConnectionScheduleSchema.infer

export const ConnectionScheduleTypeSchema = type("'manual' | 'basic' | 'cron'").describe(
  'determine how the schedule data should be interpreted',
)

export type ConnectionScheduleType = typeof ConnectionScheduleTypeSchema.infer

export const ConnectionScheduleDataSchema = type({
  'basicSchedule?': type({
    timeUnit: "'minutes' | 'hours' | 'days' | 'weeks' | 'months'",
    units: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'cron?': type({ cronExpression: 'string', cronTimeZone: 'string' }),
}).describe('schedule for when the the connection should run, per the schedule type')

export type ConnectionScheduleData = typeof ConnectionScheduleDataSchema.infer

export const ConnectionStatusSchema = type(
  "'active' | 'inactive' | 'deprecated' | 'locked'",
).describe(
  'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
)

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const ResourceRequirementsSchema = type({
  'cpu_request?': 'string',
  'cpu_limit?': 'string',
  'memory_request?': 'string',
  'memory_limit?': 'string',
  'ephemeral_storage_request?': 'string',
  'ephemeral_storage_limit?': 'string',
}).describe('optional resource requirements to run workers (blank for unbounded allocations)')

export type ResourceRequirements = typeof ResourceRequirementsSchema.infer

export const NonBreakingChangesPreferenceSchema = type(
  "'ignore' | 'disable' | 'propagate_columns' | 'propagate_fully'",
)

export type NonBreakingChangesPreference = typeof NonBreakingChangesPreferenceSchema.infer

export const SchemaChangeBackfillPreferenceSchema = type("'enabled' | 'disabled'")

export type SchemaChangeBackfillPreference = typeof SchemaChangeBackfillPreferenceSchema.infer

export const TagSchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
}).describe(
  'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
)

export type Tag = typeof TagSchema.infer

export const ConnectionReadSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  syncCatalog: AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'statusReason?': type('string | null').describe(
    'Optional reason explaining the current status of the connection',
  ),
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  breakingChange: 'boolean',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'workspaceId?': WorkspaceIdSchema,
  'dataplaneGroupId?': 'string.uuid',
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    'Whether Fusion indexing is enabled for this connection.',
  ),
})

export type ConnectionRead = typeof ConnectionReadSchema.infer

export const SourceDefinitionIdSchema = type('string.uuid')

export type SourceDefinitionId = typeof SourceDefinitionIdSchema.infer

export const SourceConfigurationSchema = type({}).describe(
  'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
)

export type SourceConfiguration = typeof SourceConfigurationSchema.infer

export const DeadlineActionSchema = type("'auto_upgrade' | 'disable'")

export type DeadlineAction = typeof DeadlineActionSchema.infer

export const ActorDefinitionBreakingChangeSchema = type({
  version: 'string',
  message: 'string',
  upgradeDeadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  migrationDocumentationUrl: 'string',
  'deadlineAction?': DeadlineActionSchema,
})

export type ActorDefinitionBreakingChange = typeof ActorDefinitionBreakingChangeSchema.infer

export const ActorDefinitionVersionBreakingChangesSchema = type({
  upcomingBreakingChanges: type(ActorDefinitionBreakingChangeSchema).array(),
  minUpgradeDeadline: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'deadlineAction?': DeadlineActionSchema,
})

export type ActorDefinitionVersionBreakingChanges =
  typeof ActorDefinitionVersionBreakingChangesSchema.infer

export const SupportStateSchema = type("'supported' | 'unsupported' | 'deprecated'")

export type SupportState = typeof SupportStateSchema.infer

export const ActorStatusSchema = type("'active' | 'inactive'").describe(
  'An actor(source/destination) is active if it has at least one active or manual connection.',
)

export type ActorStatus = typeof ActorStatusSchema.infer

export const JobTypeSchema = type(
  "'get_spec' | 'check_connection' | 'discover_schema' | 'sync' | 'reset_connection' | 'connection_updater' | 'replicate'",
).describe('enum that describes the different types of jobs that the platform runs.')

export type JobType = typeof JobTypeSchema.infer

export const JobTypeResourceLimitSchema = type({
  jobType: JobTypeSchema,
  resourceRequirements: ResourceRequirementsSchema,
  '+': 'reject',
}).describe(
  'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
)

export type JobTypeResourceLimit = typeof JobTypeResourceLimitSchema.infer

export const ScopedResourceRequirementsSchema = type({
  'default?': ResourceRequirementsSchema,
  'jobSpecific?': type(JobTypeResourceLimitSchema).array(),
  '+': 'reject',
}).describe(
  'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
)

export type ScopedResourceRequirements = typeof ScopedResourceRequirementsSchema.infer

export const SourceReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  sourceName: 'string',
  'icon?': 'string',
  'isVersionOverrideApplied?': 'boolean',
  'isEntitled?': 'boolean',
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'supportState?': SupportStateSchema,
  'status?': ActorStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDraft?': 'boolean',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'numConnections?': 'number.integer',
  'lastSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'connectionJobStatuses?': type({ '[string]': 'number.integer' }).describe(
    'Map of job status to count of connections whose latest job has that status',
  ),
})

export type SourceRead = typeof SourceReadSchema.infer

export const SupportLevelSchema = type("'community' | 'certified' | 'archived' | 'none'")

export type SupportLevel = typeof SupportLevelSchema.infer

export const ReleaseStageSchema = type("'alpha' | 'beta' | 'generally_available' | 'custom'")

export type ReleaseStage = typeof ReleaseStageSchema.infer

export const ISO8601DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type ISO8601DateTime = typeof ISO8601DateTimeSchema.infer

export const SourceDefinitionReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string.url',
  'icon?': 'string',
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'custom?': type('boolean').describe('Whether the connector is custom or not'),
  'enterprise?': type('boolean').describe('Whether the connector is an enterprise connector'),
  'supportLevel?': SupportLevelSchema,
  'releaseStage?': ReleaseStageSchema,
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'sourceType?': "'api' | 'file' | 'database' | 'custom'",
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'maxSecondsBetweenMessages?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
    ),
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  'metrics?': type({}).describe('Public metrics for the connector'),
  'language?': type('string').describe('The language the connector is written in'),
})

export type SourceDefinitionRead = typeof SourceDefinitionReadSchema.infer

export const DestinationDefinitionIdSchema = type('string.uuid')

export type DestinationDefinitionId = typeof DestinationDefinitionIdSchema.infer

export const DestinationConfigurationSchema = type({}).describe(
  'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
)

export type DestinationConfiguration = typeof DestinationConfigurationSchema.infer

export const DestinationReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: 'string',
  destinationName: 'string',
  'icon?': 'string',
  'isVersionOverrideApplied?': 'boolean',
  'isEntitled?': 'boolean',
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'supportState?': SupportStateSchema,
  'status?': ActorStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isDraft?': 'boolean',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'numConnections?': 'number.integer',
  'lastSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'connectionJobStatuses?': type({ '[string]': 'number.integer' }).describe(
    'Map of job status to count of connections whose latest job has that status',
  ),
})

export type DestinationRead = typeof DestinationReadSchema.infer

export const DestinationDefinitionReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'protocolVersion?': type('string').describe(
    'The Airbyte Protocol version supported by the connector',
  ),
  'custom?': type('boolean').describe('Whether the connector is custom or not'),
  'enterprise?': type('boolean').describe('Whether the connector is an enterprise connector'),
  'supportLevel?': SupportLevelSchema,
  'releaseStage?': ReleaseStageSchema,
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('The date when this connector was first released, in yyyy-mm-dd format.'),
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  'metrics?': type({}).describe('Public metrics for the connector'),
  'language?': type('string').describe('The language the connector is written in'),
  'supportsDataActivation?': type('boolean').describe(
    'Whether the connector supports data activation',
  ),
})

export type DestinationDefinitionRead = typeof DestinationDefinitionReadSchema.infer

export const TimeframeUsageSchema = type({
  timeframeStart: 'string',
  timeframeEnd: 'string',
  quantity: 'number',
})

export type TimeframeUsage = typeof TimeframeUsageSchema.infer

export const UsageBucketSchema = type({
  free: type(TimeframeUsageSchema).array(),
  regular: type(TimeframeUsageSchema).array(),
  internal: type(TimeframeUsageSchema).array(),
})

export type UsageBucket = typeof UsageBucketSchema.infer

export const ConnectionUsageReadSchema = type({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
})

export type ConnectionUsageRead = typeof ConnectionUsageReadSchema.infer

export const WorkspaceUsageReadSchema = type({ data: type(ConnectionUsageReadSchema).array() })

export type WorkspaceUsageRead = typeof WorkspaceUsageReadSchema.infer

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceDataWorkerAvailabilityRequestBody =
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema.infer

export const WorkspaceDataWorkerAvailabilityReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: type('boolean').describe(
    'Whether the Data Worker capacity available to this workspace is exhausted.',
  ),
  enforcementEnabled: type('boolean').describe(
    "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
  ),
  currentDataWorkers: type('number').describe(
    'Data Worker usage counted against the committed capacity below.',
  ),
  committedDataWorkers: type('number').describe(
    'Committed Data Worker capacity available to this workspace.',
  ),
})

export type WorkspaceDataWorkerAvailabilityRead =
  typeof WorkspaceDataWorkerAvailabilityReadSchema.infer

export const WorkspaceGiveFeedbackSchema = type({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = typeof WorkspaceGiveFeedbackSchema.infer

export const WebBackendWorkspaceStateSchema = type({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = typeof WebBackendWorkspaceStateSchema.infer

export const WebBackendWorkspaceStateResultSchema = type({
  hasConnections: 'boolean',
  hasSources: 'boolean',
  hasDestinations: 'boolean',
})

export type WebBackendWorkspaceStateResult = typeof WebBackendWorkspaceStateResultSchema.infer

export const WebBackendConnectionStatusCountsSchema = type({
  running: type('number.integer').describe('Number of connections currently running/syncing'),
  queued: type('number.integer').describe(
    'Number of connections currently queued and waiting to start',
  ),
  healthy: type('number.integer').describe('Number of connections with last sync succeeded'),
  failed: type('number.integer').describe(
    'Number of connections with last sync failed/cancelled/incomplete',
  ),
  paused: type('number.integer').describe('Number of connections that are inactive'),
  notSynced: type('number.integer').describe('Number of connections that have not yet synced'),
})

export type WebBackendConnectionStatusCounts = typeof WebBackendConnectionStatusCountsSchema.infer

export const SlugRequestBodySchema = type({ slug: 'string' })

export type SlugRequestBody = typeof SlugRequestBodySchema.infer

export const ConnectorBuilderProjectIdSchema = type('string.uuid')

export type ConnectorBuilderProjectId = typeof ConnectorBuilderProjectIdSchema.infer

export const DeclarativeManifestSchema = type({}).describe('Low code CDK manifest JSON object')

export type DeclarativeManifest = typeof DeclarativeManifestSchema.infer

export const DeclarativeManifestBaseImageReadSchema = type({ 'baseImage?': 'string' }).describe(
  'Base image associated with a declarative manifest',
)

export type DeclarativeManifestBaseImageRead = typeof DeclarativeManifestBaseImageReadSchema.infer

export const ManifestVersionSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type ManifestVersion = typeof ManifestVersionSchema.infer

export const DeclarativeManifestReadSchema = type({
  'manifest?': DeclarativeManifestSchema,
  'isDraft?': 'boolean',
  'version?': ManifestVersionSchema,
  'description?': 'string',
})

export type DeclarativeManifestRead = typeof DeclarativeManifestReadSchema.infer

export const DeclarativeManifestRequestBodySchema = type({ manifest: DeclarativeManifestSchema })

export type DeclarativeManifestRequestBody = typeof DeclarativeManifestRequestBodySchema.infer

export const NullableActorDefinitionVersionIdSchema = type('string.uuid | null')

export type NullableActorDefinitionVersionId = typeof NullableActorDefinitionVersionIdSchema.infer

export const ConnectorBuilderProjectDetailsSchema = type({
  name: 'string',
  'draftManifest?': DeclarativeManifestSchema,
  'yamlManifest?': 'string',
  'componentsFileContent?': 'string',
  'baseActorDefinitionVersionId?': NullableActorDefinitionVersionIdSchema,
  'contributionPullRequestUrl?': 'string | null',
  'contributionActorDefinitionId?': 'string.uuid | null',
})

export type ConnectorBuilderProjectDetails = typeof ConnectorBuilderProjectDetailsSchema.infer

export const ActorDefinitionIdSchema = type('string.uuid').describe(
  'A unique identifier for an actor definition.',
)

export type ActorDefinitionId = typeof ActorDefinitionIdSchema.infer

export const BaseActorDefinitionVersionInfoSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  actorDefinitionId: ActorDefinitionIdSchema,
  'icon?': 'string',
  'documentationUrl?': 'string',
})

export type BaseActorDefinitionVersionInfo = typeof BaseActorDefinitionVersionInfoSchema.infer

export const ContributionInfoSchema = type({
  pullRequestUrl: 'string',
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type ContributionInfo = typeof ContributionInfoSchema.infer

export const ConnectorBuilderProjectDetailsReadSchema = type({
  name: 'string',
  builderProjectId: ConnectorBuilderProjectIdSchema,
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'activeDeclarativeManifestVersion?': ManifestVersionSchema,
  hasDraft: 'boolean',
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when reading a specific manifest version of the project.'),
  'baseActorDefinitionVersionInfo?': BaseActorDefinitionVersionInfoSchema,
  'contributionInfo?': ContributionInfoSchema,
  'componentsFileContent?': 'string',
})

export type ConnectorBuilderProjectDetailsRead =
  typeof ConnectorBuilderProjectDetailsReadSchema.infer

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  'version?': ManifestVersionSchema,
})

export type ConnectorBuilderProjectIdWithWorkspaceId =
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema.infer

export const ConnectorBuilderProjectForkRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
})

export type ConnectorBuilderProjectForkRequestBody =
  typeof ConnectorBuilderProjectForkRequestBodySchema.infer

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ExistingConnectorBuilderProjectWithWorkspaceId =
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema.infer

export const ConnectorBuilderProjectWithWorkspaceIdSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ConnectorBuilderProjectWithWorkspaceId =
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema.infer

export const BuilderProjectForDefinitionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type BuilderProjectForDefinitionRequestBody =
  typeof BuilderProjectForDefinitionRequestBodySchema.infer

export const BuilderProjectForDefinitionResponseSchema = type({
  'builderProjectId?': 'string.uuid | null',
  'workspaceId?': 'string.uuid | null',
})

export type BuilderProjectForDefinitionResponse =
  typeof BuilderProjectForDefinitionResponseSchema.infer

export const ConnectorBuilderProjectTestingValuesSchema = type({}).describe(
  'The config blob containing the user inputs for testing',
)

export type ConnectorBuilderProjectTestingValues =
  typeof ConnectorBuilderProjectTestingValuesSchema.infer

export const ConnectorBuilderProjectReadSchema = type({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  'declarativeManifest?': DeclarativeManifestReadSchema,
  'testingValues?': ConnectorBuilderProjectTestingValuesSchema,
})

export type ConnectorBuilderProjectRead = typeof ConnectorBuilderProjectReadSchema.infer

export const ConnectorBuilderProjectReadListSchema = type({
  projects: type(ConnectorBuilderProjectDetailsReadSchema).array(),
})

export type ConnectorBuilderProjectReadList = typeof ConnectorBuilderProjectReadListSchema.infer

export const SourceDefinitionSpecificationSchema = type({}).describe(
  'The specification for what values are required to configure the sourceDefinition.',
)

export type SourceDefinitionSpecification = typeof SourceDefinitionSpecificationSchema.infer

export const DeclarativeSourceManifestSchema = type({
  description: 'string',
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceManifest = typeof DeclarativeSourceManifestSchema.infer

export const ConnectorBuilderPublishRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: 'string',
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  'componentsFileContent?': 'string',
})

export type ConnectorBuilderPublishRequestBody =
  typeof ConnectorBuilderPublishRequestBodySchema.infer

export const ConnectorBuilderProjectTestingValuesUpdateSchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
})

export type ConnectorBuilderProjectTestingValuesUpdate =
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema.infer

export const ConnectorBuilderProjectStreamReadRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: type('string').describe('Name of the stream to read'),
  'customComponentsCode?': type('string').describe(
    'Custom components python code to use during source execution',
  ),
  'formGeneratedManifest?': type('boolean').describe(
    'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
  ),
  'recordLimit?': type('number.integer >= 1 & number.integer <= 10000').describe(
    'Maximum number of records that will be returned to the client from connector builder test reads',
  ),
  'pageLimit?': type('number.integer >= 1 & number.integer <= 20').describe(
    'Maximum number of pages that will be returned to the client from connector builder test reads',
  ),
  'sliceLimit?': type('number.integer >= 1 & number.integer <= 20').describe(
    'Maximum number of slices that will be returned to the client from connector builder test reads',
  ),
  'state?': type(
    type({}).describe('The AirbyteStateMessage object to use as the starting state for this read'),
  ).array(),
})

export type ConnectorBuilderProjectStreamReadRequestBody =
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema.infer

export const ConnectorBuilderHttpRequestSchema = type({
  url: type('string').describe('URL that the request was sent to'),
  'parameters?': type({}).describe(
    'The request parameters that were set on the HTTP request, if any',
  ),
  'body?': type('string').describe('The body of the HTTP request, if present'),
  'headers?': type({}).describe('The headers of the HTTP request, if any'),
  http_method: type("'GET' | 'POST' | 'PUT' | 'PATCH'").describe(
    'The http method of the request ("GET", "POST", "PUT", or "PATCH")',
  ),
})

export type ConnectorBuilderHttpRequest = typeof ConnectorBuilderHttpRequestSchema.infer

export const ConnectorBuilderHttpResponseSchema = type({
  status: type('number.integer').describe('The status of the response'),
  'body?': type('string').describe('The body of the HTTP response, if present'),
  'headers?': type({}).describe('The headers of the HTTP response, if any'),
})

export type ConnectorBuilderHttpResponse = typeof ConnectorBuilderHttpResponseSchema.infer

export const ConnectorBuilderAuxiliaryRequestSchema = type({
  description: 'string',
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: 'string',
  type: "'HTTP' | 'AUTH' | 'PARENT_STREAM' | 'ASYNC_CREATE' | 'ASYNC_POLL' | 'ASYNC_ABORT' | 'ASYNC_DELETE'",
})

export type ConnectorBuilderAuxiliaryRequest = typeof ConnectorBuilderAuxiliaryRequestSchema.infer

export const ConnectorBuilderProjectStreamReadSchema = type({
  logs: type(
    type({
      message: 'string',
      level: "'INFO' | 'WARN' | 'ERROR' | 'FATAL'",
      'internal_message?': 'string',
      'stacktrace?': 'string',
    }),
  )
    .array()
    .describe('The LOG AirbyteMessages that were emitted during the read of this slice'),
  slices: type(
    type({
      pages: type(
        type({
          records: type(type({}))
            .array()
            .describe('The RECORD AirbyteMessages coming from the read operation for this page'),
          'request?': ConnectorBuilderHttpRequestSchema,
          'response?': ConnectorBuilderHttpResponseSchema,
        }),
      )
        .array()
        .describe(
          'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
        ),
      'slice_descriptor?': type({}).describe(
        'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
      ),
      'state?': type(
        type({}).describe(
          'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
        ),
      ).array(),
      'auxiliary_requests?': type(ConnectorBuilderAuxiliaryRequestSchema)
        .array()
        .describe(
          'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
        ),
    }),
  )
    .array()
    .describe(
      'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    ),
  test_read_limit_reached: type('boolean').describe(
    'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
  ),
  'auxiliary_requests?': type(ConnectorBuilderAuxiliaryRequestSchema).array(),
  'inferred_schema?': type({}).describe(
    'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
  ),
  'inferred_datetime_formats?': type({}).describe(
    'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
  ),
  'latest_config_update?': ConnectorBuilderProjectTestingValuesSchema.describe(
    'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
  ),
})

export type ConnectorBuilderProjectStreamRead = typeof ConnectorBuilderProjectStreamReadSchema.infer

export const ConnectorBuilderProjectFullResolveRequestBodySchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'builderProjectId?': ConnectorBuilderProjectIdSchema,
  'streamLimit?': type('number.integer >= 1 & number.integer <= 100').describe(
    'Maximum number of generated streams that will be returned to the client from connector builder test reads',
  ),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectFullResolveRequestBody =
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema.infer

export const ConnectorBuilderResolvedManifestSchema = type({
  manifest: type({}).describe(
    'The config-based connector manifest contents with $refs and $parameters resolved',
  ),
})

export type ConnectorBuilderResolvedManifest = typeof ConnectorBuilderResolvedManifestSchema.infer

export const ConnectorBuilderProjectResolveRequestBodySchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'builderProjectId?': ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectResolveRequestBody =
  typeof ConnectorBuilderProjectResolveRequestBodySchema.infer

export const ConnectorBuilderCapabilitiesSchema = type({
  customCodeExecution: type('boolean').describe('Whether custom code execution is supported'),
})

export type ConnectorBuilderCapabilities = typeof ConnectorBuilderCapabilitiesSchema.infer

export const CheckContributionRequestBodySchema = type({
  connector_image_name: type('string').describe(
    'The id of the connector being submitted for contribution',
  ),
})

export type CheckContributionRequestBody = typeof CheckContributionRequestBodySchema.infer

export const CheckContributionReadSchema = type({
  'connector_name?': type('string').describe('The name of the connector in Github, if it exists'),
  'connector_description?': type('string').describe(
    'The text description of the connector in Github, if it exists',
  ),
  'github_url?': type('string').describe(
    'The Github URL of the connector in the airbyte repository, if it exists',
  ),
  connector_exists: type('boolean').describe(
    'Indicates whether a connector already exists with the provided image name',
  ),
})

export type CheckContributionRead = typeof CheckContributionReadSchema.infer

export const GenerateContributionRequestBodySchema = type({
  name: type('string').describe('Name of the connector being contributed, e.g. Google Sheets'),
  connector_image_name: type('string').describe(
    'The name of the connector module, e.g. source-google-sheets',
  ),
  connector_description: type('string').describe(
    'Brief description of the connector and the API it integrates',
  ),
  github_token: type('string').describe(
    'Github Personal Access Token that should be used to create the PR',
  ),
  manifest_yaml: type('string').describe('The connector manifest in YAML form'),
  'custom_components?': type('string').describe(
    '(Optional) The file contents for any custom python CDK components',
  ),
  base_image: type('string').describe('The base image to use for the connector'),
  contribution_description: type('string').describe(
    'Message describing the content of the contribution, including any changes to the connector',
  ),
})

export type GenerateContributionRequestBody = typeof GenerateContributionRequestBodySchema.infer

export const GenerateContributionResponseSchema = type({
  pull_request_url: type('string').describe('URL of the PR that was created or updated'),
  actor_definition_id: type('string.uuid').describe(
    'The definition ID of the connector that was contributed to',
  ),
})

export type GenerateContributionResponse = typeof GenerateContributionResponseSchema.infer

export const AssistV1ProcessRequestBodySchema = type('unknown')

export type AssistV1ProcessRequestBody = typeof AssistV1ProcessRequestBodySchema.infer

export const AssistV1ProcessSchema = type('unknown')

export type AssistV1Process = typeof AssistV1ProcessSchema.infer

export const SourceDefinitionIdBodySchema = type({ sourceDefinitionId: SourceDefinitionIdSchema })

export type SourceDefinitionIdBody = typeof SourceDefinitionIdBodySchema.infer

export const ConnectorDocumentationRequestBodySchema = type({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'actorId?': ActorIdSchema,
})

export type ConnectorDocumentationRequestBody = typeof ConnectorDocumentationRequestBodySchema.infer

export const ConnectorDocumentationReadSchema = type({ doc: 'string' })

export type ConnectorDocumentationRead = typeof ConnectorDocumentationReadSchema.infer

export const SourceDefinitionIdRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = typeof SourceDefinitionIdRequestBodySchema.infer

export const SourceDefinitionCreateSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'connectorSpecification?': SourceDefinitionSpecificationSchema.describe(
    'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  ),
})

export type SourceDefinitionCreate = typeof SourceDefinitionCreateSchema.infer

export const SourceDefinitionUpdateSchema = type({
  'name?': 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  dockerImageTag: 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  workspaceId: WorkspaceIdSchema,
}).describe(
  'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
)

export type SourceDefinitionUpdate = typeof SourceDefinitionUpdateSchema.infer

export const SourceDefinitionReadListSchema = type({
  sourceDefinitions: type(SourceDefinitionReadSchema).array(),
})

export type SourceDefinitionReadList = typeof SourceDefinitionReadListSchema.infer

export const EnterpriseConnectorStubSchema = type({
  id: type('string').describe(
    'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
  ),
  'definitionId?': type('string').describe(
    'The id of the source definition associated with the enterprise connector, if one exists',
  ),
  name: type('string').describe('The name of the enterprise connector'),
  url: type('string').describe(
    'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
  ),
  icon: type('string').describe("The url of the connector's icon"),
  'label?': type('string').describe('The connector\'s label (ie, "enterprise")'),
  'type?': type('string').describe('The connector\'s type (ie, "enterprise_source")'),
})

export type EnterpriseConnectorStub = typeof EnterpriseConnectorStubSchema.infer

export const EnterpriseConnectorStubsReadListSchema = type({
  enterpriseConnectorStubs: type(EnterpriseConnectorStubSchema)
    .array()
    .describe('A list of source stubs fetched from a JSON file.'),
})

export type EnterpriseConnectorStubsReadList = typeof EnterpriseConnectorStubsReadListSchema.infer

export const ScopeIdSchema = type('string.uuid')

export type ScopeId = typeof ScopeIdSchema.infer

export const ScopeTypeSchema = type("'workspace' | 'organization'")

export type ScopeType = typeof ScopeTypeSchema.infer

export const CustomSourceDefinitionCreateSchema = type({
  'workspaceId?': WorkspaceIdSchema,
  'scopeId?': ScopeIdSchema,
  'scopeType?': ScopeTypeSchema,
  sourceDefinition: SourceDefinitionCreateSchema,
})

export type CustomSourceDefinitionCreate = typeof CustomSourceDefinitionCreateSchema.infer

export const SourceDefinitionIdWithWorkspaceIdSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = typeof SourceDefinitionIdWithWorkspaceIdSchema.infer

export const ActorDefinitionIdWithScopeSchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
})

export type ActorDefinitionIdWithScope = typeof ActorDefinitionIdWithScopeSchema.infer

export const ActorDefinitionSpecSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
})

export type ActorDefinitionSpec = typeof ActorDefinitionSpecSchema.infer

export const ActorUpdateRequestSchema = type({
  actorType: ActorTypeSchema,
  'actorDefinitionId?': type('string.uuid').describe(
    'The actor definition ID (null for create operations, required for updates)',
  ),
  imageName: type('string').describe('The Docker image name/repository'),
  imageTag: type('string').describe('The Docker image tag'),
})

export type ActorUpdateRequest = typeof ActorUpdateRequestSchema.infer

export const ActorDefinitionMetadataSchema = type({
  'name?': type('string').describe('The name of the actor definition'),
  'icon?': type('string').describe('URL or path to the icon'),
  'documentationUrl?': type('string').describe('URL to the connector documentation'),
  'resourceRequirements?': ScopedResourceRequirementsSchema,
})

export type ActorDefinitionMetadata = typeof ActorDefinitionMetadataSchema.infer

export const ActorDefinitionFinishRequestSchema = type({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  'commandId?': type('string').describe('The command ID from the spec command that was executed'),
  workspaceId: type('string.uuid').describe('The workspace ID'),
})

export type ActorDefinitionFinishRequest = typeof ActorDefinitionFinishRequestSchema.infer

export const ResolveActorDefinitionVersionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: 'string',
})

export type ResolveActorDefinitionVersionRequestBody =
  typeof ResolveActorDefinitionVersionRequestBodySchema.infer

export const GetActorDefinitionVersionDefaultRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type GetActorDefinitionVersionDefaultRequestBody =
  typeof GetActorDefinitionVersionDefaultRequestBodySchema.infer

export const ListDeclarativeManifestsRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type ListDeclarativeManifestsRequestBody =
  typeof ListDeclarativeManifestsRequestBodySchema.infer

export const DeclarativeManifestVersionReadSchema = type({
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isActive: 'boolean',
  description: 'string',
})

export type DeclarativeManifestVersionRead = typeof DeclarativeManifestVersionReadSchema.infer

export const DeclarativeManifestsReadListSchema = type({
  manifestVersions: type(DeclarativeManifestVersionReadSchema).array(),
})

export type DeclarativeManifestsReadList = typeof DeclarativeManifestsReadListSchema.infer

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: 'boolean',
  declarativeManifest: DeclarativeSourceManifestSchema,
  'componentsFileContent?': 'string',
})

export type DeclarativeSourceDefinitionCreateManifestRequestBody =
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema.infer

export const UpdateActiveManifestRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
})

export type UpdateActiveManifestRequestBody = typeof UpdateActiveManifestRequestBodySchema.infer

export const PrivateSourceDefinitionReadSchema = type({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: 'boolean',
})

export type PrivateSourceDefinitionRead = typeof PrivateSourceDefinitionReadSchema.infer

export const PrivateSourceDefinitionReadListSchema = type({
  sourceDefinitions: type(PrivateSourceDefinitionReadSchema).array(),
})

export type PrivateSourceDefinitionReadList = typeof PrivateSourceDefinitionReadListSchema.infer

export const OAuthConfigurationSchema = type('unknown').describe(
  'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
)

export type OAuthConfiguration = typeof OAuthConfigurationSchema.infer

export const OAuthConfigSpecificationSchema = type({
  'oauthUserInputFromConnectorConfigSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
  ),
  'completeOAuthOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
  ),
  'completeOAuthServerInputSpecification?': OAuthConfigurationSchema.describe(
    'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
  ),
  'completeOAuthServerOutputSpecification?': OAuthConfigurationSchema.describe(
    "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
  ),
})

export type OAuthConfigSpecification = typeof OAuthConfigSpecificationSchema.infer

export const AdvancedAuthSchema = type({
  'authFlowType?': "'oauth2.0' | 'oauth1.0'",
  'predicateKey?': type('string[]').describe(
    'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
  ),
  'predicateValue?': type('string').describe(
    'Value of the predicate_key fields for the advanced auth to be applicable.',
  ),
  'oauthConfigSpecification?': OAuthConfigSpecificationSchema,
})

export type AdvancedAuth = typeof AdvancedAuthSchema.infer

export const JobConfigTypeSchema = type(
  "'check_connection_source' | 'check_connection_destination' | 'discover_schema' | 'get_spec' | 'sync' | 'reset_connection' | 'refresh' | 'clear'",
)

export type JobConfigType = typeof JobConfigTypeSchema.infer

export const LogFormatTypeSchema = type("'formatted' | 'structured'")

export type LogFormatType = typeof LogFormatTypeSchema.infer

export const LogLevelSchema = type("'debug' | 'error' | 'info' | 'trace' | 'warn'")

export type LogLevel = typeof LogLevelSchema.infer

export const LogSourceSchema = type(
  "'destination' | 'source' | 'platform' | 'replication-orchestrator'",
)

export type LogSource = typeof LogSourceSchema.infer

export const LogCallerSchema = type({
  'className?': 'string',
  'methodName?': 'string',
  'lineNumber?': 'number.integer',
  'threadName?': 'string',
})

export type LogCaller = typeof LogCallerSchema.infer

export const LogEventSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  message: 'string',
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  'caller?': LogCallerSchema,
  'stackTrace?': 'string',
})

export type LogEvent = typeof LogEventSchema.infer

export const LogEventsSchema = type({ events: type(LogEventSchema).array(), 'version?': 'string' })

export type LogEvents = typeof LogEventsSchema.infer

export const LogReadSchema = type({ logLines: 'string[]' })

export type LogRead = typeof LogReadSchema.infer

export const FailureOriginSchema = type(
  "'source' | 'destination' | 'replication' | 'persistence' | 'airbyte_platform' | 'normalization' | 'dbt' | 'unknown'",
).describe(
  'Indicates where the error originated. If not set, the origin of error is not well known.',
)

export type FailureOrigin = typeof FailureOriginSchema.infer

export const FailureTypeSchema = type(
  "'config_error' | 'system_error' | 'manual_cancellation' | 'refresh_schema' | 'heartbeat_timeout' | 'destination_timeout' | 'transient_error'",
).describe(
  'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
)

export type FailureType = typeof FailureTypeSchema.infer

export const StreamDescriptorSchema = type({ name: 'string', 'namespace?': 'string' })

export type StreamDescriptor = typeof StreamDescriptorSchema.infer

export const FailureReasonSchema = type({
  'failureOrigin?': FailureOriginSchema,
  'failureType?': FailureTypeSchema,
  'externalMessage?': 'string',
  'internalMessage?': 'string',
  'stacktrace?': 'string',
  'retryable?': type('boolean').describe(
    'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fromTraceMessage?': 'boolean',
  'streamDescriptor?': StreamDescriptorSchema,
})

export type FailureReason = typeof FailureReasonSchema.infer

export const SynchronousJobReadSchema = type({
  id: 'string.uuid',
  configType: JobConfigTypeSchema,
  'configId?': type('string').describe('only present if a config id was provided.'),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  endedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  succeeded: 'boolean',
  'connectorConfigurationUpdated?': 'boolean',
  'logType?': LogFormatTypeSchema,
  'logs?': type(LogEventsSchema).or(LogReadSchema),
  'failureReason?': FailureReasonSchema,
})

export type SynchronousJobRead = typeof SynchronousJobReadSchema.infer

export const SourceDefinitionSpecificationReadSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  'documentationUrl?': 'string',
  'connectionSpecification?': SourceDefinitionSpecificationSchema,
  'advancedAuth?': AdvancedAuthSchema,
  'advancedAuthGlobalCredentialsAvailable?': 'boolean',
  jobInfo: SynchronousJobReadSchema,
})

export type SourceDefinitionSpecificationRead = typeof SourceDefinitionSpecificationReadSchema.infer

export const SourceIdRequestBodySchema = type({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = typeof SourceIdRequestBodySchema.infer

export const SourceIdWithSecretCoordinatesRequestBodySchema = type({
  sourceId: SourceIdSchema,
  'includeSecretCoordinates?': type('boolean').describe(
    'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
  ),
})

export type SourceIdWithSecretCoordinatesRequestBody =
  typeof SourceIdWithSecretCoordinatesRequestBodySchema.infer

export const SourceCloneConfigurationSchema = type({
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
})

export type SourceCloneConfiguration = typeof SourceCloneConfigurationSchema.infer

export const SourceCloneRequestBodySchema = type({
  sourceCloneId: SourceIdSchema,
  'sourceConfiguration?': SourceCloneConfigurationSchema,
}).describe(
  'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
)

export type SourceCloneRequestBody = typeof SourceCloneRequestBodySchema.infer

export const SourceCoreConfigSchema = type({
  'sourceId?': SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = typeof SourceCoreConfigSchema.infer

export const SourceCreateSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'createAsDraft?': 'boolean',
})

export type SourceCreate = typeof SourceCreateSchema.infer

export const WorkloadPrioritySchema = type("'high' | 'default'")

export type WorkloadPriority = typeof WorkloadPrioritySchema.infer

export const SourceDiscoverSchemaRequestBodySchema = type({
  sourceId: SourceIdSchema,
  'connectionId?': 'string.uuid',
  'disable_cache?': 'boolean',
  'priority?': WorkloadPrioritySchema,
})

export type SourceDiscoverSchemaRequestBody = typeof SourceDiscoverSchemaRequestBodySchema.infer

export const DestinationDiscoverSchemaRequestBodySchema = type({
  destinationId: DestinationIdSchema,
  'disableCache?': 'boolean',
})

export type DestinationDiscoverSchemaRequestBody =
  typeof DestinationDiscoverSchemaRequestBodySchema.infer

export const PostprocessDiscoveredCatalogRequestBodySchema = type({
  catalogId: 'string.uuid',
  connectionId: 'string.uuid',
})

export type PostprocessDiscoveredCatalogRequestBody =
  typeof PostprocessDiscoveredCatalogRequestBodySchema.infer

export const FieldNameSchema = type('string[]').describe(
  'A field name is a list of strings that form the path to the field.',
)

export type FieldName = typeof FieldNameSchema.infer

export const FieldSchemaSchema = type({}).describe('JSONSchema representation of the field')

export type FieldSchema = typeof FieldSchemaSchema.infer

export const FieldAddSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldAdd = typeof FieldAddSchema.infer

export const FieldRemoveSchema = type({ 'schema?': FieldSchemaSchema })

export type FieldRemove = typeof FieldRemoveSchema.infer

export const FieldSchemaUpdateSchema = type({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdate = typeof FieldSchemaUpdateSchema.infer

export const FieldTransformSchema = type({
  transformType: "'add_field' | 'remove_field' | 'update_field_schema'",
  fieldName: FieldNameSchema,
  breaking: 'boolean',
  'addField?': FieldAddSchema,
  'removeField?': FieldRemoveSchema,
  'updateFieldSchema?': FieldSchemaUpdateSchema,
}).describe('Describes the difference in a field between two Streams.')

export type FieldTransform = typeof FieldTransformSchema.infer

export const StreamAttributePrimaryKeyUpdateSchema = type({
  'oldPrimaryKey?': type(FieldNameSchema).array(),
  'newPrimaryKey?': type(FieldNameSchema).array(),
})

export type StreamAttributePrimaryKeyUpdate = typeof StreamAttributePrimaryKeyUpdateSchema.infer

export const StreamAttributeTransformSchema = type({
  transformType: "'update_primary_key'",
  breaking: 'boolean',
  'updatePrimaryKey?': StreamAttributePrimaryKeyUpdateSchema,
}).describe('Describes the difference in an attribute between two Streams.')

export type StreamAttributeTransform = typeof StreamAttributeTransformSchema.infer

export const StreamTransformSchema = type({
  transformType: "'add_stream' | 'remove_stream' | 'update_stream'",
  streamDescriptor: StreamDescriptorSchema,
  'updateStream?': type({
    fieldTransforms: type(FieldTransformSchema)
      .array()
      .describe('list of field transformations. order does not matter.'),
    streamAttributeTransforms: type(StreamAttributeTransformSchema)
      .array()
      .describe('list of stream attribute transformations. order does not matter.'),
  }),
})

export type StreamTransform = typeof StreamTransformSchema.infer

export const CatalogDiffSchema = type({
  transforms: type(StreamTransformSchema)
    .array()
    .describe('list of stream transformations. order does not matter.'),
}).describe('Describes the difference between two Airbyte catalogs.')

export type CatalogDiff = typeof CatalogDiffSchema.infer

export const PostprocessDiscoveredCatalogResultSchema = type({ 'appliedDiff?': CatalogDiffSchema })

export type PostprocessDiscoveredCatalogResult =
  typeof PostprocessDiscoveredCatalogResultSchema.infer

export const PartialSourceUpdateSchema = type({
  sourceId: SourceIdSchema,
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type PartialSourceUpdate = typeof PartialSourceUpdateSchema.infer

export const SourceUpdateSchema = type({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: 'string',
  'secretId?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type SourceUpdate = typeof SourceUpdateSchema.infer

export const SourceMetadataSchema = type({ workspaceName: 'string' })

export type SourceMetadata = typeof SourceMetadataSchema.infer

export const SourceReadWithMetadataSchema = type(SourceReadSchema).and(
  type({ metadata: SourceMetadataSchema }),
)

export type SourceReadWithMetadata = typeof SourceReadWithMetadataSchema.infer

export const ActorListSortKeySchema = type(
  "'actorName_asc' | 'actorName_desc' | 'actorDefinitionName_asc' | 'actorDefinitionName_desc' | 'lastSync_asc' | 'lastSync_desc'",
).describe('Available sort keys for actor list pagination')

export type ActorListSortKey = typeof ActorListSortKeySchema.infer

export const ActorListFiltersSchema = type({
  'states?': type(ActorStatusSchema)
    .array()
    .describe('Filter connections by their active/inactive state'),
  'searchTerm?': type('string').describe(
    'Search term to filter connections by name, source name, destination name, etc.',
  ),
})

export type ActorListFilters = typeof ActorListFiltersSchema.infer

export const ActorListCursorPaginatedRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'cursor?': ConnectionIdSchema,
  'sortKey?': ActorListSortKeySchema.describe('Sort key that determines the order of results'),
  'filters?': ActorListFiltersSchema.describe('Filters for list of of results'),
  'pageSize?': type('number.integer').describe('Number of actors to return in the list'),
})

export type ActorListCursorPaginatedRequestBody =
  typeof ActorListCursorPaginatedRequestBodySchema.infer

export const SourceSnippetReadSchema = type({
  sourceId: SourceIdSchema,
  name: 'string',
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: 'string',
  'icon?': 'string',
})

export type SourceSnippetRead = typeof SourceSnippetReadSchema.infer

export const SourceReadListSchema = type({
  sources: type(SourceReadSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
})

export type SourceReadList = typeof SourceReadListSchema.infer

export const SourceDiscoverSchemaWriteRequestBodySchema = type({
  catalog: AirbyteCatalogSchema,
  'sourceId?': SourceIdSchema,
  'connectorVersion?': 'string',
  'configurationHash?': 'string',
}).describe('to write this requested object to database.')

export type SourceDiscoverSchemaWriteRequestBody =
  typeof SourceDiscoverSchemaWriteRequestBodySchema.infer

export const DestinationOperationSchema = type({
  objectName: 'string',
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  'matchingKeys?': type(FieldNameSchema).array(),
})

export type DestinationOperation = typeof DestinationOperationSchema.infer

export const DestinationCatalogSchema = type({
  operations: type(DestinationOperationSchema).array(),
})

export type DestinationCatalog = typeof DestinationCatalogSchema.infer

export const DestinationDiscoverSchemaWriteRequestBodySchema = type({
  catalog: DestinationCatalogSchema,
  'destinationId?': DestinationIdSchema,
  'connectorVersion?': 'string',
  'configurationHash?': 'string',
}).describe('write this requested object to the database')

export type DestinationDiscoverSchemaWriteRequestBody =
  typeof DestinationDiscoverSchemaWriteRequestBodySchema.infer

export const SourceDiscoverSchemaReadSchema = type({
  'catalog?': AirbyteCatalogSchema,
  'jobInfo?': SynchronousJobReadSchema,
  'catalogId?': 'string.uuid',
  'catalogDiff?': CatalogDiffSchema,
  'breakingChange?': 'boolean',
  'connectionStatus?': ConnectionStatusSchema,
}).describe(
  'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
)

export type SourceDiscoverSchemaRead = typeof SourceDiscoverSchemaReadSchema.infer

export const DestinationDiscoverReadSchema = type({
  catalog: DestinationCatalogSchema,
  catalogId: 'string.uuid',
})

export type DestinationDiscoverRead = typeof DestinationDiscoverReadSchema.infer

export const SourceAutoPropagateChangeSchema = type({
  catalog: AirbyteCatalogSchema,
  catalogId: 'string.uuid',
  sourceId: 'string.uuid',
  workspaceId: 'string.uuid',
}).describe(
  'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
)

export type SourceAutoPropagateChange = typeof SourceAutoPropagateChangeSchema.infer

export const SourceSearchSchema = type({
  'sourceDefinitionId?': SourceDefinitionIdSchema,
  'sourceId?': SourceIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'connectionConfiguration?': SourceConfigurationSchema,
  'name?': 'string',
  'sourceName?': 'string',
})

export type SourceSearch = typeof SourceSearchSchema.infer

export const DestinationDefinitionIdRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody =
  typeof DestinationDefinitionIdRequestBodySchema.infer

export const DestinationDefinitionSpecificationSchema = type({}).describe(
  'The specification for what values are required to configure the destinationDefinition.',
)

export type DestinationDefinitionSpecification =
  typeof DestinationDefinitionSpecificationSchema.infer

export const DestinationDefinitionCreateSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  documentationUrl: 'string.url',
  'icon?': 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  'connectorSpecification?': DestinationDefinitionSpecificationSchema.describe(
    'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  ),
})

export type DestinationDefinitionCreate = typeof DestinationDefinitionCreateSchema.infer

export const DestinationDefinitionUpdateSchema = type({
  'name?': 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: 'string',
  'resourceRequirements?': ScopedResourceRequirementsSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionUpdate = typeof DestinationDefinitionUpdateSchema.infer

export const DestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(DestinationDefinitionReadSchema).array(),
})

export type DestinationDefinitionReadList = typeof DestinationDefinitionReadListSchema.infer

export const CustomDestinationDefinitionCreateSchema = type({
  'workspaceId?': WorkspaceIdSchema,
  destinationDefinition: DestinationDefinitionCreateSchema,
  'scopeId?': ScopeIdSchema,
  'scopeType?': ScopeTypeSchema,
})

export type CustomDestinationDefinitionCreate = typeof CustomDestinationDefinitionCreateSchema.infer

export const DestinationDefinitionIdWithWorkspaceIdSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceId =
  typeof DestinationDefinitionIdWithWorkspaceIdSchema.infer

export const PrivateDestinationDefinitionReadSchema = type({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: 'boolean',
})

export type PrivateDestinationDefinitionRead = typeof PrivateDestinationDefinitionReadSchema.infer

export const PrivateDestinationDefinitionReadListSchema = type({
  destinationDefinitions: type(PrivateDestinationDefinitionReadSchema).array(),
})

export type PrivateDestinationDefinitionReadList =
  typeof PrivateDestinationDefinitionReadListSchema.infer

export const DestinationDefinitionSpecificationReadSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  'documentationUrl?': 'string',
  'connectionSpecification?': DestinationDefinitionSpecificationSchema,
  'advancedAuth?': AdvancedAuthSchema,
  'advancedAuthGlobalCredentialsAvailable?': 'boolean',
  jobInfo: SynchronousJobReadSchema,
  'supportedDestinationSyncModes?': type(DestinationSyncModeSchema).array(),
})

export type DestinationDefinitionSpecificationRead =
  typeof DestinationDefinitionSpecificationReadSchema.infer

export const DestinationIdRequestBodySchema = type({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = typeof DestinationIdRequestBodySchema.infer

export const DestinationCoreConfigSchema = type({
  'destinationId?': DestinationIdSchema,
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = typeof DestinationCoreConfigSchema.infer

export const DestinationCreateSchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
  'createAsDraft?': 'boolean',
})

export type DestinationCreate = typeof DestinationCreateSchema.infer

export const DestinationUpdateSchema = type({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type DestinationUpdate = typeof DestinationUpdateSchema.infer

export const PartialDestinationUpdateSchema = type({
  'destinationId?': DestinationIdSchema,
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type PartialDestinationUpdate = typeof PartialDestinationUpdateSchema.infer

export const DestinationCloneConfigurationSchema = type({
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
})

export type DestinationCloneConfiguration = typeof DestinationCloneConfigurationSchema.infer

export const DestinationCloneRequestBodySchema = type({
  destinationCloneId: DestinationIdSchema,
  'destinationConfiguration?': DestinationCloneConfigurationSchema,
}).describe(
  'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
)

export type DestinationCloneRequestBody = typeof DestinationCloneRequestBodySchema.infer

export const DestinationSnippetReadSchema = type({
  destinationId: DestinationIdSchema,
  name: 'string',
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: 'string',
  'icon?': 'string',
})

export type DestinationSnippetRead = typeof DestinationSnippetReadSchema.infer

export const DestinationReadListSchema = type({
  destinations: type(DestinationReadSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
})

export type DestinationReadList = typeof DestinationReadListSchema.infer

export const DestinationSearchSchema = type({
  'destinationDefinitionId?': DestinationDefinitionIdSchema,
  'destinationId?': DestinationIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'connectionConfiguration?': DestinationConfigurationSchema,
  'name?': 'string',
  'destinationName?': 'string',
})

export type DestinationSearch = typeof DestinationSearchSchema.infer

export const ActorDefinitionVersionIdSchema = type('string.uuid')

export type ActorDefinitionVersionId = typeof ActorDefinitionVersionIdSchema.infer

export const ConnectorIPCOptionsSchema = type({}).describe('Connector IPC Options.')

export type ConnectorIPCOptions = typeof ConnectorIPCOptionsSchema.infer

export const ActorDefinitionVersionReadSchema = type({
  dockerRepository: 'string',
  dockerImageTag: 'string',
  supportsRefreshes: 'boolean',
  isVersionOverrideApplied: 'boolean',
  'supportLevel?': SupportLevelSchema,
  supportState: SupportStateSchema,
  'breakingChanges?': ActorDefinitionVersionBreakingChangesSchema,
  'lastPublished?': ISO8601DateTimeSchema.describe(
    'The time the connector was modified in the codebase.',
  ),
  'cdkVersion?': type('string').describe(
    'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
  ),
  supportsFileTransfer: 'boolean',
  supportsDataActivation: 'boolean',
  'connectorIPCOptions?': ConnectorIPCOptionsSchema,
})

export type ActorDefinitionVersionRead = typeof ActorDefinitionVersionReadSchema.infer

export const ResolveActorDefinitionVersionResponseSchema = type({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: 'string',
  dockerImageTag: 'string',
  supportRefreshes: 'boolean',
  supportFileTransfer: 'boolean',
  supportDataActivation: 'boolean',
  'connectorIPCOptions?': ConnectorIPCOptionsSchema,
})

export type ResolveActorDefinitionVersionResponse =
  typeof ResolveActorDefinitionVersionResponseSchema.infer

export const ConnectionIdRequestBodySchema = type({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = typeof ConnectionIdRequestBodySchema.infer

export const JobIdSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type JobId = typeof JobIdSchema.infer

export const ConnectionAndJobIdRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionAndJobIdRequestBody = typeof ConnectionAndJobIdRequestBodySchema.infer

export const ConnectionUptimeHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'numberOfJobs?': 'number.integer',
})

export type ConnectionUptimeHistoryRequestBody =
  typeof ConnectionUptimeHistoryRequestBodySchema.infer

export const ConnectionDataHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  numberOfJobs: 'number.integer',
})

export type ConnectionDataHistoryRequestBody = typeof ConnectionDataHistoryRequestBodySchema.infer

export const ConnectionStreamHistoryRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  timezone: 'string',
})

export type ConnectionStreamHistoryRequestBody =
  typeof ConnectionStreamHistoryRequestBodySchema.infer

export const ConnectionLastJobPerStreamRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
})

export type ConnectionLastJobPerStreamRequestBody =
  typeof ConnectionLastJobPerStreamRequestBodySchema.infer

export const ConnectionStreamSchema = type({ streamName: 'string', 'streamNamespace?': 'string' })

export type ConnectionStream = typeof ConnectionStreamSchema.infer

export const ConnectionStreamRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  streams: type(ConnectionStreamSchema).array(),
})

export type ConnectionStreamRequestBody = typeof ConnectionStreamRequestBodySchema.infer

export const RefreshModeSchema = type("'Truncate' | 'Merge'")

export type RefreshMode = typeof RefreshModeSchema.infer

export const ConnectionStreamRefreshRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  'streams?': type(ConnectionStreamSchema).array(),
})

export type ConnectionStreamRefreshRequestBody =
  typeof ConnectionStreamRefreshRequestBodySchema.infer

export const DbMigrationRequestBodySchema = type({ database: 'string' })

export type DbMigrationRequestBody = typeof DbMigrationRequestBodySchema.infer

export const WebBackendConnectionRequestBodySchema = type({
  'withRefreshedCatalog?': 'boolean',
  connectionId: ConnectionIdSchema,
})

export type WebBackendConnectionRequestBody = typeof WebBackendConnectionRequestBodySchema.infer

export const ConnectionCreateSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
  ),
})

export type ConnectionCreate = typeof ConnectionCreateSchema.infer

export const OperatorTypeSchema = type("'normalization' | 'dbt' | 'webhook'")

export type OperatorType = typeof OperatorTypeSchema.infer

export const OperatorWebhookSchema = type({
  'webhookConfigId?': type('string.uuid').describe(
    'The id of the webhook configs to use from the workspace.',
  ),
  'webhookType?': "'dbtCloud'",
  'dbtCloud?': type({
    accountId: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The account id associated with the job'),
    jobId: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The job id associated with the job'),
  }),
  'executionUrl?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
  'executionBody?': type('string').describe('DEPRECATED. Populate dbtCloud instead.'),
})

export type OperatorWebhook = typeof OperatorWebhookSchema.infer

export const OperatorConfigurationSchema = type({
  operatorType: OperatorTypeSchema,
  'webhook?': OperatorWebhookSchema,
})

export type OperatorConfiguration = typeof OperatorConfigurationSchema.infer

export const OperationCreateSchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationCreate = typeof OperationCreateSchema.infer

export const WebBackendConnectionCreateSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  'operationIds?': type(OperationIdSchema).array(),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'operations?': type(OperationCreateSchema).array(),
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(TagSchema).array(),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
})

export type WebBackendConnectionCreate = typeof WebBackendConnectionCreateSchema.infer

export const ConnectionStateTypeSchema = type("'global' | 'stream' | 'legacy' | 'not_set'")

export type ConnectionStateType = typeof ConnectionStateTypeSchema.infer

export const StateBlobSchema = type({})

export type StateBlob = typeof StateBlobSchema.infer

export const StreamStateSchema = type({
  streamDescriptor: StreamDescriptorSchema,
  'streamState?': StateBlobSchema,
})

export type StreamState = typeof StreamStateSchema.infer

export const GlobalStateSchema = type({
  'shared_state?': StateBlobSchema,
  streamStates: type(StreamStateSchema).array(),
})

export type GlobalState = typeof GlobalStateSchema.infer

export const ConnectionStateSchema = type({
  stateType: ConnectionStateTypeSchema,
  connectionId: ConnectionIdSchema,
  'state?': StateBlobSchema,
  'streamState?': type(StreamStateSchema).array(),
  'globalState?': GlobalStateSchema,
}).describe(
  'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
)

export type ConnectionState = typeof ConnectionStateSchema.infer

export const ConnectionStateCreateOrUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdate = typeof ConnectionStateCreateOrUpdateSchema.infer

export const ConnectionUpdateSchema = type({
  connectionId: ConnectionIdSchema,
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'name?': type('string').describe('Name that will be set to this connection'),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'operationIds?': type(type(OperationIdSchema).array()).or('null'),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'breakingChange?': 'boolean',
  'tags?': type(type(TagSchema).array()).or('null'),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
  'enableIndexing?': type('boolean').describe(
    "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
  ),
}).describe(
  'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
)

export type ConnectionUpdate = typeof ConnectionUpdateSchema.infer

export const ConnectionUpdateWithReasonSchema = type({
  connectionUpdate: ConnectionUpdateSchema,
  'updateReason?': 'string',
  'autoUpdate?': 'boolean',
})

export type ConnectionUpdateWithReason = typeof ConnectionUpdateWithReasonSchema.infer

export const WebBackendOperationCreateOrUpdateSchema = type({
  'operationId?': OperationIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
})

export type WebBackendOperationCreateOrUpdate = typeof WebBackendOperationCreateOrUpdateSchema.infer

export const WebBackendConnectionUpdateSchema = type({
  'name?': type('string').describe('Name that will be set to the connection'),
  connectionId: ConnectionIdSchema,
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'syncCatalog?': AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'resourceRequirements?': ResourceRequirementsSchema,
  'skipReset?': 'boolean',
  'operations?': type(type(WebBackendOperationCreateOrUpdateSchema).array()).or('null'),
  'sourceCatalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'dataplaneGroupId?': 'string.uuid',
  'notifySchemaChanges?': 'boolean',
  'notifySchemaChangesByEmail?': 'boolean',
  'nonBreakingChangesPreference?': NonBreakingChangesPreferenceSchema,
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  'tags?': type(type(TagSchema).array()).or('null'),
  'onDemandEnabled?': type('boolean').describe(
    'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
  ),
}).describe(
  'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
)

export type WebBackendConnectionUpdate = typeof WebBackendConnectionUpdateSchema.infer

export const ConnectionStatusesRequestBodySchema = type({
  connectionIds: type(ConnectionIdSchema).array(),
})

export type ConnectionStatusesRequestBody = typeof ConnectionStatusesRequestBodySchema.infer

export const ConnectionSyncStatusSchema = type(
  "'running' | 'queued' | 'failed' | 'paused' | 'pending' | 'incomplete' | 'synced'",
).describe(
  "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
)

export type ConnectionSyncStatus = typeof ConnectionSyncStatusSchema.infer

export const JobStatusSchema = type(
  "'pending' | 'queued' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
)

export type JobStatus = typeof JobStatusSchema.infer

export const ResetConfigSchema = type({
  'streamsToReset?': type(StreamDescriptorSchema).array(),
}).describe(
  'contains information about how a reset was configured. only populated if the job was a reset.',
)

export type ResetConfig = typeof ResetConfigSchema.infer

export const JobRefreshConfigSchema = type({
  'streamsToRefresh?': type(StreamDescriptorSchema).array(),
}).describe(
  'contains information about how a refresh was configured. only populated if the job was a refresh.',
)

export type JobRefreshConfig = typeof JobRefreshConfigSchema.infer

export const JobAggregatedStatsSchema = type({
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobAggregatedStats = typeof JobAggregatedStatsSchema.infer

export const StreamStatsSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'wasBackfilled?': 'boolean',
  'wasResumed?': 'boolean',
})

export type StreamStats = typeof StreamStatsSchema.infer

export const StreamAggregatedStatsSchema = type(StreamStatsSchema).array()

export type StreamAggregatedStats = typeof StreamAggregatedStatsSchema.infer

export const JobReadSchema = type({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: 'string',
  'enabledStreams?': type(StreamDescriptorSchema).array(),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: JobStatusSchema,
  'resetConfig?': ResetConfigSchema,
  'refreshConfig?': JobRefreshConfigSchema,
  'aggregatedStats?': JobAggregatedStatsSchema,
  'streamAggregatedStats?': StreamAggregatedStatsSchema,
})

export type JobRead = typeof JobReadSchema.infer

export const AttemptNumberSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
)

export type AttemptNumber = typeof AttemptNumberSchema.infer

export const ConnectionStatusReadSchema = type({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'lastSuccessfulSync?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'activeJob?': JobReadSchema,
  'lastSyncJobId?': JobIdSchema,
  'lastSyncAttemptNumber?': AttemptNumberSchema,
  'lastSyncJobCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'failureReason?': FailureReasonSchema,
})

export type ConnectionStatusRead = typeof ConnectionStatusReadSchema.infer

export const ConnectionStatusesReadSchema = type(ConnectionStatusReadSchema).array()

export type ConnectionStatusesRead = typeof ConnectionStatusesReadSchema.infer

export const StreamSyncProgressReadItemSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  configType: JobConfigTypeSchema,
})

export type StreamSyncProgressReadItem = typeof StreamSyncProgressReadItemSchema.infer

export const ConnectionSyncProgressReadSchema = type({
  connectionId: 'string.uuid',
  'jobId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  streams: type(StreamSyncProgressReadItemSchema).array(),
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'syncStartedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'configType?': JobConfigTypeSchema,
})

export type ConnectionSyncProgressRead = typeof ConnectionSyncProgressReadSchema.infer

export const ConnectionContextReadSchema = type({
  'connectionId?': type('string.uuid').describe('The ID of the relevant connection.'),
  'sourceId?': type('string.uuid').describe('The ID of the relevant source.'),
  'destinationId?': type('string.uuid').describe('The ID of the relevant destination.'),
  'sourceDefinitionId?': type('string.uuid').describe('The ID of the relevant source definition.'),
  'destinationDefinitionId?': type('string.uuid').describe(
    'The ID of the relevant destination definition.',
  ),
  'workspaceId?': type('string.uuid').describe('The ID of the workspace related to this workflow'),
  'organizationId?': type('string.uuid').describe(
    'The ID of the organization related to this workflow',
  ),
}).describe('Ids of related contextual domain models for a connection given connection.')

export type ConnectionContextRead = typeof ConnectionContextReadSchema.infer

export const ConnectionSyncResultReadSchema = type({
  status: JobStatusSchema,
  streamName: 'string',
  'streamNamespace?': type('string').describe('Absent for streams without a namespace.'),
})

export type ConnectionSyncResultRead = typeof ConnectionSyncResultReadSchema.infer

export const JobSyncResultReadSchema = type({
  jobId: JobIdSchema,
  jobCreatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  jobUpdatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  streamStatuses: type(ConnectionSyncResultReadSchema).array(),
  configType: JobConfigTypeSchema,
  recordsEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesEmitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  bytesCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  recordsRejected: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type JobSyncResultRead = typeof JobSyncResultReadSchema.infer

export const ConnectionUptimeHistoryReadSchema = type(JobSyncResultReadSchema).array()

export type ConnectionUptimeHistoryRead = typeof ConnectionUptimeHistoryReadSchema.infer

export const ConnectionDataHistoryReadItemSchema = type({
  timestamp: 'number.integer',
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'jobId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ConnectionDataHistoryReadItem = typeof ConnectionDataHistoryReadItemSchema.infer

export const ConnectionDataHistoryReadSchema = type(ConnectionDataHistoryReadItemSchema).array()

export type ConnectionDataHistoryRead = typeof ConnectionDataHistoryReadSchema.infer

export const ConnectionStreamHistoryReadItemSchema = type({
  timestamp: 'number.integer',
  streamName: 'string',
  streamNamespace: 'string',
  recordsCommitted: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ConnectionStreamHistoryReadItem = typeof ConnectionStreamHistoryReadItemSchema.infer

export const ConnectionStreamHistoryReadSchema = type(ConnectionStreamHistoryReadItemSchema).array()

export type ConnectionStreamHistoryRead = typeof ConnectionStreamHistoryReadSchema.infer

export const ConnectionEventIdSchema = type('string.uuid')

export type ConnectionEventId = typeof ConnectionEventIdSchema.infer

export const ConnectionEventIdRequestBodySchema = type({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
})

export type ConnectionEventIdRequestBody = typeof ConnectionEventIdRequestBodySchema.infer

export const ConnectionEventTypeSchema = type.enumerated(
  'SYNC_STARTED',
  'SYNC_SUCCEEDED',
  'SYNC_INCOMPLETE',
  'SYNC_FAILED',
  'SYNC_CANCELLED',
  'REFRESH_STARTED',
  'REFRESH_SUCCEEDED',
  'REFRESH_INCOMPLETE',
  'REFRESH_FAILED',
  'REFRESH_CANCELLED',
  'CLEAR_STARTED',
  'CLEAR_SUCCEEDED',
  'CLEAR_INCOMPLETE',
  'CLEAR_FAILED',
  'CLEAR_CANCELLED',
  'CONNECTION_SETTINGS_UPDATE',
  'CONNECTION_ENABLED',
  'CONNECTION_DISABLED',
  'SCHEMA_UPDATE',
  'SCHEMA_CONFIG_UPDATE',
  'CONNECTOR_UPDATE',
  'UNKNOWN',
)

export type ConnectionEventType = typeof ConnectionEventTypeSchema.infer

export const UserReadInConnectionEventSchema = type({
  'id?': 'string.uuid',
  'email?': 'string.email',
  'name?': 'string',
  isDeleted: 'boolean',
})

export type UserReadInConnectionEvent = typeof UserReadInConnectionEventSchema.infer

export const ConnectionEventSchema = type({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: type({}).describe('JSON object without event details'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserReadInConnectionEventSchema,
  created_at: 'unknown',
})

export type ConnectionEvent = typeof ConnectionEventSchema.infer

export const ConnectionEventMinimalSchema = type({
  eventId: ConnectionEventIdSchema,
  connectionName: 'string',
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
})

export type ConnectionEventMinimal = typeof ConnectionEventMinimalSchema.infer

export const ConnectionEventWithDetailsSchema = type({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: type({}).describe('JSON object without event details'),
  'details?': type({}).describe('JSON object with event details. Not populated yet.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user?': UserReadInConnectionEventSchema,
  created_at: 'unknown',
})

export type ConnectionEventWithDetails = typeof ConnectionEventWithDetailsSchema.infer

export const ConnectionEventListSchema = type({ events: type(ConnectionEventSchema).array() })

export type ConnectionEventList = typeof ConnectionEventListSchema.infer

export const ConnectionEventListMinimalSchema = type({
  events: type(ConnectionEventMinimalSchema).array(),
})

export type ConnectionEventListMinimal = typeof ConnectionEventListMinimalSchema.infer

export const ConnectionEventsRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  'eventTypes?': type(ConnectionEventTypeSchema)
    .array()
    .describe('filter events by event types (optional)'),
  'pagination?': PaginationSchema,
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to filter by'),
})

export type ConnectionEventsRequestBody = typeof ConnectionEventsRequestBodySchema.infer

export const ConnectionEventsListMinimalRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  eventTypes: type(ConnectionEventTypeSchema).array().describe('filter events by event types'),
  createdAtStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to filter by'),
  createdAtEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to filter by'),
})

export type ConnectionEventsListMinimalRequestBody =
  typeof ConnectionEventsListMinimalRequestBodySchema.infer

export const ConnectionEventsBackfillRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  createdAtStart: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime of a time range to backfill events'),
  createdAtEnd: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime of a time range to backfill events'),
})

export type ConnectionEventsBackfillRequestBody =
  typeof ConnectionEventsBackfillRequestBodySchema.infer

export const ConnectionLastJobPerStreamReadItemSchema = type({
  streamName: 'string',
  'streamNamespace?': type('string').describe('Absent for streams without a namespace.'),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no stats for the stream.'),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no stats for the stream.'),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Absent when the job has no recorded start time.'),
  endedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ConnectionLastJobPerStreamReadItem =
  typeof ConnectionLastJobPerStreamReadItemSchema.infer

export const ConnectionLastJobPerStreamReadSchema = type(
  ConnectionLastJobPerStreamReadItemSchema,
).array()

export type ConnectionLastJobPerStreamRead = typeof ConnectionLastJobPerStreamReadSchema.infer

export const SchemaChangeSchema = type("'no_change' | 'non_breaking' | 'breaking'")

export type SchemaChange = typeof SchemaChangeSchema.infer

export const ConnectionSearchSchema = type({
  'connectionId?': ConnectionIdSchema,
  'name?': 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  'sourceId?': SourceIdSchema,
  'destinationId?': DestinationIdSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  'status?': ConnectionStatusSchema,
  'source?': SourceSearchSchema,
  'destination?': DestinationSearchSchema,
})

export type ConnectionSearch = typeof ConnectionSearchSchema.infer

export const ConnectionReadListSchema = type({ connections: type(ConnectionReadSchema).array() })

export type ConnectionReadList = typeof ConnectionReadListSchema.infer

export const ConnectionAutoPropagateSchemaChangeSchema = type({
  catalog: AirbyteCatalogSchema,
  catalogId: 'string.uuid',
  connectionId: 'string.uuid',
  workspaceId: 'string.uuid',
}).describe(
  'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
)

export type ConnectionAutoPropagateSchemaChange =
  typeof ConnectionAutoPropagateSchemaChangeSchema.infer

export const ConnectionAutoPropagateResultSchema = type({
  'propagatedDiff?': CatalogDiffSchema,
}).describe(
  'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
)

export type ConnectionAutoPropagateResult = typeof ConnectionAutoPropagateResultSchema.infer

export const OperationIdRequestBodySchema = type({ operationId: OperationIdSchema })

export type OperationIdRequestBody = typeof OperationIdRequestBodySchema.infer

export const OperationUpdateSchema = type({
  operationId: OperationIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = typeof OperationUpdateSchema.infer

export const OperationReadSchema = type({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: 'string',
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationRead = typeof OperationReadSchema.infer

export const OperationReadListSchema = type({ operations: type(OperationReadSchema).array() })

export type OperationReadList = typeof OperationReadListSchema.infer

export const CheckOperationReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
})

export type CheckOperationRead = typeof CheckOperationReadSchema.infer

export const BillingBackfillUsageRequestSchema = type({
  jobIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  backfillId: 'string',
})

export type BillingBackfillUsageRequest = typeof BillingBackfillUsageRequestSchema.infer

export const CustomerPortalRequestBodySchema = type({
  organizationId: 'string.uuid',
  returnUrl: 'string',
  'flow?': "'portal' | 'payment_method' | 'setup'",
  'plan?': type(
    "'standard' | 'plus' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
  ).describe(
    'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
  ),
})

export type CustomerPortalRequestBody = typeof CustomerPortalRequestBodySchema.infer

export const CustomerPortalReadSchema = type({ url: 'string' })

export type CustomerPortalRead = typeof CustomerPortalReadSchema.infer

export const BillingEventSchema = type('unknown').describe(
  'Generic event for billing, mapped to a JsonNode',
)

export type BillingEvent = typeof BillingEventSchema.infer

export const InvoiceReadSchema = type({
  id: 'string',
  'number?': 'string',
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  currency: 'string',
  invoiceDate: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: "'draft' | 'open' | 'paid' | 'void' | 'uncollectible'",
  pdfUrl: 'string',
  invoiceUrl: 'string',
})

export type InvoiceRead = typeof InvoiceReadSchema.infer

export const ListInvoicesReadSchema = type({
  invoices: type(InvoiceReadSchema).array(),
  hasMore: 'boolean',
})

export type ListInvoicesRead = typeof ListInvoicesReadSchema.infer

export const AddressReadSchema = type({
  'country?': 'string',
  'state?': 'string',
  'city?': 'string',
  'postalCode?': 'string',
  'line1?': 'string',
  'line2?': 'string',
})

export type AddressRead = typeof AddressReadSchema.infer

export const PaymentMethodReadSchema = type({
  type: 'string',
  'cardBrand?': 'string',
  'cardLastDigits?': 'string',
  'cardExpireMonth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'cardExpireYear?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PaymentMethodRead = typeof PaymentMethodReadSchema.infer

export const PaymentInformationReadSchema = type({
  'customer?': type({
    'email?': 'string',
    'customerAddress?': AddressReadSchema,
    'shippingAddress?': AddressReadSchema,
    'defaultPaymentMethod?': PaymentMethodReadSchema,
  }),
})

export type PaymentInformationRead = typeof PaymentInformationReadSchema.infer

export const LocalDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
)

export type LocalDate = typeof LocalDateSchema.infer

export const CreditBlockReadSchema = type({
  amount: 'number',
  'expiryDate?': ISO8601DateTimeSchema,
})

export type CreditBlockRead = typeof CreditBlockReadSchema.infer

export const EntitlementPlanResponseSchema = type({
  planEnum: 'string',
  planId: 'string',
  planName: 'string',
})

export type EntitlementPlanResponse = typeof EntitlementPlanResponseSchema.infer

export const OrganizationSubscriptionInfoReadSchema = type({
  name: 'string',
  selfServeSubscription: 'boolean',
  'cancellationDate?': ISO8601DateTimeSchema,
  balanceHidden: type('boolean').describe(
    'Whether the organization balance is hidden and should not be shown to the user.',
  ),
  'upcomingInvoice?': type({
    currency: 'string',
    amount: type('string').describe(
      'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
    ),
    invoiceDate: LocalDateSchema.describe('The calendar date of the next scheduled invoice.'),
  }).describe(
    'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
  ),
  'credits?': type({ balance: 'number', blocks: type(CreditBlockReadSchema).array() }),
  'entitlementPlan?': EntitlementPlanResponseSchema,
  'selfServePlan?': type(
    "'standard' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
  ).describe(
    "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
  ),
  'pendingPlanChange?': type({
    effectiveDate: ISO8601DateTimeSchema,
    planName: 'string',
    'selfServePlan?': type(
      "'standard' | 'plus_40' | 'plus_100' | 'plus_250' | 'plus_500' | 'plus_1000' | 'plus_2000'",
    ).describe(
      'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
    ),
  }).describe(
    "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
  ),
})

export type OrganizationSubscriptionInfoRead = typeof OrganizationSubscriptionInfoReadSchema.infer

export const OrganizationTrialStatusReadSchema = type({
  trialStatus: type("'pre_trial' | 'in_trial' | 'post_trial'").describe(
    'Indicates the status of the trial for an organization',
  ),
  'trialEndsAt?': ISO8601DateTimeSchema,
})

export type OrganizationTrialStatusRead = typeof OrganizationTrialStatusReadSchema.infer

export const CancelSubscriptionReadSchema = type({ subscriptionEndsAt: ISO8601DateTimeSchema })

export type CancelSubscriptionRead = typeof CancelSubscriptionReadSchema.infer

export const OrganizationPaymentConfigReadSchema = type({
  organizationId: 'string.uuid',
  paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
  subscriptionStatus: "'pre_subscription' | 'subscribed' | 'unsubscribed'",
  'paymentProviderId?': 'string',
  'gracePeriodEndAt?': ISO8601DateTimeSchema,
  'usageCategoryOverwrite?': "'free' | 'internal'",
})

export type OrganizationPaymentConfigRead = typeof OrganizationPaymentConfigReadSchema.infer

export const OrganizationPaymentConfigUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
  'paymentProviderId?': 'string',
  'usageCategoryOverwrite?': "'free' | 'internal'",
  'gracePeriodEndAt?': ISO8601DateTimeSchema,
  'newGracePeriodReason?': 'string',
})

export type OrganizationPaymentConfigUpdateRequestBody =
  typeof OrganizationPaymentConfigUpdateRequestBodySchema.infer

export const BillingNotificationSettingsReadSchema = type({
  organizationId: 'string.uuid',
  configured: type('boolean').describe(
    'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
  ),
  'recipientEmail?': type('string.email | null').describe(
    'Address that receives billing alerts. Null means the payment provider email is used.',
  ),
  syncCreditThreshold: type('number').describe(
    'Estimated credits consumed by a single sync. 0 disables the alert.',
  ),
  invoiceAmountThreshold: type('number').describe(
    'Billing period amount in USD. 0 disables the alert.',
  ),
})

export type BillingNotificationSettingsRead = typeof BillingNotificationSettingsReadSchema.infer

export const BillingNotificationSettingsUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  'recipientEmail?': type(
    type('string.email').narrow(
      (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
    ),
  )
    .or('null')
    .describe(
      'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
    ),
  syncCreditThreshold: type('number >= 0').describe(
    'Estimated credits consumed by a single sync. 0 disables the alert.',
  ),
  invoiceAmountThreshold: type('number >= 0').describe(
    'Billing period amount in USD. 0 disables the alert.',
  ),
})

export type BillingNotificationSettingsUpdateRequestBody =
  typeof BillingNotificationSettingsUpdateRequestBodySchema.infer

export const AuditLogListRequestBodySchema = type({
  organizationId: 'string.uuid',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Inclusive start of the time range. Defaults to 30 days before endTime.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
  ),
  'workspaceId?': type('string.uuid').describe(
    'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
  ),
  'actorId?': type('string').describe(
    'Case-insensitive substring match over the actor id and the actor email of an entry.',
  ),
  'operation?': type('string').describe(
    'Case-insensitive substring match over the operation of an entry.',
  ),
  'success?': 'boolean',
  'searchText?': type('string').describe(
    'Case-insensitive substring match over the operation, actor, and error message of an entry.',
  ),
  'pageSize?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 200',
  'pageToken?': type('string').describe(
    "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
  ),
})

export type AuditLogListRequestBody = typeof AuditLogListRequestBodySchema.infer

export const AuditLogActorSchema = type({
  actorId: 'string',
  'email?': 'string',
  'ipAddress?': 'string',
  'userAgent?': 'string',
})

export type AuditLogActor = typeof AuditLogActorSchema.infer

export const AuditLogDetailsSchema = type({}).describe(
  "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
)

export type AuditLogDetails = typeof AuditLogDetailsSchema.infer

export const AuditLogReadSchema = type({
  id: 'string.uuid',
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Epoch milliseconds at which the audited action occurred.'),
  'actor?': AuditLogActorSchema,
  operation: 'string',
  'request?': AuditLogDetailsSchema,
  'response?': AuditLogDetailsSchema,
  success: 'boolean',
  'errorMessage?': 'string',
  'organizationId?': 'string.uuid',
  'workspaceId?': 'string.uuid',
})

export type AuditLogRead = typeof AuditLogReadSchema.infer

export const AuditLogReadListSchema = type({
  auditLogs: type(AuditLogReadSchema).array(),
  'nextPageToken?': type('string').describe(
    'Present when more entries are available; pass as pageToken in a follow-up request.',
  ),
})

export type AuditLogReadList = typeof AuditLogReadListSchema.infer

export const OrganizationIdRequestBodySchema = type({ organizationId: 'string.uuid' })

export type OrganizationIdRequestBody = typeof OrganizationIdRequestBodySchema.infer

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  semanticSearchEnabled: 'boolean',
})

export type OrganizationSemanticSearchEnablementUpdateRequestBody =
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema.infer

export const OrganizationSemanticSearchEnablementReadSchema = type({
  organizationId: 'string.uuid',
  semanticSearchEnabled: 'boolean',
})

export type OrganizationSemanticSearchEnablementRead =
  typeof OrganizationSemanticSearchEnablementReadSchema.infer

export const OrganizationOnboardingStatusSchema = type(
  "'survey' | 'choose_method' | 'create_source' | 'create_destination' | 'create_connection' | 'run_first_sync' | 'completed' | 'skipped'",
).describe(
  'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
)

export type OrganizationOnboardingStatus = typeof OrganizationOnboardingStatusSchema.infer

export const OrganizationOnboardingStatusReadSchema = type({
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusRead = typeof OrganizationOnboardingStatusReadSchema.infer

export const OrganizationOnboardingStatusUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusUpdateRequestBody =
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema.infer

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = type({
  organizationId: 'string.uuid',
  workspaceId: type('string.uuid').describe('The workspace that the email link opens.'),
})

export type OrganizationOnboardingMobileHandoffEmailRequestBody =
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema.infer

export const OrganizationUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  'organizationName?': 'string',
  'email?': 'string',
})

export type OrganizationUpdateRequestBody = typeof OrganizationUpdateRequestBodySchema.infer

export const OrganizationAgenticStatusUpdateRequestBodySchema = type({
  organizationId: 'string.uuid',
  isAgentic: 'boolean',
})

export type OrganizationAgenticStatusUpdateRequestBody =
  typeof OrganizationAgenticStatusUpdateRequestBodySchema.infer

export const OrganizationCreateRequestBodySchema = type({
  userId: 'string.uuid',
  organizationName: 'string',
  email: 'string',
  'isAgentic?': 'boolean',
})

export type OrganizationCreateRequestBody = typeof OrganizationCreateRequestBodySchema.infer

export const OrganizationLimitsSchema = type({ 'users?': LimitSchema, 'workspaces?': LimitSchema })

export type OrganizationLimits = typeof OrganizationLimitsSchema.infer

export const OrganizationReadSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  email: 'string',
  'ssoRealm?': 'string',
  'isAgentic?': 'boolean',
  'organizationLimits?': OrganizationLimitsSchema,
})

export type OrganizationRead = typeof OrganizationReadSchema.infer

export const OrganizationInfoReadSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  sso: 'boolean',
  scim: type('boolean').describe(
    'True when SCIM provisioning is currently enabled for the organization.',
  ),
  'billing?': type({
    'subscriptionStatus?': "'pre_subscription' | 'unsubscribed' | 'subscribed'",
    paymentStatus: "'uninitialized' | 'okay' | 'grace_period' | 'disabled' | 'locked' | 'manual'",
    'accountType?': "'free' | 'internal'",
    'gracePeriodEndsAt?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'organizationPlanId?': 'string',
  'onboardingStatus?': OrganizationOnboardingStatusSchema,
}).describe(
  'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
)

export type OrganizationInfoRead = typeof OrganizationInfoReadSchema.infer

export const OrganizationReadListSchema = type({
  organizations: type(OrganizationReadSchema).array(),
})

export type OrganizationReadList = typeof OrganizationReadListSchema.infer

export const ListOrganizationsByUserRequestBodySchema = type({
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
})

export type ListOrganizationsByUserRequestBody =
  typeof ListOrganizationsByUserRequestBodySchema.infer

export const UserIdSchema = type('string.uuid').describe('Internal Airbyte user ID')

export type UserId = typeof UserIdSchema.infer

export const PermissionTypeSchema = type(
  "'instance_admin' | 'organization_admin' | 'organization_editor' | 'organization_runner' | 'organization_reader' | 'organization_member' | 'workspace_owner' | 'workspace_admin' | 'workspace_runner' | 'workspace_editor' | 'workspace_source_editor' | 'workspace_destination_editor' | 'workspace_reader'",
).describe('Describes what actions/endpoints the permission entitles to')

export type PermissionType = typeof PermissionTypeSchema.infer

export const OrganizationUserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  email: 'string.email',
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
})

export type OrganizationUserRead = typeof OrganizationUserReadSchema.infer

export const OrganizationUserReadListSchema = type({
  users: type(OrganizationUserReadSchema).array(),
})

export type OrganizationUserReadList = typeof OrganizationUserReadListSchema.infer

export const OrganizationUsageRequestBodySchema = type({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type OrganizationUsageRequestBody = typeof OrganizationUsageRequestBodySchema.infer

export const IndividualWorkspaceUsageReadSchema = type({
  workspace: type({ id: WorkspaceIdSchema, name: 'string', tombstoned: 'boolean' }),
  usage: UsageBucketSchema,
})

export type IndividualWorkspaceUsageRead = typeof IndividualWorkspaceUsageReadSchema.infer

export const OrganizationUsageReadSchema = type({
  data: type(IndividualWorkspaceUsageReadSchema).array(),
})

export type OrganizationUsageRead = typeof OrganizationUsageReadSchema.infer

export const OrganizationDataWorkerUsageRequestBodySchema = type({
  organizationId: OrganizationIdSchema,
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type OrganizationDataWorkerUsageRequestBody =
  typeof OrganizationDataWorkerUsageRequestBodySchema.infer

export const DataWorkerUsageSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  used: 'number',
})

export type DataWorkerUsage = typeof DataWorkerUsageSchema.infer

export const WorkspaceDataWorkerUsageSchema = type({
  id: WorkspaceIdSchema,
  name: 'string',
  dataWorkers: type(DataWorkerUsageSchema).array(),
})

export type WorkspaceDataWorkerUsage = typeof WorkspaceDataWorkerUsageSchema.infer

export const RegionDataWorkerUsageSchema = type({
  id: 'string.uuid',
  name: 'string',
  workspaces: type(WorkspaceDataWorkerUsageSchema).array(),
})

export type RegionDataWorkerUsage = typeof RegionDataWorkerUsageSchema.infer

export const OrganizationDataWorkerUsageReadSchema = type({
  organizationId: OrganizationIdSchema,
  'committedDataWorkers?': type('number').describe(
    'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
  ),
  regions: type(RegionDataWorkerUsageSchema).array(),
})

export type OrganizationDataWorkerUsageRead = typeof OrganizationDataWorkerUsageReadSchema.infer

export const ListOrganizationSummariesRequestBodySchema = type({
  userId: UserIdSchema,
  nameContains: 'string',
  pagination: PaginationSchema,
})

export type ListOrganizationSummariesRequestBody =
  typeof ListOrganizationSummariesRequestBodySchema.infer

export const OrganizationSummarySchema = type({
  organization: OrganizationReadSchema,
  workspaces: type(WorkspaceReadSchema).array(),
  memberCount: 'number.integer',
})

export type OrganizationSummary = typeof OrganizationSummarySchema.infer

export const ListOrganizationSummariesResponseSchema = type({
  'organizationSummaries?': type(OrganizationSummarySchema).array(),
})

export type ListOrganizationSummariesResponse = typeof ListOrganizationSummariesResponseSchema.infer

export const DomainVerificationIdRequestBodySchema = type({ domainVerificationId: 'string.uuid' })

export type DomainVerificationIdRequestBody = typeof DomainVerificationIdRequestBodySchema.infer

export const PermissionIdRequestBodySchema = type({ permissionId: 'string.uuid' })

export type PermissionIdRequestBody = typeof PermissionIdRequestBodySchema.infer

export const PermissionCreateSchema = type({
  'permissionId?': type('string.uuid').describe(
    'This is a temporary and optional field just for dual write purpose during the data migration.',
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
})

export type PermissionCreate = typeof PermissionCreateSchema.infer

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = type({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type PermissionDeleteUserFromWorkspaceRequestBody =
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema.infer

export const PermissionReadSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  'userId?': UserIdSchema.describe(
    'Absent for permissions that belong to a service account rather than a user.',
  ),
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
  'groupId?': type('string.uuid').describe(
    'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
  ),
})

export type PermissionRead = typeof PermissionReadSchema.infer

export const PermissionReadListSchema = type({ permissions: type(PermissionReadSchema).array() })

export type PermissionReadList = typeof PermissionReadListSchema.infer

export const PermissionUpdateSchema = type({
  permissionId: 'string.uuid',
  'permissionType?': PermissionTypeSchema,
})

export type PermissionUpdate = typeof PermissionUpdateSchema.infer

export const SSOConfigDefaultRoleSchema = type(
  "'organization_admin' | 'organization_editor' | 'organization_member'",
).describe(
  'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
)

export type SSOConfigDefaultRole = typeof SSOConfigDefaultRoleSchema.infer

export const PublicPermissionTypeSchema = type(
  "'organization_admin' | 'organization_editor' | 'organization_runner' | 'organization_reader' | 'organization_member' | 'workspace_admin' | 'workspace_editor' | 'workspace_source_editor' | 'workspace_destination_editor' | 'workspace_runner' | 'workspace_reader'",
).describe('Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.')

export type PublicPermissionType = typeof PublicPermissionTypeSchema.infer

export const PermissionCheckRequestSchema = type({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
})

export type PermissionCheckRequest = typeof PermissionCheckRequestSchema.infer

export const PermissionsCheckMultipleWorkspacesRequestSchema = type({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceIds?': type(WorkspaceIdSchema).array(),
})

export type PermissionsCheckMultipleWorkspacesRequest =
  typeof PermissionsCheckMultipleWorkspacesRequestSchema.infer

export const PermissionCheckReadSchema = type({
  status: "'succeeded' | 'failed'",
  'message?': 'string',
})

export type PermissionCheckRead = typeof PermissionCheckReadSchema.infer

export const UserIdRequestBodySchema = type({ userId: UserIdSchema })

export type UserIdRequestBody = typeof UserIdRequestBodySchema.infer

export const AuthProviderSchema = type(
  "'airbyte' | 'google_identity_platform' | 'keycloak'",
).describe('Auth Provider')

export type AuthProvider = typeof AuthProviderSchema.infer

export const UserStatusSchema = type("'invited' | 'registered' | 'disabled'").describe(
  'user status',
)

export type UserStatus = typeof UserStatusSchema.infer

export const UserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'defaultWorkspaceId?': WorkspaceIdSchema,
  'status?': UserStatusSchema,
  'companyName?': 'string',
  email: 'string.email',
  'news?': 'boolean',
  metadata: type({}).describe('UI metadata required by frontend'),
  'agenticEnabledAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
  ),
})

export type UserRead = typeof UserReadSchema.infer

export const UserUpdateSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'defaultWorkspaceId?': WorkspaceIdSchema,
  'status?': UserStatusSchema,
  'companyName?': 'string',
  'news?': 'boolean',
  'metadata?': type({}).describe('UI metadata used in frontend'),
})

export type UserUpdate = typeof UserUpdateSchema.infer

export const UserAuthIdRequestBodySchema = type({
  authUserId: 'string',
  'isAgenticUser?': type('boolean').describe(
    'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
  ),
})

export type UserAuthIdRequestBody = typeof UserAuthIdRequestBodySchema.infer

export const UserEmailRequestBodySchema = type({ email: 'string' })

export type UserEmailRequestBody = typeof UserEmailRequestBodySchema.infer

export const UserGetOrCreateByAuthIdResponseSchema = type({
  userRead: UserReadSchema,
  authUserId: type('string').describe('The userId from the Auth provider'),
  authProvider: AuthProviderSchema,
  'newUserCreated?': 'boolean',
})

export type UserGetOrCreateByAuthIdResponse = typeof UserGetOrCreateByAuthIdResponseSchema.infer

export const LogTypeSchema = type("'server' | 'scheduler'").describe('type/source of logs produced')

export type LogType = typeof LogTypeSchema.infer

export const LogsRequestBodySchema = type({ logType: LogTypeSchema })

export type LogsRequestBody = typeof LogsRequestBodySchema.infer

export const ActorCatalogWithUpdatedAtSchema = type({
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'catalog?': type({}),
}).describe('A source actor catalog with the timestamp it was mostly recently updated')

export type ActorCatalogWithUpdatedAt = typeof ActorCatalogWithUpdatedAtSchema.infer

export const DataTypeSchema = type("'string' | 'number' | 'boolean' | 'object' | 'array'")

export type DataType = typeof DataTypeSchema.infer

export const JobCreateSchema = type({ connectionId: ConnectionIdSchema, isScheduled: 'boolean' })

export type JobCreate = typeof JobCreateSchema.infer

export const JobListRequestBodySchema = type({
  configTypes: type(JobConfigTypeSchema).array(),
  'configId?': 'string',
  'includingJobId?': JobIdSchema.describe(
    'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  ),
  'pagination?': PaginationSchema,
  'statuses?': type(JobStatusSchema).array().describe('The Job statuses you want to filter by'),
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'updatedAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'updatedAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'orderByField?': type("'createdAt' | 'updatedAt'").describe('The field to order by'),
  'orderByMethod?': type("'ASC' | 'DESC'").describe('The order by method'),
})

export type JobListRequestBody = typeof JobListRequestBodySchema.infer

export const JobListForWorkspacesRequestBodySchema = type({
  configTypes: type(JobConfigTypeSchema).array(),
  'configId?': 'string',
  'workspaceIds?': type(WorkspaceIdSchema).array(),
  'pagination?': PaginationSchema,
  'statuses?': type(JobStatusSchema).array().describe('The Job statuses you want to filter by'),
  'createdAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'createdAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'updatedAtStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start datetime to filter by'),
  'updatedAtEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end datetime to filter by'),
  'orderByField?': type("'createdAt' | 'updatedAt'").describe('The field to order by'),
  'orderByMethod?': type("'ASC' | 'DESC'").describe('The order by method'),
})

export type JobListForWorkspacesRequestBody = typeof JobListForWorkspacesRequestBodySchema.infer

export const JobIdRequestBodySchema = type({ id: JobIdSchema })

export type JobIdRequestBody = typeof JobIdRequestBodySchema.infer

export const JobReadResponseSchema = type({ 'job?': JobReadSchema })

export type JobReadResponse = typeof JobReadResponseSchema.infer

export const SyncInputSchema = type({ jobId: JobIdSchema, attemptNumber: AttemptNumberSchema })

export type SyncInput = typeof SyncInputSchema.infer

export const SyncJobInputReadSchema = type('unknown').describe(
  'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
)

export type SyncJobInputRead = typeof SyncJobInputReadSchema.infer

export const JobDebugReadSchema = type({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: 'string',
  status: JobStatusSchema,
  airbyteVersion: 'string',
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
})

export type JobDebugRead = typeof JobDebugReadSchema.infer

export const WorkflowStateReadSchema = type({ running: 'boolean' })

export type WorkflowStateRead = typeof WorkflowStateReadSchema.infer

export const AttemptStatusSchema = type("'running' | 'failed' | 'succeeded'")

export type AttemptStatus = typeof AttemptStatusSchema.infer

export const AttemptStatsSchema = type({
  'recordsEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stateMessagesEmitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsCommitted?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsRejected?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedRecords?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'estimatedBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'additionalStats?': type({ '[string]': 'number' }),
})

export type AttemptStats = typeof AttemptStatsSchema.infer

export const AttemptStreamStatsSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  stats: AttemptStatsSchema,
})

export type AttemptStreamStats = typeof AttemptStreamStatsSchema.infer

export const AttemptFailureSummarySchema = type({
  failures: type(FailureReasonSchema).array(),
  'partialSuccess?': type('boolean').describe(
    'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
  ),
})

export type AttemptFailureSummary = typeof AttemptFailureSummarySchema.infer

export const AttemptReadSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: AttemptStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'bytesSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recordsSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalStats?': AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
  'failureSummary?': AttemptFailureSummarySchema,
})

export type AttemptRead = typeof AttemptReadSchema.infer

export const JobWithAttemptsReadSchema = type({
  'job?': JobReadSchema,
  'attempts?': type(AttemptReadSchema).array(),
})

export type JobWithAttemptsRead = typeof JobWithAttemptsReadSchema.infer

export const JobCreatedAtSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe('epoch time of the latest sync job. null if no sync job has taken place.')

export type JobCreatedAt = typeof JobCreatedAtSchema.infer

export const JobReadListSchema = type({
  jobs: type(JobWithAttemptsReadSchema).array(),
  totalJobCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('the total count of jobs for the specified connection'),
})

export type JobReadList = typeof JobReadListSchema.infer

export const AttemptInfoReadSchema = type({
  attempt: AttemptReadSchema,
  'logType?': LogFormatTypeSchema,
  'logs?': type(LogEventsSchema).or(LogReadSchema),
})

export type AttemptInfoRead = typeof AttemptInfoReadSchema.infer

export const JobInfoReadSchema = type({
  job: JobReadSchema,
  attempts: type(AttemptInfoReadSchema).array(),
})

export type JobInfoRead = typeof JobInfoReadSchema.infer

export const JobInfoLightReadSchema = type({ job: JobReadSchema })

export type JobInfoLightRead = typeof JobInfoLightReadSchema.infer

export const CheckDataWorkerCapacityReadSchema = type({
  capacityAvailable: 'boolean',
  useOnDemandCapacity: 'boolean',
})

export type CheckDataWorkerCapacityRead = typeof CheckDataWorkerCapacityReadSchema.infer

export const JobOptionalReadSchema = type({ 'job?': JobReadSchema })

export type JobOptionalRead = typeof JobOptionalReadSchema.infer

export const JobDebugInfoReadSchema = type({
  job: JobDebugReadSchema,
  attempts: type(AttemptInfoReadSchema).array(),
  'workflowState?': WorkflowStateReadSchema,
})

export type JobDebugInfoRead = typeof JobDebugInfoReadSchema.infer

export const JobExplainReadSchema = type({ jobId: JobIdSchema, explanation: 'string' })

export type JobExplainRead = typeof JobExplainReadSchema.infer

export const JobLogsSchema = type({
  logType: LogFormatTypeSchema,
  'logEvents?': LogEventsSchema,
  'logLines?': 'string[]',
})

export type JobLogs = typeof JobLogsSchema.infer

export const HealthCheckReadSchema = type({ available: 'boolean' })

export type HealthCheckRead = typeof HealthCheckReadSchema.infer

export const CheckConnectionReadSchema = type({
  'status?': "'succeeded' | 'failed'",
  'message?': 'string',
  jobInfo: SynchronousJobReadSchema,
})

export type CheckConnectionRead = typeof CheckConnectionReadSchema.infer

export const StreamFieldStatusChangedSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'status?': "'enabled' | 'disabled'",
  'fields?': 'string[]',
}).describe('Describes the fields newly enabled or disabled in a stream.')

export type StreamFieldStatusChanged = typeof StreamFieldStatusChangedSchema.infer

export const StreamPrimaryKeyDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prev?': type(FieldNameSchema).array(),
  'current?': type(FieldNameSchema).array(),
}).describe('Primary key changed')

export type StreamPrimaryKeyDiff = typeof StreamPrimaryKeyDiffSchema.infer

export const StreamCursorFieldDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prev?': 'string[]',
  'current?': 'string[]',
}).describe('Cursor field changed')

export type StreamCursorFieldDiff = typeof StreamCursorFieldDiffSchema.infer

export const StreamSyncModeDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'prevSourceSyncMode?': SyncModeSchema,
  'prevDestinationSyncMode?': DestinationSyncModeSchema,
  'currentSourceSyncMode?': SyncModeSchema,
  'currentDestinationSyncMode?': DestinationSyncModeSchema,
}).describe('Sync mode changed')

export type StreamSyncModeDiff = typeof StreamSyncModeDiffSchema.infer

export const CatalogConfigDiffSchema = type({
  'streamsEnabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of new streams enabled. Order does not matter.'),
  'streamsDisabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of streams disabled. Order does not matter.'),
  'fieldsEnabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of new fields enabled. Order does not matter.'),
  'fieldsDisabled?': type(StreamFieldStatusChangedSchema)
    .array()
    .describe('list of fields disabled. Order does not matter.'),
  'primaryKeysChanged?': type(StreamPrimaryKeyDiffSchema)
    .array()
    .describe('list of changes for primary keys. Order does not matter.'),
  'cursorFieldsChanged?': type(StreamCursorFieldDiffSchema)
    .array()
    .describe('list of changes for cursor fields. Order does not matter.'),
  'syncModesChanged?': type(StreamSyncModeDiffSchema)
    .array()
    .describe('list of changes for sync mode. Order does not matter.'),
}).describe('Describes the difference between two configured catalogs.')

export type CatalogConfigDiff = typeof CatalogConfigDiffSchema.infer

export const AirbyteCatalogDiffSchema = type({
  'catalogDiff?': CatalogDiffSchema,
  'catalogConfigDiff?': CatalogConfigDiffSchema,
}).describe(
  'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
)

export type AirbyteCatalogDiff = typeof AirbyteCatalogDiffSchema.infer

export const FieldDataTypeDiffSchema = type({
  'streamName?': 'string',
  'streamNamespace?': 'string',
  'fieldName?': 'string',
  'prev?': 'string',
  'current?': 'string',
}).describe('Field data type changed')

export type FieldDataTypeDiff = typeof FieldDataTypeDiffSchema.infer

export const ActorDefinitionRequestBodySchema = type({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  '+': 'reject',
})

export type ActorDefinitionRequestBody = typeof ActorDefinitionRequestBodySchema.infer

export const DbMigrationStateSchema = type.enumerated(
  'pending',
  'above_target',
  'below_baseline',
  'baseline',
  'ignored',
  'missing_success',
  'missing_failed',
  'success',
  'undone',
  'available',
  'failed',
  'out_of_order',
  'future_success',
  'future_failed',
  'outdated',
  'superseded',
  'deleted',
)

export type DbMigrationState = typeof DbMigrationStateSchema.infer

export const DbMigrationReadSchema = type({
  migrationType: 'string',
  migrationVersion: 'string',
  migrationDescription: 'string',
  'migrationState?': DbMigrationStateSchema,
  'migratedBy?': 'string',
  'migratedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'migrationScript?': 'string',
})

export type DbMigrationRead = typeof DbMigrationReadSchema.infer

export const DbMigrationReadListSchema = type({
  'migrations?': type(DbMigrationReadSchema).array(),
})

export type DbMigrationReadList = typeof DbMigrationReadListSchema.infer

export const DbMigrationExecutionReadSchema = type({
  'initialVersion?': 'string',
  'targetVersion?': 'string',
  'executedMigrations?': type(DbMigrationReadSchema).array(),
})

export type DbMigrationExecutionRead = typeof DbMigrationExecutionReadSchema.infer

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = typeof OAuthInputConfigurationSchema.infer

export const EmbeddedSourceOauthConsentRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'sourceId?': SourceIdSchema,
})

export type EmbeddedSourceOauthConsentRequest = typeof EmbeddedSourceOauthConsentRequestSchema.infer

export const SourceOauthConsentRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'sourceId?': SourceIdSchema,
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
})

export type SourceOauthConsentRequest = typeof SourceOauthConsentRequestSchema.infer

export const BuilderProjectOauthConsentRequestSchema = type({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
})

export type BuilderProjectOauthConsentRequest = typeof BuilderProjectOauthConsentRequestSchema.infer

export const DestinationOauthConsentRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: type('string').describe('The url to redirect to after getting the user consent'),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'destinationId?': DestinationIdSchema,
})

export type DestinationOauthConsentRequest = typeof DestinationOauthConsentRequestSchema.infer

export const OAuthConsentReadSchema = type({ consentUrl: 'string' })

export type OAuthConsentRead = typeof OAuthConsentReadSchema.infer

export const CompleteConnectorBuilderProjectOauthRequestSchema = type({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
})

export type CompleteConnectorBuilderProjectOauthRequest =
  typeof CompleteConnectorBuilderProjectOauthRequestSchema.infer

export const CompleteSourceOauthRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'returnSecretCoordinate?': type('boolean').describe(
    'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
  ),
  'sourceId?': SourceIdSchema,
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
})

export type CompleteSourceOauthRequest = typeof CompleteSourceOauthRequestSchema.infer

export const RevokeSourceOauthTokensRequestSchema = type({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type RevokeSourceOauthTokensRequest = typeof RevokeSourceOauthTokensRequestSchema.infer

export const SourceOAuthScopesRequestSchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOAuthScopesRequest = typeof SourceOAuthScopesRequestSchema.infer

export const OAuthScopeItemSchema = type({ scope: 'string' })

export type OAuthScopeItem = typeof OAuthScopeItemSchema.infer

export const SourceOAuthScopesReadSchema = type({
  scopes: type(OAuthScopeItemSchema).array(),
  optionalScopes: type(OAuthScopeItemSchema).array(),
  scopeJoinStrategy: "'space' | 'comma' | 'plus'",
})

export type SourceOAuthScopesRead = typeof SourceOAuthScopesReadSchema.infer

export const CompleteDestinationOAuthRequestSchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  'redirectUrl?': type('string').describe(
    'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
  ),
  'queryParams?': type('unknown').describe(
    'The query parameters present in the redirect URL after a user granted consent e.g auth code',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema,
  'destinationId?': DestinationIdSchema,
})

export type CompleteDestinationOAuthRequest = typeof CompleteDestinationOAuthRequestSchema.infer

export const CompleteOAuthResponseSchema = type({
  request_succeeded: 'boolean',
  'request_error?': 'string',
  auth_payload: 'unknown',
})

export type CompleteOAuthResponse = typeof CompleteOAuthResponseSchema.infer

export const SetInstancewideSourceOauthParamsRequestBodySchema = type({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: 'unknown',
})

export type SetInstancewideSourceOauthParamsRequestBody =
  typeof SetInstancewideSourceOauthParamsRequestBodySchema.infer

export const SetInstancewideDestinationOauthParamsRequestBodySchema = type({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: 'unknown',
})

export type SetInstancewideDestinationOauthParamsRequestBody =
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema.infer

export const WorkspaceOverrideOauthParamsRequestBodySchema = type({
  definitionId: 'string.uuid',
  params: 'unknown',
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
})

export type WorkspaceOverrideOauthParamsRequestBody =
  typeof WorkspaceOverrideOauthParamsRequestBodySchema.infer

export const WebBackendCheckUpdatesReadSchema = type({
  destinationDefinitions: 'number.integer',
  sourceDefinitions: 'number.integer',
}).describe('Summary of source and destination definitions that could be updated')

export type WebBackendCheckUpdatesRead = typeof WebBackendCheckUpdatesReadSchema.infer

export const WebBackendValidateMappersRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
})

export type WebBackendValidateMappersRequestBody =
  typeof WebBackendValidateMappersRequestBodySchema.infer

export const FieldSpecSchema = type({
  name: 'string',
  isSelectedPrimaryKey: 'boolean',
  isSelectedCursor: 'boolean',
  type: "'STRING' | 'BOOLEAN' | 'DATE' | 'TIMESTAMP_WITHOUT_TIMEZONE' | 'TIMESTAMP_WITH_TIMEZONE' | 'TIME_WITHOUT_TIMEZONE' | 'TIME_WITH_TIMEZONE' | 'INTEGER' | 'NUMBER' | 'ARRAY' | 'OBJECT' | 'MULTI' | 'UNKNOWN'",
})

export type FieldSpec = typeof FieldSpecSchema.infer

export const MapperValidationErrorTypeSchema = type(
  "'MISSING_MAPPER' | 'INVALID_MAPPER_CONFIG' | 'FIELD_NOT_FOUND' | 'FIELD_ALREADY_EXISTS'",
)

export type MapperValidationErrorType = typeof MapperValidationErrorTypeSchema.infer

export const MapperValidationErrorSchema = type({
  type: MapperValidationErrorTypeSchema,
  message: 'string',
})

export type MapperValidationError = typeof MapperValidationErrorSchema.infer

export const MapperValidationResultSchema = type({
  'id?': 'string.uuid',
  outputFields: type(FieldSpecSchema).array(),
  inputFields: type(FieldSpecSchema).array(),
  'validationError?': MapperValidationErrorSchema,
})

export type MapperValidationResult = typeof MapperValidationResultSchema.infer

export const WebBackendValidateMappersResponseSchema = type({
  initialFields: type(FieldSpecSchema).array(),
  outputFields: type(FieldSpecSchema).array(),
  mappers: type(MapperValidationResultSchema).array(),
})

export type WebBackendValidateMappersResponse = typeof WebBackendValidateMappersResponseSchema.infer

export const WebBackendConnectionListSortKeySchema = type(
  "'connectionName_asc' | 'connectionName_desc' | 'sourceName_asc' | 'sourceName_desc' | 'destinationName_asc' | 'destinationName_desc' | 'lastSync_asc' | 'lastSync_desc'",
).describe('Available sort keys for connection list pagination')

export type WebBackendConnectionListSortKey = typeof WebBackendConnectionListSortKeySchema.infer

export const WebBackendConnectionListFiltersSchema = type({
  'sourceDefinitionIds?': type(SourceDefinitionIdSchema)
    .array()
    .describe('Filter connections by source connector definition types'),
  'destinationDefinitionIds?': type(DestinationDefinitionIdSchema)
    .array()
    .describe('Filter connections by destination connector definition types'),
  'statuses?': type("'healthy' | 'failed' | 'running' | 'paused'")
    .array()
    .describe('Filter connections by their current sync status'),
  'states?': type(ActorStatusSchema)
    .array()
    .describe('Filter connections by their active/inactive state'),
  'tagIds?': type(TagIdSchema).array().describe('Filter connections by tags'),
  'searchTerm?': type('string').describe(
    'Search term to filter connections by name, source name, destination name, etc.',
  ),
  'onDemandEnabled?': type('boolean').describe(
    'Filter connections by whether on-demand capacity fallback is enabled',
  ),
})

export type WebBackendConnectionListFilters = typeof WebBackendConnectionListFiltersSchema.infer

export const WebBackendConnectionListRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  'sourceId?': type(SourceIdSchema).array(),
  'destinationId?': type(DestinationIdSchema).array(),
  'cursor?': ConnectionIdSchema,
  'sortKey?': WebBackendConnectionListSortKeySchema.describe(
    'Sort key that determines the order of results',
  ),
  'filters?': WebBackendConnectionListFiltersSchema.describe('Filters for list of of results'),
  'pageSize?': type('number.integer').describe('Number of connections to return in the list'),
})

export type WebBackendConnectionListRequestBody =
  typeof WebBackendConnectionListRequestBodySchema.infer

export const WebBackendConnectionListItemSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  source: SourceSnippetReadSchema,
  destination: DestinationSnippetReadSchema,
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  isSyncing: 'boolean',
  schemaChange: SchemaChangeSchema,
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: type(TagSchema).array(),
  onDemandEnabled: type('boolean').describe(
    'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  ),
}).describe('Information about a connection that shows up in the connection list view.')

export type WebBackendConnectionListItem = typeof WebBackendConnectionListItemSchema.infer

export const WebBackendConnectionReadSchema = type({
  connectionId: ConnectionIdSchema,
  name: 'string',
  'namespaceDefinition?': NamespaceDefinitionTypeSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination.',
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  'schedule?': ConnectionScheduleSchema,
  'scheduleType?': ConnectionScheduleTypeSchema,
  'scheduleData?': ConnectionScheduleDataSchema,
  status: ConnectionStatusSchema,
  'statusReason?': type('string | null').describe(
    'Optional reason explaining the current state of the connection',
  ),
  'operationIds?': type(OperationIdSchema).array(),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  'operations?': type(OperationReadSchema).array(),
  'latestSyncJobCreatedAt?': JobCreatedAtSchema,
  'latestSyncJobStatus?': JobStatusSchema,
  isSyncing: 'boolean',
  'resourceRequirements?': ResourceRequirementsSchema,
  'catalogId?': 'string.uuid',
  'destinationCatalogId?': 'string.uuid',
  'catalogDiff?': CatalogDiffSchema,
  'dataplaneGroupId?': 'string.uuid',
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: 'boolean',
  notifySchemaChangesByEmail: 'boolean',
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'backfillPreference?': SchemaChangeBackfillPreferenceSchema,
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: type(TagSchema).array(),
  onDemandEnabled: type('boolean').describe(
    'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  ),
})

export type WebBackendConnectionRead = typeof WebBackendConnectionReadSchema.infer

export const WebBackendDescribeCronExpressionRequestBodySchema = type({ cronExpression: 'string' })

export type WebBackendDescribeCronExpressionRequestBody =
  typeof WebBackendDescribeCronExpressionRequestBodySchema.infer

export const WebBackendCronExpressionDescriptionSchema = type({
  cronExpression: 'string',
  description: 'string',
  nextExecutions: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of a scheduled execution'),
  )
    .array()
    .describe('Array of Unix timestamps for the next execution times'),
})

export type WebBackendCronExpressionDescription =
  typeof WebBackendCronExpressionDescriptionSchema.infer

export const WebBackendConnectionReadListSchema = type({
  connections: type(WebBackendConnectionListItemSchema).array(),
  'page_size?': 'number.integer',
  'num_connections?': 'number.integer',
})

export type WebBackendConnectionReadList = typeof WebBackendConnectionReadListSchema.infer

export const AirbyteArchiveSchema = type('File').describe(
  'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
)

export type AirbyteArchive = typeof AirbyteArchiveSchema.infer

export const ImportReadSchema = type({ status: "'succeeded' | 'failed'", 'reason?': 'string' })

export type ImportRead = typeof ImportReadSchema.infer

export const ResourceIdSchema = type('string.uuid')

export type ResourceId = typeof ResourceIdSchema.infer

export const UploadReadSchema = type({
  status: "'succeeded' | 'failed'",
  'resourceId?': ResourceIdSchema,
})

export type UploadRead = typeof UploadReadSchema.infer

export const ImportRequestBodySchema = type({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = typeof ImportRequestBodySchema.infer

export const WorkflowIdSchema = type('string')

export type WorkflowId = typeof WorkflowIdSchema.infer

export const SaveStatsRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  'streamStats?': type(AttemptStreamStatsSchema).array(),
  'connectionId?': ConnectionIdSchema,
})

export type SaveStatsRequestBody = typeof SaveStatsRequestBodySchema.infer

export const StreamAttemptMetadataSchema = type({
  streamName: 'string',
  'streamNamespace?': 'string',
  wasBackfilled: 'boolean',
  wasResumed: 'boolean',
})

export type StreamAttemptMetadata = typeof StreamAttemptMetadataSchema.infer

export const SaveStreamAttemptMetadataRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  'streamMetadata?': type(StreamAttemptMetadataSchema).array(),
  stats: 'unknown',
})

export type SaveStreamAttemptMetadataRequestBody =
  typeof SaveStreamAttemptMetadataRequestBodySchema.infer

export const AttemptSyncConfigSchema = type({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  'state?': ConnectionStateSchema,
})

export type AttemptSyncConfig = typeof AttemptSyncConfigSchema.infer

export const SaveAttemptSyncConfigRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = typeof SaveAttemptSyncConfigRequestBodySchema.infer

export const GetAttemptStatsRequestBodySchema = type({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
})

export type GetAttemptStatsRequestBody = typeof GetAttemptStatsRequestBodySchema.infer

export const InternalOperationResultSchema = type({ succeeded: 'boolean' })

export type InternalOperationResult = typeof InternalOperationResultSchema.infer

export const DiscoverCatalogResultSchema = type({ catalogId: 'string.uuid' })

export type DiscoverCatalogResult = typeof DiscoverCatalogResultSchema.infer

export const StreamStatusIdSchema = type('string.uuid')

export type StreamStatusId = typeof StreamStatusIdSchema.infer

export const StreamStatusRunStateSchema = type(
  "'PENDING' | 'RUNNING' | 'COMPLETE' | 'INCOMPLETE' | 'RATE_LIMITED'",
).describe(
  'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
)

export type StreamStatusRunState = typeof StreamStatusRunStateSchema.infer

export const StreamStatusIncompleteRunCauseSchema = type("'FAILED' | 'CANCELED'").describe(
  'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
)

export type StreamStatusIncompleteRunCause = typeof StreamStatusIncompleteRunCauseSchema.infer

export const StreamStatusJobTypeSchema = type("'SYNC' | 'RESET'")

export type StreamStatusJobType = typeof StreamStatusJobTypeSchema.infer

export const StreamStatusRateLimitedMetadataSchema = type({
  'quotaReset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type StreamStatusRateLimitedMetadata = typeof StreamStatusRateLimitedMetadataSchema.infer

export const StreamStatusListRequestBodySchema = type({
  'attemptNumber?': AttemptNumberSchema,
  'connectionId?': ConnectionIdSchema,
  'jobId?': JobIdSchema,
  'jobType?': StreamStatusJobTypeSchema,
  pagination: PaginationSchema,
  'streamName?': 'string',
  'streamNamespace?': 'string',
  workspaceId: WorkspaceIdSchema,
})

export type StreamStatusListRequestBody = typeof StreamStatusListRequestBodySchema.infer

export const StreamStatusCreateRequestBodySchema = type({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  'incompleteRunCause?': StreamStatusIncompleteRunCauseSchema,
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
  transitionedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workspaceId: WorkspaceIdSchema,
  'metadata?': StreamStatusRateLimitedMetadataSchema,
})

export type StreamStatusCreateRequestBody = typeof StreamStatusCreateRequestBodySchema.infer

export const StreamStatusUpdateRequestBodySchema = type(StreamStatusCreateRequestBodySchema).and(
  type({ id: StreamStatusIdSchema }),
)

export type StreamStatusUpdateRequestBody = typeof StreamStatusUpdateRequestBodySchema.infer

export const AuthConfigurationSchema = type({
  mode: "'none' | 'simple' | 'oidc'",
  'clientId?': 'string',
  'defaultRealm?': 'string',
  'authorizationServerUrl?': 'string',
  'audience?': 'string',
  'extraScopes?': 'string',
})

export type AuthConfiguration = typeof AuthConfigurationSchema.infer

export const InstanceConfigurationResponseSchema = type({
  edition: "'community' | 'pro' | 'trial'",
  version: type('string').describe('release version for the corresponding edition'),
  auth: AuthConfigurationSchema,
  airbyteUrl: 'string',
  initialSetupComplete: 'boolean',
  defaultUserId: 'string.uuid',
  defaultOrganizationId: 'string.uuid',
  defaultOrganizationEmail: 'string.email',
  'defaultWorkspaceId?': 'string.uuid',
  trackingStrategy: "'logging' | 'segment'",
})

export type InstanceConfigurationResponse = typeof InstanceConfigurationResponseSchema.infer

export const InstanceConfigurationSetupRequestBodySchema = type({
  email: 'string',
  anonymousDataCollection: 'boolean',
  initialSetupComplete: 'boolean',
  displaySetupWizard: 'boolean',
  'userName?': type('string').describe(
    "Optional name of the user to create. Defaults to 'Default User' if not specified.",
  ),
  'organizationName?': type('string').describe(
    "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
  ),
})

export type InstanceConfigurationSetupRequestBody =
  typeof InstanceConfigurationSetupRequestBodySchema.infer

export const StreamStatusReadSchema = type({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  'incompleteRunCause?': StreamStatusIncompleteRunCauseSchema,
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: 'string',
  'streamNamespace?': 'string',
  transitionedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workspaceId: WorkspaceIdSchema,
  'metadata?': StreamStatusRateLimitedMetadataSchema,
})

export type StreamStatusRead = typeof StreamStatusReadSchema.infer

export const WebappConfigResponseSchema = type({
  version: 'string',
  edition: 'string',
  'datadogApplicationId?': 'string',
  'datadogClientToken?': 'string',
  'datadogSite?': 'string',
  'datadogService?': 'string',
  'datadogEnv?': 'string',
  'hockeystackApiKey?': 'string',
  'keycloakBaseUrl?': 'string',
  'launchdarklyKey?': 'string',
  'osanoKey?': 'string',
  'segmentToken?': 'string',
  'sonarApiUrl?': 'string',
  'coralAgentsApiUrl?': 'string',
  'zendeskKey?': 'string',
  'fullstoryGuidesOrgId?': 'string',
})

export type WebappConfigResponse = typeof WebappConfigResponseSchema.infer

export const StreamStatusReadListSchema = type({
  'streamStatuses?': type(StreamStatusReadSchema).array(),
})

export type StreamStatusReadList = typeof StreamStatusReadListSchema.infer

export const NotificationWebhookConfigValidationRequestBodySchema = type({
  slackConfiguration: SlackNotificationConfigurationSchema,
  'notificationTrigger?': NotificationTriggerSchema,
  NotificationTrigger: 'unknown',
})

export type NotificationWebhookConfigValidationRequestBody =
  typeof NotificationWebhookConfigValidationRequestBodySchema.infer

export const RetryStateReadSchema = type({
  id: 'string.uuid',
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: 'number.integer',
  totalCompleteFailures: 'number.integer',
  successivePartialFailures: 'number.integer',
  totalPartialFailures: 'number.integer',
})

export type RetryStateRead = typeof RetryStateReadSchema.infer

export const JobRetryStateRequestBodySchema = type({
  'id?': 'string.uuid',
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: 'number.integer',
  totalCompleteFailures: 'number.integer',
  successivePartialFailures: 'number.integer',
  totalPartialFailures: 'number.integer',
})

export type JobRetryStateRequestBody = typeof JobRetryStateRequestBodySchema.infer

export const ListWorkspacesInOrganizationRequestBodySchema = type({
  organizationId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
})

export type ListWorkspacesInOrganizationRequestBody =
  typeof ListWorkspacesInOrganizationRequestBodySchema.infer

export const ListWorkspacesByUserRequestBodySchema = type({
  userId: 'string.uuid',
  'pagination?': PaginationSchema,
  'nameContains?': 'string',
})

export type ListWorkspacesByUserRequestBody = typeof ListWorkspacesByUserRequestBodySchema.infer

export const WorkspaceUserReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  userId: UserIdSchema,
  'isDefaultWorkspace?': 'boolean',
  email: 'string.email',
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUserRead = typeof WorkspaceUserReadSchema.infer

export const WorkspaceUserReadListSchema = type({ users: type(WorkspaceUserReadSchema).array() })

export type WorkspaceUserReadList = typeof WorkspaceUserReadListSchema.infer

export const UserWithPermissionInfoReadSchema = type({
  'name?': type('string').describe('Caption name for the user'),
  'userId?': UserIdSchema,
  'email?': 'string.email',
  'permissionId?': 'string.uuid',
})

export type UserWithPermissionInfoRead = typeof UserWithPermissionInfoReadSchema.infer

export const UserWithPermissionInfoReadListSchema = type({
  users: type(UserWithPermissionInfoReadSchema).array(),
})

export type UserWithPermissionInfoReadList = typeof UserWithPermissionInfoReadListSchema.infer

export const WorkspaceUserAccessInfoReadSchema = type({
  userId: UserIdSchema,
  userEmail: 'string.email',
  userName: 'string',
  workspaceId: WorkspaceIdSchema,
  'workspacePermission?': PermissionReadSchema,
  'organizationPermission?': PermissionReadSchema,
}).describe(
  "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
)

export type WorkspaceUserAccessInfoRead = typeof WorkspaceUserAccessInfoReadSchema.infer

export const WorkspaceUserAccessInfoReadListSchema = type({
  usersWithAccess: type(WorkspaceUserAccessInfoReadSchema).array(),
})

export type WorkspaceUserAccessInfoReadList = typeof WorkspaceUserAccessInfoReadListSchema.infer

export const InvalidInputPropertySchema = type({
  propertyPath: 'string',
  'invalidValue?': 'string',
  'message?': 'string',
})

export type InvalidInputProperty = typeof InvalidInputPropertySchema.infer

export const DeploymentMetadataReadSchema = type({
  id: 'string.uuid',
  mode: 'string',
  version: 'string',
})

export type DeploymentMetadataRead = typeof DeploymentMetadataReadSchema.infer

export const TagListRequestBodySchema = type({ workspaceId: WorkspaceIdSchema })

export type TagListRequestBody = typeof TagListRequestBodySchema.infer

export const TagUpdateRequestBodySchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
})

export type TagUpdateRequestBody = typeof TagUpdateRequestBodySchema.infer

export const TagDeleteRequestBodySchema = type({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type TagDeleteRequestBody = typeof TagDeleteRequestBodySchema.infer

export const TagCreateRequestBodySchema = type({
  workspaceId: WorkspaceIdSchema,
  name: 'string',
  color: 'string',
})

export type TagCreateRequestBody = typeof TagCreateRequestBodySchema.infer

export const NotFoundKnownExceptionInfoSchema = type({
  'id?': 'string',
  'message?': 'string',
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
  'errorId?': 'string.uuid',
})

export type NotFoundKnownExceptionInfo = typeof NotFoundKnownExceptionInfoSchema.infer

export const KnownExceptionInfoSchema = type({
  'message?': type('string').describe('Absent when the underlying exception has no message.'),
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  'rootCauseExceptionClassName?': 'string',
  'rootCauseExceptionStack?': 'string[]',
  'details?': type({}),
  'errorId?': 'string.uuid',
})

export type KnownExceptionInfo = typeof KnownExceptionInfoSchema.infer

export const InvalidInputExceptionInfoSchema = type({
  message: 'string',
  'exceptionClassName?': 'string',
  'exceptionStack?': 'string[]',
  validationErrors: type(InvalidInputPropertySchema).array(),
})

export type InvalidInputExceptionInfo = typeof InvalidInputExceptionInfoSchema.infer

export const ConnectionJobRequestBodySchema = type({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionJobRequestBody = typeof ConnectionJobRequestBodySchema.infer

export const PersistCancelJobRequestBodySchema = type({
  attemptFailureSummary: type({}).describe('Attempt failure summary serialized as a raw object'),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type PersistCancelJobRequestBody = typeof PersistCancelJobRequestBodySchema.infer

export const BooleanReadSchema = type({ value: 'boolean' })

export type BooleanRead = typeof BooleanReadSchema.infer

export const SecretStorageTypeSchema = type(
  "'local_testing' | 'google_secret_manager' | 'vault' | 'aws_secrets_manager' | 'azure_key_vault'",
)

export type SecretStorageType = typeof SecretStorageTypeSchema.infer

export const SecretPersistenceConfigurationJsonSchema = type({})

export type SecretPersistenceConfigurationJson =
  typeof SecretPersistenceConfigurationJsonSchema.infer

export const SecretStorageCreateRequestBodySchema = type({
  descriptor: 'string',
  secretStorageType: SecretStorageTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  'config?': SecretPersistenceConfigurationJsonSchema,
  'isConfiguredFromEnvironment?': 'boolean',
}).describe('Object representing a secret storage create request')

export type SecretStorageCreateRequestBody = typeof SecretStorageCreateRequestBodySchema.infer

export const SecretStorageListRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
}).describe('Request body for listing secret storage')

export type SecretStorageListRequestBody = typeof SecretStorageListRequestBodySchema.infer

export const SecretPersistenceTypeSchema = type("'testing' | 'google' | 'vault' | 'aws' | 'azure'")

export type SecretPersistenceType = typeof SecretPersistenceTypeSchema.infer

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = type({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: type({}),
  scope: ScopeTypeSchema,
  scopeId: 'string.uuid',
}).describe('Object representing a secret persistence configuration create/update request')

export type CreateOrUpdateSecretsPersistenceConfigRequestBody =
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema.infer

export const SecretPersistenceConfigSchema = type({
  secretPersistenceType: SecretPersistenceTypeSchema,
  configuration: SecretPersistenceConfigurationJsonSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
}).describe('Object representing a secret persistence configuration')

export type SecretPersistenceConfig = typeof SecretPersistenceConfigSchema.infer

export const SecretPersistenceConfigGetRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
}).describe('Request body for getting secret persistence config')

export type SecretPersistenceConfigGetRequestBody =
  typeof SecretPersistenceConfigGetRequestBodySchema.infer

export const SecretStorageIdSchema = type('string.uuid')

export type SecretStorageId = typeof SecretStorageIdSchema.infer

export const SecretStorageIdRequestBodySchema = type({
  secretStorageId: SecretStorageIdSchema,
}).describe('Request body containing a secret storage ID')

export type SecretStorageIdRequestBody = typeof SecretStorageIdRequestBodySchema.infer

export const MigrateSecretStorageRequestBodySchema = type({
  fromSecretStorageId: SecretStorageIdSchema,
  toSecretStorageId: SecretStorageIdSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
}).describe('Request body for migrating secret storage')

export type MigrateSecretStorageRequestBody = typeof MigrateSecretStorageRequestBodySchema.infer

export const SecretStorageReadSchema = type({
  id: SecretStorageIdSchema,
  'descriptor?': 'string',
  secretStorageType: SecretStorageTypeSchema,
  isConfiguredFromEnvironment: 'boolean',
  scopeType: ScopeTypeSchema,
  scopeId: ScopeIdSchema,
  'config?': SecretPersistenceConfigurationJsonSchema,
}).describe('Object representing a secret storage')

export type SecretStorageRead = typeof SecretStorageReadSchema.infer

export const SecretStorageReadListSchema = type({
  secretStorages: type(SecretStorageReadSchema).array(),
}).describe('Object representing a list of secret storages')

export type SecretStorageReadList = typeof SecretStorageReadListSchema.infer

export const ApplicationCreateSchema = type({ name: 'string' })

export type ApplicationCreate = typeof ApplicationCreateSchema.infer

export const ApplicationIdSchema = type('string.uuid')

export type ApplicationId = typeof ApplicationIdSchema.infer

export const ApplicationIdRequestBodySchema = type({
  applicationId: ApplicationIdSchema,
  'includeTombstone?': 'boolean',
})

export type ApplicationIdRequestBody = typeof ApplicationIdRequestBodySchema.infer

export const ApplicationReadSchema = type({
  id: 'string',
  name: 'string',
  clientId: 'string',
  clientSecret: 'string',
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ApplicationRead = typeof ApplicationReadSchema.infer

export const ApplicationReadListSchema = type({ applications: type(ApplicationReadSchema).array() })

export type ApplicationReadList = typeof ApplicationReadListSchema.infer

export const ApplicationTokenRequestSchema = type({ client_id: 'string', client_secret: 'string' })

export type ApplicationTokenRequest = typeof ApplicationTokenRequestSchema.infer

export const ApplicationTokenRequestWithGrantSchema = type({
  client_id: 'string',
  client_secret: 'string',
  'grant-type?': "'client_credentials'",
  grant_type: 'unknown',
})

export type ApplicationTokenRequestWithGrant = typeof ApplicationTokenRequestWithGrantSchema.infer

export const AccessTokenSchema = type({ access_token: 'string' })

export type AccessToken = typeof AccessTokenSchema.infer

export const PublicAccessTokenResponseSchema = type({
  access_token: 'string',
  token_type: "'Bearer'",
  expires_in: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PublicAccessTokenResponse = typeof PublicAccessTokenResponseSchema.infer

export const UserInvitationCreateRequestBodySchema = type({
  invitedEmail: 'string.email',
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
})

export type UserInvitationCreateRequestBody = typeof UserInvitationCreateRequestBodySchema.infer

export const UserInvitationCreateResponseSchema = type({
  'directlyAdded?': type('boolean').describe(
    'True if the request resulted in the user being directly added, without a created invitation.',
  ),
})

export type UserInvitationCreateResponse = typeof UserInvitationCreateResponseSchema.infer

export const UserInvitationStatusSchema = type("'pending' | 'accepted' | 'cancelled' | 'declined'")

export type UserInvitationStatus = typeof UserInvitationStatusSchema.infer

export const UserInvitationAdminReadSchema = type({
  id: 'string.uuid',
  inviterUserId: 'string.uuid',
  invitedEmail: 'string.email',
  scopeId: 'string.uuid',
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UserInvitationAdminRead = typeof UserInvitationAdminReadSchema.infer

export const UserInvitationListRequestBodySchema = type({
  scopeType: ScopeTypeSchema,
  scopeId: 'string.uuid',
})

export type UserInvitationListRequestBody = typeof UserInvitationListRequestBodySchema.infer

export const UserInvitationReadSchema = type({
  id: 'string.uuid',
  inviteCode: 'string',
  inviterUserId: 'string.uuid',
  invitedEmail: 'string.email',
  scopeId: 'string.uuid',
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type UserInvitationRead = typeof UserInvitationReadSchema.infer

export const InviteCodeRequestBodySchema = type({ inviteCode: 'string' })

export type InviteCodeRequestBody = typeof InviteCodeRequestBodySchema.infer

export const UserInvitationCancelRequestBodySchema = type({
  'id?': 'string.uuid',
  'inviteCode?': 'string',
}).narrow((data) => Object.keys(data).length >= 1)

export type UserInvitationCancelRequestBody = typeof UserInvitationCancelRequestBodySchema.infer

export const RedirectUrlResponseSchema = type({ 'redirectUrl?': 'string.url' }).describe('')

export type RedirectUrlResponse = typeof RedirectUrlResponseSchema.infer

export const JobStatusEnumSchema = type(
  "'pending' | 'queued' | 'running' | 'incomplete' | 'failed' | 'succeeded' | 'cancelled'",
)

export type JobStatusEnum = typeof JobStatusEnumSchema.infer

export const JobTypeEnumSchema = type("'sync' | 'reset' | 'refresh' | 'clear'").describe(
  'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
)

export type JobTypeEnum = typeof JobTypeEnumSchema.infer

export const JobResponseSchema = type({
  jobId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: JobStatusEnumSchema,
  jobType: JobTypeEnumSchema,
  startTime: 'string',
  connectionId: 'string.uuid',
  'lastUpdatedAt?': 'string',
  'duration?': type('string').describe('Duration of a sync in ISO_8601 format'),
  'bytesSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'rowsSynced?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Provides details of a single job.')

export type JobResponse = typeof JobResponseSchema.infer

export const JobsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(JobResponseSchema).array(),
}).describe('')

export type JobsResponse = typeof JobsResponseSchema.infer

export const ConnectionSyncModeEnumSchema = type(
  "'full_refresh_overwrite' | 'full_refresh_overwrite_deduped' | 'full_refresh_append' | 'full_refresh_update' | 'full_refresh_soft_delete' | 'incremental_append' | 'incremental_deduped_history' | 'incremental_update' | 'incremental_soft_delete'",
)

export type ConnectionSyncModeEnum = typeof ConnectionSyncModeEnumSchema.infer

export const StreamConfigurationSchema = type({
  name: 'string',
  'namespace?': type('string').describe('Namespace of the stream.'),
  'syncMode?': ConnectionSyncModeEnumSchema,
  'cursorField?': type('string[]').describe(
    'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
  ),
  'primaryKey?': type('string[][]').describe(
    'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
  ),
  'includeFiles?': type('boolean').describe(
    'Whether to move raw files from the source to the destination during the sync.',
  ),
  'destinationObjectName?': type('string').describe(
    'The name of the destination object that this stream will be written to, used for data activation destinations.',
  ),
  'selectedFields?': SelectedFieldsSchema.describe(
    'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
  ),
  'mappers?': type(ConfiguredStreamMapperSchema)
    .array()
    .describe('Mappers that should be applied to the stream before writing to the destination.'),
}).describe('Configurations for a single stream.')

export type StreamConfiguration = typeof StreamConfigurationSchema.infer

export const StreamConfigurationsSchema = type({
  'streams?': type(StreamConfigurationSchema).array(),
}).describe('A list of configured stream options for a connection.')

export type StreamConfigurations = typeof StreamConfigurationsSchema.infer

export const ScheduleTypeEnumSchema = type("'manual' | 'cron'")

export type ScheduleTypeEnum = typeof ScheduleTypeEnumSchema.infer

export const AirbyteApiConnectionScheduleSchema = type({
  scheduleType: ScheduleTypeEnumSchema,
  'cronExpression?': 'string',
  'cronTimeZone?': type('string').describe(
    'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
  ),
}).describe('schedule for when the the connection should run, per the schedule type')

export type AirbyteApiConnectionSchedule = typeof AirbyteApiConnectionScheduleSchema.infer

export const NamespaceDefinitionEnumSchema = type(
  "'source' | 'destination' | 'custom_format'",
).describe('Define the location where the data will be stored in the destination')

export type NamespaceDefinitionEnum = typeof NamespaceDefinitionEnumSchema.infer

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = type(
  "'ignore' | 'disable_connection' | 'propagate_columns' | 'propagate_fully'",
).describe(
  'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
)

export type NonBreakingSchemaUpdatesBehaviorEnum =
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema.infer

export const ConnectionStatusEnumSchema = type("'active' | 'inactive' | 'deprecated' | 'locked'")

export type ConnectionStatusEnum = typeof ConnectionStatusEnumSchema.infer

export const ConnectionCreateRequestSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  'configurations?': StreamConfigurationsSchema,
  'schedule?': AirbyteApiConnectionScheduleSchema,
  'dataResidency?': 'string',
  'namespaceDefinition?': NamespaceDefinitionEnumSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
  ),
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
  ),
  'status?': ConnectionStatusEnumSchema,
  'tags?': type(TagSchema).array(),
})

export type ConnectionCreateRequest = typeof ConnectionCreateRequestSchema.infer

export const NamespaceDefinitionEnumNoDefaultSchema = type(
  "'source' | 'destination' | 'custom_format'",
).describe('Define the location where the data will be stored in the destination')

export type NamespaceDefinitionEnumNoDefault = typeof NamespaceDefinitionEnumNoDefaultSchema.infer

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = type(
  "'ignore' | 'disable_connection' | 'propagate_columns' | 'propagate_fully'",
).describe(
  'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
)

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault =
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema.infer

export const ConnectionPatchRequestSchema = type({
  'name?': type('string').describe('Optional name of the connection'),
  'configurations?': StreamConfigurationsSchema,
  'schedule?': AirbyteApiConnectionScheduleSchema,
  'dataResidency?': 'string',
  'namespaceDefinition?': NamespaceDefinitionEnumNoDefaultSchema,
  'namespaceFormat?': type('string').describe(
    "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
  ),
  'prefix?': type('string').describe(
    'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
  ),
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
  ),
  'status?': ConnectionStatusEnumSchema,
  'tags?': type(TagSchema).array(),
})

export type ConnectionPatchRequest = typeof ConnectionPatchRequestSchema.infer

export const JobCreateRequestSchema = type({
  connectionId: 'string.uuid',
  jobType: JobTypeEnumSchema,
}).describe('Creates a new Job from the configuration provided in the request body.')

export type JobCreateRequest = typeof JobCreateRequestSchema.infer

export const FusionSearchStreamSelectorSchema = type({
  'source_id?': type('string.uuid | null').describe(
    'Required for destination search; must match the route for source search.',
  ),
  'namespace?': type('string | null').describe(
    'Stream namespace, preserved as supplied without normalizing null or empty values.',
  ),
  stream_name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  'fields?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    ).array(),
  )
    .or('null')
    .describe(
      'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
    ),
  '+': 'reject',
})

export type FusionSearchStreamSelector = typeof FusionSearchStreamSelectorSchema.infer

export const FusionSearchRequestSchema = type({
  type: "'keyword' | 'semantic' | 'hybrid'",
  prompt: type('string')
    .and(/\S/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
  'limit?': 'number.integer >= 1 & number.integer <= 100',
  'max_context_chars?': 'number.integer >= 0 & number.integer <= 32768 | null',
  'min_similarity?': 'number >= -1 & number <= 1 | null',
  'max_similarity_diff?': 'number >= 0 & number <= 2 | null',
  'lookback_s?': 'number.integer >= 0 & number.integer <= 316224000 | null',
  'streams?': type(
    type(type(FusionSearchStreamSelectorSchema).array()).and(type('unknown[] <= 64')),
  )
    .or('null')
    .describe('Null or omission searches all eligible streams; empty searches none.'),
  'destination_id?': 'string.uuid | null',
  '+': 'reject',
})

export type FusionSearchRequest = typeof FusionSearchRequestSchema.infer

export const FusionSearchHitSchema = type({
  source_id: 'string.uuid',
  stream_name: 'string',
  entity_id: 'string',
  entity_data: 'unknown',
  score: 'number',
  context: 'string | null',
})

export type FusionSearchHit = typeof FusionSearchHitSchema.infer

export const FusionSearchSegmentVersionSchema = type({
  segment_id: 'string.uuid',
  serving_version: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Published version of this active segment, or null before publication.'),
})

export type FusionSearchSegmentVersion = typeof FusionSearchSegmentVersionSchema.infer

export const FusionSearchIndexMetadataSchema = type({
  'index_id?': 'string.uuid',
  'segment_versions?': type(FusionSearchSegmentVersionSchema).array(),
  source_id: 'string.uuid',
  destination_id: 'string.uuid',
  'namespace?': type('string | null').describe(
    'Stream namespace, preserved as supplied without normalizing null or empty values.',
  ),
  stream_name: 'string',
  index_name: 'string',
  error: 'string | null',
  search_time_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FusionSearchIndexMetadata = typeof FusionSearchIndexMetadataSchema.infer

export const FusionSearchResponseSchema = type({
  hits: type(FusionSearchHitSchema).array(),
  metadata: type(FusionSearchIndexMetadataSchema).array(),
  response_time_ms: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FusionSearchResponse = typeof FusionSearchResponseSchema.infer

export const FusionSearchStatusBackfillSchema = type({
  backfill_start_time: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  expected_total_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  collected_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  indexed_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  started_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  completed_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: "'starting' | 'running' | 'finalizing' | 'complete' | 'failed' | 'cancelled'",
  'error_code?': type('string | null').describe(
    'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
  ),
  'error?': type('string | null').describe(
    "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
  ),
})

export type FusionSearchStatusBackfill = typeof FusionSearchStatusBackfillSchema.infer

export const FusionSearchStatusGapsSchema = type({
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Minibatches of synced input whose records have not reached the searchable index version.',
    ),
  stuck: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    ),
  oldest_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("When the oldest gap's input first arrived for indexing; null without gaps."),
})

export type FusionSearchStatusGaps = typeof FusionSearchStatusGapsSchema.infer

export const FusionSearchStatusPublicationHoldSchema = type({
  since: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'When search started serving an older version while a newer one waits for optimization.',
  ),
  reason: type('string | null').describe(
    'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
  ),
})

export type FusionSearchStatusPublicationHold = typeof FusionSearchStatusPublicationHoldSchema.infer

export const FusionSearchStatusIndexSchema = type({
  'index_id?': 'string.uuid',
  'segment_versions?': type(FusionSearchSegmentVersionSchema).array(),
  type: "'keyword' | 'semantic'",
  name: 'string | null',
  indexed_records: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  physical_rows: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  optimized_physical_rows: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updated_at: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  status: "'backfilling' | 'updating' | 'optimizing' | 'truncating' | 'idle'",
  storage_size_mb: 'number',
  'stats_error?': type('string | null').describe(
    "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
  ),
  'gaps?': FusionSearchStatusGapsSchema,
  'publication_held?': type(FusionSearchStatusPublicationHoldSchema)
    .or('null')
    .describe(
      'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
    ),
  'held_records?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
    ),
  'segments?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("The index's active hash segments; each is a dataset the totals above add up."),
})

export type FusionSearchStatusIndex = typeof FusionSearchStatusIndexSchema.infer

export const FusionSearchStatusStreamSchema = type({
  'namespace?': 'string | null',
  name: 'string',
  'needs_backfill?': type('boolean').describe(
    "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
  ),
  backfill: type(FusionSearchStatusBackfillSchema)
    .or('null')
    .describe('Null when backfill is disabled.'),
  indexes: type(FusionSearchStatusIndexSchema).array(),
  'gaps?': FusionSearchStatusGapsSchema.describe('The gaps of every index of the stream.'),
})

export type FusionSearchStatusStream = typeof FusionSearchStatusStreamSchema.infer

export const FusionSearchStatusSourceSchema = type({
  source_id: 'string.uuid',
  destination_id: 'string.uuid',
  connection_id: 'string.uuid',
  'needs_backfill?': type('boolean').describe(
    "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
  ),
  streams: type(FusionSearchStatusStreamSchema).array(),
  'gaps?': FusionSearchStatusGapsSchema.describe(
    "The gaps of every index of the connection's streams.",
  ),
})

export type FusionSearchStatusSource = typeof FusionSearchStatusSourceSchema.infer

export const FusionSearchStatusDestinationSchema = type({
  destination_id: 'string.uuid',
  needs_backfill: type('boolean').describe(
    'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
  ),
})

export type FusionSearchStatusDestination = typeof FusionSearchStatusDestinationSchema.infer

export const FusionSearchStatusResponseSchema = type({
  sources: type(FusionSearchStatusSourceSchema).array(),
  'destinations?': type(FusionSearchStatusDestinationSchema)
    .array()
    .describe(
      "The destinations of the listed connections and of the status's actor's enabled connections.",
    ),
})

export type FusionSearchStatusResponse = typeof FusionSearchStatusResponseSchema.infer

export const FusionConnectionBackfillRequestSchema = type({
  'streams?': type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
    ),
  'start_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
    ),
  '+': 'reject',
})

export type FusionConnectionBackfillRequest = typeof FusionConnectionBackfillRequestSchema.infer

export const FusionConnectionBackfillRunSchema = type({
  id: 'string.uuid',
  stream_name: 'string',
  'connection_id?': 'string.uuid | null',
  source_id: 'string.uuid',
  'destination_id?': 'string.uuid | null',
  workspace_id: 'string.uuid',
  'requested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancel_requested_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'cancelled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'expected_total_rows?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'error?': 'string | null',
}).describe(
  'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
)

export type FusionConnectionBackfillRun = typeof FusionConnectionBackfillRunSchema.infer

export const FusionConnectionBackfillStreamOutcomeSchema = type({
  stream_name: 'string',
  outcome: "'requested' | 'running' | 'failed'",
  'run_id?': 'string.uuid | null',
  backfill: FusionConnectionBackfillRunSchema,
})

export type FusionConnectionBackfillStreamOutcome =
  typeof FusionConnectionBackfillStreamOutcomeSchema.infer

export const FusionConnectionBackfillResponseSchema = type({
  streams: type(FusionConnectionBackfillStreamOutcomeSchema)
    .array()
    .describe('Per-stream outcome.'),
})

export type FusionConnectionBackfillResponse = typeof FusionConnectionBackfillResponseSchema.infer

export const SourceExecuteParamsSchema = type({}).describe(
  'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
)

export type SourceExecuteParams = typeof SourceExecuteParamsSchema.infer

export const SourceExecuteRequestSchema = type({
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  action: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'Direct read action, such as get, list or api_search, when supported by the connector.',
    ),
  'params?': SourceExecuteParamsSchema,
  'select_fields?': type('string[] | null').describe(
    'Dot-path field allowlist. Takes precedence over exclude_fields.',
  ),
  'exclude_fields?': type('string[] | null').describe(
    'Dot-path fields to omit when select_fields is not provided.',
  ),
  'skip_truncation?': type('boolean').describe(
    'Disable truncation of long text fields in list and api_search responses.',
  ),
  'intent?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe('Caller-provided purpose recorded with execution auditing.'),
  '+': 'reject',
})

export type SourceExecuteRequest = typeof SourceExecuteRequestSchema.infer

export const SourceExecuteDataSchema = type('unknown | null').describe(
  'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
)

export type SourceExecuteData = typeof SourceExecuteDataSchema.infer

export const SourceExecuteMetaSchema = type({}).describe(
  'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
)

export type SourceExecuteMeta = typeof SourceExecuteMetaSchema.infer

export const SourceExecuteResponseSchema = type({
  data: SourceExecuteDataSchema,
  'meta?': SourceExecuteMetaSchema,
})

export type SourceExecuteResponse = typeof SourceExecuteResponseSchema.infer

export const DestinationExecuteParamsSchema = type({}).describe(
  'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
)

export type DestinationExecuteParams = typeof DestinationExecuteParamsSchema.infer

export const DestinationExecuteRequestSchema = type({
  entity: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  action: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Read-only destination action, such as sql_select.'),
  'params?': DestinationExecuteParamsSchema,
  'select_fields?': type('string[] | null').describe(
    'Dot-path field allowlist. Takes precedence over exclude_fields.',
  ),
  'exclude_fields?': type('string[] | null').describe(
    'Dot-path fields to omit when select_fields is not provided.',
  ),
  'skip_truncation?': type('boolean').describe(
    'Disable truncation of long text fields in query results.',
  ),
  'intent?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
    ),
  )
    .or('null')
    .describe('Caller-provided purpose recorded with execution auditing.'),
  '+': 'reject',
})

export type DestinationExecuteRequest = typeof DestinationExecuteRequestSchema.infer

export const DestinationExecuteDataSchema = type('unknown | null').describe(
  'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
)

export type DestinationExecuteData = typeof DestinationExecuteDataSchema.infer

export const DestinationExecuteMetaSchema = type({}).describe(
  'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
)

export type DestinationExecuteMeta = typeof DestinationExecuteMetaSchema.infer

export const DestinationExecuteResponseSchema = type({
  data: DestinationExecuteDataSchema,
  'meta?': DestinationExecuteMetaSchema,
})

export type DestinationExecuteResponse = typeof DestinationExecuteResponseSchema.infer

export const SkillDocsResponseSchema = type('unknown')

export type SkillDocsResponse = typeof SkillDocsResponseSchema.infer

export const SourceExecuteProblemSchema = type({
  status: 'number.integer',
  type: 'string',
  title: 'string',
  detail: 'string',
  'documentationUrl?': 'string | null',
  'data?': 'unknown | null',
})

export type SourceExecuteProblem = typeof SourceExecuteProblemSchema.infer

export const SourceCreateRequestSchema = type({
  name: type('string').describe('Name of the source e.g. dev-mysql-instance.'),
  'definitionId?': type('string.uuid').describe(
    'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
  ),
  workspaceId: 'string.uuid',
  configuration: SourceConfigurationSchema,
  'secretId?': type('string').describe(
    'Optional secretID obtained through the  OAuth redirect flow.',
  ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type SourceCreateRequest = typeof SourceCreateRequestSchema.infer

export const SourcePutRequestSchema = type({
  name: 'string',
  configuration: SourceConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type SourcePutRequest = typeof SourcePutRequestSchema.infer

export const SourcePatchRequestSchema = type({
  'name?': 'string',
  'workspaceId?': 'string.uuid',
  'configuration?': SourceConfigurationSchema,
  'secretId?': type('string').describe(
    'Optional secretID obtained through the  OAuth redirect flow.',
  ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type SourcePatchRequest = typeof SourcePatchRequestSchema.infer

export const TagCreateRequestSchema = type({
  name: 'string',
  color: 'string',
  workspaceId: WorkspaceIdSchema,
})

export type TagCreateRequest = typeof TagCreateRequestSchema.infer

export const TagPatchRequestSchema = type({ name: 'string', color: 'string' })

export type TagPatchRequest = typeof TagPatchRequestSchema.infer

export const InitiateOauthRequestSchema = type({
  'name?': type('string').describe(
    'The name of the source to authenticate to. Deprecated - use sourceType instead.',
  ),
  'sourceType?': type('string').describe('The name of the source to authenticate to'),
  redirectUrl: type('string').describe(
    'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
  ),
  'clientType?': type("'api' | 'webapp'").describe(
    'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
  ),
  workspaceId: type('string.uuid').describe(
    'The workspace to create the secret and eventually the full source.',
  ),
  'oAuthInputConfiguration?': OAuthInputConfigurationSchema.describe(
    'Input configuration for OAuth required by some sources.',
  ),
  'requestedScopes?': type('string[]').describe(
    "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
  ),
  'requestedOptionalScopes?': type('string[]').describe(
    "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
  ),
})

export type InitiateOauthRequest = typeof InitiateOauthRequestSchema.infer

export const ActorTypeEnumSchema = type("'source' | 'destination'").describe(
  "Whether you're setting this override for a source or destination",
)

export type ActorTypeEnum = typeof ActorTypeEnumSchema.infer

export const OAuthCredentialsConfigurationSchema = type({}).describe(
  'The configuration for this source/destination based on the OAuth section of the relevant specification.',
)

export type OAuthCredentialsConfiguration = typeof OAuthCredentialsConfigurationSchema.infer

export const WorkspaceOAuthCredentialsRequestSchema = type({
  actorType: ActorTypeEnumSchema,
  name: type('string').describe('The name of the source i.e. google-ads'),
  configuration: OAuthCredentialsConfigurationSchema,
}).describe('POST body for creating/updating workspace level OAuth credentials')

export type WorkspaceOAuthCredentialsRequest = typeof WorkspaceOAuthCredentialsRequestSchema.infer

export const OrganizationOAuthCredentialsRequestSchema = type({
  actorType: ActorTypeEnumSchema,
  name: type('string').describe('The name of the source i.e. google-ads'),
  configuration: OAuthCredentialsConfigurationSchema,
}).describe('POST body for creating/updating organization level OAuth credentials')

export type OrganizationOAuthCredentialsRequest =
  typeof OrganizationOAuthCredentialsRequestSchema.infer

export const ScheduleTypeWithBasicEnumSchema = type("'manual' | 'cron' | 'basic'")

export type ScheduleTypeWithBasicEnum = typeof ScheduleTypeWithBasicEnumSchema.infer

export const ConnectionScheduleResponseSchema = type({
  scheduleType: ScheduleTypeWithBasicEnumSchema,
  'cronExpression?': 'string',
  'basicTiming?': 'string',
}).describe('schedule for when the the connection should run, per the schedule type')

export type ConnectionScheduleResponse = typeof ConnectionScheduleResponseSchema.infer

export const ConnectionResponseSchema = type({
  connectionId: 'string.uuid',
  name: 'string',
  sourceId: 'string.uuid',
  destinationId: 'string.uuid',
  workspaceId: 'string.uuid',
  status: ConnectionStatusEnumSchema,
  schedule: ConnectionScheduleResponseSchema,
  'nonBreakingSchemaUpdatesBehavior?': NonBreakingSchemaUpdatesBehaviorEnumSchema,
  'notifySchemaChanges?': type('boolean').describe(
    "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
  ),
  'namespaceDefinition?': NamespaceDefinitionEnumSchema,
  'namespaceFormat?': 'string',
  'prefix?': 'string',
  configurations: StreamConfigurationsSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  tags: type(TagSchema).array(),
  'statusReason?': 'string',
}).describe('Provides details of a single connection.')

export type ConnectionResponse = typeof ConnectionResponseSchema.infer

export const DestinationResponseSchema = type({
  destinationId: 'string.uuid',
  name: 'string',
  destinationType: 'string',
  definitionId: 'string.uuid',
  workspaceId: 'string.uuid',
  configuration: DestinationConfigurationSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).describe('Provides details of a single destination.')

export type DestinationResponse = typeof DestinationResponseSchema.infer

export const SourceResponseSchema = type({
  sourceId: 'string.uuid',
  name: 'string',
  sourceType: 'string',
  definitionId: 'string.uuid',
  workspaceId: 'string.uuid',
  configuration: SourceConfigurationSchema,
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'resourceAllocation?': ScopedResourceRequirementsSchema,
}).describe('Provides details of a single source.')

export type SourceResponse = typeof SourceResponseSchema.infer

export const ConnectorTypeSchema = type("'source' | 'destination'")

export type ConnectorType = typeof ConnectorTypeSchema.infer

export const ConnectorDefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  connectorDefinitionType: ConnectorTypeSchema,
  version: 'string',
}).describe('Provides details of a single connector definition.')

export type ConnectorDefinitionResponse = typeof ConnectorDefinitionResponseSchema.infer

export const TagResponseSchema = type({
  tagId: TagIdSchema,
  name: 'string',
  color: type('string').describe('A hexadecimal color value'),
  workspaceId: WorkspaceIdSchema,
}).describe('Provides details of a single tag.')

export type TagResponse = typeof TagResponseSchema.infer

export const DestinationCreateRequestSchema = type({
  name: type('string').describe('Name of the destination e.g. dev-mysql-instance.'),
  'definitionId?': type('string.uuid').describe(
    'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
  ),
  workspaceId: 'string.uuid',
  configuration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type DestinationCreateRequest = typeof DestinationCreateRequestSchema.infer

export const DestinationPatchRequestSchema = type({
  'name?': 'string',
  'configuration?': DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type DestinationPatchRequest = typeof DestinationPatchRequestSchema.infer

export const DestinationPutRequestSchema = type({
  name: 'string',
  configuration: DestinationConfigurationSchema,
  'resourceAllocation?': ScopedResourceRequirementsSchema,
})

export type DestinationPutRequest = typeof DestinationPutRequestSchema.infer

export const WorkspaceCreateRequestSchema = type({
  name: type('string').describe('Name of the workspace'),
  'organizationId?': type('string.uuid').describe('ID of organization to add workspace to.'),
  'notifications?': NotificationsConfigSchema,
  'regionId?': 'string.uuid',
})

export type WorkspaceCreateRequest = typeof WorkspaceCreateRequestSchema.infer

export const WorkspaceUpdateRequestSchema = type({
  'name?': type('string').describe('Name of the workspace'),
  'notifications?': NotificationsConfigSchema,
  'regionId?': 'string.uuid',
})

export type WorkspaceUpdateRequest = typeof WorkspaceUpdateRequestSchema.infer

export const WorkspaceResponseSchema = type({
  workspaceId: 'string.uuid',
  name: 'string',
  dataResidency: 'string',
  notifications: NotificationsConfigSchema,
}).describe('Provides details of a single workspace.')

export type WorkspaceResponse = typeof WorkspaceResponseSchema.infer

export const UserResponseSchema = type({
  name: type('string').describe('Name of the user'),
  id: UserIdSchema,
  email: 'string.email',
}).describe('Provides details of a single user in an organization.')

export type UserResponse = typeof UserResponseSchema.infer

export const UsersResponseSchema = type({ data: type(UserResponseSchema).array() }).describe(
  'List/Array of multiple users in an organization',
)

export type UsersResponse = typeof UsersResponseSchema.infer

export const PermissionCreateRequestSchema = type({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
})

export type PermissionCreateRequest = typeof PermissionCreateRequestSchema.infer

export const PermissionUpdateRequestSchema = type({ permissionType: PermissionTypeSchema })

export type PermissionUpdateRequest = typeof PermissionUpdateRequestSchema.infer

export const PermissionResponseSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  'workspaceId?': WorkspaceIdSchema,
  'organizationId?': OrganizationIdSchema,
}).describe('Provides details of a single permission.')

export type PermissionResponse = typeof PermissionResponseSchema.infer

export const PermissionScopeSchema = type("'workspace' | 'organization' | 'none'").describe(
  'Scope of a single permission, e.g. workspace, organization',
)

export type PermissionScope = typeof PermissionScopeSchema.infer

export const PermissionResponseReadSchema = type({
  permissionId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  scopeId: 'string.uuid',
  scope: PermissionScopeSchema,
}).describe('Reformat PermissionResponse with permission scope')

export type PermissionResponseRead = typeof PermissionResponseReadSchema.infer

export const PermissionsResponseSchema = type({
  data: type(PermissionResponseReadSchema).array(),
}).describe('List/Array of multiple permissions')

export type PermissionsResponse = typeof PermissionsResponseSchema.infer

export const GroupReadSchema = type({
  groupId: 'string.uuid',
  name: 'string',
  'description?': 'string | null',
  organizationId: 'string.uuid',
  memberCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type GroupRead = typeof GroupReadSchema.infer

export const GroupReadListSchema = type({ groups: type(GroupReadSchema).array() })

export type GroupReadList = typeof GroupReadListSchema.infer

export const GroupCreateSchema = type({
  organizationId: 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'description?': type('string').narrow(
    (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
  ),
})

export type GroupCreate = typeof GroupCreateSchema.infer

export const GroupUpdateSchema = type({
  groupId: 'string.uuid',
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  'description?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
    ),
  ).or('null'),
})

export type GroupUpdate = typeof GroupUpdateSchema.infer

export const GroupIdRequestBodySchema = type({ groupId: 'string.uuid' })

export type GroupIdRequestBody = typeof GroupIdRequestBodySchema.infer

export const GroupMemberReadSchema = type({
  memberId: 'string.uuid',
  groupId: 'string.uuid',
  userId: 'string.uuid',
  userEmail: 'string.email',
  userName: 'string',
})

export type GroupMemberRead = typeof GroupMemberReadSchema.infer

export const GroupMemberReadListSchema = type({ members: type(GroupMemberReadSchema).array() })

export type GroupMemberReadList = typeof GroupMemberReadListSchema.infer

export const GroupMemberRequestBodySchema = type({ groupId: 'string.uuid', userId: 'string.uuid' })

export type GroupMemberRequestBody = typeof GroupMemberRequestBodySchema.infer

export const GroupResponseSchema = type({
  groupId: type('string.uuid').describe('The ID of the group'),
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('Optional description of the group'),
  organizationId: type('string.uuid').describe('The ID of the organization the group belongs to'),
  memberCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of members in the group'),
}).describe('Provides details of a single group')

export type GroupResponse = typeof GroupResponseSchema.infer

export const GroupsResponseSchema = type({
  data: type(GroupResponseSchema).array(),
  'next?': type('string | null').describe('Link to the next page of results'),
  'previous?': type('string | null').describe('Link to the previous page of results'),
}).describe('List/Array of multiple groups')

export type GroupsResponse = typeof GroupsResponseSchema.infer

export const GroupCreateRequestSchema = type({
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('Optional description of the group'),
  organizationId: type('string.uuid').describe('The ID of the organization the group belongs to'),
}).describe('Request body for creating a group')

export type GroupCreateRequest = typeof GroupCreateRequestSchema.infer

export const GroupUpdateRequestSchema = type({
  'name?': type('string').describe('The updated name of the group'),
  'description?': type('string | null').describe('The updated description of the group'),
}).describe('Request body for updating a group')

export type GroupUpdateRequest = typeof GroupUpdateRequestSchema.infer

export const GroupMemberResponseSchema = type({
  memberId: type('string.uuid').describe('The ID of the group membership'),
  groupId: type('string.uuid').describe('The ID of the group'),
  userId: type('string.uuid').describe('The ID of the user'),
  userEmail: type('string.email').describe('The email of the user'),
  userName: type('string').describe('The name of the user'),
}).describe('Provides details of a single group member')

export type GroupMemberResponse = typeof GroupMemberResponseSchema.infer

export const GroupMembersResponseSchema = type({
  data: type(GroupMemberResponseSchema).array(),
  'next?': type('string | null').describe('Link to the next page of results'),
  'previous?': type('string | null').describe('Link to the previous page of results'),
}).describe('List/Array of group members')

export type GroupMembersResponse = typeof GroupMembersResponseSchema.infer

export const GroupMemberAddRequestSchema = type({
  userId: type('string.uuid').describe('The ID of the user to add to the group'),
}).describe('Request body for adding a member to a group')

export type GroupMemberAddRequest = typeof GroupMemberAddRequestSchema.infer

export const GroupPermissionResponseSchema = type({
  permissionId: type('string.uuid').describe('The ID of the permission'),
  groupId: type('string.uuid').describe('The ID of the group'),
  permissionType: PermissionTypeSchema,
  'workspaceId?': type('string.uuid | null').describe(
    'The workspace ID for workspace-scoped permissions',
  ),
  'organizationId?': type('string.uuid | null').describe(
    'The organization ID for organization-scoped permissions',
  ),
}).describe('Provides details of a single group permission')

export type GroupPermissionResponse = typeof GroupPermissionResponseSchema.infer

export const GroupPermissionsResponseSchema = type({
  data: type(GroupPermissionResponseSchema).array(),
}).describe('List/Array of group permissions')

export type GroupPermissionsResponse = typeof GroupPermissionsResponseSchema.infer

export const GroupPermissionCreateRequestSchema = type({
  permissionType: PermissionTypeSchema,
  'workspaceId?': type('string.uuid | null').describe('Required for workspace-scoped permissions'),
  'organizationId?': type('string.uuid | null').describe(
    'Required for organization-scoped permissions',
  ),
}).describe(
  'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
)

export type GroupPermissionCreateRequest = typeof GroupPermissionCreateRequestSchema.infer

export const GroupPermissionReadSchema = type({
  permissionId: 'string.uuid',
  groupId: 'string.uuid',
  permissionType: PermissionTypeSchema,
  'workspaceId?': 'string.uuid | null',
  'organizationId?': 'string.uuid | null',
})

export type GroupPermissionRead = typeof GroupPermissionReadSchema.infer

export const GroupPermissionReadListSchema = type({
  permissions: type(GroupPermissionReadSchema).array(),
})

export type GroupPermissionReadList = typeof GroupPermissionReadListSchema.infer

export const GroupPermissionCreateSchema = type({
  groupId: 'string.uuid',
  permissionType: PublicPermissionTypeSchema,
  'workspaceId?': 'string.uuid | null',
  'organizationId?': 'string.uuid | null',
}).describe(
  'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
)

export type GroupPermissionCreate = typeof GroupPermissionCreateSchema.infer

export const GroupPermissionIdRequestBodySchema = type({
  groupId: 'string.uuid',
  permissionId: 'string.uuid',
})

export type GroupPermissionIdRequestBody = typeof GroupPermissionIdRequestBodySchema.infer

export const OrganizationResponseSchema = type({
  organizationId: OrganizationIdSchema,
  organizationName: 'string',
  email: 'string.email',
}).describe('Provides details of a single organization for a user.')

export type OrganizationResponse = typeof OrganizationResponseSchema.infer

export const OrganizationsResponseSchema = type({
  data: type(OrganizationResponseSchema).array(),
}).describe('List/Array of multiple organizations.')

export type OrganizationsResponse = typeof OrganizationsResponseSchema.infer

export const ConnectionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(ConnectionResponseSchema).array(),
}).describe('')

export type ConnectionsResponse = typeof ConnectionsResponseSchema.infer

export const SourcesResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(SourceResponseSchema).array(),
}).describe('')

export type SourcesResponse = typeof SourcesResponseSchema.infer

export const DestinationsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DestinationResponseSchema).array(),
}).describe('')

export type DestinationsResponse = typeof DestinationsResponseSchema.infer

export const ConnectorDefinitionsResponseSchema = type({
  data: type(ConnectorDefinitionResponseSchema).array(),
}).describe('')

export type ConnectorDefinitionsResponse = typeof ConnectorDefinitionsResponseSchema.infer

export const CreateDeclarativeSourceDefinitionRequestSchema = type({
  name: 'string',
  manifest: DeclarativeManifestSchema,
  workspaceId: 'unknown',
})

export type CreateDeclarativeSourceDefinitionRequest =
  typeof CreateDeclarativeSourceDefinitionRequestSchema.infer

export const UpdateDeclarativeSourceDefinitionRequestSchema = type({
  manifest: DeclarativeManifestSchema,
})

export type UpdateDeclarativeSourceDefinitionRequest =
  typeof UpdateDeclarativeSourceDefinitionRequestSchema.infer

export const DeclarativeSourceDefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceDefinitionResponse =
  typeof DeclarativeSourceDefinitionResponseSchema.infer

export const DeclarativeSourceDefinitionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DeclarativeSourceDefinitionResponseSchema).array(),
}).describe('')

export type DeclarativeSourceDefinitionsResponse =
  typeof DeclarativeSourceDefinitionsResponseSchema.infer

export const CreateDefinitionRequestSchema = type({
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string.url',
})

export type CreateDefinitionRequest = typeof CreateDefinitionRequestSchema.infer

export const UpdateDefinitionRequestSchema = type({ name: 'string', dockerImageTag: 'string' })

export type UpdateDefinitionRequest = typeof UpdateDefinitionRequestSchema.infer

export const DefinitionResponseSchema = type({
  id: 'string.uuid',
  name: 'string',
  dockerRepository: 'string',
  dockerImageTag: 'string',
  'documentationUrl?': 'string',
}).describe('Provides details of a single connector definition.')

export type DefinitionResponse = typeof DefinitionResponseSchema.infer

export const DefinitionsResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(DefinitionResponseSchema).array(),
}).describe('')

export type DefinitionsResponse = typeof DefinitionsResponseSchema.infer

export const WorkspacesResponseSchema = type({
  'previous?': 'string',
  'next?': 'string',
  data: type(WorkspaceResponseSchema).array(),
}).describe('')

export type WorkspacesResponse = typeof WorkspacesResponseSchema.infer

export const TagsResponseSchema = type({ data: type(TagResponseSchema).array() }).describe('')

export type TagsResponse = typeof TagsResponseSchema.infer

export const StreamPropertiesSchema = type({
  'streamName?': 'string',
  'syncModes?': type(ConnectionSyncModeEnumSchema).array(),
  'streamnamespace?': 'string',
  'defaultCursorField?': 'string[]',
  'sourceDefinedCursorField?': 'boolean',
  'sourceDefinedPrimaryKey?': 'string[][]',
  'propertyFields?': 'string[][]',
}).describe('The stream properties associated with a connection.')

export type StreamProperties = typeof StreamPropertiesSchema.infer

export const StreamPropertiesResponseSchema = type(StreamPropertiesSchema)
  .array()
  .describe('A list of stream properties.')

export type StreamPropertiesResponse = typeof StreamPropertiesResponseSchema.infer

export const DiagnosticReportRequestBodySchema = type({ organizationId: OrganizationIdSchema })

export type DiagnosticReportRequestBody = typeof DiagnosticReportRequestBodySchema.infer

export const SignalInputSchema = type({ workflowType: 'string', workflowId: 'string' })

export type SignalInput = typeof SignalInputSchema.infer

export const DataplaneGroupCreateRequestBodySchema = type({
  organization_id: 'string.uuid',
  name: 'string',
  enabled: 'boolean',
})

export type DataplaneGroupCreateRequestBody = typeof DataplaneGroupCreateRequestBodySchema.infer

export const DataplaneGroupUpdateRequestBodySchema = type({
  dataplane_group_id: 'string.uuid',
  'name?': 'string',
  'enabled?': 'boolean',
})

export type DataplaneGroupUpdateRequestBody = typeof DataplaneGroupUpdateRequestBodySchema.infer

export const DataplaneGroupDeleteRequestBodySchema = type({ dataplane_group_id: 'string.uuid' })

export type DataplaneGroupDeleteRequestBody = typeof DataplaneGroupDeleteRequestBodySchema.infer

export const DataplaneGroupListRequestBodySchema = type({ organization_id: 'string.uuid' })

export type DataplaneGroupListRequestBody = typeof DataplaneGroupListRequestBodySchema.infer

export const DataplaneReadSchema = type({
  name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_group_id: 'string.uuid',
  enabled: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DataplaneRead = typeof DataplaneReadSchema.infer

export const DataplaneGroupReadSchema = type({
  name: 'string',
  dataplane_group_id: 'string.uuid',
  organization_id: 'string.uuid',
  enabled: 'boolean',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dataplanes: type(DataplaneReadSchema).array(),
})

export type DataplaneGroupRead = typeof DataplaneGroupReadSchema.infer

export const DataplaneGroupListResponseSchema = type({
  'dataplaneGroups?': type(DataplaneGroupReadSchema).array(),
})

export type DataplaneGroupListResponse = typeof DataplaneGroupListResponseSchema.infer

export const DataWorkerAllocationListRequestBodySchema = type({ organization_id: 'string.uuid' })

export type DataWorkerAllocationListRequestBody =
  typeof DataWorkerAllocationListRequestBodySchema.infer

export const DataWorkerAllocationGetRequestBodySchema = type({
  organization_id: 'string.uuid',
  dataplane_group_id: 'string.uuid',
})

export type DataWorkerAllocationGetRequestBody =
  typeof DataWorkerAllocationGetRequestBodySchema.infer

export const DataWorkerReallocateRequestBodySchema = type({
  organization_id: 'string.uuid',
  from_dataplane_group_id: 'string.uuid',
  to_dataplane_group_id: 'string.uuid',
  amount: type('number').describe(
    "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
  ),
})

export type DataWorkerReallocateRequestBody = typeof DataWorkerReallocateRequestBodySchema.infer

export const DataWorkerAddCapacityRequestBodySchema = type({
  organization_id: 'string.uuid',
  'dataplane_group_id?': type('string.uuid').describe(
    'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
  ),
  amount: type('number').describe(
    "Capacity to add to the region, raising the organization's total. Must be positive.",
  ),
})

export type DataWorkerAddCapacityRequestBody = typeof DataWorkerAddCapacityRequestBodySchema.infer

export const DataWorkerRemoveCapacityRequestBodySchema = type({
  organization_id: 'string.uuid',
  dataplane_group_id: type('string.uuid').describe(
    'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
  ),
  amount: type('number').describe(
    "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
  ),
})

export type DataWorkerRemoveCapacityRequestBody =
  typeof DataWorkerRemoveCapacityRequestBodySchema.infer

export const DataWorkerAllocationReadSchema = type({
  dataplane_group_id: 'string.uuid',
  allocated_capacity: type('number').describe(
    'Capacity recorded against this region. Zero when the organization holds no capacity here.',
  ),
})

export type DataWorkerAllocationRead = typeof DataWorkerAllocationReadSchema.infer

export const DataWorkerAllocationListResponseSchema = type({
  organization_id: 'string.uuid',
  total_allocated_capacity: type('number').describe(
    'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
  ),
  allocations: type(DataWorkerAllocationReadSchema).array(),
})

export type DataWorkerAllocationListResponse = typeof DataWorkerAllocationListResponseSchema.infer

export const DataplaneCreateRequestBodySchema = type({
  dataplane_group_id: 'string.uuid',
  name: 'string',
  enabled: 'boolean',
  'instanceScope?': 'boolean',
})

export type DataplaneCreateRequestBody = typeof DataplaneCreateRequestBodySchema.infer

export const DataplaneCreateResponseSchema = type({
  dataplane_id: 'string.uuid',
  region_id: 'string.uuid',
  client_id: 'string',
  client_secret: 'string',
})

export type DataplaneCreateResponse = typeof DataplaneCreateResponseSchema.infer

export const DataplaneUpdateRequestBodySchema = type({
  dataplane_id: 'string.uuid',
  'name?': 'string',
  'enabled?': 'boolean',
})

export type DataplaneUpdateRequestBody = typeof DataplaneUpdateRequestBodySchema.infer

export const DataplaneDeleteRequestBodySchema = type({ dataplane_id: 'string.uuid' })

export type DataplaneDeleteRequestBody = typeof DataplaneDeleteRequestBodySchema.infer

export const DataplaneListRequestBodySchema = type({ dataplane_group_id: 'string.uuid' })

export type DataplaneListRequestBody = typeof DataplaneListRequestBodySchema.infer

export const DataplaneListResponseSchema = type({
  'dataplanes?': type(DataplaneReadSchema).array(),
})

export type DataplaneListResponse = typeof DataplaneListResponseSchema.infer

export const DataplaneTokenRequestBodySchema = type({
  client_id: 'string',
  client_secret: 'string',
})

export type DataplaneTokenRequestBody = typeof DataplaneTokenRequestBodySchema.infer

export const DataplaneSecretStoragesRequestBodySchema = type({ client_id: 'string' })

export type DataplaneSecretStoragesRequestBody =
  typeof DataplaneSecretStoragesRequestBodySchema.infer

export const DataplaneSecretStorageSchema = type({
  secret_storage_id: 'string.uuid',
  scope_type: ScopeTypeSchema,
  scope_id: 'string.uuid',
}).describe('A secret storage, and the workspace or organization it is configured for.')

export type DataplaneSecretStorage = typeof DataplaneSecretStorageSchema.infer

export const DataplaneSecretStoragesResponseSchema = type({
  secret_storages: type(DataplaneSecretStorageSchema).array(),
})

export type DataplaneSecretStoragesResponse = typeof DataplaneSecretStoragesResponseSchema.infer

export const DataplaneDiagnosticStatusSchema = type(
  "'PASSED' | 'FAILED' | 'UNABLE_TO_COMPLETE' | 'NOT_CONFIGURED'",
).describe(
  'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
)

export type DataplaneDiagnosticStatus = typeof DataplaneDiagnosticStatusSchema.infer

export const DataplaneDiagnosticResultSchema = type({
  kind: type('string').describe(
    'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
  ),
  target_id: type('string.uuid').describe(
    'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
  ),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the check finished, in epoch milliseconds.'),
  'error_code?': type('string').describe('Short failure code. Required unless status is PASSED.'),
  'error_message?': type('string').describe(
    'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
  ),
  'observation?': type('unknown').describe(
    'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
  ),
}).describe('One completed check, as reported by the data plane.')

export type DataplaneDiagnosticResult = typeof DataplaneDiagnosticResultSchema.infer

export const DataplaneHeartbeatRequestBodySchema = type({
  client_id: 'string',
  'diagnostics?': type(DataplaneDiagnosticResultSchema)
    .array()
    .describe(
      'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
    ),
})

export type DataplaneHeartbeatRequestBody = typeof DataplaneHeartbeatRequestBodySchema.infer

export const DataplaneHeartbeatResponseSchema = type({
  dataplane_name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_enabled: 'boolean',
  dataplane_group_name: 'string',
  dataplane_group_id: 'string.uuid',
  'organization_id?': 'string.uuid',
})

export type DataplaneHeartbeatResponse = typeof DataplaneHeartbeatResponseSchema.infer

export const HeartbeatRecordSchema = type({
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type HeartbeatRecord = typeof HeartbeatRecordSchema.infer

export const DataplaneVersionSupportSchema = type({
  status: type("'SUPPORTED' | 'SUPPORT_ENDED' | 'UNKNOWN'").describe(
    'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
  ),
  'published_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
    ),
  'supported_until?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
    ),
}).describe(
  'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
)

export type DataplaneVersionSupport = typeof DataplaneVersionSupportSchema.infer

export const DataplaneHealthHistoryBucketSchema = type({
  bucket_start: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Start of the period in epoch milliseconds.'),
  status: type("'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN'").describe(
    'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
  ),
})

export type DataplaneHealthHistoryBucket = typeof DataplaneHealthHistoryBucketSchema.infer

export const DataplaneDiagnosticKindSchema = type(
  "'SECRET_STORAGE' | 'STORAGE_REACHABILITY' | 'WORKLOAD_SCHEDULING' | 'AUTHENTICATION'",
).describe('Which diagnostic check produced the result.')

export type DataplaneDiagnosticKind = typeof DataplaneDiagnosticKindSchema.infer

export const DataplaneDiagnosticReadSchema = type({
  kind: DataplaneDiagnosticKindSchema,
  target_id: 'string.uuid',
  'target_name?': type('string').describe(
    "Name of the target when Airbyte knows it, such as a secret store's name.",
  ),
  status: DataplaneDiagnosticStatusSchema,
  checked_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the check finished, in epoch milliseconds.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When Airbyte last received this result, in epoch milliseconds.'),
  'error_code?': 'string',
  'error_message?': 'string',
  'observation?': type('unknown').describe(
    'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
  ),
}).describe('The saved result of one check.')

export type DataplaneDiagnosticRead = typeof DataplaneDiagnosticReadSchema.infer

export const DataplaneHealthReadSchema = type({
  dataplane_id: 'string.uuid',
  dataplane_name: 'string',
  dataplane_group_id: 'string.uuid',
  organization_id: 'string.uuid',
  status: "'HEALTHY' | 'DEGRADED' | 'UNHEALTHY' | 'UNKNOWN'",
  'last_heartbeat_timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'recent_heartbeats?': type(HeartbeatRecordSchema).array(),
  'control_plane_version?': 'string',
  'dataplane_version?': 'string',
  'dataplane_version_support?': DataplaneVersionSupportSchema,
  'enabled?': type('boolean').describe(
    'True when both the dataplane and its dataplane group are enabled.',
  ),
  'health_history?': type(DataplaneHealthHistoryBucketSchema)
    .array()
    .describe(
      '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
    ),
  'diagnostics?': type(DataplaneDiagnosticReadSchema)
    .array()
    .describe('Saved result of each diagnostic check the data plane has reported.'),
  'unsupported_diagnostic_kinds?': type(DataplaneDiagnosticKindSchema)
    .array()
    .describe(
      "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
    ),
})

export type DataplaneHealthRead = typeof DataplaneHealthReadSchema.infer

export const DataplaneHealthListResponseSchema = type({
  dataplanes: type(DataplaneHealthReadSchema).array(),
})

export type DataplaneHealthListResponse = typeof DataplaneHealthListResponseSchema.infer

export const DataplaneInitRequestBodySchema = type({ client_id: 'string' })

export type DataplaneInitRequestBody = typeof DataplaneInitRequestBodySchema.infer

export const DataplaneInitResponseSchema = type({
  dataplane_name: 'string',
  dataplane_id: 'string.uuid',
  dataplane_enabled: 'boolean',
  dataplane_group_name: 'string',
  dataplane_group_id: 'string.uuid',
  'organization_id?': 'string.uuid',
})

export type DataplaneInitResponse = typeof DataplaneInitResponseSchema.infer

export const RegionCreateRequestSchema = type({
  name: 'string',
  organizationId: 'string.uuid',
  'enabled?': 'boolean',
})

export type RegionCreateRequest = typeof RegionCreateRequestSchema.infer

export const RegionPatchRequestSchema = type({ 'name?': 'string', 'enabled?': 'boolean' })

export type RegionPatchRequest = typeof RegionPatchRequestSchema.infer

export const RegionResponseSchema = type({
  regionId: 'string.uuid',
  name: 'string',
  organizationId: 'string.uuid',
  enabled: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
})

export type RegionResponse = typeof RegionResponseSchema.infer

export const RegionsResponseSchema = type({ data: type(RegionResponseSchema).array() })

export type RegionsResponse = typeof RegionsResponseSchema.infer

export const DataplaneCreateRequestSchema = type({
  regionId: 'string.uuid',
  name: 'string',
  'enabled?': 'boolean',
})

export type DataplaneCreateRequest = typeof DataplaneCreateRequestSchema.infer

export const DataplaneCreateResponseBodySchema = type({
  dataplaneId: 'string.uuid',
  regionId: 'string.uuid',
  clientId: 'string',
  clientSecret: 'string',
})

export type DataplaneCreateResponseBody = typeof DataplaneCreateResponseBodySchema.infer

export const DataplanePatchRequestSchema = type({ 'name?': 'string', 'enabled?': 'boolean' })

export type DataplanePatchRequest = typeof DataplanePatchRequestSchema.infer

export const DataplaneResponseSchema = type({
  dataplaneId: 'string.uuid',
  name: 'string',
  regionId: 'string.uuid',
  enabled: 'boolean',
  createdAt: 'string',
  updatedAt: 'string',
})

export type DataplaneResponse = typeof DataplaneResponseSchema.infer

export const DataplanesResponseSchema = type({ data: type(DataplaneResponseSchema).array() })

export type DataplanesResponse = typeof DataplanesResponseSchema.infer

export const EmbeddedWidgetRequestSchema = type({
  allowedOrigin: 'string',
  externalUserId: 'string',
  organizationId: 'string.uuid',
})

export type EmbeddedWidgetRequest = typeof EmbeddedWidgetRequestSchema.infer

export const EmbeddedWidgetResponseSchema = type({ token: 'string' })

export type EmbeddedWidgetResponse = typeof EmbeddedWidgetResponseSchema.infer

export const EmbeddedScopedTokenRequestSchema = type({ workspaceId: 'string.uuid' })

export type EmbeddedScopedTokenRequest = typeof EmbeddedScopedTokenRequestSchema.infer

export const EmbeddedScopedTokenResponseSchema = type({ token: 'string' })

export type EmbeddedScopedTokenResponse = typeof EmbeddedScopedTokenResponseSchema.infer

export const ServiceAccountTokenRequestBodySchema = type({
  service_account_id: 'string.uuid',
  secret: 'string',
})

export type ServiceAccountTokenRequestBody = typeof ServiceAccountTokenRequestBodySchema.infer

export const EmbeddedOrganizationListItemSchema = type({
  organizationId: 'string.uuid',
  organizationName: 'string',
  permission: PermissionTypeSchema,
})

export type EmbeddedOrganizationListItem = typeof EmbeddedOrganizationListItemSchema.infer

export const EmbeddedOrganizationsListSchema = type({
  organizations: type(EmbeddedOrganizationListItemSchema).array(),
})

export type EmbeddedOrganizationsList = typeof EmbeddedOrganizationsListSchema.infer

export const GetSSOConfigRequestBodySchema = type({ organizationId: 'string.uuid' })

export type GetSSOConfigRequestBody = typeof GetSSOConfigRequestBodySchema.infer

export const SSOConfigStatusSchema = type("'draft' | 'active'")

export type SSOConfigStatus = typeof SSOConfigStatusSchema.infer

export const SSOConfigReadSchema = type({
  'organizationId?': 'string.uuid',
  'companyIdentifier?': 'string',
  'clientId?': 'string',
  'clientSecret?': 'string',
  'emailDomains?': 'string[]',
  'status?': SSOConfigStatusSchema,
  'defaultRole?': SSOConfigDefaultRoleSchema,
})

export type SSOConfigRead = typeof SSOConfigReadSchema.infer

export const CreateSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  companyIdentifier: type('string').describe('Used to name the keycloak realm'),
  clientId: 'string',
  clientSecret: 'string',
  discoveryUrl: 'string.url',
  'emailDomain?': 'string',
  status: SSOConfigStatusSchema,
  'defaultRole?': SSOConfigDefaultRoleSchema,
})

export type CreateSSOConfigRequestBody = typeof CreateSSOConfigRequestBodySchema.infer

export const DeleteSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  companyIdentifier: type('string').describe('Matches the keycloak realm to be removed'),
})

export type DeleteSSOConfigRequestBody = typeof DeleteSSOConfigRequestBodySchema.infer

export const UpdateSSOCredentialsRequestBodySchema = type({
  organizationId: 'string.uuid',
  clientId: 'string',
  clientSecret: 'string',
})

export type UpdateSSOCredentialsRequestBody = typeof UpdateSSOCredentialsRequestBodySchema.infer

export const ValidateSSOTokenRequestBodySchema = type({
  organizationId: 'string.uuid',
  accessToken: 'string',
})

export type ValidateSSOTokenRequestBody = typeof ValidateSSOTokenRequestBodySchema.infer

export const ActivateSSOConfigRequestBodySchema = type({
  organizationId: 'string.uuid',
  'emailDomain?': 'string',
})

export type ActivateSSOConfigRequestBody = typeof ActivateSSOConfigRequestBodySchema.infer

export const ScimIdpProviderSchema = type("'okta' | 'microsoft_entra_id'")

export type ScimIdpProvider = typeof ScimIdpProviderSchema.infer

export const ScimConfigStatusSchema = type("'not_configured' | 'enabled' | 'disabled'")

export type ScimConfigStatus = typeof ScimConfigStatusSchema.infer

export const EnableScimRequestBodySchema = type({
  organizationId: 'string.uuid',
  idpProvider: ScimIdpProviderSchema,
})

export type EnableScimRequestBody = typeof EnableScimRequestBodySchema.infer

export const ScimConfigResponseSchema = type({
  status: ScimConfigStatusSchema,
  'idpProvider?': ScimIdpProviderSchema,
  scimBaseUrl: type('string').describe(
    'Absolute Airbyte SCIM endpoint configured in the identity provider.',
  ),
  available: type('boolean').describe(
    'Whether SCIM is available to this organization (entitlements and rollout gating).',
  ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'token?': type('string').describe(
    'One-time bearer token returned only after initial enable or rotation.',
  ),
})

export type ScimConfigResponse = typeof ScimConfigResponseSchema.infer

export const AirbyteVersionHeaderParamsSchema = type('string')
export const DiagnosticsDataplaneIdHeaderParamsSchema = type('string')

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const CloudExecutionProblemResponseResponse = {
  description: 'Cloud request failed. Error details are sanitized.',
  content: { 'application/json': { schema: SourceExecuteProblemSchema } },
}
export const NotFoundResponseResponse = {
  description: 'Object with given id was not found.',
  content: { 'application/json': { schema: NotFoundKnownExceptionInfoSchema } },
}
export const InvalidInputResponseResponse = {
  description: 'Input failed validation',
  content: { 'application/json': { schema: InvalidInputExceptionInfoSchema } },
}
export const ForbiddenResponseResponse = {
  description: 'Operation forbidden',
  content: { 'application/json': { schema: KnownExceptionInfoSchema } },
}
export const ExceptionResponseResponse = {
  description: 'Exception occurred; see message for details.',
  content: { 'application/json': { schema: KnownExceptionInfoSchema } },
}
export const InitiateOauthResponseResponse = {
  content: { 'application/json': {} },
  description:
    "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  'x-sdk-component': true,
}

export const postV1SourcesSourceIdSearchHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionSearchRequestSchema['~standard'] },
  response: { '~standard': FusionSearchResponseSchema['~standard'] },
})

export const postV1DestinationsDestinationIdSearchHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionSearchRequestSchema['~standard'] },
  response: { '~standard': FusionSearchResponseSchema['~standard'] },
})

export const getV1SourcesSourceIdSearchStatusHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionSearchStatusResponseSchema['~standard'] },
})

export const getV1DestinationsDestinationIdSearchStatusHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionSearchStatusResponseSchema['~standard'] },
})

export const getV1SourcesSourceIdEnablementHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionSourceEnablementReadSchema['~standard'] },
})

export const putV1SourcesSourceIdEnablementHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionSourceEnablementUpdateSchema['~standard'] },
  response: { '~standard': FusionSourceEnablementReadSchema['~standard'] },
})

export const postV1SourcesSourceIdEnablementHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionSourceEnablementCreateSchema['~standard'] },
  response: { '~standard': FusionSourceEnablementReadSchema['~standard'] },
})

export const deleteV1SourcesSourceIdEnablementHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionSourceEnablementReadSchema['~standard'] },
})

export const getV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionDestinationEnablementReadSchema['~standard'] },
})

export const putV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionDestinationEnablementUpdateSchema['~standard'] },
  response: { '~standard': FusionDestinationEnablementReadSchema['~standard'] },
})

export const postV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionDestinationEnablementCreateSchema['~standard'] },
  response: { '~standard': FusionDestinationEnablementReadSchema['~standard'] },
})

export const deleteV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionDestinationEnablementReadSchema['~standard'] },
})

export const getV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionConnectionEnablementReadSchema['~standard'] },
})

export const putV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionConnectionEnablementUpdateSchema['~standard'] },
  response: { '~standard': FusionConnectionEnablementReadSchema['~standard'] },
})

export const postV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionConnectionEnablementCreateSchema['~standard'] },
  response: { '~standard': FusionConnectionEnablementReadSchema['~standard'] },
})

export const deleteV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionConnectionEnablementReadSchema['~standard'] },
})

export const postV1ConnectionsResolveEnablementForSyncHandler = defineHandler({
  json: { '~standard': FusionEnablementResolveRequestSchema['~standard'] },
  response: { '~standard': FusionEnablementResolveResponseSchema['~standard'] },
})

export const postV1ConnectionsConnectionIdBackfillHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  json: { '~standard': FusionConnectionBackfillRequestSchema['~standard'] },
  response: { '~standard': FusionConnectionBackfillResponseSchema['~standard'] },
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: { '~standard': WorkspaceCreateSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesCreateIfNotExistHandler = defineHandler({
  json: { '~standard': WorkspaceCreateWithIdSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesDeleteHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
})

export const postV1WorkspacesListPaginatedHandler = defineHandler({
  json: { '~standard': ListResourcesForWorkspacesRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadListSchema['~standard'] },
})

export const postV1WorkspacesListByOrganizationIdHandler = defineHandler({
  json: { '~standard': ListWorkspacesInOrganizationRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadListSchema['~standard'] },
})

export const postV1WorkspacesListByUserIdHandler = defineHandler({
  json: { '~standard': ListWorkspacesByUserRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadListSchema['~standard'] },
})

export const postV1WorkspacesGetAvailableDbtJobsHandler = defineHandler({
  json: { '~standard': WorkspaceGetDbtJobsRequestSchema['~standard'] },
  response: { '~standard': WorkspaceGetDbtJobsResponseSchema['~standard'] },
})

export const postV1WorkspacesGetHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: { '~standard': SlugRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetByConnectionIdWithTombstoneHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetOrganizationInfoHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationInfoReadSchema['~standard'] },
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: { '~standard': WorkspaceUpdateSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: { '~standard': WorkspaceUpdateNameSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesUpdateOrganizationHandler = defineHandler({
  json: { '~standard': WorkspaceUpdateOrganizationSchema['~standard'] },
  response: { '~standard': WorkspaceReadSchema['~standard'] },
})

export const postV1WorkspacesGetUsageHandler = defineHandler({
  json: { '~standard': WorkspaceUsageRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceUsageReadSchema['~standard'] },
})

export const postV1WorkspacesGetDataWorkerAvailabilityHandler = defineHandler({
  json: { '~standard': WorkspaceDataWorkerAvailabilityRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceDataWorkerAvailabilityReadSchema['~standard'] },
})

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: { '~standard': WorkspaceGiveFeedbackSchema['~standard'] },
})

export const postV1NotificationsTryHandler = defineHandler({
  json: { '~standard': NotificationSchema['~standard'] },
  response: { '~standard': NotificationReadSchema['~standard'] },
})

export const postV1NotificationsTryWebhookHandler = defineHandler({
  json: { '~standard': NotificationWebhookConfigValidationRequestBodySchema['~standard'] },
  response: { '~standard': NotificationReadSchema['~standard'] },
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: { '~standard': SourceDefinitionUpdateSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdRequestBodySchema['~standard'] },
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': PrivateSourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdActorDefinitionRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListEnterpriseSourceStubsHandler = defineHandler({
  response: { '~standard': EnterpriseConnectorStubsReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': EnterpriseConnectorStubsReadListSchema['~standard'] },
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: { '~standard': CustomSourceDefinitionCreateSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsGetForScopeHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
  response: { '~standard': SourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
  response: { '~standard': PrivateSourceDefinitionReadSchema['~standard'] },
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
})

export const postV1ActorDefinitionVersionsGetForSourceHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': ActorDefinitionVersionReadSchema['~standard'] },
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: { '~standard': SourceDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': SourceDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1SourceDefinitionSpecificationsGetForSourceHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1ActorDefinitionVersionsResolveHandler = defineHandler({
  json: { '~standard': ResolveActorDefinitionVersionRequestBodySchema['~standard'] },
  response: { '~standard': ResolveActorDefinitionVersionResponseSchema['~standard'] },
})

export const postV1ActorDefinitionVersionsGetDefaultHandler = defineHandler({
  json: { '~standard': GetActorDefinitionVersionDefaultRequestBodySchema['~standard'] },
  response: { '~standard': ActorDefinitionVersionReadSchema['~standard'] },
})

export const postV1ActorDefinitionsCreateHandler = defineHandler({
  json: {
    '~standard': type({
      'workspaceId?': WorkspaceIdSchema,
      'scopeId?': ScopeIdSchema,
      'scopeType?': ScopeTypeSchema,
      actorType: ActorTypeSchema,
      actorDefinition: ActorDefinitionSpecSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      requestId: type('string').describe(
        'Unique identifier for the async actor definition creation request',
      ),
    })['~standard'],
  },
})

export const postV1ActorDefinitionsUpdateHandler = defineHandler({
  json: {
    '~standard': type({
      actorDefinitionId: type('string.uuid').describe('The ID of the actor definition to update'),
      actorType: ActorTypeSchema,
      'name?': type('string').describe('Optional name update (mainly for custom connectors)'),
      dockerImageTag: type('string').describe('The new docker image tag to update to'),
      'resourceRequirements?': ScopedResourceRequirementsSchema,
      workspaceId: WorkspaceIdSchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      requestId: type('string').describe(
        'Unique identifier for the async actor definition update request',
      ),
    })['~standard'],
  },
})

export const postV1ActorDefinitionsFinishHandler = defineHandler({
  json: { '~standard': ActorDefinitionFinishRequestSchema['~standard'] },
  response: {
    '~standard': type({
      'actorDefinitionId?': type('string.uuid').describe(
        'The ID of the actor definition (returned for create operations, null for updates)',
      ),
      'failureReason?': FailureReasonSchema,
    })['~standard'],
  },
})

export const postV1ActorDefinitionsResultHandler = defineHandler({
  json: {
    '~standard': type({
      requestId: type('string').describe(
        'The request ID returned from the create or update operation',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      status: type("'pending' | 'running' | 'succeeded' | 'failed'").describe(
        'The status of the operation',
      ),
      'actorDefinitionId?': type('string.uuid').describe(
        'The ID of the actor definition (only present when status is succeeded and operation was create)',
      ),
      'failureReason?': FailureReasonSchema,
    })['~standard'],
  },
})

export const postV1DeclarativeSourceDefinitionsCreateManifestHandler = defineHandler({
  json: { '~standard': DeclarativeSourceDefinitionCreateManifestRequestBodySchema['~standard'] },
})

export const postV1DeclarativeSourceDefinitionsUpdateActiveManifestHandler = defineHandler({
  json: { '~standard': UpdateActiveManifestRequestBodySchema['~standard'] },
})

export const postV1DeclarativeSourceDefinitionsListManifestsHandler = defineHandler({
  json: { '~standard': ListDeclarativeManifestsRequestBodySchema['~standard'] },
  response: { '~standard': DeclarativeManifestsReadListSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsCreateHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectIdWithWorkspaceIdSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsPublishHandler = defineHandler({
  json: { '~standard': ConnectorBuilderPublishRequestBodySchema['~standard'] },
  response: { '~standard': SourceDefinitionIdBodySchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsGetBaseImageHandler = defineHandler({
  json: { '~standard': DeclarativeManifestRequestBodySchema['~standard'] },
  response: { '~standard': DeclarativeManifestBaseImageReadSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsUpdateHandler = defineHandler({
  json: { '~standard': ExistingConnectorBuilderProjectWithWorkspaceIdSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsDeleteHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectIdWithWorkspaceIdSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsListHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectReadListSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsGetWithManifestHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectReadSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsGetForDefinitionIdHandler = defineHandler({
  json: { '~standard': BuilderProjectForDefinitionRequestBodySchema['~standard'] },
  response: { '~standard': BuilderProjectForDefinitionResponseSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsUpdateTestingValuesHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectTestingValuesUpdateSchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectTestingValuesSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsReadStreamHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectStreamReadRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectStreamReadSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsFullResolveHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectFullResolveRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderResolvedManifestSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsResolveHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectResolveRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderResolvedManifestSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsCapabilitiesHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderCapabilitiesSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsForkHandler = defineHandler({
  json: { '~standard': ConnectorBuilderProjectForkRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorBuilderProjectIdWithWorkspaceIdSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsContributeCheckHandler = defineHandler({
  json: { '~standard': CheckContributionRequestBodySchema['~standard'] },
  response: { '~standard': CheckContributionReadSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsContributeGenerateHandler = defineHandler({
  json: { '~standard': GenerateContributionRequestBodySchema['~standard'] },
  response: { '~standard': GenerateContributionResponseSchema['~standard'] },
})

export const postV1ConnectorBuilderAssistProcessHandler = defineHandler({
  json: { '~standard': AssistV1ProcessRequestBodySchema['~standard'] },
  response: { '~standard': AssistV1ProcessSchema['~standard'] },
})

export const postV1ConnectorBuilderAssistWarmHandler = defineHandler({
  json: { '~standard': AssistV1ProcessRequestBodySchema['~standard'] },
  response: { '~standard': AssistV1ProcessSchema['~standard'] },
})

export const postV1ConnectorDocumentationGetHandler = defineHandler({
  json: { '~standard': ConnectorDocumentationRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorDocumentationReadSchema['~standard'] },
})

export const postV1SourcesCreateHandler = defineHandler({
  json: { '~standard': SourceCreateSchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: { '~standard': SourceUpdateSchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesPartialUpdateHandler = defineHandler({
  json: { '~standard': PartialSourceUpdateSchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesUpgradeVersionHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
})

export const postV1SourcesListHandler = defineHandler({
  json: { '~standard': ActorListCursorPaginatedRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadListSchema['~standard'] },
})

export const postV1SourcesListPaginatedHandler = defineHandler({
  json: { '~standard': ListResourcesForWorkspacesRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadListSchema['~standard'] },
})

export const postV1SourcesGetHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadSchema['~standard'] },
})

export const postV1SourcesGetWithMetadataHandler = defineHandler({
  json: { '~standard': SourceIdWithSecretCoordinatesRequestBodySchema['~standard'] },
  response: { '~standard': SourceReadWithMetadataSchema['~standard'] },
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': ActorCatalogWithUpdatedAtSchema['~standard'] },
})

export const postV1SourcesSearchHandler = defineHandler({
  json: { '~standard': SourceSearchSchema['~standard'] },
  response: { '~standard': SourceReadListSchema['~standard'] },
})

export const postV1SourcesDeleteHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
})

export const getV1WorkspacesWorkspaceIdSkillsDocsHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  query: { '~standard': type({ id: 'string', 'section?': 'string' })['~standard'] },
  response: { '~standard': SkillDocsResponseSchema['~standard'] },
})

export const postV1DestinationsDestinationIdExecuteHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': DestinationExecuteRequestSchema['~standard'] },
  response: { '~standard': DestinationExecuteResponseSchema['~standard'] },
})

export const postV1SourcesSourceIdExecuteHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': SourceExecuteRequestSchema['~standard'] },
  response: { '~standard': SourceExecuteResponseSchema['~standard'] },
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: { '~standard': SourceIdRequestBodySchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: { '~standard': SourceUpdateSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: { '~standard': SourceDiscoverSchemaRequestBodySchema['~standard'] },
  response: { '~standard': SourceDiscoverSchemaReadSchema['~standard'] },
})

export const postV1SourcesApplySchemaChangesHandler = defineHandler({
  json: { '~standard': SourceAutoPropagateChangeSchema['~standard'] },
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: { '~standard': SourceDiscoverSchemaWriteRequestBodySchema['~standard'] },
  response: { '~standard': DiscoverCatalogResultSchema['~standard'] },
})

export const postV1DestinationsWriteDiscoverCatalogResultHandler = defineHandler({
  json: { '~standard': DestinationDiscoverSchemaWriteRequestBodySchema['~standard'] },
  response: { '~standard': DiscoverCatalogResultSchema['~standard'] },
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: { '~standard': DestinationDefinitionUpdateSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdRequestBodySchema['~standard'] },
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': PrivateDestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdActorDefinitionRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': EnterpriseConnectorStubsReadListSchema['~standard'] },
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: { '~standard': CustomDestinationDefinitionCreateSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsGetForScopeHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
  response: { '~standard': DestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
  response: { '~standard': PrivateDestinationDefinitionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: { '~standard': ActorDefinitionIdWithScopeSchema['~standard'] },
})

export const postV1ActorDefinitionVersionsGetForDestinationHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': ActorDefinitionVersionReadSchema['~standard'] },
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: { '~standard': DestinationDefinitionIdWithWorkspaceIdSchema['~standard'] },
  response: { '~standard': DestinationDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1DestinationDefinitionSpecificationsGetForDestinationHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDefinitionSpecificationReadSchema['~standard'] },
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: { '~standard': DestinationCreateSchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: { '~standard': DestinationUpdateSchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsPartialUpdateHandler = defineHandler({
  json: { '~standard': PartialDestinationUpdateSchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsUpgradeVersionHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
})

export const postV1DestinationsListHandler = defineHandler({
  json: { '~standard': ActorListCursorPaginatedRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadListSchema['~standard'] },
})

export const postV1DestinationsListPaginatedHandler = defineHandler({
  json: { '~standard': ListResourcesForWorkspacesRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadListSchema['~standard'] },
})

export const postV1DestinationsGetHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationReadSchema['~standard'] },
})

export const postV1DestinationsDiscoverSchemaHandler = defineHandler({
  json: { '~standard': DestinationDiscoverSchemaRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDiscoverReadSchema['~standard'] },
})

export const postV1DestinationsGetCatalogForConnectionHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': DestinationDiscoverReadSchema['~standard'] },
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: { '~standard': DestinationSearchSchema['~standard'] },
  response: { '~standard': DestinationReadListSchema['~standard'] },
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: { '~standard': DestinationUpdateSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: { '~standard': DestinationIdRequestBodySchema['~standard'] },
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: { '~standard': ConnectionCreateSchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: { '~standard': ConnectionUpdateSchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsUpdateWithReasonHandler = defineHandler({
  json: { '~standard': ConnectionUpdateWithReasonSchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsListHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsListPaginatedHandler = defineHandler({
  json: { '~standard': ListConnectionsForWorkspacesRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsStatusHandler = defineHandler({
  json: { '~standard': ConnectionStatusesRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStatusesReadSchema['~standard'] },
})

export const postV1ConnectionsSyncProgressHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionSyncProgressReadSchema['~standard'] },
})

export const postV1ConnectionsHistoryUptimeHandler = defineHandler({
  json: { '~standard': ConnectionUptimeHistoryRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionUptimeHistoryReadSchema['~standard'] },
})

export const postV1ConnectionsHistoryDataHandler = defineHandler({
  json: { '~standard': ConnectionDataHistoryRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionUptimeHistoryReadSchema['~standard'] },
})

export const postV1ConnectionsStreamHistoryHandler = defineHandler({
  json: { '~standard': ConnectionStreamHistoryRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStreamHistoryReadSchema['~standard'] },
})

export const postV1ConnectionsEventsGetHandler = defineHandler({
  json: { '~standard': ConnectionEventIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionEventWithDetailsSchema['~standard'] },
})

export const postV1ConnectionsEventsListHandler = defineHandler({
  json: { '~standard': ConnectionEventsRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionEventListSchema['~standard'] },
})

export const postV1ConnectionsEventsListMinimalHandler = defineHandler({
  json: { '~standard': ConnectionEventsListMinimalRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionEventListMinimalSchema['~standard'] },
})

export const postV1ConnectionsEventsBackfillHandler = defineHandler({
  json: { '~standard': ConnectionEventsBackfillRequestBodySchema['~standard'] },
})

export const postV1ConnectionsEventsListForJobHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionEventListSchema['~standard'] },
})

export const postV1ConnectionsLastJobPerStreamHandler = defineHandler({
  json: { '~standard': ConnectionLastJobPerStreamRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionLastJobPerStreamReadSchema['~standard'] },
})

export const postV1ConnectionsGetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsGetForJobHandler = defineHandler({
  json: { '~standard': ConnectionAndJobIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadSchema['~standard'] },
})

export const postV1ConnectionsListByActorDefinitionHandler = defineHandler({
  json: { '~standard': ActorDefinitionRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsApplySchemaChangesHandler = defineHandler({
  json: { '~standard': ConnectionAutoPropagateSchemaChangeSchema['~standard'] },
  response: { '~standard': ConnectionAutoPropagateResultSchema['~standard'] },
})

export const postV1ConnectionsPostprocessDiscoveredCatalogHandler = defineHandler({
  json: { '~standard': PostprocessDiscoveredCatalogRequestBodySchema['~standard'] },
  response: { '~standard': PostprocessDiscoveredCatalogResultSchema['~standard'] },
})

export const postV1ConnectionsGetContextHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionContextReadSchema['~standard'] },
})

export const postV1StateGetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStateSchema['~standard'] },
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: { '~standard': ConnectionStateCreateOrUpdateSchema['~standard'] },
  response: { '~standard': ConnectionStateSchema['~standard'] },
})

export const postV1StateCreateOrUpdateSafeHandler = defineHandler({
  json: { '~standard': ConnectionStateCreateOrUpdateSchema['~standard'] },
  response: { '~standard': ConnectionStateSchema['~standard'] },
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: { '~standard': ConnectionSearchSchema['~standard'] },
  response: { '~standard': ConnectionReadListSchema['~standard'] },
})

export const postV1ConnectionsDeleteHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
})

export const postV1ConnectionsSyncHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsClearHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsAutoDisableHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1ConnectionsClearStreamHandler = defineHandler({
  json: { '~standard': ConnectionStreamRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsResetStreamHandler = defineHandler({
  json: { '~standard': ConnectionStreamRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1ConnectionsRefreshHandler = defineHandler({
  json: { '~standard': ConnectionStreamRefreshRequestBodySchema['~standard'] },
  response: { '~standard': JobReadResponseSchema['~standard'] },
})

export const postV1OperationsCheckHandler = defineHandler({
  json: { '~standard': OperatorConfigurationSchema['~standard'] },
  response: { '~standard': CheckOperationReadSchema['~standard'] },
})

export const postV1OperationsCreateHandler = defineHandler({
  json: { '~standard': OperationCreateSchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: { '~standard': OperationUpdateSchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1OperationsListHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': OperationReadListSchema['~standard'] },
})

export const postV1OperationsGetHandler = defineHandler({
  json: { '~standard': OperationIdRequestBodySchema['~standard'] },
  response: { '~standard': OperationReadSchema['~standard'] },
})

export const postV1OperationsDeleteHandler = defineHandler({
  json: { '~standard': OperationIdRequestBodySchema['~standard'] },
})

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: { '~standard': SourceCoreConfigSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: { '~standard': SourceCoreConfigSchema['~standard'] },
  response: { '~standard': SourceDiscoverSchemaReadSchema['~standard'] },
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: { '~standard': DestinationCoreConfigSchema['~standard'] },
  response: { '~standard': CheckConnectionReadSchema['~standard'] },
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: { '~standard': SetInstancewideSourceOauthParamsRequestBodySchema['~standard'] },
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: { '~standard': SourceOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1SourceOauthsGetEmbeddedConsentUrlHandler = defineHandler({
  json: { '~standard': EmbeddedSourceOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsGetOauthConsentUrlHandler = defineHandler({
  json: { '~standard': BuilderProjectOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: { '~standard': CompleteSourceOauthRequestSchema['~standard'] },
  response: { '~standard': CompleteOAuthResponseSchema['~standard'] },
})

export const postV1ConnectorBuilderProjectsCompleteOauthHandler = defineHandler({
  json: { '~standard': CompleteConnectorBuilderProjectOauthRequestSchema['~standard'] },
  response: { '~standard': CompleteOAuthResponseSchema['~standard'] },
})

export const postV1SourceOauthsRevokeHandler = defineHandler({
  json: { '~standard': RevokeSourceOauthTokensRequestSchema['~standard'] },
})

export const postV1SourceOauthsGetScopesHandler = defineHandler({
  json: { '~standard': SourceOAuthScopesRequestSchema['~standard'] },
  response: { '~standard': SourceOAuthScopesReadSchema['~standard'] },
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: { '~standard': DestinationOauthConsentRequestSchema['~standard'] },
  response: { '~standard': OAuthConsentReadSchema['~standard'] },
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: { '~standard': CompleteDestinationOAuthRequestSchema['~standard'] },
  response: { '~standard': CompleteOAuthResponseSchema['~standard'] },
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: { '~standard': SetInstancewideDestinationOauthParamsRequestBodySchema['~standard'] },
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: { '~standard': WebBackendCheckUpdatesReadSchema['~standard'] },
})

export const postV1WebBackendMappersValidateHandler = defineHandler({
  json: { '~standard': WebBackendValidateMappersRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendValidateMappersResponseSchema['~standard'] },
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: { '~standard': WebBackendConnectionListRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadListSchema['~standard'] },
})

export const postV1WebBackendConnectionsStatusCountsHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendConnectionStatusCountsSchema['~standard'] },
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: { '~standard': WebBackendConnectionRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: { '~standard': WebBackendConnectionCreateSchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: { '~standard': WebBackendConnectionUpdateSchema['~standard'] },
  response: { '~standard': WebBackendConnectionReadSchema['~standard'] },
})

export const postV1WebBackendDescribeCronExpressionHandler = defineHandler({
  json: { '~standard': WebBackendDescribeCronExpressionRequestBodySchema['~standard'] },
  response: { '~standard': WebBackendCronExpressionDescriptionSchema['~standard'] },
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectionStateTypeSchema['~standard'] },
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: { '~standard': WebBackendWorkspaceStateSchema['~standard'] },
  response: { '~standard': WebBackendWorkspaceStateResultSchema['~standard'] },
})

export const getV1WebBackendConfigHandler = defineHandler({
  response: { '~standard': WebappConfigResponseSchema['~standard'] },
})

export const postV1JobsCreateHandler = defineHandler({
  json: { '~standard': JobCreateSchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsJobSuccessWithAttemptNumberHandler = defineHandler({
  json: {
    '~standard': type({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      connectionId: ConnectionIdSchema,
      'standardSyncOutput?': type({}).describe(
        'Absent when the attempt produced no output; the attempt still succeeds.',
      ),
    })['~standard'],
  },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsListHandler = defineHandler({
  json: { '~standard': JobListRequestBodySchema['~standard'] },
  response: { '~standard': JobReadListSchema['~standard'] },
})

export const postV1JobsListForWorkspacesHandler = defineHandler({
  json: { '~standard': JobListForWorkspacesRequestBodySchema['~standard'] },
  response: { '~standard': JobReadListSchema['~standard'] },
})

export const postV1JobsGetHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobOptionalReadSchema['~standard'] },
})

export const postV1JobsGetLastReplicationJobWithCancelHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': JobOptionalReadSchema['~standard'] },
})

export const postV1JobsGetWithoutLogsHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsGetLightHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoLightReadSchema['~standard'] },
})

export const postV1JobsCancelHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobInfoReadSchema['~standard'] },
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobDebugInfoReadSchema['~standard'] },
})

export const postV1JobsGetInputHandler = defineHandler({
  json: { '~standard': SyncInputSchema['~standard'] },
  response: { '~standard': SyncJobInputReadSchema['~standard'] },
})

export const postV1JobsFailNonTerminalHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
})

export const postV1JobsReportJobStartHandler = defineHandler({
  json: {
    '~standard': type({ jobId: JobIdSchema, connectionId: ConnectionIdSchema })['~standard'],
  },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsSetJobQueuedHandler = defineHandler({
  json: { '~standard': type({ jobId: JobIdSchema })['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsCancelQueuedJobHandler = defineHandler({
  json: { '~standard': type({ jobId: JobIdSchema })['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsCheckDataWorkerCapacityHandler = defineHandler({
  json: {
    '~standard': type({
      jobId: JobIdSchema,
      connectionId: ConnectionIdSchema,
      organizationId: OrganizationIdSchema,
    })['~standard'],
  },
  response: { '~standard': CheckDataWorkerCapacityReadSchema['~standard'] },
})

export const postV1JobsGetWebhookConfigHandler = defineHandler({
  json: {
    '~standard': type({
      jobId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type({ value: 'string' })['~standard'] },
})

export const postV1JobsJobFailureHandler = defineHandler({
  json: {
    '~standard': type({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      connectionId: ConnectionIdSchema,
      reason: type('string').describe('Reason of the failure'),
    })['~standard'],
  },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsDeleteStreamResetRecordsHandler = defineHandler({
  json: {
    '~standard': type({ connectionId: ConnectionIdSchema, jobId: JobIdSchema })['~standard'],
  },
})

export const postV1JobsExplainHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': JobExplainReadSchema['~standard'] },
})

export const postV1JobsEvaluateOutlierHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1JobsFinalizeHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1UsersGetHandler = defineHandler({
  json: { '~standard': UserIdRequestBodySchema['~standard'] },
  response: { '~standard': UserReadSchema['~standard'] },
})

export const postV1UsersGetByAuthIdHandler = defineHandler({
  json: { '~standard': UserAuthIdRequestBodySchema['~standard'] },
  response: { '~standard': UserReadSchema['~standard'] },
})

export const postV1UsersGetByEmailHandler = defineHandler({
  json: { '~standard': UserEmailRequestBodySchema['~standard'] },
  response: { '~standard': UserReadSchema['~standard'] },
})

export const postV1UsersGetOrCreateByAuthIdHandler = defineHandler({
  json: { '~standard': UserAuthIdRequestBodySchema['~standard'] },
  response: { '~standard': UserGetOrCreateByAuthIdResponseSchema['~standard'] },
})

export const postV1UsersUpdateHandler = defineHandler({
  json: { '~standard': UserUpdateSchema['~standard'] },
  response: { '~standard': UserReadSchema['~standard'] },
})

export const postV1UsersDeleteHandler = defineHandler({
  json: { '~standard': UserIdRequestBodySchema['~standard'] },
})

export const postV1UsersListAccessInfoByWorkspaceIdHandler = defineHandler({
  json: { '~standard': WorkspaceIdRequestBodySchema['~standard'] },
  response: { '~standard': WorkspaceUserAccessInfoReadListSchema['~standard'] },
})

export const postV1UsersListByOrganizationIdHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationUserReadListSchema['~standard'] },
})

export const postV1UsersListInstanceAdminHandler = defineHandler({
  response: { '~standard': UserWithPermissionInfoReadListSchema['~standard'] },
})

export const postV1PermissionsCreateHandler = defineHandler({
  json: { '~standard': PermissionCreateSchema['~standard'] },
  response: { '~standard': PermissionReadSchema['~standard'] },
})

export const postV1PermissionsGetHandler = defineHandler({
  json: { '~standard': PermissionIdRequestBodySchema['~standard'] },
  response: { '~standard': PermissionReadSchema['~standard'] },
})

export const postV1PermissionsCheckHandler = defineHandler({
  json: { '~standard': PermissionCheckRequestSchema['~standard'] },
  response: { '~standard': PermissionCheckReadSchema['~standard'] },
})

export const postV1PermissionsCheckMultipleWorkspacesHandler = defineHandler({
  json: { '~standard': PermissionsCheckMultipleWorkspacesRequestSchema['~standard'] },
  response: { '~standard': PermissionCheckReadSchema['~standard'] },
})

export const postV1PermissionsUpdateHandler = defineHandler({
  json: { '~standard': PermissionUpdateSchema['~standard'] },
})

export const postV1SecretsPersistenceConfigGetHandler = defineHandler({
  json: { '~standard': SecretPersistenceConfigGetRequestBodySchema['~standard'] },
  response: { '~standard': SecretPersistenceConfigSchema['~standard'] },
})

export const postV1SecretsPersistenceConfigCreateOrUpdateHandler = defineHandler({
  json: { '~standard': CreateOrUpdateSecretsPersistenceConfigRequestBodySchema['~standard'] },
})

export const postV1SecretStorageCreateHandler = defineHandler({
  json: { '~standard': SecretStorageCreateRequestBodySchema['~standard'] },
  response: { '~standard': SecretStorageReadSchema['~standard'] },
})

export const postV1SecretStorageListHandler = defineHandler({
  json: { '~standard': SecretStorageListRequestBodySchema['~standard'] },
  response: { '~standard': SecretStorageReadListSchema['~standard'] },
})

export const postV1SecretStorageDeleteHandler = defineHandler({
  json: { '~standard': SecretStorageIdRequestBodySchema['~standard'] },
})

export const postV1SecretStorageGetHandler = defineHandler({
  json: { '~standard': SecretStorageIdRequestBodySchema['~standard'] },
  response: { '~standard': SecretStorageReadSchema['~standard'] },
})

export const postV1SecretStorageMigrateHandler = defineHandler({
  json: { '~standard': MigrateSecretStorageRequestBodySchema['~standard'] },
})

export const postV1PermissionsDeleteHandler = defineHandler({
  json: { '~standard': PermissionIdRequestBodySchema['~standard'] },
})

export const postV1PermissionsDeleteUserFromWorkspaceHandler = defineHandler({
  json: { '~standard': PermissionDeleteUserFromWorkspaceRequestBodySchema['~standard'] },
})

export const postV1PermissionsListByUserHandler = defineHandler({
  json: { '~standard': UserIdRequestBodySchema['~standard'] },
  response: { '~standard': PermissionReadListSchema['~standard'] },
})

export const getV1HealthHandler = defineHandler({
  response: { '~standard': HealthCheckReadSchema['~standard'] },
})

export const getV1OpenapiHandler = defineHandler({})

export const postV1AttemptCreateNewAttemptNumberHandler = defineHandler({
  json: { '~standard': type({ jobId: JobIdSchema })['~standard'] },
  response: { '~standard': type({ attemptNumber: AttemptNumberSchema })['~standard'] },
})

export const postV1AttemptSaveStreamMetadataHandler = defineHandler({
  json: { '~standard': SaveStreamAttemptMetadataRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1AttemptSaveStatsHandler = defineHandler({
  json: { '~standard': SaveStatsRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: { '~standard': SaveAttemptSyncConfigRequestBodySchema['~standard'] },
  response: { '~standard': InternalOperationResultSchema['~standard'] },
})

export const postV1AttemptFailHandler = defineHandler({
  json: {
    '~standard': type({
      jobId: JobIdSchema,
      attemptNumber: AttemptNumberSchema,
      'failureSummary?': type({}).describe('Attempt failure summary serialized as a raw object'),
      'standardSyncOutput?': type({}).describe('Sync output serialized as a raw object'),
    })['~standard'],
  },
})

export const postV1AttemptGetCombinedStatsHandler = defineHandler({
  json: { '~standard': GetAttemptStatsRequestBodySchema['~standard'] },
  response: { '~standard': AttemptStatsSchema['~standard'] },
})

export const postV1AttemptGetForJobHandler = defineHandler({
  json: { '~standard': GetAttemptStatsRequestBodySchema['~standard'] },
  response: { '~standard': AttemptInfoReadSchema['~standard'] },
})

export const postV1StreamStatusesListHandler = defineHandler({
  json: { '~standard': StreamStatusListRequestBodySchema['~standard'] },
  response: { '~standard': StreamStatusReadListSchema['~standard'] },
})

export const postV1StreamStatusesLatestPerRunStateHandler = defineHandler({
  json: { '~standard': ConnectionIdRequestBodySchema['~standard'] },
  response: { '~standard': StreamStatusReadListSchema['~standard'] },
})

export const postV1StreamStatusesCreateHandler = defineHandler({
  json: { '~standard': StreamStatusCreateRequestBodySchema['~standard'] },
  response: { '~standard': StreamStatusReadSchema['~standard'] },
})

export const postV1StreamStatusesUpdateHandler = defineHandler({
  json: { '~standard': StreamStatusUpdateRequestBodySchema['~standard'] },
  response: { '~standard': StreamStatusReadSchema['~standard'] },
})

export const getV1InstanceConfigurationHandler = defineHandler({
  response: { '~standard': InstanceConfigurationResponseSchema['~standard'] },
})

export const postV1InstanceConfigurationSetupHandler = defineHandler({
  json: { '~standard': InstanceConfigurationSetupRequestBodySchema['~standard'] },
  response: { '~standard': InstanceConfigurationResponseSchema['~standard'] },
})

export const postV1JobsRetryStatesCreateOrUpdateHandler = defineHandler({
  json: { '~standard': JobRetryStateRequestBodySchema['~standard'] },
})

export const postV1JobsRetryStatesGetHandler = defineHandler({
  json: { '~standard': JobIdRequestBodySchema['~standard'] },
  response: { '~standard': RetryStateReadSchema['~standard'] },
})

export const postV1JobsDidPreviousJobSucceedHandler = defineHandler({
  json: { '~standard': ConnectionJobRequestBodySchema['~standard'] },
  response: { '~standard': BooleanReadSchema['~standard'] },
})

export const postV1JobsPersistCancellationHandler = defineHandler({
  json: { '~standard': PersistCancelJobRequestBodySchema['~standard'] },
})

export const postV1BillingCustomerPortalHandler = defineHandler({
  json: { '~standard': CustomerPortalRequestBodySchema['~standard'] },
  response: { '~standard': CustomerPortalReadSchema['~standard'] },
})

export const postV1BillingBackfillUsageHandler = defineHandler({
  json: { '~standard': BillingBackfillUsageRequestSchema['~standard'] },
})

export const postV1BillingHandleWebhookHandler = defineHandler({
  json: { '~standard': BillingEventSchema['~standard'] },
})

export const postV1BillingListInvoicesHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': ListInvoicesReadSchema['~standard'] },
})

export const postV1BillingPaymentInformationHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': PaymentInformationReadSchema['~standard'] },
})

export const postV1BillingSubscriptionInfoHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationSubscriptionInfoReadSchema['~standard'] },
})

export const postV1BillingTrialStatusHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationTrialStatusReadSchema['~standard'] },
})

export const postV1BillingCancelSubscriptionHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': CancelSubscriptionReadSchema['~standard'] },
})

export const postV1BillingUnscheduleCancelSubscriptionHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
})

export const postV1BillingUnschedulePlanChangeHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
})

export const postV1BillingDisableDelinquentWorkspacesHandler = defineHandler({})

export const postV1BillingNotificationSettingsGetHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': BillingNotificationSettingsReadSchema['~standard'] },
})

export const postV1BillingNotificationSettingsUpdateHandler = defineHandler({
  json: { '~standard': BillingNotificationSettingsUpdateRequestBodySchema['~standard'] },
  response: { '~standard': BillingNotificationSettingsReadSchema['~standard'] },
})

export const getV1OrganizationPaymentConfigOrganizationIdHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: { '~standard': OrganizationPaymentConfigReadSchema['~standard'] },
})

export const postV1OrganizationPaymentConfigHandler = defineHandler({
  json: { '~standard': OrganizationPaymentConfigUpdateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationPaymentConfigReadSchema['~standard'] },
})

export const postV1OrganizationPaymentConfigOrganizationIdEndGracePeriodHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
})

export const postV1OrganizationsGetHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const postV1OrganizationsGetSemanticSearchEnablementHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationSemanticSearchEnablementReadSchema['~standard'] },
})

export const postV1OrganizationsUpdateSemanticSearchEnablementHandler = defineHandler({
  json: { '~standard': OrganizationSemanticSearchEnablementUpdateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationSemanticSearchEnablementReadSchema['~standard'] },
})

export const postV1OrganizationsOnboardingUpdateHandler = defineHandler({
  json: { '~standard': OrganizationOnboardingStatusUpdateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationOnboardingStatusReadSchema['~standard'] },
})

export const postV1OrganizationsOnboardingSendMobileHandoffEmailHandler = defineHandler({
  json: { '~standard': OrganizationOnboardingMobileHandoffEmailRequestBodySchema['~standard'] },
})

export const postV1OrganizationsCreateHandler = defineHandler({
  json: { '~standard': OrganizationCreateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const postV1OrganizationsUpdateHandler = defineHandler({
  json: { '~standard': OrganizationUpdateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const postV1OrganizationsAgenticStatusHandler = defineHandler({
  json: { '~standard': OrganizationAgenticStatusUpdateRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationReadSchema['~standard'] },
})

export const postV1OrganizationsDeleteHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
})

export const postV1OrganizationsListByUserIdHandler = defineHandler({
  json: { '~standard': ListOrganizationsByUserRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationReadListSchema['~standard'] },
})

export const postV1OrganizationsGetUsageHandler = defineHandler({
  json: { '~standard': OrganizationUsageRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationUsageReadSchema['~standard'] },
})

export const postV1OrganizationsGetDataWorkerUsageHandler = defineHandler({
  json: { '~standard': OrganizationDataWorkerUsageRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationDataWorkerUsageReadSchema['~standard'] },
})

export const postV1OrganizationsListSummariesHandler = defineHandler({
  json: { '~standard': ListOrganizationSummariesRequestBodySchema['~standard'] },
  response: { '~standard': ListOrganizationSummariesResponseSchema['~standard'] },
})

export const postV1OrganizationsGetOrganizationInfoHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationInfoReadSchema['~standard'] },
})

export const postV1GroupsListHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': GroupReadListSchema['~standard'] },
})

export const postV1GroupsGetHandler = defineHandler({
  json: { '~standard': GroupIdRequestBodySchema['~standard'] },
  response: { '~standard': GroupReadSchema['~standard'] },
})

export const postV1GroupsCreateHandler = defineHandler({
  json: { '~standard': GroupCreateSchema['~standard'] },
  response: { '~standard': GroupReadSchema['~standard'] },
})

export const postV1GroupsUpdateHandler = defineHandler({
  json: { '~standard': GroupUpdateSchema['~standard'] },
  response: { '~standard': GroupReadSchema['~standard'] },
})

export const postV1GroupsDeleteHandler = defineHandler({
  json: { '~standard': GroupIdRequestBodySchema['~standard'] },
})

export const postV1GroupsListMembersHandler = defineHandler({
  json: { '~standard': GroupIdRequestBodySchema['~standard'] },
  response: { '~standard': GroupMemberReadListSchema['~standard'] },
})

export const postV1GroupsAddMemberHandler = defineHandler({
  json: { '~standard': GroupMemberRequestBodySchema['~standard'] },
  response: { '~standard': GroupMemberReadSchema['~standard'] },
})

export const postV1GroupsRemoveMemberHandler = defineHandler({
  json: { '~standard': GroupMemberRequestBodySchema['~standard'] },
})

export const postV1GroupPermissionsListHandler = defineHandler({
  json: { '~standard': GroupIdRequestBodySchema['~standard'] },
  response: { '~standard': GroupPermissionReadListSchema['~standard'] },
})

export const postV1GroupPermissionsCreateHandler = defineHandler({
  json: { '~standard': GroupPermissionCreateSchema['~standard'] },
  response: { '~standard': GroupPermissionReadSchema['~standard'] },
})

export const postV1GroupPermissionsDeleteHandler = defineHandler({
  json: { '~standard': GroupPermissionIdRequestBodySchema['~standard'] },
})

export const postV1DomainVerificationsListPendingHandler = defineHandler({
  response: { '~standard': DomainVerificationListResponseSchema['~standard'] },
})

export const postV1DomainVerificationsCheckHandler = defineHandler({
  json: { '~standard': DomainVerificationIdRequestBodySchema['~standard'] },
  response: { '~standard': DomainVerificationResponseSchema['~standard'] },
})

export const postV1DeploymentMetadataHandler = defineHandler({
  response: { '~standard': DeploymentMetadataReadSchema['~standard'] },
})

export const postV1ApplicationsListHandler = defineHandler({
  response: { '~standard': ApplicationReadListSchema['~standard'] },
})

export const postV1ApplicationsDeleteHandler = defineHandler({
  json: { '~standard': ApplicationIdRequestBodySchema['~standard'] },
})

export const postV1ApplicationsCreateHandler = defineHandler({
  json: { '~standard': ApplicationCreateSchema['~standard'] },
  response: { '~standard': ApplicationReadSchema['~standard'] },
})

export const postV1ApplicationsTokenHandler = defineHandler({
  json: { '~standard': ApplicationTokenRequestSchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postV1ScopedConfigurationListHandler = defineHandler({
  json: { '~standard': ScopedConfigurationListRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationListResponseSchema['~standard'] },
})

export const postV1ScopedConfigurationGetContextHandler = defineHandler({
  json: { '~standard': ScopedConfigurationContextRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationContextResponseSchema['~standard'] },
})

export const postV1ScopedConfigurationCreateHandler = defineHandler({
  json: { '~standard': ScopedConfigurationCreateRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationCreateResponseSchema['~standard'] },
})

export const postV1ScopedConfigurationGetHandler = defineHandler({
  json: { '~standard': ScopedConfigurationReadRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationReadResponseSchema['~standard'] },
})

export const postV1ScopedConfigurationUpdateHandler = defineHandler({
  json: { '~standard': ScopedConfigurationUpdateRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationUpdateResponseSchema['~standard'] },
})

export const postV1ScopedConfigurationDeleteHandler = defineHandler({
  json: { '~standard': ScopedConfigurationDeleteRequestBodySchema['~standard'] },
  response: { '~standard': ScopedConfigurationDeleteResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutListHandler = defineHandler({
  json: { '~standard': ConnectorRolloutListRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutListResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutListByActorDefinitionIdHandler = defineHandler({
  json: { '~standard': ConnectorRolloutListByActorDefinitionIdRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutListResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutListAllHandler = defineHandler({
  response: { '~standard': ConnectorRolloutListResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutGetHandler = defineHandler({
  json: { '~standard': ConnectorRolloutReadRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutReadResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutGetActorSyncInfoHandler = defineHandler({
  json: { '~standard': ConnectorRolloutGetActorSyncInfoRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutActorSyncInfoResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutStartHandler = defineHandler({
  json: { '~standard': ConnectorRolloutStartRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutStartResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutRolloutHandler = defineHandler({
  json: { '~standard': ConnectorRolloutRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutUpdateStateHandler = defineHandler({
  json: { '~standard': ConnectorRolloutUpdateStateRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutFinalizeHandler = defineHandler({
  json: { '~standard': ConnectorRolloutFinalizeRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutFinalizeResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutManualStartHandler = defineHandler({
  json: { '~standard': ConnectorRolloutManualStartRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutStartResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutManualRolloutHandler = defineHandler({
  json: { '~standard': ConnectorRolloutManualRolloutRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutManualRolloutResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutManualFinalizeHandler = defineHandler({
  json: { '~standard': ConnectorRolloutManualFinalizeRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutManualFinalizeResponseSchema['~standard'] },
})

export const postV1ConnectorRolloutManualPauseHandler = defineHandler({
  json: { '~standard': ConnectorRolloutUpdateStateRequestBodySchema['~standard'] },
  response: { '~standard': ConnectorRolloutResponseSchema['~standard'] },
})

export const postV1EntitlementsIsEntitledHandler = defineHandler({
  json: { '~standard': OrganizationIsEntitledRequestBodySchema['~standard'] },
  response: { '~standard': OrganizationIsEntitledResponseSchema['~standard'] },
})

export const postV1EntitlementsGetEntitlementsHandler = defineHandler({
  json: { '~standard': GetEntitlementsByOrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': GetEntitlementsByOrganizationIdResponseSchema['~standard'] },
})

export const postV1EntitlementsListPlansHandler = defineHandler({
  response: { '~standard': ListAllEntitlementPlansResponseSchema['~standard'] },
})

export const postV1EntitlementsUpdatePlanHandler = defineHandler({
  json: { '~standard': UpdateOrganizationEntitlementPlanRequestBodySchema['~standard'] },
  response: { '~standard': UpdateOrganizationEntitlementPlanResponseSchema['~standard'] },
})

export const postV1UserInvitationsCreateHandler = defineHandler({
  json: { '~standard': UserInvitationCreateRequestBodySchema['~standard'] },
  response: { '~standard': UserInvitationCreateResponseSchema['~standard'] },
})

export const getV1UserInvitationsByCodeInviteCodeHandler = defineHandler({
  param: { '~standard': type({ inviteCode: 'string' })['~standard'] },
  response: { '~standard': UserInvitationReadSchema['~standard'] },
})

export const postV1UserInvitationsListPendingHandler = defineHandler({
  json: { '~standard': UserInvitationListRequestBodySchema['~standard'] },
  response: { '~standard': type(UserInvitationAdminReadSchema).array()['~standard'] },
})

export const postV1UserInvitationsAcceptHandler = defineHandler({
  json: { '~standard': InviteCodeRequestBodySchema['~standard'] },
  response: { '~standard': UserInvitationReadSchema['~standard'] },
})

export const postV1UserInvitationsDeclineHandler = defineHandler({
  json: { '~standard': InviteCodeRequestBodySchema['~standard'] },
  response: { '~standard': UserInvitationReadSchema['~standard'] },
})

export const postV1UserInvitationsCancelHandler = defineHandler({
  json: { '~standard': UserInvitationCancelRequestBodySchema['~standard'] },
  response: { '~standard': UserInvitationAdminReadSchema['~standard'] },
})

export const postV1TagsListHandler = defineHandler({
  json: { '~standard': TagListRequestBodySchema['~standard'] },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const postV1TagsUpdateHandler = defineHandler({
  json: { '~standard': TagUpdateRequestBodySchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postV1TagsDeleteHandler = defineHandler({
  json: { '~standard': TagDeleteRequestBodySchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postV1TagsCreateHandler = defineHandler({
  json: { '~standard': TagCreateRequestBodySchema['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const postV1DiagnosticToolGenerateReportHandler = defineHandler({
  json: { '~standard': DiagnosticReportRequestBodySchema['~standard'] },
})

export const postV1SignalHandler = defineHandler({
  json: { '~standard': SignalInputSchema['~standard'] },
})

export const postV1CatalogsDiffHandler = defineHandler({
  json: {
    '~standard': type({
      current_catalog_id: type('string.uuid').describe('The ID of the current catalog'),
      new_catalog_id: type('string.uuid').describe('The ID of the new catalog'),
      'connection_id?': type('string.uuid').describe(
        'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
      ),
      'persist_changes?': type('boolean').describe(
        'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      catalog_diff: CatalogDiffSchema,
      schema_change: SchemaChangeSchema,
      'merged_catalog?': AirbyteCatalogSchema.describe(
        "The new catalog merged with the connection's configuration. Only included when connection_id is provided in the request.",
      ),
    })['~standard'],
  },
})

export const postV1CommandsRunCheckHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('a command id which acts as an idempotency key.'),
      'workspace_id?': 'string.uuid',
      'actor_id?': 'string.uuid',
      'actor_definition_id?': 'string.uuid',
      'config?': type({}),
      'job_id?': type('string').describe('internal usage'),
      'attempt_number?': AttemptNumberSchema,
      'priority?': type('string').describe('internal usage'),
      'signal_input?': type('string').describe('internal usage'),
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1CommandsRunDiscoverHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('a command id which acts as an idempotency key.'),
      actor_id: 'string.uuid',
      'jobId?': type('string').describe('internal usage'),
      'attemptNumber?': AttemptNumberSchema.describe('internal usage'),
      'priority?': type('string').describe('internal usage'),
      'signal_input?': type('string').describe('internal usage'),
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1CommandsRunConnectHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('a command id which acts as an idempotency key.'),
      workspace_id: 'string.uuid',
      host: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters')),
      port: 'number.integer >= 1 & number.integer <= 65535',
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1CommandsRunReplicateHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('a command id which acts as an idempotency key.'),
      connection_id: 'string.uuid',
      job_id: type('string').describe('internal usage'),
      attempt_number: AttemptNumberSchema.describe('internal usage'),
      'applied_catalog_diff?': CatalogDiffSchema.describe('internal usage'),
      'signal_input?': type('string').describe('internal usage'),
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1CommandsRunSpecHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('a command id which acts as an idempotency key.'),
      workspace_id: 'string.uuid',
      'docker_image?': type('string').describe(
        'the docker image (without tag) for a custom connector',
      ),
      docker_image_tag: type('string').describe('the docker image tag'),
      'actor_definition_id?': type('string.uuid').describe(
        'the actor definition id for a registered connector',
      ),
      'signal_input?': type('string').describe('internal usage'),
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1CommandsOutputCheckHandler = defineHandler({
  json: { '~standard': type({ id: 'string', 'with_logs?': 'boolean' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      'status?': "'succeeded' | 'failed'",
      'connectorConfigurationUpdated?': 'boolean',
      'message?': 'string',
      'failureReason?': FailureReasonSchema,
      'logs?': JobLogsSchema,
    })['~standard'],
  },
})

export const postV1CommandsOutputConnectHandler = defineHandler({
  json: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      reachable: 'boolean',
      error_code: "'none' | 'dns_failed' | 'connection_refused' | 'timeout' | 'unknown'",
      message: 'string',
      resolved_addresses: 'string[]',
      connect_latency_ms: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'failure_reason?': FailureReasonSchema.describe(
        'Only set when the command failed for platform reasons rather than producing a probe result.',
      ),
    })['~standard'],
  },
})

export const postV1CommandsOutputDiscoverHandler = defineHandler({
  json: { '~standard': type({ id: 'string', 'with_logs?': 'boolean' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      'status?': "'succeeded' | 'failed'",
      'catalog?': AirbyteCatalogSchema,
      'catalogId?': 'string.uuid',
      'destinationCatalog?': DestinationCatalogSchema,
      'catalogDiff?': CatalogDiffSchema,
      'failureReason?': FailureReasonSchema,
      'logs?': JobLogsSchema,
    })['~standard'],
  },
})

export const postV1CommandsOutputReplicateHandler = defineHandler({
  json: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      'attempt_summary?': type({}),
      'failures?': type(FailureReasonSchema).array(),
      'catalog?': AirbyteCatalogSchema,
    })['~standard'],
  },
})

export const postV1CommandsOutputSpecHandler = defineHandler({
  json: { '~standard': type({ id: 'string', 'with_logs?': 'boolean' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      'status?': "'succeeded' | 'failed'",
      'spec?': type({}),
      'failureReason?': FailureReasonSchema,
      'logs?': JobLogsSchema,
    })['~standard'],
  },
})

export const postV1CommandsStatusHandler = defineHandler({
  json: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      'status?': "'pending' | 'running' | 'completed' | 'cancelled'",
    })['~standard'],
  },
})

export const postV1CommandsGetHandler = defineHandler({
  json: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      workload_id: 'string',
      command_type: 'string',
      command_input: 'string',
      workspace_id: 'string.uuid',
      organization_id: 'string.uuid',
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
})

export const postV1CommandsCancelHandler = defineHandler({
  json: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1WorkloadOutputWriteHandler = defineHandler({
  json: { '~standard': type({ workloadId: 'string', output: 'string' })['~standard'] },
})

export const postV1DataplaneGroupCreateHandler = defineHandler({
  json: { '~standard': DataplaneGroupCreateRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneGroupReadSchema['~standard'] },
})

export const postV1DataplaneGroupUpdateHandler = defineHandler({
  json: { '~standard': DataplaneGroupUpdateRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneGroupReadSchema['~standard'] },
})

export const postV1DataplaneGroupDeleteHandler = defineHandler({
  json: { '~standard': DataplaneGroupDeleteRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneGroupReadSchema['~standard'] },
})

export const postV1DataplaneGroupListHandler = defineHandler({
  json: { '~standard': DataplaneGroupListRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneGroupListResponseSchema['~standard'] },
})

export const postV1DataWorkerAllocationListHandler = defineHandler({
  json: { '~standard': DataWorkerAllocationListRequestBodySchema['~standard'] },
  response: { '~standard': DataWorkerAllocationListResponseSchema['~standard'] },
})

export const postV1DataWorkerAllocationGetHandler = defineHandler({
  json: { '~standard': DataWorkerAllocationGetRequestBodySchema['~standard'] },
  response: { '~standard': DataWorkerAllocationReadSchema['~standard'] },
})

export const postV1DataWorkerAllocationReallocateHandler = defineHandler({
  json: { '~standard': DataWorkerReallocateRequestBodySchema['~standard'] },
  response: { '~standard': DataWorkerAllocationListResponseSchema['~standard'] },
})

export const postV1DataWorkerAllocationAddCapacityHandler = defineHandler({
  json: { '~standard': DataWorkerAddCapacityRequestBodySchema['~standard'] },
  response: { '~standard': DataWorkerAllocationListResponseSchema['~standard'] },
})

export const postV1DataWorkerAllocationRemoveCapacityHandler = defineHandler({
  json: { '~standard': DataWorkerRemoveCapacityRequestBodySchema['~standard'] },
  response: { '~standard': DataWorkerAllocationListResponseSchema['~standard'] },
})

export const postV1DataplanesCreateHandler = defineHandler({
  json: { '~standard': DataplaneCreateRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneCreateResponseSchema['~standard'] },
})

export const postV1DataplanesUpdateHandler = defineHandler({
  json: { '~standard': DataplaneUpdateRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneReadSchema['~standard'] },
})

export const postV1DataplanesDeleteHandler = defineHandler({
  json: { '~standard': DataplaneDeleteRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneReadSchema['~standard'] },
})

export const postV1DataplanesListHandler = defineHandler({
  json: { '~standard': DataplaneListRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneListResponseSchema['~standard'] },
})

export const postV1DataplanesTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-airbyte-diagnostics-dataplane-id?': 'string' })['~standard'] },
  form: { '~standard': DataplaneTokenRequestBodySchema['~standard'] },
  json: { '~standard': DataplaneTokenRequestBodySchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postV1DataplanesHeartbeatHandler = defineHandler({
  header: { '~standard': type({ 'x-airbyte-version?': 'string' })['~standard'] },
  json: { '~standard': DataplaneHeartbeatRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneHeartbeatResponseSchema['~standard'] },
})

export const postV1DataplanesSecretStoragesListHandler = defineHandler({
  json: { '~standard': DataplaneSecretStoragesRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneSecretStoragesResponseSchema['~standard'] },
})

export const postV1DataplanesHealthHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneHealthListResponseSchema['~standard'] },
})

export const postV1DataplanesInitializeHandler = defineHandler({
  header: { '~standard': type({ 'x-airbyte-version?': 'string' })['~standard'] },
  json: { '~standard': DataplaneInitRequestBodySchema['~standard'] },
  response: { '~standard': DataplaneInitResponseSchema['~standard'] },
})

export const postV1SsoConfigGetHandler = defineHandler({
  json: { '~standard': GetSSOConfigRequestBodySchema['~standard'] },
  response: { '~standard': SSOConfigReadSchema['~standard'] },
})

export const postV1SsoConfigCreateHandler = defineHandler({
  json: { '~standard': CreateSSOConfigRequestBodySchema['~standard'] },
})

export const postV1SsoConfigDeleteHandler = defineHandler({
  json: { '~standard': DeleteSSOConfigRequestBodySchema['~standard'] },
})

export const postV1SsoConfigUpdateCredentialsHandler = defineHandler({
  json: { '~standard': UpdateSSOCredentialsRequestBodySchema['~standard'] },
})

export const postV1SsoConfigActivateHandler = defineHandler({
  json: { '~standard': ActivateSSOConfigRequestBodySchema['~standard'] },
})

export const postV1SsoConfigValidateTokenHandler = defineHandler({
  json: { '~standard': ValidateSSOTokenRequestBodySchema['~standard'] },
})

export const postV1ScimConfigGetHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': ScimConfigResponseSchema['~standard'] },
})

export const postV1ScimConfigEnableHandler = defineHandler({
  json: { '~standard': EnableScimRequestBodySchema['~standard'] },
  response: { '~standard': ScimConfigResponseSchema['~standard'] },
})

export const postV1ScimConfigRotateTokenHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': ScimConfigResponseSchema['~standard'] },
})

export const postV1ScimConfigDisableHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
})

export const postV1AuditLogsListHandler = defineHandler({
  json: { '~standard': AuditLogListRequestBodySchema['~standard'] },
  response: { '~standard': AuditLogReadListSchema['~standard'] },
})

export const postV1ServiceAccountsTokenHandler = defineHandler({
  form: { '~standard': ServiceAccountTokenRequestBodySchema['~standard'] },
  json: { '~standard': ServiceAccountTokenRequestBodySchema['~standard'] },
  response: { '~standard': AccessTokenSchema['~standard'] },
})

export const postV1DomainVerificationsCreateHandler = defineHandler({
  json: { '~standard': DomainVerificationCreateRequestBodySchema['~standard'] },
  response: { '~standard': DomainVerificationResponseSchema['~standard'] },
})

export const postV1DomainVerificationsListHandler = defineHandler({
  json: { '~standard': OrganizationIdRequestBodySchema['~standard'] },
  response: { '~standard': DomainVerificationListResponseSchema['~standard'] },
})

export const postV1DomainVerificationsDeleteHandler = defineHandler({
  json: { '~standard': DomainVerificationIdRequestBodySchema['~standard'] },
})

export const postV1DomainVerificationsResetHandler = defineHandler({
  json: { '~standard': DomainVerificationIdRequestBodySchema['~standard'] },
  response: { '~standard': DomainVerificationResponseSchema['~standard'] },
})

export const postV1AirbyteReleasesCreateHandler = defineHandler({
  json: { '~standard': AirbyteReleaseCreateRequestBodySchema['~standard'] },
  response: { '~standard': AirbyteReleaseReadSchema['~standard'] },
})

export const postV1PrivateLinkCreateHandler = defineHandler({
  json: { '~standard': PrivateLinkCreateRequestBodySchema['~standard'] },
  response: { '~standard': PrivateLinkReadSchema['~standard'] },
})

export const postV1PrivateLinkListHandler = defineHandler({
  json: { '~standard': PrivateLinkListRequestBodySchema['~standard'] },
  response: { '~standard': PrivateLinkReadListSchema['~standard'] },
})

export const postV1PrivateLinkDeleteHandler = defineHandler({
  json: { '~standard': PrivateLinkIdRequestBodySchema['~standard'] },
})

export const postV1PrivateLinkGetHandler = defineHandler({
  json: { '~standard': PrivateLinkInternalIdRequestBodySchema['~standard'] },
  response: { '~standard': PrivateLinkReadSchema['~standard'] },
})

export const postV1PrivateLinkUpdateHandler = defineHandler({
  json: { '~standard': PrivateLinkUpdateRequestBodySchema['~standard'] },
  response: { '~standard': PrivateLinkReadSchema['~standard'] },
})

export const postV1PrivateLinkListByStatusHandler = defineHandler({
  json: { '~standard': PrivateLinkListByStatusRequestBodySchema['~standard'] },
  response: { '~standard': PrivateLinkReadListSchema['~standard'] },
})

export const getV1OrganizationsOrganizationIdToolCallsUsageHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: { '~standard': FusionUsageReadSchema['~standard'] },
})

export const getPublicHandler = defineHandler({})

export const getPublicV1HealthHandler = defineHandler({})

export const getPublicV1ApplicationsHandler = defineHandler({
  response: { '~standard': ApplicationReadListSchema['~standard'] },
})

export const postPublicV1ApplicationsHandler = defineHandler({
  json: { '~standard': ApplicationCreateSchema['~standard'] },
  response: { '~standard': ApplicationReadSchema['~standard'] },
})

export const getPublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  response: { '~standard': ApplicationReadSchema['~standard'] },
})

export const deletePublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: { '~standard': type({ applicationId: 'string' })['~standard'] },
  response: { '~standard': ApplicationReadSchema['~standard'] },
})

export const postPublicV1ApplicationsTokenHandler = defineHandler({
  form: { '~standard': ApplicationTokenRequestWithGrantSchema['~standard'] },
  json: { '~standard': ApplicationTokenRequestWithGrantSchema['~standard'] },
  response: { '~standard': PublicAccessTokenResponseSchema['~standard'] },
})

export const getPublicV1JobsHandler = defineHandler({
  query: {
    '~standard': type({
      'connectionId?': 'string.uuid',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
      'jobType?': JobTypeEnumSchema,
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'status?': JobStatusEnumSchema,
      'createdAtStart?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtStart?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'orderBy?': type('string').and(/\w+|(ASC|DESC)/),
    })['~standard'],
  },
  response: { '~standard': JobsResponseSchema['~standard'] },
})

export const postPublicV1JobsHandler = defineHandler({
  json: { '~standard': JobCreateRequestSchema['~standard'] },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const getPublicV1JobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const deletePublicV1JobsJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      jobId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': JobResponseSchema['~standard'] },
})

export const getPublicV1RegionsHandler = defineHandler({
  query: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  response: { '~standard': RegionsResponseSchema['~standard'] },
})

export const postPublicV1RegionsHandler = defineHandler({
  json: { '~standard': RegionCreateRequestSchema['~standard'] },
  response: { '~standard': RegionResponseSchema['~standard'] },
})

export const getPublicV1RegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ regionId: 'string.uuid' })['~standard'] },
  response: { '~standard': RegionResponseSchema['~standard'] },
})

export const deletePublicV1RegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ regionId: 'string.uuid' })['~standard'] },
  response: { '~standard': RegionResponseSchema['~standard'] },
})

export const patchPublicV1RegionsRegionIdHandler = defineHandler({
  param: { '~standard': type({ regionId: 'string.uuid' })['~standard'] },
  json: { '~standard': RegionPatchRequestSchema['~standard'] },
  response: { '~standard': RegionResponseSchema['~standard'] },
})

export const getPublicV1DataplanesHandler = defineHandler({
  query: {
    '~standard': type({
      'regionIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    })['~standard'],
  },
  response: { '~standard': DataplanesResponseSchema['~standard'] },
})

export const postPublicV1DataplanesHandler = defineHandler({
  json: { '~standard': DataplaneCreateRequestSchema['~standard'] },
  response: { '~standard': DataplaneCreateResponseBodySchema['~standard'] },
})

export const getPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: { '~standard': type({ dataplaneId: 'string.uuid' })['~standard'] },
  response: { '~standard': DataplaneResponseSchema['~standard'] },
})

export const deletePublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: { '~standard': type({ dataplaneId: 'string.uuid' })['~standard'] },
  response: { '~standard': DataplaneResponseSchema['~standard'] },
})

export const patchPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: { '~standard': type({ dataplaneId: 'string.uuid' })['~standard'] },
  json: { '~standard': DataplanePatchRequestSchema['~standard'] },
  response: { '~standard': DataplaneResponseSchema['~standard'] },
})

export const getPublicV1ConnectorDefinitionsHandler = defineHandler({
  query: {
    '~standard': type({ type: ConnectorTypeSchema, 'workspaceId?': 'string.uuid' })['~standard'],
  },
  response: { '~standard': ConnectorDefinitionsResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  response: { '~standard': DeclarativeSourceDefinitionsResponseSchema['~standard'] },
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateDeclarativeSourceDefinitionRequestSchema['~standard'] },
  response: { '~standard': DeclarativeSourceDefinitionResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    response: { '~standard': DeclarativeSourceDefinitionResponseSchema['~standard'] },
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': UpdateDeclarativeSourceDefinitionRequestSchema['~standard'] },
    response: { '~standard': DeclarativeSourceDefinitionResponseSchema['~standard'] },
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    response: { '~standard': DeclarativeSourceDefinitionResponseSchema['~standard'] },
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  response: { '~standard': DefinitionsResponseSchema['~standard'] },
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateDefinitionRequestSchema['~standard'] },
  response: { '~standard': DefinitionResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
  },
  response: { '~standard': DefinitionResponseSchema['~standard'] },
})

export const putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
  },
  json: { '~standard': UpdateDefinitionRequestSchema['~standard'] },
  response: { '~standard': DefinitionResponseSchema['~standard'] },
})

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    response: { '~standard': DefinitionResponseSchema['~standard'] },
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  response: { '~standard': DefinitionsResponseSchema['~standard'] },
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  json: { '~standard': CreateDefinitionRequestSchema['~standard'] },
  response: { '~standard': DefinitionResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    response: { '~standard': DefinitionResponseSchema['~standard'] },
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    json: { '~standard': UpdateDefinitionRequestSchema['~standard'] },
    response: { '~standard': DefinitionResponseSchema['~standard'] },
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: {
      '~standard': type({ workspaceId: 'string.uuid', definitionId: 'string.uuid' })['~standard'],
    },
    response: { '~standard': DefinitionResponseSchema['~standard'] },
  })

export const getPublicV1SourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': SourcesResponseSchema['~standard'] },
})

export const postPublicV1SourcesHandler = defineHandler({
  json: { '~standard': SourceCreateRequestSchema['~standard'] },
  response: { '~standard': SourceResponseSchema['~standard'] },
})

export const getPublicV1SourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'includeSecretCoordinates?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': SourceResponseSchema['~standard'] },
})

export const putPublicV1SourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': SourcePutRequestSchema['~standard'] },
  response: { '~standard': SourceResponseSchema['~standard'] },
})

export const deletePublicV1SourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1SourcesSourceIdHandler = defineHandler({
  param: { '~standard': type({ sourceId: 'string.uuid' })['~standard'] },
  json: { '~standard': SourcePatchRequestSchema['~standard'] },
  response: { '~standard': SourceResponseSchema['~standard'] },
})

export const getPublicV1DestinationsHandler = defineHandler({
  query: {
    '~standard': type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': DestinationsResponseSchema['~standard'] },
})

export const postPublicV1DestinationsHandler = defineHandler({
  json: { '~standard': DestinationCreateRequestSchema['~standard'] },
  response: { '~standard': DestinationResponseSchema['~standard'] },
})

export const getPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'includeSecretCoordinates?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': DestinationResponseSchema['~standard'] },
})

export const putPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': DestinationPutRequestSchema['~standard'] },
  response: { '~standard': DestinationResponseSchema['~standard'] },
})

export const deletePublicV1DestinationsDestinationIdHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: { '~standard': type({ destinationId: 'string.uuid' })['~standard'] },
  json: { '~standard': DestinationPatchRequestSchema['~standard'] },
  response: { '~standard': DestinationResponseSchema['~standard'] },
})

export const getPublicV1OauthCallbackHandler = defineHandler({
  query: { '~standard': type({ 'queryParams?': type({ '[string]': 'string' }) })['~standard'] },
})

export const postPublicV1SourcesInitiateOAuthHandler = defineHandler({
  json: { '~standard': InitiateOauthRequestSchema['~standard'] },
})

export const getPublicV1ConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'tagIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': ConnectionsResponseSchema['~standard'] },
})

export const postPublicV1ConnectionsHandler = defineHandler({
  json: { '~standard': ConnectionCreateRequestSchema['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const getPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const deletePublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: { '~standard': type({ connectionId: 'string.uuid' })['~standard'] },
  json: { '~standard': ConnectionPatchRequestSchema['~standard'] },
  response: { '~standard': ConnectionResponseSchema['~standard'] },
})

export const getPublicV1StreamsHandler = defineHandler({
  query: {
    '~standard': type({
      sourceId: 'string.uuid',
      'destinationId?': 'string.uuid',
      'ignoreCache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': StreamPropertiesResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesHandler = defineHandler({
  query: {
    '~standard': type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': WorkspacesResponseSchema['~standard'] },
})

export const postPublicV1WorkspacesHandler = defineHandler({
  json: { '~standard': WorkspaceCreateRequestSchema['~standard'] },
  response: { '~standard': WorkspaceResponseSchema['~standard'] },
})

export const getPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  response: { '~standard': WorkspaceResponseSchema['~standard'] },
})

export const deletePublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  json: { '~standard': WorkspaceUpdateRequestSchema['~standard'] },
  response: { '~standard': WorkspaceResponseSchema['~standard'] },
})

export const putPublicV1WorkspacesWorkspaceIdOauthCredentialsHandler = defineHandler({
  param: { '~standard': type({ workspaceId: 'string.uuid' })['~standard'] },
  json: { '~standard': WorkspaceOAuthCredentialsRequestSchema['~standard'] },
})

export const deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        workspaceId: 'string.uuid',
        actorType: ActorTypeEnumSchema,
        name: 'string',
      })['~standard'],
    },
  })

export const getPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ permissionId: 'string.uuid' })['~standard'] },
  response: { '~standard': PermissionResponseSchema['~standard'] },
})

export const deletePublicV1PermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ permissionId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: { '~standard': type({ permissionId: 'string.uuid' })['~standard'] },
  json: { '~standard': PermissionUpdateRequestSchema['~standard'] },
  response: { '~standard': PermissionResponseSchema['~standard'] },
})

export const getPublicV1PermissionsHandler = defineHandler({
  query: {
    '~standard': type({ 'userId?': 'string.uuid', 'organizationId?': 'string.uuid' })['~standard'],
  },
  response: { '~standard': PermissionsResponseSchema['~standard'] },
})

export const postPublicV1PermissionsHandler = defineHandler({
  json: { '~standard': PermissionCreateRequestSchema['~standard'] },
  response: { '~standard': PermissionResponseSchema['~standard'] },
})

export const getPublicV1OrganizationsHandler = defineHandler({
  response: { '~standard': OrganizationsResponseSchema['~standard'] },
})

export const putPublicV1OrganizationsOrganizationIdOauthCredentialsHandler = defineHandler({
  param: { '~standard': type({ organizationId: 'string.uuid' })['~standard'] },
  json: { '~standard': OrganizationOAuthCredentialsRequestSchema['~standard'] },
})

export const deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: {
      '~standard': type({
        organizationId: 'string.uuid',
        actorType: ActorTypeEnumSchema,
        name: 'string',
      })['~standard'],
    },
  })

export const getPublicV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      organizationId: 'string.uuid',
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'emails?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.email[]'),
    })['~standard'],
  },
  response: { '~standard': UsersResponseSchema['~standard'] },
})

export const getPublicV1GroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'organizationId?': 'string.uuid',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': GroupsResponseSchema['~standard'] },
})

export const postPublicV1GroupsHandler = defineHandler({
  json: { '~standard': GroupCreateRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const getPublicV1GroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const deletePublicV1GroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
})

export const patchPublicV1GroupsGroupIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  json: { '~standard': GroupUpdateRequestSchema['~standard'] },
  response: { '~standard': GroupResponseSchema['~standard'] },
})

export const getPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': GroupMembersResponseSchema['~standard'] },
})

export const postPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  json: { '~standard': GroupMemberAddRequestSchema['~standard'] },
  response: { '~standard': GroupMemberResponseSchema['~standard'] },
})

export const deletePublicV1GroupsGroupIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid', userId: 'string.uuid' })['~standard'] },
})

export const getPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  response: { '~standard': GroupPermissionsResponseSchema['~standard'] },
})

export const postPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: { '~standard': type({ groupId: 'string.uuid' })['~standard'] },
  json: { '~standard': GroupPermissionCreateRequestSchema['~standard'] },
  response: { '~standard': GroupPermissionResponseSchema['~standard'] },
})

export const deletePublicV1GroupsGroupIdPermissionsPermissionIdHandler = defineHandler({
  param: {
    '~standard': type({ groupId: 'string.uuid', permissionId: 'string.uuid' })['~standard'],
  },
})

export const getPublicV1TagsHandler = defineHandler({
  query: {
    '~standard': type({
      'workspaceIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    })['~standard'],
  },
  response: { '~standard': TagsResponseSchema['~standard'] },
})

export const postPublicV1TagsHandler = defineHandler({
  json: { '~standard': TagCreateRequestSchema['~standard'] },
  response: { '~standard': TagResponseSchema['~standard'] },
})

export const getPublicV1TagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  response: { '~standard': TagResponseSchema['~standard'] },
})

export const deletePublicV1TagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
})

export const patchPublicV1TagsTagIdHandler = defineHandler({
  param: { '~standard': type({ tagId: TagIdSchema })['~standard'] },
  json: { '~standard': TagPatchRequestSchema['~standard'] },
  response: { '~standard': TagResponseSchema['~standard'] },
})

export const postPublicV1EmbeddedWidgetTokenHandler = defineHandler({
  json: { '~standard': EmbeddedWidgetRequestSchema['~standard'] },
  response: { '~standard': EmbeddedWidgetResponseSchema['~standard'] },
})

export const postPublicV1EmbeddedScopedTokenHandler = defineHandler({
  json: { '~standard': EmbeddedScopedTokenRequestSchema['~standard'] },
  response: { '~standard': EmbeddedScopedTokenResponseSchema['~standard'] },
})

export const getPublicV1EmbeddedOrganizationsHandler = defineHandler({
  response: { '~standard': EmbeddedOrganizationsListSchema['~standard'] },
})
