import { t } from 'elysia'

export const FusionUsageWindowSchema = t.Object({
  limit: t.Union([
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Resolved allowance; null means unlimited.',
    }),
    t.Null(),
  ]),
  used: t.Union([
    t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    }),
    t.Null(),
  ]),
  windowStart: t.Date({ description: 'Start of the UTC calendar window.' }),
  resetsAt: t.Date({ description: 'Exclusive end of the UTC calendar window.' }),
})

export const FusionUsageReadSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  freeCapsApplicable: t.Boolean({
    description: 'Whether free tool-call allowances apply to this organization.',
  }),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
})

export const FusionSourceEnablementStateSchema = t.Object(
  { enable_agent_access: t.Boolean(), enable_indexing: t.Boolean() },
  { additionalProperties: false },
)

export const FusionSourceEnablementCreateSchema = t.Object(
  { enable_agent_access: t.Boolean(), enable_indexing: t.Boolean() },
  { additionalProperties: false },
)

export const FusionSourceEnablementUpdateSchema = t.Object(
  {
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
    expectedState: FusionSourceEnablementStateSchema,
  },
  { additionalProperties: false },
)

export const ActorTypeSchema = t.UnionEnum(['source', 'destination'], { default: undefined })

export const FusionSourceEnablementReadSchema = t.Object(
  {
    organizationId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
    actorId: t.String({ format: 'uuid' }),
    actorType: ActorTypeSchema,
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
  },
  { additionalProperties: false },
)

export const FusionDestinationEnablementStateSchema = t.Object(
  {
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
    enable_backfill: t.Boolean(),
    backfill_start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FusionDestinationEnablementCreateSchema = t.Object(
  {
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
    enable_backfill: t.Boolean(),
    backfill_start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FusionDestinationEnablementUpdateSchema = t.Object(
  {
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
    enable_backfill: t.Boolean(),
    backfill_start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        t.Null(),
      ]),
    ),
    expectedState: FusionDestinationEnablementStateSchema,
  },
  { additionalProperties: false },
)

export const FusionDestinationEnablementReadSchema = t.Object(
  {
    organizationId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
    actorId: t.String({ format: 'uuid' }),
    actorType: ActorTypeSchema,
    enable_agent_access: t.Boolean(),
    enable_indexing: t.Boolean(),
    enable_backfill: t.Boolean(),
    backfill_start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FusionConnectionEnablementStateSchema = t.Object(
  { enable_indexing: t.Boolean() },
  { additionalProperties: false },
)

export const FusionConnectionEnablementCreateSchema = t.Object(
  { enable_indexing: t.Boolean() },
  { additionalProperties: false },
)

export const FusionConnectionEnablementUpdateSchema = t.Object(
  { enable_indexing: t.Boolean(), expectedState: FusionConnectionEnablementStateSchema },
  { additionalProperties: false },
)

export const FusionConnectionEnablementReadSchema = t.Object(
  {
    organizationId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
    connectionId: t.String({ format: 'uuid' }),
    enable_indexing: t.Boolean(),
  },
  { additionalProperties: false },
)

export const FusionEnablementResolveRequestSchema = t.Object(
  {
    organizationId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
    connectionId: t.String({ format: 'uuid' }),
    sourceId: t.String({ format: 'uuid' }),
    destinationId: t.String({ format: 'uuid' }),
    dataplaneGroupId: t.String({ format: 'uuid' }),
    workloadId: t.String({ minLength: 1 }),
  },
  { additionalProperties: false },
)

export const FusionEnablementResolveResponseSchema = t.Object({
  destinationEnvironment: t.Record(t.String(), t.String()),
  injectAwsBootstrapCredentials: t.Boolean(),
  reason: t.UnionEnum(['rollout_disabled', 'not_enabled', 'enabled'], { default: undefined }),
})

export const PrivateLinkStatusSchema = t.UnionEnum(
  [
    'creating',
    'pending_acceptance',
    'configuring',
    'available',
    'create_failed',
    'deleting',
    'delete_failed',
    'deleted',
  ],
  { default: undefined },
)

export const PrivateLinkServiceTypeSchema = t.UnionEnum(['endpoint', 'storage'], {
  default: undefined,
})

export const WorkspaceIdSchema = t.String({ format: 'uuid' })

export const EndpointPrivateLinkServiceConfigSchema = t.Object({
  type: t.Literal('endpoint'),
  name: t.String({
    pattern: '^com\\.amazonaws\\.vpce\\.[a-z0-9-]+\\.vpce-svc-[a-z0-9]+$',
    maxLength: 255,
  }),
  region: t.String({ pattern: '^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\\d+$', maxLength: 30 }),
})

export const StoragePrivateLinkServiceConfigSchema = t.Object({
  type: t.Literal('storage'),
  region: t.String({ pattern: '^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\\d+$', maxLength: 30 }),
  bucket: t.String({
    pattern: '^(?!.*\\.\\.)(?!\\d+\\.\\d+\\.\\d+\\.\\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$',
    minLength: 3,
    maxLength: 63,
  }),
})

export const PrivateLinkServiceConfigSchema = t.Union(
  [EndpointPrivateLinkServiceConfigSchema, StoragePrivateLinkServiceConfigSchema],
  { description: 'Variant config selected by the `type` field (endpoint or storage).' },
)

export const PrivateLinkCreateRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  name: t.String({ pattern: '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$', maxLength: 63 }),
  serviceConfig: PrivateLinkServiceConfigSchema,
})

export const PrivateLinkListRequestBodySchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const PrivateLinkListByStatusRequestBodySchema = t.Object({
  status: PrivateLinkStatusSchema,
})

export const PrivateLinkIdRequestBodySchema = t.Object({
  privateLinkId: t.String({ format: 'uuid' }),
  workspaceId: WorkspaceIdSchema,
})

export const PrivateLinkInternalIdRequestBodySchema = t.Object(
  { privateLinkId: t.String({ format: 'uuid' }) },
  {
    description:
      'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  },
)

export const PrivateLinkUpdateRequestBodySchema = t.Object(
  {
    privateLinkId: t.String({ format: 'uuid' }),
    status: t.Optional(PrivateLinkStatusSchema),
    endpointId: t.Optional(t.String()),
    dnsName: t.Optional(t.String()),
    scopedConfigurationId: t.Optional(t.String({ format: 'uuid' })),
    clearScopedConfigurationId: t.Optional(t.Boolean()),
  },
  {
    description:
      'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  },
)

export const PrivateLinkReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: t.String({ format: 'uuid' }),
  dataplaneRegion: t.Optional(
    t.String({ description: "Region where the private link's VPC endpoint is deployed." }),
  ),
  name: t.String(),
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  endpointId: t.Optional(t.String()),
  dnsName: t.Optional(t.String()),
  scopedConfigurationId: t.Optional(t.String({ format: 'uuid' })),
  createdAt: t.Date(),
  updatedAt: t.Date(),
})

export const PrivateLinkReadListSchema = t.Object({ privateLinks: t.Array(PrivateLinkReadSchema) })

export const ScopedConfigurationReadSchema = t.Object({
  id: t.Optional(t.String()),
  value: t.Optional(t.String()),
  value_name: t.Optional(t.String()),
  description: t.Optional(t.String()),
  reference_url: t.Optional(t.String()),
  config_key: t.Optional(t.String()),
  resource_id: t.Optional(t.String()),
  resource_name: t.Optional(t.String()),
  resource_type: t.Optional(t.String()),
  scope_id: t.Optional(t.String()),
  scope_type: t.Optional(t.String()),
  scope_name: t.Optional(t.String()),
  origin: t.Optional(t.String()),
  origin_type: t.Optional(t.String()),
  origin_name: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
  expires_at: t.Optional(t.Date()),
})

export const ScopedConfigurationListRequestBodySchema = t.Object(
  {
    config_key: t.Optional(t.String({ description: 'Key of the configuration to filter by' })),
    origin_type: t.Optional(t.String({ description: 'Type of origin to filter by' })),
  },
  { minProperties: 1, maxProperties: 1 },
)

export const ScopedConfigurationListResponseSchema = t.Object({
  scopedConfigurations: t.Optional(t.Array(ScopedConfigurationReadSchema)),
})

export const ScopedConfigurationCreateRequestBodySchema = t.Object({
  value: t.String(),
  description: t.Optional(t.String()),
  reference_url: t.Optional(t.String()),
  config_key: t.String(),
  resource_id: t.Optional(t.String()),
  resource_type: t.Optional(t.String()),
  scope_id: t.String(),
  scope_type: t.String(),
  origin: t.String(),
  origin_type: t.String(),
  expires_at: t.Optional(t.Date()),
})

export const ScopedConfigurationCreateResponseSchema = t.Object({
  data: t.Optional(ScopedConfigurationReadSchema),
})

export const ScopedConfigurationContextRequestBodySchema = t.Object({
  config_key: t.String(),
  resource_id: t.String({ format: 'uuid' }),
  resource_type: t.String(),
  scope_id: t.String({ format: 'uuid' }),
  scope_type: t.String(),
})

export const ScopedConfigurationContextResponseSchema = t.Object({
  activeConfiguration: t.Optional(ScopedConfigurationReadSchema),
  ancestorConfigurations: t.Optional(
    t.Array(ScopedConfigurationReadSchema, {
      description:
        'List of configurations that have been created that will get overridden by the scope currently being configured.',
    }),
  ),
  descendantConfigurations: t.Optional(
    t.Array(ScopedConfigurationReadSchema, {
      description:
        'List of configurations that have been created that will override the scope currently being configured.',
    }),
  ),
})

export const ScopedConfigurationReadRequestBodySchema = t.Object({
  scopedConfigurationId: t.String({ format: 'uuid' }),
})

export const ScopedConfigurationReadResponseSchema = t.Object({
  data: t.Optional(ScopedConfigurationReadSchema),
})

export const ScopedConfigurationUpdateRequestBodySchema = t.Object({
  scopedConfigurationId: t.String({ format: 'uuid' }),
  data: ScopedConfigurationCreateRequestBodySchema,
})

export const ScopedConfigurationUpdateResponseSchema = t.Object({
  data: t.Optional(ScopedConfigurationReadSchema),
})

export const ScopedConfigurationDeleteRequestBodySchema = t.Object({
  scopedConfigurationId: t.String({ format: 'uuid' }),
})

export const ScopedConfigurationDeleteResponseSchema = t.Object({
  scopedConfigurationId: t.Optional(t.String({ format: 'uuid' })),
})

export const ConnectorRolloutStateSchema = t.UnionEnum(
  [
    'initialized',
    'workflow_started',
    'in_progress',
    'paused',
    'finalizing',
    'succeeded',
    'errored',
    'failed_rolled_back',
    'canceled',
  ],
  { default: undefined },
)

export const ConnectorRolloutStrategySchema = t.UnionEnum(['manual', 'automated', 'overridden'], {
  default: undefined,
})

export const ConnectorRolloutActorSelectionInfoSchema = t.Object({
  num_actors: t.Integer({ maximum: 9007199254740991 }),
  num_actors_eligible_or_already_pinned: t.Integer({ maximum: 9007199254740991 }),
  num_pinned_to_connector_rollout: t.Integer({ maximum: 9007199254740991 }),
})

export const ConnectorRolloutActorSyncInfoSchema = t.Object({
  actor_id: t.String({ format: 'uuid' }),
  num_succeeded: t.Integer({ maximum: 9007199254740991 }),
  num_failed: t.Integer({ maximum: 9007199254740991 }),
  num_connections: t.Integer({ maximum: 9007199254740991 }),
})

export const CustomerTierSchema = t.UnionEnum(['TIER_0', 'TIER_1', 'TIER_2', 'ALL'], {
  default: undefined,
})

export const ConnectorRolloutReadSchema = t.Object({
  docker_repository: t.Optional(t.String()),
  docker_image_tag: t.Optional(t.String()),
  id: t.String({ format: 'uuid' }),
  workflow_run_id: t.Optional(t.String()),
  actor_definition_id: t.String({ format: 'uuid' }),
  release_candidate_version_id: t.String({ format: 'uuid' }),
  initial_version_id: t.Optional(t.String({ format: 'uuid' })),
  state: ConnectorRolloutStateSchema,
  initial_rollout_pct: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  current_target_rollout_pct: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  final_target_rollout_pct: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  has_breaking_changes: t.Optional(t.Boolean()),
  max_step_wait_time_mins: t.Optional(
    t.Integer({ format: 'int32', minimum: 0, maximum: 2147483647 }),
  ),
  updated_by: t.Optional(t.String()),
  created_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
  completed_at: t.Optional(t.Date()),
  expires_at: t.Optional(t.Date()),
  error_msg: t.Optional(t.String()),
  failed_reason: t.Optional(t.String()),
  paused_reason: t.Optional(t.String()),
  rollout_strategy: t.Optional(ConnectorRolloutStrategySchema),
  actor_selection_info: t.Optional(ConnectorRolloutActorSelectionInfoSchema),
  actor_syncs: t.Optional(t.Record(t.String(), ConnectorRolloutActorSyncInfoSchema)),
  tier: t.Optional(CustomerTierSchema),
  tag: t.Optional(t.String()),
})

export const ConnectorRolloutStateTerminalSchema = t.UnionEnum(
  ['succeeded', 'failed_rolled_back', 'canceled'],
  { default: undefined },
)

export const ConnectorRolloutTierFilterSchema = t.Object({ tier: t.Optional(CustomerTierSchema) })

export const ConnectorRolloutJobBypassFilterSchema = t.Object({
  shouldIgnoreJobs: t.Optional(t.Boolean()),
})

export const ConnectorRolloutFiltersSchema = t.Object({
  tierFilter: t.Optional(ConnectorRolloutTierFilterSchema),
  jobBypassFilter: t.Optional(ConnectorRolloutJobBypassFilterSchema),
})

export const ConnectorRolloutListRequestBodySchema = t.Object({
  docker_repository: t.Optional(t.String()),
  docker_image_tag: t.String(),
  actor_definition_id: t.String({ format: 'uuid' }),
})

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = t.Object({
  actor_definition_id: t.String({ format: 'uuid' }),
})

export const ConnectorRolloutListResponseSchema = t.Object({
  connectorRollouts: t.Optional(t.Array(ConnectorRolloutReadSchema)),
})

export const ConnectorRolloutReadRequestBodySchema = t.Object({ id: t.String({ format: 'uuid' }) })

export const ConnectorRolloutReadResponseSchema = t.Object({ data: ConnectorRolloutReadSchema })

export const ConnectorRolloutStartRequestBodySchema = t.Object({
  id: t.String({ format: 'uuid' }),
  workflow_run_id: t.String(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: t.Optional(t.String({ format: 'uuid' })),
  migrate_pins: t.Optional(t.Boolean({ default: true })),
})

export const ConnectorRolloutStartResponseSchema = t.Object({ data: ConnectorRolloutReadSchema })

export const ActorIdSchema = t.String({
  format: 'uuid',
  description: 'A unique identifier for an actor.',
})

export const ConnectorRolloutRequestBodySchema = t.Object({
  id: t.String({ format: 'uuid' }),
  actor_ids: t.Optional(t.Array(ActorIdSchema)),
  target_percentage: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: t.Optional(t.String({ format: 'uuid' })),
})

export const ConnectorRolloutResponseSchema = t.Object({ data: ConnectorRolloutReadSchema })

export const ConnectorRolloutUpdateStateRequestBodySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  docker_repository: t.Optional(t.String()),
  docker_image_tag: t.Optional(t.String()),
  actor_definition_id: t.Optional(t.String({ format: 'uuid' })),
  state: ConnectorRolloutStateSchema,
  error_msg: t.Optional(t.String()),
  failed_reason: t.Optional(t.String()),
  paused_reason: t.Optional(t.String()),
  updated_by: t.Optional(t.String({ format: 'uuid' })),
})

export const ConnectorRolloutFinalizeRequestBodySchema = t.Object({
  id: t.String({ format: 'uuid' }),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: t.Optional(t.String()),
  failed_reason: t.Optional(t.String()),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: t.Optional(t.String({ format: 'uuid' })),
  retain_pins_on_cancellation: t.Optional(t.Boolean({ default: true })),
})

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = t.Object({
  id: t.String({ format: 'uuid' }),
})

export const ConnectorRolloutActorSyncInfoResponseSchema = t.Object({
  data: t.Object({
    actor_selection_info: t.Optional(ConnectorRolloutActorSelectionInfoSchema),
    syncs: t.Optional(t.Record(t.String(), ConnectorRolloutActorSyncInfoSchema)),
  }),
})

export const ConnectorRolloutManualRolloutResponseSchema = t.Object({
  status: t.Optional(t.String()),
})

export const ConnectorRolloutManualFinalizeResponseSchema = t.Object({
  status: t.Optional(t.String()),
})

export const ConnectorRolloutFinalizeResponseSchema = t.Object({ data: ConnectorRolloutReadSchema })

export const ConnectorRolloutManualStartRequestBodySchema = t.Object({
  docker_repository: t.String(),
  docker_image_tag: t.String(),
  actor_definition_id: t.String({ format: 'uuid' }),
  updated_by: t.String({ format: 'uuid' }),
  rollout_strategy: ConnectorRolloutStrategySchema,
  initial_rollout_pct: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  final_target_rollout_pct: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 100 })),
  migrate_pins: t.Optional(t.Boolean({ default: true })),
  filters: t.Optional(ConnectorRolloutFiltersSchema),
})

export const ConnectorRolloutManualRolloutRequestBodySchema = t.Object({
  docker_repository: t.String(),
  docker_image_tag: t.String(),
  actor_definition_id: t.String({ format: 'uuid' }),
  id: t.String({ format: 'uuid' }),
  updated_by: t.String({ format: 'uuid' }),
  actor_ids: t.Optional(t.Array(ActorIdSchema)),
  target_percentage: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100 })),
  migrate_pins: t.Optional(t.Boolean({ default: true })),
  filters: t.Optional(ConnectorRolloutFiltersSchema),
})

export const ConnectorRolloutManualFinalizeRequestBodySchema = t.Object({
  docker_repository: t.String(),
  docker_image_tag: t.String(),
  actor_definition_id: t.String({ format: 'uuid' }),
  id: t.String({ format: 'uuid' }),
  updated_by: t.String({ format: 'uuid' }),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: t.Optional(t.String()),
  failed_reason: t.Optional(t.String()),
  retain_pins_on_cancellation: t.Optional(t.Boolean({ default: true })),
})

export const OrganizationIsEntitledRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  feature_id: t.String(),
})

export const OrganizationIsEntitledResponseSchema = t.Object({
  feature_id: t.String(),
  is_entitled: t.Boolean(),
  access_denied_reason: t.Optional(t.String()),
  feature_name: t.Optional(t.String()),
  value: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
    }),
  ),
  is_unlimited: t.Optional(
    t.Boolean({
      description: 'True when the entitlement is a granted numeric entitlement that is unlimited.',
    }),
  ),
})

export const GetEntitlementsByOrganizationIdRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
})

export const GetEntitlementsByOrganizationIdResponseSchema = t.Object({
  entitlements: t.Array(OrganizationIsEntitledResponseSchema),
})

export const EntitlementPlanInfoSchema = t.Object({ plan_id: t.String(), plan_name: t.String() })

export const ListAllEntitlementPlansResponseSchema = t.Object({
  plans: t.Array(EntitlementPlanInfoSchema),
})

export const UpdateOrganizationEntitlementPlanRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  plan_name: t.UnionEnum(
    [
      'CORE',
      'STANDARD',
      'STANDARD_TRIAL',
      'PRO',
      'PARTNER',
      'POV',
      'FLEX',
      'EMBEDDED_PAYG',
      'EMBEDDED_ANNUAL_COMMITMENT',
    ],
    { default: undefined },
  ),
})

export const UpdateOrganizationEntitlementPlanResponseSchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  plan_name: t.String(),
})

export const DomainVerificationCreateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  domain: t.String(),
})

export const DomainVerificationResponseSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  organizationId: t.String({ format: 'uuid' }),
  domain: t.String(),
  verificationMethod: t.UnionEnum(['DNS_TXT', 'LEGACY'], { default: undefined }),
  status: t.UnionEnum(['PENDING', 'VERIFIED', 'FAILED', 'EXPIRED'], { default: undefined }),
  dnsRecordName: t.Optional(t.Union([t.String(), t.Null()])),
  dnsRecordValue: t.Optional(t.Union([t.String(), t.Null()])),
  attempts: t.Integer({ maximum: 9007199254740991 }),
  expiresAt: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  verifiedAt: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  lastCheckedAt: t.Optional(
    t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  ),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const DomainVerificationListResponseSchema = t.Object({
  domainVerifications: t.Array(DomainVerificationResponseSchema),
})

export const AirbyteReleaseCreateRequestBodySchema = t.Object({
  version: t.String({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: t.String({ description: 'Full commit SHA the release was built from.' }),
  publishedAt: t.Date({ description: 'When chart publication completed.' }),
})

export const AirbyteReleaseReadSchema = t.Object({
  version: t.String({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: t.String({ description: 'Full commit SHA the release was built from.' }),
  publishedAt: t.Date({ description: 'When chart publication completed.' }),
})

export const CustomerIdSchema = t.String({ format: 'uuid' })

export const NotificationTypeSchema = t.UnionEnum(['slack', 'customerio'], { default: undefined })

export const SlackNotificationConfigurationSchema = t.Object({ webhook: t.String() })

export const CustomerioNotificationConfigurationSchema = t.Object({})

export const NotificationSchema = t.Object({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: t.Boolean({ default: false }),
  sendOnFailure: t.Boolean({ default: true }),
  slackConfiguration: t.Optional(SlackNotificationConfigurationSchema),
  customerioConfiguration: t.Optional(CustomerioNotificationConfigurationSchema),
})

export const NotificationItemSchema = t.Object({
  notificationType: t.Optional(t.Array(NotificationTypeSchema)),
  slackConfiguration: t.Optional(SlackNotificationConfigurationSchema),
  customerioConfiguration: t.Optional(CustomerioNotificationConfigurationSchema),
})

export const NotificationSettingsSchema = t.Object({
  sendOnSuccess: t.Optional(NotificationItemSchema),
  sendOnFailure: t.Optional(NotificationItemSchema),
  sendOnSyncDisabled: t.Optional(NotificationItemSchema),
  sendOnSyncDisabledWarning: t.Optional(NotificationItemSchema),
  sendOnConnectionUpdate: t.Optional(NotificationItemSchema),
  sendOnConnectionUpdateActionRequired: t.Optional(NotificationItemSchema),
  sendOnBreakingChangeWarning: t.Optional(NotificationItemSchema),
  sendOnBreakingChangeSyncsDisabled: t.Optional(NotificationItemSchema),
  sendOnConnectionSyncQueued: t.Optional(NotificationItemSchema),
})

export const WebhookConfigWriteSchema = t.Object({
  id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
    }),
  ),
  name: t.Optional(
    t.String({ description: 'human readable name for this webhook e.g. for UI display.' }),
  ),
  authToken: t.Optional(
    t.String({
      description:
        'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
    }),
  ),
  validationUrl: t.Optional(
    t.String({
      description:
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
    }),
  ),
  customDbtHost: t.Optional(
    t.String({
      description:
        'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
    }),
  ),
})

export const OrganizationIdSchema = t.String({ format: 'uuid' })

export const WorkspaceCreateSchema = t.Object({
  email: t.Optional(t.String({ format: 'email' })),
  anonymousDataCollection: t.Optional(t.Boolean()),
  name: t.String(),
  news: t.Optional(t.Boolean()),
  securityUpdates: t.Optional(t.Boolean()),
  notifications: t.Optional(t.Array(NotificationSchema)),
  notificationSettings: t.Optional(NotificationSettingsSchema),
  displaySetupWizard: t.Optional(t.Boolean()),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  webhookConfigs: t.Optional(t.Array(WebhookConfigWriteSchema)),
  organizationId: OrganizationIdSchema,
})

export const WorkspaceCreateWithIdSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  email: t.Optional(t.String({ format: 'email' })),
  anonymousDataCollection: t.Optional(t.Boolean()),
  name: t.String(),
  news: t.Optional(t.Boolean()),
  securityUpdates: t.Optional(t.Boolean()),
  notifications: t.Optional(t.Array(NotificationSchema)),
  notificationSettings: t.Optional(NotificationSettingsSchema),
  displaySetupWizard: t.Optional(t.Boolean()),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  webhookConfigs: t.Optional(t.Array(WebhookConfigWriteSchema)),
  organizationId: t.Optional(OrganizationIdSchema),
})

export const NotificationTriggerSchema = t.UnionEnum(
  [
    'sync_success',
    'sync_failure',
    'sync_disabled',
    'sync_disabled_warning',
    'connection_update',
    'connection_update_action_required',
    'breaking_change_warning',
    'breaking_change_syncs_disabled',
    'connection_sync_queued',
  ],
  { default: undefined },
)

export const NotificationReadSchema = t.Object({
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
  message: t.Optional(t.String()),
})

export const WorkspaceIdRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: t.Optional(t.Boolean()),
})

export const WorkspaceIdActorDefinitionRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: t.Optional(t.Boolean()),
  filterByUsed: t.Optional(t.Boolean({ default: false })),
})

export const PaginationSchema = t.Object({
  pageSize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rowOffset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TagIdSchema = t.String({ format: 'uuid' })

export const ListConnectionsForWorkspacesRequestBodySchema = t.Object({
  workspaceIds: t.Array(WorkspaceIdSchema),
  userId: t.String({ format: 'uuid' }),
  pagination: t.Optional(PaginationSchema),
  includeDeleted: t.Optional(t.Boolean({ default: false })),
  tagIds: t.Optional(t.Array(TagIdSchema)),
})

export const ListResourcesForWorkspacesRequestBodySchema = t.Object({
  workspaceIds: t.Array(WorkspaceIdSchema),
  includeDeleted: t.Optional(t.Boolean({ default: false })),
  pagination: PaginationSchema,
  nameContains: t.Optional(t.String()),
})

export const WebhookConfigReadSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    name: t.Optional(t.String({ description: 'human-readable name e.g. for display in UI' })),
    customDbtHost: t.Optional(
      t.String({ description: 'If this is a dbt Cloud webhook, this is the custom host' }),
    ),
  },
  { description: 'the readable info for a webhook config; omits sensitive info e.g. auth token' },
)

export const LimitSchema = t.Object({
  current: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  max: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Absent when the dimension has no limit.',
    }),
  ),
})

export const WorkspaceLimitsSchema = t.Object({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
})

export const WorkspaceReadSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  email: t.Optional(t.String({ format: 'email' })),
  name: t.String(),
  slug: t.String(),
  initialSetupComplete: t.Boolean(),
  displaySetupWizard: t.Optional(t.Boolean()),
  anonymousDataCollection: t.Optional(t.Boolean()),
  news: t.Optional(t.Boolean()),
  securityUpdates: t.Optional(t.Boolean()),
  notifications: t.Optional(t.Array(NotificationSchema)),
  notificationSettings: t.Optional(NotificationSettingsSchema),
  firstCompletedSync: t.Optional(t.Boolean()),
  feedbackDone: t.Optional(t.Boolean()),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  webhookConfigs: t.Optional(t.Array(WebhookConfigReadSchema)),
  organizationId: OrganizationIdSchema,
  tombstone: t.Optional(t.Boolean()),
  workspaceLimits: t.Optional(WorkspaceLimitsSchema),
})

export const WorkspaceReadListSchema = t.Object({
  workspaces: t.Array(WorkspaceReadSchema),
  total_workspace_count: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
    }),
  ),
})

export const TimeWindowRequestBodySchema = t.Object(
  {
    timeWindowInHours: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Time window value (in hours), e.g. 48',
    }),
  },
  {
    description:
      'Input to filter workspaces with most recently running jobs within the given time window',
  },
)

export const WorkspaceIdListSchema = t.Object(
  { workspaceIds: t.Array(WorkspaceIdSchema) },
  { description: 'List of workspace IDs' },
)

export const WorkspaceUpdateNameSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
})

export const WorkspaceUpdateOrganizationSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export const EmailNotificationConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean()) },
  { description: 'Configures an email notification.' },
)

export const WebhookNotificationConfigSchema = t.Object(
  { enabled: t.Optional(t.Boolean()), url: t.Optional(t.String()) },
  { description: 'Configures a webhook notification.' },
)

export const NotificationConfigSchema = t.Object(
  {
    email: t.Optional(EmailNotificationConfigSchema),
    webhook: t.Optional(WebhookNotificationConfigSchema),
  },
  { description: 'Configures a notification.' },
)

export const NotificationsConfigSchema = t.Object(
  {
    failure: t.Optional(NotificationConfigSchema),
    success: t.Optional(NotificationConfigSchema),
    connectionUpdate: t.Optional(NotificationConfigSchema),
    connectionUpdateActionRequired: t.Optional(NotificationConfigSchema),
    syncDisabled: t.Optional(NotificationConfigSchema),
    syncDisabledWarning: t.Optional(NotificationConfigSchema),
  },
  { description: 'Configures workspace notifications.' },
)

export const WorkspaceUpdateSchema = t.Object(
  {
    workspaceId: WorkspaceIdSchema,
    name: t.Optional(t.String()),
    email: t.Optional(t.String({ format: 'email' })),
    initialSetupComplete: t.Optional(t.Boolean()),
    displaySetupWizard: t.Optional(t.Boolean()),
    anonymousDataCollection: t.Optional(t.Boolean()),
    news: t.Optional(t.Boolean()),
    securityUpdates: t.Optional(t.Boolean()),
    notifications: t.Optional(t.Array(NotificationSchema)),
    notificationSettings: t.Optional(NotificationSettingsSchema),
    notificationsConfig: t.Optional(NotificationsConfigSchema),
    dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
    webhookConfigs: t.Optional(
      t.Union([
        t.Array(WebhookConfigWriteSchema, {
          description:
            'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  },
)

export const WorkspaceGetDbtJobsRequestSchema = t.Object(
  {
    workspaceId: WorkspaceIdSchema,
    dbtConfigId: t.String({
      format: 'uuid',
      description:
        'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
    }),
  },
  { description: 'Get the available dbt Cloud jobs associated with the given workspace config.' },
)

export const DbtCloudJobInfoSchema = t.Object(
  {
    accountId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The account id associated with the job',
    }),
    jobId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The the specific job id returned by the dbt Cloud API',
    }),
    jobName: t.String({
      description: 'The human-readable name of the job returned by the dbt Cloud API',
    }),
  },
  { description: 'A dbt Cloud job' },
)

export const WorkspaceGetDbtJobsResponseSchema = t.Object(
  { availableDbtJobs: t.Array(DbtCloudJobInfoSchema) },
  { description: 'The available dbt Cloud jobs for the requested workspace config' },
)

export const ConsumptionTimeWindowSchema = t.UnionEnum(['lastMonth', 'lastSixMonths', 'lastYear'], {
  default: 'lastMonth',
})

export const WorkspaceUsageRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export const ConnectionIdSchema = t.String({ format: 'uuid' })

export const NamespaceDefinitionTypeSchema = t.UnionEnum(
  ['source', 'destination', 'customformat'],
  { description: 'Method used for computing final namespace in destination', default: undefined },
)

export const SourceIdSchema = t.String({ format: 'uuid' })

export const DestinationIdSchema = t.String({ format: 'uuid' })

export const OperationIdSchema = t.String({ format: 'uuid' })

export const StreamJsonSchemaSchema = t.Object(
  {},
  { description: 'Stream schema using Json Schema specs.' },
)

export const SyncModeSchema = t.UnionEnum(['full_refresh', 'incremental'], { default: undefined })

export const AirbyteStreamSchema = t.Object(
  {
    name: t.String({ description: "Stream's name." }),
    jsonSchema: t.Optional(StreamJsonSchemaSchema),
    supportedSyncModes: t.Optional(t.Array(SyncModeSchema)),
    sourceDefinedCursor: t.Optional(
      t.Boolean({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    defaultCursorField: t.Optional(
      t.Array(t.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    sourceDefinedPrimaryKey: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    isResumable: t.Optional(t.Boolean()),
    isFileBased: t.Optional(t.Boolean({ description: 'If the stream supports FileReference.' })),
  },
  { additionalProperties: false, description: 'the immutable schema defined by the source' },
)

export const DestinationSyncModeSchema = t.UnionEnum(
  ['append', 'overwrite', 'append_dedup', 'overwrite_dedup', 'update', 'soft_delete'],
  { default: undefined },
)

export const SelectedFieldInfoSchema = t.Object(
  { fieldPath: t.Optional(t.Array(t.String())) },
  {
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  },
)

export const SelectedFieldsSchema = t.Array(SelectedFieldInfoSchema, {
  description: 'Paths to the fields that will be included in the configured catalog.',
})

export const StreamMapperTypeSchema = t.UnionEnum(
  ['hashing', 'field-renaming', 'row-filtering', 'encryption', 'field-filtering'],
  { default: undefined },
)

export const HashingMapperConfigurationSchema = t.Object(
  {
    fieldNameSuffix: t.String({
      title: 'Field name suffix',
      description: 'The suffix to append to the field name after hashing.',
    }),
    method: t.UnionEnum(['MD2', 'MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512'], {
      title: 'Hashing method',
      description: 'The hashing algorithm to use.',
      default: undefined,
    }),
    targetField: t.String({
      title: 'Original Field Name',
      description: 'The name of the field to be hashed.',
    }),
  },
  { title: 'Hashing' },
)

export const FieldFilteringMapperConfigurationSchema = t.Object(
  {
    targetField: t.String({
      title: 'The Field to Filter',
      description: 'The name of the field to filter.',
    }),
  },
  { title: 'Field Filtering' },
)

export const FieldRenamingMapperConfigurationSchema = t.Object(
  {
    newFieldName: t.String({
      title: 'New Field Name',
      description: 'The new name for the field after renaming.',
    }),
    originalFieldName: t.String({
      title: 'Original Field Name',
      description: 'The current name of the field to rename.',
    }),
  },
  { title: 'Field Renaming' },
)

export const RowFilteringOperationTypeSchema = t.UnionEnum(['EQUAL', 'NOT'], { default: undefined })

export const RowFilteringOperationEqualSchema = t.Object(
  {
    comparisonValue: t.String({
      title: 'Comparison Value',
      description: 'The value to compare the field against.',
    }),
    fieldName: t.String({
      title: 'Field Name',
      description: 'The name of the field to apply the operation on.',
    }),
    type: RowFilteringOperationTypeSchema,
  },
  { title: 'EQUAL' },
)

export const RowFilteringOperationSchema = t.Recursive((Self) =>
  t.Union([
    RowFilteringOperationEqualSchema,
    t.Object(
      {
        conditions: t.Array(Self, {
          minItems: 1,
          title: 'Sub-Conditions (NOT)',
          description: 'Conditions to evaluate with the NOT operator.',
        }),
        type: RowFilteringOperationTypeSchema,
      },
      { title: 'NOT' },
    ),
  ]),
)

export const RowFilteringOperationNotSchema = t.Object(
  {
    conditions: t.Array(RowFilteringOperationSchema, {
      minItems: 1,
      title: 'Sub-Conditions (NOT)',
      description: 'Conditions to evaluate with the NOT operator.',
    }),
    type: RowFilteringOperationTypeSchema,
  },
  { title: 'NOT' },
)

export const RowFilteringMapperConfigurationSchema = t.Object(
  { conditions: RowFilteringOperationSchema },
  { title: 'Row Filtering' },
)

export const EncryptionMapperAlgorithmSchema = t.UnionEnum(['RSA', 'AES'], { default: undefined })

export const EncryptionMapperRSAConfigurationSchema = t.Object(
  {
    algorithm: EncryptionMapperAlgorithmSchema,
    fieldNameSuffix: t.String(),
    publicKey: t.String(),
    targetField: t.String(),
  },
  { title: 'Encryption - RSA' },
)

export const EncryptionMapperAESConfigurationSchema = t.Object(
  {
    algorithm: EncryptionMapperAlgorithmSchema,
    fieldNameSuffix: t.String(),
    key: t.String(),
    mode: t.UnionEnum(['CBC', 'CFB', 'OFB', 'CTR', 'GCM', 'ECB'], { default: undefined }),
    padding: t.UnionEnum(['NoPadding', 'PKCS5Padding'], { default: undefined }),
    targetField: t.String(),
  },
  { title: 'Encryption - AES' },
)

export const EncryptionMapperConfigurationSchema = t.Union(
  [EncryptionMapperRSAConfigurationSchema, EncryptionMapperAESConfigurationSchema],
  { title: 'Encryption' },
)

export const MapperConfigurationSchema = t.Union(
  [
    HashingMapperConfigurationSchema,
    FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfigurationSchema,
    RowFilteringMapperConfigurationSchema,
    EncryptionMapperConfigurationSchema,
  ],
  { description: 'The values required to configure the mapper.' },
)

export const ConfiguredStreamMapperSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
})

export const AirbyteStreamConfigurationSchema = t.Object(
  {
    syncMode: SyncModeSchema,
    cursorField: t.Optional(
      t.Array(t.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: t.Optional(t.String({ description: 'Namespace of the stream.' })),
    primaryKey: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    aliasName: t.Optional(
      t.String({ description: 'Alias name to the stream to be used in the destination' }),
    ),
    selected: t.Optional(
      t.Boolean({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    suggested: t.Optional(
      t.Boolean({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    destinationObjectName: t.Optional(
      t.String({
        description:
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
      }),
    ),
    includeFiles: t.Optional(
      t.Boolean({
        description: 'Should the sync move raw files from the source to the destination?',
      }),
    ),
    fieldSelectionEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    selectedFields: t.Optional(SelectedFieldsSchema),
    hashedFields: t.Optional(SelectedFieldsSchema),
    mappers: t.Optional(
      t.Array(ConfiguredStreamMapperSchema, {
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      }),
    ),
    minimumGenerationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The minimum generation Id of the stream',
      }),
    ),
    generationId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Generation Id of the stream',
      }),
    ),
    syncId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Sync id of the stream.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'the mutable part of the stream to configure the destination',
  },
)

export const AirbyteStreamAndConfigurationSchema = t.Object(
  { stream: t.Optional(AirbyteStreamSchema), config: t.Optional(AirbyteStreamConfigurationSchema) },
  {
    additionalProperties: false,
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  },
)

export const AirbyteCatalogSchema = t.Object(
  { streams: t.Array(AirbyteStreamAndConfigurationSchema) },
  { description: 'describes the available schema (catalog).' },
)

export const ConnectionScheduleSchema = t.Object(
  {
    units: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    timeUnit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks', 'months'], { default: undefined }),
  },
  { description: 'if null, then no schedule is set.' },
)

export const ConnectionScheduleTypeSchema = t.UnionEnum(['manual', 'basic', 'cron'], {
  description: 'determine how the schedule data should be interpreted',
  default: undefined,
})

export const ConnectionScheduleDataSchema = t.Object(
  {
    basicSchedule: t.Optional(
      t.Object({
        timeUnit: t.UnionEnum(['minutes', 'hours', 'days', 'weeks', 'months'], {
          default: undefined,
        }),
        units: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      }),
    ),
    cron: t.Optional(t.Object({ cronExpression: t.String(), cronTimeZone: t.String() })),
  },
  { description: 'schedule for when the the connection should run, per the schedule type' },
)

export const ConnectionStatusSchema = t.UnionEnum(['active', 'inactive', 'deprecated', 'locked'], {
  description:
    'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  default: undefined,
})

export const ResourceRequirementsSchema = t.Object(
  {
    cpu_request: t.Optional(t.String()),
    cpu_limit: t.Optional(t.String()),
    memory_request: t.Optional(t.String()),
    memory_limit: t.Optional(t.String()),
    ephemeral_storage_request: t.Optional(t.String()),
    ephemeral_storage_limit: t.Optional(t.String()),
  },
  {
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  },
)

export const NonBreakingChangesPreferenceSchema = t.UnionEnum(
  ['ignore', 'disable', 'propagate_columns', 'propagate_fully'],
  { default: undefined },
)

export const SchemaChangeBackfillPreferenceSchema = t.UnionEnum(['enabled', 'disabled'], {
  default: undefined,
})

export const TagSchema = t.Object(
  { tagId: TagIdSchema, workspaceId: WorkspaceIdSchema, name: t.String(), color: t.String() },
  {
    description:
      'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  },
)

export const ConnectionReadSchema = t.Object({
  connectionId: ConnectionIdSchema,
  name: t.String(),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  syncCatalog: AirbyteCatalogSchema,
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: t.Optional(
    t.Union([
      t.String({ description: 'Optional reason explaining the current status of the connection' }),
      t.Null(),
    ]),
  ),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
  breakingChange: t.Boolean(),
  notifySchemaChanges: t.Optional(t.Boolean()),
  notifySchemaChangesByEmail: t.Optional(t.Boolean()),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  created_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
  workspaceId: t.Optional(WorkspaceIdSchema),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  tags: t.Optional(t.Array(TagSchema)),
  onDemandEnabled: t.Optional(
    t.Boolean({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  ),
  enableIndexing: t.Optional(
    t.Boolean({ description: 'Whether Fusion indexing is enabled for this connection.' }),
  ),
})

export const SourceDefinitionIdSchema = t.String({ format: 'uuid' })

export const SourceConfigurationSchema = t.Object(
  {},
  {
    example: { user: 'charles' },
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
  },
)

export const DeadlineActionSchema = t.UnionEnum(['auto_upgrade', 'disable'], { default: undefined })

export const ActorDefinitionBreakingChangeSchema = t.Object({
  version: t.String(),
  message: t.String(),
  upgradeDeadline: t.Date(),
  migrationDocumentationUrl: t.String(),
  deadlineAction: t.Optional(DeadlineActionSchema),
})

export const ActorDefinitionVersionBreakingChangesSchema = t.Object({
  upcomingBreakingChanges: t.Array(ActorDefinitionBreakingChangeSchema),
  minUpgradeDeadline: t.Date(),
  deadlineAction: t.Optional(DeadlineActionSchema),
})

export const SupportStateSchema = t.UnionEnum(['supported', 'unsupported', 'deprecated'], {
  default: undefined,
})

export const ActorStatusSchema = t.UnionEnum(['active', 'inactive'], {
  description:
    'An actor(source/destination) is active if it has at least one active or manual connection.',
  default: undefined,
})

export const JobTypeSchema = t.UnionEnum(
  [
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ],
  {
    description: 'enum that describes the different types of jobs that the platform runs.',
    default: undefined,
  },
)

export const JobTypeResourceLimitSchema = t.Object(
  { jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema },
  {
    additionalProperties: false,
    description:
      'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  },
)

export const ScopedResourceRequirementsSchema = t.Object(
  {
    default: t.Optional(ResourceRequirementsSchema),
    jobSpecific: t.Optional(t.Array(JobTypeResourceLimitSchema)),
  },
  {
    additionalProperties: false,
    description:
      'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  },
)

export const SourceReadSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: t.String(),
  sourceName: t.String(),
  icon: t.Optional(t.String()),
  isVersionOverrideApplied: t.Optional(t.Boolean()),
  isEntitled: t.Optional(t.Boolean()),
  breakingChanges: t.Optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: t.Optional(SupportStateSchema),
  status: t.Optional(ActorStatusSchema),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  isDraft: t.Optional(t.Boolean()),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  numConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastSync: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  connectionJobStatuses: t.Optional(
    t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      description: 'Map of job status to count of connections whose latest job has that status',
    }),
  ),
})

export const SupportLevelSchema = t.UnionEnum(['community', 'certified', 'archived', 'none'], {
  default: undefined,
})

export const ReleaseStageSchema = t.UnionEnum(['alpha', 'beta', 'generally_available', 'custom'], {
  default: undefined,
})

export const ISO8601DateTimeSchema = t.Date()

export const SourceDefinitionReadSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.Optional(t.String({ format: 'uri' })),
  icon: t.Optional(t.String()),
  protocolVersion: t.Optional(
    t.String({ description: 'The Airbyte Protocol version supported by the connector' }),
  ),
  custom: t.Optional(
    t.Boolean({ description: 'Whether the connector is custom or not', default: false }),
  ),
  enterprise: t.Optional(
    t.Boolean({ description: 'Whether the connector is an enterprise connector', default: false }),
  ),
  supportLevel: t.Optional(SupportLevelSchema),
  releaseStage: t.Optional(ReleaseStageSchema),
  releaseDate: t.Optional(
    t.Date({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  sourceType: t.Optional(
    t.UnionEnum(['api', 'file', 'database', 'custom'], { default: undefined }),
  ),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
  maxSecondsBetweenMessages: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
    }),
  ),
  lastPublished: t.Optional(ISO8601DateTimeSchema),
  cdkVersion: t.Optional(
    t.String({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  metrics: t.Optional(t.Object({}, { description: 'Public metrics for the connector' })),
  language: t.Optional(t.String({ description: 'The language the connector is written in' })),
})

export const DestinationDefinitionIdSchema = t.String({ format: 'uuid' })

export const DestinationConfigurationSchema = t.Object(
  {},
  {
    example: { user: 'charles' },
    description:
      'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
  },
)

export const DestinationReadSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: t.String(),
  destinationName: t.String(),
  icon: t.Optional(t.String()),
  isVersionOverrideApplied: t.Optional(t.Boolean()),
  isEntitled: t.Optional(t.Boolean()),
  breakingChanges: t.Optional(ActorDefinitionVersionBreakingChangesSchema),
  supportState: t.Optional(SupportStateSchema),
  status: t.Optional(ActorStatusSchema),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  isDraft: t.Optional(t.Boolean()),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  numConnections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lastSync: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  connectionJobStatuses: t.Optional(
    t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      description: 'Map of job status to count of connections whose latest job has that status',
    }),
  ),
})

export const DestinationDefinitionReadSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  protocolVersion: t.Optional(
    t.String({ description: 'The Airbyte Protocol version supported by the connector' }),
  ),
  custom: t.Optional(
    t.Boolean({ description: 'Whether the connector is custom or not', default: false }),
  ),
  enterprise: t.Optional(
    t.Boolean({ description: 'Whether the connector is an enterprise connector', default: false }),
  ),
  supportLevel: t.Optional(SupportLevelSchema),
  releaseStage: t.Optional(ReleaseStageSchema),
  releaseDate: t.Optional(
    t.Date({
      description: 'The date when this connector was first released, in yyyy-mm-dd format.',
    }),
  ),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
  lastPublished: t.Optional(ISO8601DateTimeSchema),
  cdkVersion: t.Optional(
    t.String({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  metrics: t.Optional(t.Object({}, { description: 'Public metrics for the connector' })),
  language: t.Optional(t.String({ description: 'The language the connector is written in' })),
  supportsDataActivation: t.Optional(
    t.Boolean({ description: 'Whether the connector supports data activation' }),
  ),
})

export const TimeframeUsageSchema = t.Object({
  timeframeStart: t.String(),
  timeframeEnd: t.String(),
  quantity: t.Number({ format: 'double' }),
})

export const UsageBucketSchema = t.Object({
  free: t.Array(TimeframeUsageSchema),
  regular: t.Array(TimeframeUsageSchema),
  internal: t.Array(TimeframeUsageSchema),
})

export const ConnectionUsageReadSchema = t.Object({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
})

export const WorkspaceUsageReadSchema = t.Object({ data: t.Array(ConnectionUsageReadSchema) })

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export const WorkspaceDataWorkerAvailabilityReadSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: t.Boolean({
    description: 'Whether the Data Worker capacity available to this workspace is exhausted.',
  }),
  enforcementEnabled: t.Boolean({
    description:
      "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
  }),
  currentDataWorkers: t.Number({
    format: 'double',
    description: 'Data Worker usage counted against the committed capacity below.',
  }),
  committedDataWorkers: t.Number({
    format: 'double',
    description: 'Committed Data Worker capacity available to this workspace.',
  }),
})

export const WorkspaceGiveFeedbackSchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const WebBackendWorkspaceStateSchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const WebBackendWorkspaceStateResultSchema = t.Object({
  hasConnections: t.Boolean(),
  hasSources: t.Boolean(),
  hasDestinations: t.Boolean(),
})

export const WebBackendConnectionStatusCountsSchema = t.Object({
  running: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections currently running/syncing',
  }),
  queued: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections currently queued and waiting to start',
  }),
  healthy: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections with last sync succeeded',
  }),
  failed: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections with last sync failed/cancelled/incomplete',
  }),
  paused: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections that are inactive',
  }),
  notSynced: t.Integer({
    maximum: 9007199254740991,
    description: 'Number of connections that have not yet synced',
  }),
})

export const SlugRequestBodySchema = t.Object({ slug: t.String() })

export const ConnectorBuilderProjectIdSchema = t.String({ format: 'uuid' })

export const DeclarativeManifestSchema = t.Object(
  {},
  { description: 'Low code CDK manifest JSON object' },
)

export const DeclarativeManifestBaseImageReadSchema = t.Object(
  { baseImage: t.Optional(t.String()) },
  { description: 'Base image associated with a declarative manifest' },
)

export const ManifestVersionSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const DeclarativeManifestReadSchema = t.Object({
  manifest: t.Optional(DeclarativeManifestSchema),
  isDraft: t.Optional(t.Boolean()),
  version: t.Optional(ManifestVersionSchema),
  description: t.Optional(t.String()),
})

export const DeclarativeManifestRequestBodySchema = t.Object({
  manifest: DeclarativeManifestSchema,
})

export const NullableActorDefinitionVersionIdSchema = t.Union([
  t.String({ format: 'uuid' }),
  t.Null(),
])

export const ConnectorBuilderProjectDetailsSchema = t.Object({
  name: t.String(),
  draftManifest: t.Optional(DeclarativeManifestSchema),
  yamlManifest: t.Optional(t.String()),
  componentsFileContent: t.Optional(t.String()),
  baseActorDefinitionVersionId: t.Optional(NullableActorDefinitionVersionIdSchema),
  contributionPullRequestUrl: t.Optional(t.Union([t.String(), t.Null()])),
  contributionActorDefinitionId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const ActorDefinitionIdSchema = t.String({
  format: 'uuid',
  description: 'A unique identifier for an actor definition.',
})

export const BaseActorDefinitionVersionInfoSchema = t.Object({
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  actorDefinitionId: ActorDefinitionIdSchema,
  icon: t.Optional(t.String()),
  documentationUrl: t.Optional(t.String()),
})

export const ContributionInfoSchema = t.Object({
  pullRequestUrl: t.String(),
  actorDefinitionId: ActorDefinitionIdSchema,
})

export const ConnectorBuilderProjectDetailsReadSchema = t.Object({
  name: t.String(),
  builderProjectId: ConnectorBuilderProjectIdSchema,
  sourceDefinitionId: t.Optional(SourceDefinitionIdSchema),
  activeDeclarativeManifestVersion: t.Optional(ManifestVersionSchema),
  hasDraft: t.Boolean(),
  updatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Absent when reading a specific manifest version of the project.',
    }),
  ),
  baseActorDefinitionVersionInfo: t.Optional(BaseActorDefinitionVersionInfoSchema),
  contributionInfo: t.Optional(ContributionInfoSchema),
  componentsFileContent: t.Optional(t.String()),
})

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  version: t.Optional(ManifestVersionSchema),
})

export const ConnectorBuilderProjectForkRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
})

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export const ConnectorBuilderProjectWithWorkspaceIdSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export const BuilderProjectForDefinitionRequestBodySchema = t.Object({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const BuilderProjectForDefinitionResponseSchema = t.Object({
  builderProjectId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  workspaceId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const ConnectorBuilderProjectTestingValuesSchema = t.Object(
  {},
  { description: 'The config blob containing the user inputs for testing' },
)

export const ConnectorBuilderProjectReadSchema = t.Object({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  declarativeManifest: t.Optional(DeclarativeManifestReadSchema),
  testingValues: t.Optional(ConnectorBuilderProjectTestingValuesSchema),
})

export const ConnectorBuilderProjectReadListSchema = t.Object({
  projects: t.Array(ConnectorBuilderProjectDetailsReadSchema),
})

export const SourceDefinitionSpecificationSchema = t.Object(
  {},
  {
    example: { user: { type: 'string' } },
    description:
      'The specification for what values are required to configure the sourceDefinition.',
  },
)

export const DeclarativeSourceManifestSchema = t.Object({
  description: t.String(),
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
})

export const ConnectorBuilderPublishRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: t.String(),
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: t.Optional(t.String()),
})

export const ConnectorBuilderProjectTestingValuesUpdateSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
})

export const ConnectorBuilderProjectStreamReadRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: t.String({ description: 'Name of the stream to read' }),
  customComponentsCode: t.Optional(
    t.String({ description: 'Custom components python code to use during source execution' }),
  ),
  formGeneratedManifest: t.Optional(
    t.Boolean({
      description:
        'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
      default: false,
    }),
  ),
  recordLimit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 10000,
      description:
        'Maximum number of records that will be returned to the client from connector builder test reads',
      default: 1000,
    }),
  ),
  pageLimit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 20,
      description:
        'Maximum number of pages that will be returned to the client from connector builder test reads',
      default: 5,
    }),
  ),
  sliceLimit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 20,
      description:
        'Maximum number of slices that will be returned to the client from connector builder test reads',
      default: 5,
    }),
  ),
  state: t.Optional(
    t.Array(
      t.Object(
        {},
        {
          description: 'The AirbyteStateMessage object to use as the starting state for this read',
        },
      ),
    ),
  ),
})

export const ConnectorBuilderHttpRequestSchema = t.Object({
  url: t.String({ description: 'URL that the request was sent to' }),
  parameters: t.Optional(
    t.Object(
      {},
      { description: 'The request parameters that were set on the HTTP request, if any' },
    ),
  ),
  body: t.Optional(t.String({ description: 'The body of the HTTP request, if present' })),
  headers: t.Optional(t.Object({}, { description: 'The headers of the HTTP request, if any' })),
  http_method: t.UnionEnum(['GET', 'POST', 'PUT', 'PATCH'], {
    description: 'The http method of the request ("GET", "POST", "PUT", or "PATCH")',
    default: undefined,
  }),
})

export const ConnectorBuilderHttpResponseSchema = t.Object({
  status: t.Integer({ maximum: 9007199254740991, description: 'The status of the response' }),
  body: t.Optional(t.String({ description: 'The body of the HTTP response, if present' })),
  headers: t.Optional(t.Object({}, { description: 'The headers of the HTTP response, if any' })),
})

export const ConnectorBuilderAuxiliaryRequestSchema = t.Object({
  description: t.String(),
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: t.String(),
  type: t.UnionEnum(
    ['HTTP', 'AUTH', 'PARENT_STREAM', 'ASYNC_CREATE', 'ASYNC_POLL', 'ASYNC_ABORT', 'ASYNC_DELETE'],
    { default: undefined },
  ),
})

export const ConnectorBuilderProjectStreamReadSchema = t.Object({
  logs: t.Array(
    t.Object({
      message: t.String(),
      level: t.UnionEnum(['INFO', 'WARN', 'ERROR', 'FATAL'], { default: undefined }),
      internal_message: t.Optional(t.String()),
      stacktrace: t.Optional(t.String()),
    }),
    { description: 'The LOG AirbyteMessages that were emitted during the read of this slice' },
  ),
  slices: t.Array(
    t.Object({
      pages: t.Array(
        t.Object({
          records: t.Array(t.Object({}), {
            description: 'The RECORD AirbyteMessages coming from the read operation for this page',
          }),
          request: t.Optional(ConnectorBuilderHttpRequestSchema),
          response: t.Optional(ConnectorBuilderHttpResponseSchema),
        }),
        {
          description:
            'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
        },
      ),
      slice_descriptor: t.Optional(
        t.Object(
          {},
          {
            description:
              'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
          },
        ),
      ),
      state: t.Optional(
        t.Array(
          t.Object(
            {},
            {
              description:
                'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
            },
          ),
        ),
      ),
      auxiliary_requests: t.Optional(
        t.Array(ConnectorBuilderAuxiliaryRequestSchema, {
          description:
            'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
        }),
      ),
    }),
    {
      description:
        'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    },
  ),
  test_read_limit_reached: t.Boolean({
    description:
      'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
  }),
  auxiliary_requests: t.Optional(t.Array(ConnectorBuilderAuxiliaryRequestSchema)),
  inferred_schema: t.Optional(
    t.Object(
      {},
      {
        description:
          'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
      },
    ),
  ),
  inferred_datetime_formats: t.Optional(
    t.Object(
      {},
      {
        description:
          'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
      },
    ),
  ),
  latest_config_update: t.Optional(ConnectorBuilderProjectTestingValuesSchema),
})

export const ConnectorBuilderProjectFullResolveRequestBodySchema = t.Object({
  workspaceId: t.Optional(WorkspaceIdSchema),
  builderProjectId: t.Optional(ConnectorBuilderProjectIdSchema),
  streamLimit: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 100,
      description:
        'Maximum number of generated streams that will be returned to the client from connector builder test reads',
      default: 5,
    }),
  ),
  manifest: DeclarativeManifestSchema,
})

export const ConnectorBuilderResolvedManifestSchema = t.Object({
  manifest: t.Object(
    {},
    {
      description:
        'The config-based connector manifest contents with $refs and $parameters resolved',
    },
  ),
})

export const ConnectorBuilderProjectResolveRequestBodySchema = t.Object({
  workspaceId: t.Optional(WorkspaceIdSchema),
  builderProjectId: t.Optional(ConnectorBuilderProjectIdSchema),
  manifest: DeclarativeManifestSchema,
})

export const ConnectorBuilderCapabilitiesSchema = t.Object({
  customCodeExecution: t.Boolean({ description: 'Whether custom code execution is supported' }),
})

export const CheckContributionRequestBodySchema = t.Object({
  connector_image_name: t.String({
    description: 'The id of the connector being submitted for contribution',
  }),
})

export const CheckContributionReadSchema = t.Object({
  connector_name: t.Optional(
    t.String({ description: 'The name of the connector in Github, if it exists' }),
  ),
  connector_description: t.Optional(
    t.String({ description: 'The text description of the connector in Github, if it exists' }),
  ),
  github_url: t.Optional(
    t.String({
      description: 'The Github URL of the connector in the airbyte repository, if it exists',
    }),
  ),
  connector_exists: t.Boolean({
    description: 'Indicates whether a connector already exists with the provided image name',
  }),
})

export const GenerateContributionRequestBodySchema = t.Object({
  name: t.String({ description: 'Name of the connector being contributed, e.g. Google Sheets' }),
  connector_image_name: t.String({
    description: 'The name of the connector module, e.g. source-google-sheets',
  }),
  connector_description: t.String({
    description: 'Brief description of the connector and the API it integrates',
  }),
  github_token: t.String({
    description: 'Github Personal Access Token that should be used to create the PR',
  }),
  manifest_yaml: t.String({ description: 'The connector manifest in YAML form' }),
  custom_components: t.Optional(
    t.String({ description: '(Optional) The file contents for any custom python CDK components' }),
  ),
  base_image: t.String({ description: 'The base image to use for the connector' }),
  contribution_description: t.String({
    description:
      'Message describing the content of the contribution, including any changes to the connector',
  }),
})

export const GenerateContributionResponseSchema = t.Object({
  pull_request_url: t.String({ description: 'URL of the PR that was created or updated' }),
  actor_definition_id: t.String({
    format: 'uuid',
    description: 'The definition ID of the connector that was contributed to',
  }),
})

export const AssistV1ProcessRequestBodySchema = t.Object({})

export const AssistV1ProcessSchema = t.Object({})

export const SourceDefinitionIdBodySchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const ConnectorDocumentationRequestBodySchema = t.Object({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  actorId: t.Optional(ActorIdSchema),
})

export const ConnectorDocumentationReadSchema = t.Object({ doc: t.String() })

export const SourceDefinitionIdRequestBodySchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const SourceDefinitionCreateSchema = t.Object({
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
  connectorSpecification: t.Optional(SourceDefinitionSpecificationSchema),
})

export const SourceDefinitionUpdateSchema = t.Object(
  {
    name: t.Optional(t.String()),
    sourceDefinitionId: SourceDefinitionIdSchema,
    dockerImageTag: t.String(),
    resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  },
  {
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  },
)

export const SourceDefinitionReadListSchema = t.Object({
  sourceDefinitions: t.Array(SourceDefinitionReadSchema),
})

export const EnterpriseConnectorStubSchema = t.Object({
  id: t.String({
    description:
      'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
  }),
  definitionId: t.Optional(
    t.String({
      description:
        'The id of the source definition associated with the enterprise connector, if one exists',
    }),
  ),
  name: t.String({ description: 'The name of the enterprise connector' }),
  url: t.String({
    description:
      'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
  }),
  icon: t.String({ description: "The url of the connector's icon" }),
  label: t.Optional(t.String({ description: 'The connector\'s label (ie, "enterprise")' })),
  type: t.Optional(t.String({ description: 'The connector\'s type (ie, "enterprise_source")' })),
})

export const EnterpriseConnectorStubsReadListSchema = t.Object({
  enterpriseConnectorStubs: t.Array(EnterpriseConnectorStubSchema, {
    description: 'A list of source stubs fetched from a JSON file.',
  }),
})

export const ScopeIdSchema = t.String({ format: 'uuid' })

export const ScopeTypeSchema = t.UnionEnum(['workspace', 'organization'], { default: undefined })

export const CustomSourceDefinitionCreateSchema = t.Object({
  workspaceId: t.Optional(WorkspaceIdSchema),
  scopeId: t.Optional(ScopeIdSchema),
  scopeType: t.Optional(ScopeTypeSchema),
  sourceDefinition: SourceDefinitionCreateSchema,
})

export const SourceDefinitionIdWithWorkspaceIdSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const ActorDefinitionIdWithScopeSchema = t.Object({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
})

export const ActorDefinitionSpecSchema = t.Object({
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
})

export const ActorUpdateRequestSchema = t.Object({
  actorType: ActorTypeSchema,
  actorDefinitionId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The actor definition ID (null for create operations, required for updates)',
    }),
  ),
  imageName: t.String({ description: 'The Docker image name/repository' }),
  imageTag: t.String({ description: 'The Docker image tag' }),
})

export const ActorDefinitionMetadataSchema = t.Object({
  name: t.Optional(t.String({ description: 'The name of the actor definition' })),
  icon: t.Optional(t.String({ description: 'URL or path to the icon' })),
  documentationUrl: t.Optional(t.String({ description: 'URL to the connector documentation' })),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
})

export const ActorDefinitionFinishRequestSchema = t.Object({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  commandId: t.Optional(
    t.String({ description: 'The command ID from the spec command that was executed' }),
  ),
  workspaceId: t.String({ format: 'uuid', description: 'The workspace ID' }),
})

export const ResolveActorDefinitionVersionRequestBodySchema = t.Object({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: t.String(),
})

export const GetActorDefinitionVersionDefaultRequestBodySchema = t.Object({
  actorDefinitionId: ActorDefinitionIdSchema,
})

export const ListDeclarativeManifestsRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const DeclarativeManifestVersionReadSchema = t.Object({
  version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  isActive: t.Boolean(),
  description: t.String(),
})

export const DeclarativeManifestsReadListSchema = t.Object({
  manifestVersions: t.Array(DeclarativeManifestVersionReadSchema),
})

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: t.Boolean(),
  declarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: t.Optional(t.String()),
})

export const UpdateActiveManifestRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
})

export const PrivateSourceDefinitionReadSchema = t.Object({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: t.Boolean(),
})

export const PrivateSourceDefinitionReadListSchema = t.Object({
  sourceDefinitions: t.Array(PrivateSourceDefinitionReadSchema),
})

export const OAuthConfigurationSchema = t.Unknown()

export const OAuthConfigSpecificationSchema = t.Object({
  oauthUserInputFromConnectorConfigSpecification: t.Optional(OAuthConfigurationSchema),
  completeOAuthOutputSpecification: t.Optional(OAuthConfigurationSchema),
  completeOAuthServerInputSpecification: t.Optional(OAuthConfigurationSchema),
  completeOAuthServerOutputSpecification: t.Optional(OAuthConfigurationSchema),
})

export const AdvancedAuthSchema = t.Object({
  authFlowType: t.Optional(t.UnionEnum(['oauth2.0', 'oauth1.0'], { default: undefined })),
  predicateKey: t.Optional(
    t.Array(t.String(), {
      description:
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
    }),
  ),
  predicateValue: t.Optional(
    t.String({
      description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
    }),
  ),
  oauthConfigSpecification: t.Optional(OAuthConfigSpecificationSchema),
})

export const JobConfigTypeSchema = t.UnionEnum(
  [
    'check_connection_source',
    'check_connection_destination',
    'discover_schema',
    'get_spec',
    'sync',
    'reset_connection',
    'refresh',
    'clear',
  ],
  { default: undefined },
)

export const LogFormatTypeSchema = t.UnionEnum(['formatted', 'structured'], { default: undefined })

export const LogLevelSchema = t.UnionEnum(['debug', 'error', 'info', 'trace', 'warn'], {
  default: undefined,
})

export const LogSourceSchema = t.UnionEnum(
  ['destination', 'source', 'platform', 'replication-orchestrator'],
  { default: undefined },
)

export const LogCallerSchema = t.Object({
  className: t.Optional(t.String()),
  methodName: t.Optional(t.String()),
  lineNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  threadName: t.Optional(t.String()),
})

export const LogEventSchema = t.Object({
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  message: t.String(),
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  caller: t.Optional(LogCallerSchema),
  stackTrace: t.Optional(t.String()),
})

export const LogEventsSchema = t.Object({
  events: t.Array(LogEventSchema),
  version: t.Optional(t.String()),
})

export const LogReadSchema = t.Object({ logLines: t.Array(t.String()) })

export const FailureOriginSchema = t.UnionEnum(
  [
    'source',
    'destination',
    'replication',
    'persistence',
    'airbyte_platform',
    'normalization',
    'dbt',
    'unknown',
  ],
  {
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
    default: undefined,
  },
)

export const FailureTypeSchema = t.UnionEnum(
  [
    'config_error',
    'system_error',
    'manual_cancellation',
    'refresh_schema',
    'heartbeat_timeout',
    'destination_timeout',
    'transient_error',
  ],
  {
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
    default: undefined,
  },
)

export const StreamDescriptorSchema = t.Object({
  name: t.String(),
  namespace: t.Optional(t.String()),
})

export const FailureReasonSchema = t.Object({
  failureOrigin: t.Optional(FailureOriginSchema),
  failureType: t.Optional(FailureTypeSchema),
  externalMessage: t.Optional(t.String()),
  internalMessage: t.Optional(t.String()),
  stacktrace: t.Optional(t.String()),
  retryable: t.Optional(
    t.Boolean({
      description:
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
    }),
  ),
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  fromTraceMessage: t.Optional(t.Boolean()),
  streamDescriptor: t.Optional(StreamDescriptorSchema),
})

export const SynchronousJobReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  configType: JobConfigTypeSchema,
  configId: t.Optional(t.String({ description: 'only present if a config id was provided.' })),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  endedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  succeeded: t.Boolean(),
  connectorConfigurationUpdated: t.Optional(t.Boolean({ default: false })),
  logType: t.Optional(LogFormatTypeSchema),
  logs: t.Optional(t.Union([LogEventsSchema, LogReadSchema])),
  failureReason: t.Optional(FailureReasonSchema),
})

export const SourceDefinitionSpecificationReadSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  documentationUrl: t.Optional(t.String()),
  connectionSpecification: t.Optional(SourceDefinitionSpecificationSchema),
  advancedAuth: t.Optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: t.Optional(t.Boolean()),
  jobInfo: SynchronousJobReadSchema,
})

export const SourceIdRequestBodySchema = t.Object({ sourceId: SourceIdSchema })

export const SourceIdWithSecretCoordinatesRequestBodySchema = t.Object({
  sourceId: SourceIdSchema,
  includeSecretCoordinates: t.Optional(
    t.Boolean({
      description:
        'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
      default: false,
    }),
  ),
})

export const SourceCloneConfigurationSchema = t.Object({
  connectionConfiguration: t.Optional(SourceConfigurationSchema),
  name: t.Optional(t.String()),
})

export const SourceCloneRequestBodySchema = t.Object(
  {
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: t.Optional(SourceCloneConfigurationSchema),
  },
  {
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  },
)

export const SourceCoreConfigSchema = t.Object({
  sourceId: t.Optional(SourceIdSchema),
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export const SourceCreateSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  secretId: t.Optional(
    t.String({
      example:
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
    }),
  ),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  createAsDraft: t.Optional(t.Boolean({ default: false })),
})

export const WorkloadPrioritySchema = t.UnionEnum(['high', 'default'], { default: undefined })

export const SourceDiscoverSchemaRequestBodySchema = t.Object({
  sourceId: SourceIdSchema,
  connectionId: t.Optional(t.String({ format: 'uuid' })),
  disable_cache: t.Optional(t.Boolean()),
  priority: t.Optional(WorkloadPrioritySchema),
})

export const DestinationDiscoverSchemaRequestBodySchema = t.Object({
  destinationId: DestinationIdSchema,
  disableCache: t.Optional(t.Boolean()),
})

export const PostprocessDiscoveredCatalogRequestBodySchema = t.Object({
  catalogId: t.String({ format: 'uuid' }),
  connectionId: t.String({ format: 'uuid' }),
})

export const FieldNameSchema = t.Array(t.String(), {
  description: 'A field name is a list of strings that form the path to the field.',
})

export const FieldSchemaSchema = t.Object(
  {},
  { description: 'JSONSchema representation of the field' },
)

export const FieldAddSchema = t.Object({ schema: t.Optional(FieldSchemaSchema) })

export const FieldRemoveSchema = t.Object({ schema: t.Optional(FieldSchemaSchema) })

export const FieldSchemaUpdateSchema = t.Object({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
})

export const FieldTransformSchema = t.Object(
  {
    transformType: t.UnionEnum(['add_field', 'remove_field', 'update_field_schema'], {
      default: undefined,
    }),
    fieldName: FieldNameSchema,
    breaking: t.Boolean(),
    addField: t.Optional(FieldAddSchema),
    removeField: t.Optional(FieldRemoveSchema),
    updateFieldSchema: t.Optional(FieldSchemaUpdateSchema),
  },
  { description: 'Describes the difference in a field between two Streams.' },
)

export const StreamAttributePrimaryKeyUpdateSchema = t.Object({
  oldPrimaryKey: t.Optional(t.Array(FieldNameSchema)),
  newPrimaryKey: t.Optional(t.Array(FieldNameSchema)),
})

export const StreamAttributeTransformSchema = t.Object(
  {
    transformType: t.Literal('update_primary_key'),
    breaking: t.Boolean(),
    updatePrimaryKey: t.Optional(StreamAttributePrimaryKeyUpdateSchema),
  },
  { description: 'Describes the difference in an attribute between two Streams.' },
)

export const StreamTransformSchema = t.Object({
  transformType: t.UnionEnum(['add_stream', 'remove_stream', 'update_stream'], {
    default: undefined,
  }),
  streamDescriptor: StreamDescriptorSchema,
  updateStream: t.Optional(
    t.Object({
      fieldTransforms: t.Array(FieldTransformSchema, {
        description: 'list of field transformations. order does not matter.',
      }),
      streamAttributeTransforms: t.Array(StreamAttributeTransformSchema, {
        description: 'list of stream attribute transformations. order does not matter.',
      }),
    }),
  ),
})

export const CatalogDiffSchema = t.Object(
  {
    transforms: t.Array(StreamTransformSchema, {
      description: 'list of stream transformations. order does not matter.',
    }),
  },
  { description: 'Describes the difference between two Airbyte catalogs.' },
)

export const PostprocessDiscoveredCatalogResultSchema = t.Object({
  appliedDiff: t.Optional(CatalogDiffSchema),
})

export const PartialSourceUpdateSchema = t.Object({
  sourceId: SourceIdSchema,
  connectionConfiguration: t.Optional(SourceConfigurationSchema),
  name: t.Optional(t.String()),
  secretId: t.Optional(
    t.String({
      example:
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
    }),
  ),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const SourceUpdateSchema = t.Object({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: t.String(),
  secretId: t.Optional(
    t.String({
      example:
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
    }),
  ),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const SourceMetadataSchema = t.Object({ workspaceName: t.String() })

export const SourceReadWithMetadataSchema = t.Intersect([
  SourceReadSchema,
  t.Object({ metadata: SourceMetadataSchema }),
])

export const ActorListSortKeySchema = t.UnionEnum(
  [
    'actorName_asc',
    'actorName_desc',
    'actorDefinitionName_asc',
    'actorDefinitionName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ],
  { description: 'Available sort keys for actor list pagination', default: undefined },
)

export const ActorListFiltersSchema = t.Object({
  states: t.Optional(
    t.Array(ActorStatusSchema, {
      description: 'Filter connections by their active/inactive state',
    }),
  ),
  searchTerm: t.Optional(
    t.String({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    }),
  ),
})

export const ActorListCursorPaginatedRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  cursor: t.Optional(ConnectionIdSchema),
  sortKey: t.Optional(ActorListSortKeySchema),
  filters: t.Optional(ActorListFiltersSchema),
  pageSize: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of actors to return in the list' }),
  ),
})

export const SourceSnippetReadSchema = t.Object({
  sourceId: SourceIdSchema,
  name: t.String(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: t.String(),
  icon: t.Optional(t.String()),
})

export const SourceReadListSchema = t.Object({
  sources: t.Array(SourceReadSchema),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  num_connections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SourceDiscoverSchemaWriteRequestBodySchema = t.Object(
  {
    catalog: AirbyteCatalogSchema,
    sourceId: t.Optional(SourceIdSchema),
    connectorVersion: t.Optional(t.String()),
    configurationHash: t.Optional(t.String()),
  },
  { description: 'to write this requested object to database.' },
)

export const DestinationOperationSchema = t.Object({
  objectName: t.String(),
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  matchingKeys: t.Optional(t.Array(FieldNameSchema)),
})

export const DestinationCatalogSchema = t.Object({
  operations: t.Array(DestinationOperationSchema),
})

export const DestinationDiscoverSchemaWriteRequestBodySchema = t.Object(
  {
    catalog: DestinationCatalogSchema,
    destinationId: t.Optional(DestinationIdSchema),
    connectorVersion: t.Optional(t.String()),
    configurationHash: t.Optional(t.String()),
  },
  { description: 'write this requested object to the database' },
)

export const SourceDiscoverSchemaReadSchema = t.Object(
  {
    catalog: t.Optional(AirbyteCatalogSchema),
    jobInfo: t.Optional(SynchronousJobReadSchema),
    catalogId: t.Optional(t.String({ format: 'uuid' })),
    catalogDiff: t.Optional(CatalogDiffSchema),
    breakingChange: t.Optional(t.Boolean()),
    connectionStatus: t.Optional(ConnectionStatusSchema),
  },
  {
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  },
)

export const DestinationDiscoverReadSchema = t.Object({
  catalog: DestinationCatalogSchema,
  catalogId: t.String({ format: 'uuid' }),
})

export const SourceAutoPropagateChangeSchema = t.Object(
  {
    catalog: AirbyteCatalogSchema,
    catalogId: t.String({ format: 'uuid' }),
    sourceId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
  },
  {
    description:
      'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  },
)

export const SourceSearchSchema = t.Object({
  sourceDefinitionId: t.Optional(SourceDefinitionIdSchema),
  sourceId: t.Optional(SourceIdSchema),
  workspaceId: t.Optional(WorkspaceIdSchema),
  connectionConfiguration: t.Optional(SourceConfigurationSchema),
  name: t.Optional(t.String()),
  sourceName: t.Optional(t.String()),
})

export const DestinationDefinitionIdRequestBodySchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export const DestinationDefinitionSpecificationSchema = t.Object(
  {},
  {
    example: { user: { type: 'string' } },
    description:
      'The specification for what values are required to configure the destinationDefinition.',
  },
)

export const DestinationDefinitionCreateSchema = t.Object({
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.String({ format: 'uri' }),
  icon: t.Optional(t.String()),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
  connectorSpecification: t.Optional(DestinationDefinitionSpecificationSchema),
})

export const DestinationDefinitionUpdateSchema = t.Object({
  name: t.Optional(t.String()),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: t.String(),
  resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
  workspaceId: WorkspaceIdSchema,
})

export const DestinationDefinitionReadListSchema = t.Object({
  destinationDefinitions: t.Array(DestinationDefinitionReadSchema),
})

export const CustomDestinationDefinitionCreateSchema = t.Object({
  workspaceId: t.Optional(WorkspaceIdSchema),
  destinationDefinition: DestinationDefinitionCreateSchema,
  scopeId: t.Optional(ScopeIdSchema),
  scopeType: t.Optional(ScopeTypeSchema),
})

export const DestinationDefinitionIdWithWorkspaceIdSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const PrivateDestinationDefinitionReadSchema = t.Object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: t.Boolean(),
})

export const PrivateDestinationDefinitionReadListSchema = t.Object({
  destinationDefinitions: t.Array(PrivateDestinationDefinitionReadSchema),
})

export const DestinationDefinitionSpecificationReadSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: t.Optional(t.String()),
  connectionSpecification: t.Optional(DestinationDefinitionSpecificationSchema),
  advancedAuth: t.Optional(AdvancedAuthSchema),
  advancedAuthGlobalCredentialsAvailable: t.Optional(t.Boolean()),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: t.Optional(t.Array(DestinationSyncModeSchema)),
})

export const DestinationIdRequestBodySchema = t.Object({ destinationId: DestinationIdSchema })

export const DestinationCoreConfigSchema = t.Object({
  destinationId: t.Optional(DestinationIdSchema),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export const DestinationCreateSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  createAsDraft: t.Optional(t.Boolean({ default: false })),
})

export const DestinationUpdateSchema = t.Object({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: t.String(),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const PartialDestinationUpdateSchema = t.Object({
  destinationId: t.Optional(DestinationIdSchema),
  connectionConfiguration: t.Optional(DestinationConfigurationSchema),
  name: t.Optional(t.String()),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const DestinationCloneConfigurationSchema = t.Object({
  connectionConfiguration: t.Optional(DestinationConfigurationSchema),
  name: t.Optional(t.String()),
})

export const DestinationCloneRequestBodySchema = t.Object(
  {
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: t.Optional(DestinationCloneConfigurationSchema),
  },
  {
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  },
)

export const DestinationSnippetReadSchema = t.Object({
  destinationId: DestinationIdSchema,
  name: t.String(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: t.String(),
  icon: t.Optional(t.String()),
})

export const DestinationReadListSchema = t.Object({
  destinations: t.Array(DestinationReadSchema),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  num_connections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DestinationSearchSchema = t.Object({
  destinationDefinitionId: t.Optional(DestinationDefinitionIdSchema),
  destinationId: t.Optional(DestinationIdSchema),
  workspaceId: t.Optional(WorkspaceIdSchema),
  connectionConfiguration: t.Optional(DestinationConfigurationSchema),
  name: t.Optional(t.String()),
  destinationName: t.Optional(t.String()),
})

export const ActorDefinitionVersionIdSchema = t.String({ format: 'uuid' })

export const ConnectorIPCOptionsSchema = t.Object({}, { description: 'Connector IPC Options.' })

export const ActorDefinitionVersionReadSchema = t.Object({
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  supportsRefreshes: t.Boolean(),
  isVersionOverrideApplied: t.Boolean(),
  supportLevel: t.Optional(SupportLevelSchema),
  supportState: SupportStateSchema,
  breakingChanges: t.Optional(ActorDefinitionVersionBreakingChangesSchema),
  lastPublished: t.Optional(ISO8601DateTimeSchema),
  cdkVersion: t.Optional(
    t.String({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    }),
  ),
  supportsFileTransfer: t.Boolean(),
  supportsDataActivation: t.Boolean(),
  connectorIPCOptions: t.Optional(ConnectorIPCOptionsSchema),
})

export const ResolveActorDefinitionVersionResponseSchema = t.Object({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  supportRefreshes: t.Boolean(),
  supportFileTransfer: t.Boolean(),
  supportDataActivation: t.Boolean(),
  connectorIPCOptions: t.Optional(ConnectorIPCOptionsSchema),
})

export const ConnectionIdRequestBodySchema = t.Object({ connectionId: ConnectionIdSchema })

export const JobIdSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const ConnectionAndJobIdRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export const ConnectionUptimeHistoryRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ConnectionDataHistoryRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: t.Integer({ maximum: 9007199254740991 }),
})

export const ConnectionStreamHistoryRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  timezone: t.String(),
})

export const ConnectionLastJobPerStreamRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
})

export const ConnectionStreamSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
})

export const ConnectionStreamRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  streams: t.Array(ConnectionStreamSchema),
})

export const RefreshModeSchema = t.UnionEnum(['Truncate', 'Merge'], { default: undefined })

export const ConnectionStreamRefreshRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  streams: t.Optional(t.Array(ConnectionStreamSchema)),
})

export const DbMigrationRequestBodySchema = t.Object({ database: t.String() })

export const WebBackendConnectionRequestBodySchema = t.Object({
  withRefreshedCatalog: t.Optional(t.Boolean()),
  connectionId: ConnectionIdSchema,
})

export const ConnectionCreateSchema = t.Object({
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  syncCatalog: t.Optional(AirbyteCatalogSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  notifySchemaChanges: t.Optional(t.Boolean()),
  notifySchemaChangesByEmail: t.Optional(t.Boolean()),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
  tags: t.Optional(t.Array(TagSchema)),
  onDemandEnabled: t.Optional(
    t.Boolean({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      default: false,
    }),
  ),
  enableIndexing: t.Optional(
    t.Boolean({
      description:
        'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
      default: false,
    }),
  ),
})

export const OperatorTypeSchema = t.UnionEnum(['normalization', 'dbt', 'webhook'], {
  default: undefined,
})

export const OperatorWebhookSchema = t.Object({
  webhookConfigId: t.Optional(
    t.String({
      format: 'uuid',
      description: 'The id of the webhook configs to use from the workspace.',
    }),
  ),
  webhookType: t.Optional(t.Literal('dbtCloud')),
  dbtCloud: t.Optional(
    t.Object({
      accountId: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The account id associated with the job',
      }),
      jobId: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The job id associated with the job',
      }),
    }),
  ),
  executionUrl: t.Optional(
    t.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
  ),
  executionBody: t.Optional(
    t.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
  ),
})

export const OperatorConfigurationSchema = t.Object({
  operatorType: OperatorTypeSchema,
  webhook: t.Optional(OperatorWebhookSchema),
})

export const OperationCreateSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export const WebBackendConnectionCreateSchema = t.Object({
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  syncCatalog: t.Optional(AirbyteCatalogSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  operations: t.Optional(t.Array(OperationCreateSchema)),
  sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
  destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  notifySchemaChanges: t.Optional(t.Boolean()),
  nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
  backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
  tags: t.Optional(t.Array(TagSchema)),
  onDemandEnabled: t.Optional(
    t.Boolean({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      default: false,
    }),
  ),
})

export const ConnectionStateTypeSchema = t.UnionEnum(['global', 'stream', 'legacy', 'not_set'], {
  default: undefined,
})

export const StateBlobSchema = t.Object({})

export const StreamStateSchema = t.Object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: t.Optional(StateBlobSchema),
})

export const GlobalStateSchema = t.Object({
  shared_state: t.Optional(StateBlobSchema),
  streamStates: t.Array(StreamStateSchema),
})

export const ConnectionStateSchema = t.Object(
  {
    stateType: ConnectionStateTypeSchema,
    connectionId: ConnectionIdSchema,
    state: t.Optional(StateBlobSchema),
    streamState: t.Optional(t.Array(StreamStateSchema)),
    globalState: t.Optional(GlobalStateSchema),
  },
  {
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  },
)

export const ConnectionStateCreateOrUpdateSchema = t.Object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export const ConnectionUpdateSchema = t.Object(
  {
    connectionId: ConnectionIdSchema,
    namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: t.Optional(
      t.String({
        example: '${SOURCE_NAMESPACE}',
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        default: null,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name that will be set to this connection' })),
    prefix: t.Optional(
      t.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    operationIds: t.Optional(t.Union([t.Array(OperationIdSchema), t.Null()])),
    syncCatalog: t.Optional(AirbyteCatalogSchema),
    schedule: t.Optional(ConnectionScheduleSchema),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    status: t.Optional(ConnectionStatusSchema),
    resourceRequirements: t.Optional(ResourceRequirementsSchema),
    sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
    destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
    dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
    notifySchemaChanges: t.Optional(t.Boolean()),
    notifySchemaChangesByEmail: t.Optional(t.Boolean()),
    nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
    breakingChange: t.Optional(t.Boolean()),
    tags: t.Optional(t.Union([t.Array(TagSchema), t.Null()])),
    onDemandEnabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      }),
    ),
    enableIndexing: t.Optional(
      t.Boolean({
        description:
          "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
      }),
    ),
  },
  {
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export const ConnectionUpdateWithReasonSchema = t.Object({
  connectionUpdate: ConnectionUpdateSchema,
  updateReason: t.Optional(t.String()),
  autoUpdate: t.Optional(t.Boolean({ default: false })),
})

export const WebBackendOperationCreateOrUpdateSchema = t.Object({
  operationId: t.Optional(OperationIdSchema),
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export const WebBackendConnectionUpdateSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name that will be set to the connection' })),
    connectionId: ConnectionIdSchema,
    namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: t.Optional(
      t.String({
        example: '${SOURCE_NAMESPACE}',
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        default: null,
      }),
    ),
    prefix: t.Optional(
      t.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    syncCatalog: t.Optional(AirbyteCatalogSchema),
    schedule: t.Optional(ConnectionScheduleSchema),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    status: t.Optional(ConnectionStatusSchema),
    resourceRequirements: t.Optional(ResourceRequirementsSchema),
    skipReset: t.Optional(t.Boolean()),
    operations: t.Optional(t.Union([t.Array(WebBackendOperationCreateOrUpdateSchema), t.Null()])),
    sourceCatalogId: t.Optional(t.String({ format: 'uuid' })),
    destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
    dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
    notifySchemaChanges: t.Optional(t.Boolean()),
    notifySchemaChangesByEmail: t.Optional(t.Boolean()),
    nonBreakingChangesPreference: t.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
    tags: t.Optional(t.Union([t.Array(TagSchema), t.Null()])),
    onDemandEnabled: t.Optional(
      t.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      }),
    ),
  },
  {
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export const ConnectionStatusesRequestBodySchema = t.Object({
  connectionIds: t.Array(ConnectionIdSchema),
})

export const ConnectionSyncStatusSchema = t.UnionEnum(
  ['running', 'queued', 'failed', 'paused', 'pending', 'incomplete', 'synced'],
  {
    description:
      "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
    default: undefined,
  },
)

export const JobStatusSchema = t.UnionEnum(
  ['pending', 'queued', 'running', 'incomplete', 'failed', 'succeeded', 'cancelled'],
  { default: undefined },
)

export const ResetConfigSchema = t.Object(
  { streamsToReset: t.Optional(t.Array(StreamDescriptorSchema)) },
  {
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  },
)

export const JobRefreshConfigSchema = t.Object(
  { streamsToRefresh: t.Optional(t.Array(StreamDescriptorSchema)) },
  {
    description:
      'contains information about how a refresh was configured. only populated if the job was a refresh.',
  },
)

export const JobAggregatedStatsSchema = t.Object({
  recordsEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsRejected: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const StreamStatsSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  recordsEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsRejected: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  wasBackfilled: t.Optional(t.Boolean()),
  wasResumed: t.Optional(t.Boolean()),
})

export const StreamAggregatedStatsSchema = t.Array(StreamStatsSchema)

export const JobReadSchema = t.Object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: t.String(),
  enabledStreams: t.Optional(t.Array(StreamDescriptorSchema)),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  startedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  status: JobStatusSchema,
  resetConfig: t.Optional(ResetConfigSchema),
  refreshConfig: t.Optional(JobRefreshConfigSchema),
  aggregatedStats: t.Optional(JobAggregatedStatsSchema),
  streamAggregatedStats: t.Optional(StreamAggregatedStatsSchema),
})

export const AttemptNumberSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const ConnectionStatusReadSchema = t.Object({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  lastSuccessfulSync: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  activeJob: t.Optional(JobReadSchema),
  lastSyncJobId: t.Optional(JobIdSchema),
  lastSyncAttemptNumber: t.Optional(AttemptNumberSchema),
  lastSyncJobCreatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  failureReason: t.Optional(FailureReasonSchema),
})

export const ConnectionStatusesReadSchema = t.Array(ConnectionStatusReadSchema)

export const StreamSyncProgressReadItemSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  recordsEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsRejected: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  configType: JobConfigTypeSchema,
})

export const ConnectionSyncProgressReadSchema = t.Object({
  connectionId: t.String({ format: 'uuid' }),
  jobId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  streams: t.Array(StreamSyncProgressReadItemSchema),
  recordsEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsRejected: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  syncStartedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  configType: t.Optional(JobConfigTypeSchema),
})

export const ConnectionContextReadSchema = t.Object(
  {
    connectionId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the relevant connection.' }),
    ),
    sourceId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the relevant source.' }),
    ),
    destinationId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the relevant destination.' }),
    ),
    sourceDefinitionId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the relevant source definition.' }),
    ),
    destinationDefinitionId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the relevant destination definition.' }),
    ),
    workspaceId: t.Optional(
      t.String({ format: 'uuid', description: 'The ID of the workspace related to this workflow' }),
    ),
    organizationId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The ID of the organization related to this workflow',
      }),
    ),
  },
  { description: 'Ids of related contextual domain models for a connection given connection.' },
)

export const ConnectionSyncResultReadSchema = t.Object({
  status: JobStatusSchema,
  streamName: t.String(),
  streamNamespace: t.Optional(t.String({ description: 'Absent for streams without a namespace.' })),
})

export const JobSyncResultReadSchema = t.Object({
  jobId: JobIdSchema,
  jobCreatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  jobUpdatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  streamStatuses: t.Array(ConnectionSyncResultReadSchema),
  configType: JobConfigTypeSchema,
  recordsEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesEmitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  bytesCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsRejected: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const ConnectionUptimeHistoryReadSchema = t.Array(JobSyncResultReadSchema)

export const ConnectionDataHistoryReadItemSchema = t.Object({
  timestamp: t.Integer({ format: 'int', maximum: 9007199254740991 }),
  recordsCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  recordsEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  jobId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const ConnectionDataHistoryReadSchema = t.Array(ConnectionDataHistoryReadItemSchema)

export const ConnectionStreamHistoryReadItemSchema = t.Object({
  timestamp: t.Integer({ format: 'int', maximum: 9007199254740991 }),
  streamName: t.String(),
  streamNamespace: t.String(),
  recordsCommitted: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const ConnectionStreamHistoryReadSchema = t.Array(ConnectionStreamHistoryReadItemSchema)

export const ConnectionEventIdSchema = t.String({ format: 'uuid' })

export const ConnectionEventIdRequestBodySchema = t.Object({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
})

export const ConnectionEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const UserReadInConnectionEventSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  email: t.Optional(t.String({ format: 'email' })),
  name: t.Optional(t.String()),
  isDeleted: t.Boolean({ default: false }),
})

export const ConnectionEventSchema = t.Object({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: t.Object({}, { description: 'JSON object without event details' }),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  user: t.Optional(UserReadInConnectionEventSchema),
})

export const ConnectionEventMinimalSchema = t.Object({
  eventId: ConnectionEventIdSchema,
  connectionName: t.String(),
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
})

export const ConnectionEventWithDetailsSchema = t.Object({
  id: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
  eventType: ConnectionEventTypeSchema,
  summary: t.Object({}, { description: 'JSON object without event details' }),
  details: t.Optional(
    t.Object({}, { description: 'JSON object with event details. Not populated yet.' }),
  ),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  user: t.Optional(UserReadInConnectionEventSchema),
})

export const ConnectionEventListSchema = t.Object({ events: t.Array(ConnectionEventSchema) })

export const ConnectionEventListMinimalSchema = t.Object({
  events: t.Array(ConnectionEventMinimalSchema),
})

export const ConnectionEventsRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  eventTypes: t.Optional(
    t.Array(ConnectionEventTypeSchema, { description: 'filter events by event types (optional)' }),
  ),
  pagination: t.Optional(PaginationSchema),
  createdAtStart: t.Optional(
    t.Date({ description: 'The start datetime of a time range to filter by' }),
  ),
  createdAtEnd: t.Optional(
    t.Date({ description: 'The end datetime of a time range to filter by' }),
  ),
})

export const ConnectionEventsListMinimalRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  eventTypes: t.Array(ConnectionEventTypeSchema, { description: 'filter events by event types' }),
  createdAtStart: t.Date({ description: 'The start datetime of a time range to filter by' }),
  createdAtEnd: t.Date({ description: 'The end datetime of a time range to filter by' }),
})

export const ConnectionEventsBackfillRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  createdAtStart: t.Date({ description: 'The start datetime of a time range to backfill events' }),
  createdAtEnd: t.Date({ description: 'The end datetime of a time range to backfill events' }),
})

export const ConnectionLastJobPerStreamReadItemSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String({ description: 'Absent for streams without a namespace.' })),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  recordsCommitted: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Absent when the job has no stats for the stream.',
    }),
  ),
  bytesCommitted: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Absent when the job has no stats for the stream.',
    }),
  ),
  startedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Absent when the job has no recorded start time.',
    }),
  ),
  endedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const ConnectionLastJobPerStreamReadSchema = t.Array(
  ConnectionLastJobPerStreamReadItemSchema,
)

export const SchemaChangeSchema = t.UnionEnum(['no_change', 'non_breaking', 'breaking'], {
  default: undefined,
})

export const ConnectionSearchSchema = t.Object({
  connectionId: t.Optional(ConnectionIdSchema),
  name: t.Optional(t.String()),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: t.Optional(SourceIdSchema),
  destinationId: t.Optional(DestinationIdSchema),
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  status: t.Optional(ConnectionStatusSchema),
  source: t.Optional(SourceSearchSchema),
  destination: t.Optional(DestinationSearchSchema),
})

export const ConnectionReadListSchema = t.Object({ connections: t.Array(ConnectionReadSchema) })

export const ConnectionAutoPropagateSchemaChangeSchema = t.Object(
  {
    catalog: AirbyteCatalogSchema,
    catalogId: t.String({ format: 'uuid' }),
    connectionId: t.String({ format: 'uuid' }),
    workspaceId: t.String({ format: 'uuid' }),
  },
  {
    description:
      'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  },
)

export const ConnectionAutoPropagateResultSchema = t.Object(
  { propagatedDiff: t.Optional(CatalogDiffSchema) },
  {
    description:
      'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  },
)

export const OperationIdRequestBodySchema = t.Object({ operationId: OperationIdSchema })

export const OperationUpdateSchema = t.Object({
  operationId: OperationIdSchema,
  name: t.String(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export const OperationReadSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: t.String(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export const OperationReadListSchema = t.Object({ operations: t.Array(OperationReadSchema) })

export const CheckOperationReadSchema = t.Object({
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
  message: t.Optional(t.String()),
})

export const BillingBackfillUsageRequestSchema = t.Object({
  jobIds: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  backfillId: t.String(),
})

export const CustomerPortalRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  returnUrl: t.String(),
  flow: t.Optional(t.UnionEnum(['portal', 'payment_method', 'setup'], { default: 'portal' })),
  plan: t.Optional(
    t.UnionEnum(
      ['standard', 'plus', 'plus_40', 'plus_100', 'plus_250', 'plus_500', 'plus_1000', 'plus_2000'],
      {
        description:
          'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
        default: 'standard',
      },
    ),
  ),
})

export const CustomerPortalReadSchema = t.Object({ url: t.String() })

export const BillingEventSchema = t.Object(
  {},
  { description: 'Generic event for billing, mapped to a JsonNode' },
)

export const InvoiceReadSchema = t.Object({
  id: t.String(),
  number: t.Optional(t.String()),
  total: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  currency: t.String(),
  invoiceDate: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: t.UnionEnum(['draft', 'open', 'paid', 'void', 'uncollectible'], { default: undefined }),
  pdfUrl: t.String(),
  invoiceUrl: t.String(),
})

export const ListInvoicesReadSchema = t.Object({
  invoices: t.Array(InvoiceReadSchema),
  hasMore: t.Boolean(),
})

export const AddressReadSchema = t.Object({
  country: t.Optional(t.String()),
  state: t.Optional(t.String()),
  city: t.Optional(t.String()),
  postalCode: t.Optional(t.String()),
  line1: t.Optional(t.String()),
  line2: t.Optional(t.String()),
})

export const PaymentMethodReadSchema = t.Object({
  type: t.String(),
  cardBrand: t.Optional(t.String()),
  cardLastDigits: t.Optional(t.String()),
  cardExpireMonth: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  cardExpireYear: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const PaymentInformationReadSchema = t.Object({
  customer: t.Optional(
    t.Object({
      email: t.Optional(t.String()),
      customerAddress: t.Optional(AddressReadSchema),
      shippingAddress: t.Optional(AddressReadSchema),
      defaultPaymentMethod: t.Optional(PaymentMethodReadSchema),
    }),
  ),
})

export const LocalDateSchema = t.Date()

export const CreditBlockReadSchema = t.Object({
  amount: t.Number({ format: 'double' }),
  expiryDate: t.Optional(ISO8601DateTimeSchema),
})

export const EntitlementPlanResponseSchema = t.Object({
  planEnum: t.String(),
  planId: t.String(),
  planName: t.String(),
})

export const OrganizationSubscriptionInfoReadSchema = t.Object({
  name: t.String(),
  selfServeSubscription: t.Boolean(),
  cancellationDate: t.Optional(ISO8601DateTimeSchema),
  balanceHidden: t.Boolean({
    description: 'Whether the organization balance is hidden and should not be shown to the user.',
  }),
  upcomingInvoice: t.Optional(
    t.Object(
      {
        currency: t.String(),
        amount: t.String({
          description:
            'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
        }),
        invoiceDate: LocalDateSchema,
      },
      {
        description:
          'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
      },
    ),
  ),
  credits: t.Optional(
    t.Object({ balance: t.Number({ format: 'double' }), blocks: t.Array(CreditBlockReadSchema) }),
  ),
  entitlementPlan: t.Optional(EntitlementPlanResponseSchema),
  selfServePlan: t.Optional(
    t.UnionEnum(
      ['standard', 'plus_40', 'plus_100', 'plus_250', 'plus_500', 'plus_1000', 'plus_2000'],
      {
        description:
          "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
        default: undefined,
      },
    ),
  ),
  pendingPlanChange: t.Optional(
    t.Object(
      {
        effectiveDate: ISO8601DateTimeSchema,
        planName: t.String(),
        selfServePlan: t.Optional(
          t.UnionEnum(
            ['standard', 'plus_40', 'plus_100', 'plus_250', 'plus_500', 'plus_1000', 'plus_2000'],
            {
              description:
                'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
              default: undefined,
            },
          ),
        ),
      },
      {
        description:
          "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
      },
    ),
  ),
})

export const OrganizationTrialStatusReadSchema = t.Object({
  trialStatus: t.UnionEnum(['pre_trial', 'in_trial', 'post_trial'], {
    description: 'Indicates the status of the trial for an organization',
    default: undefined,
  }),
  trialEndsAt: t.Optional(ISO8601DateTimeSchema),
})

export const CancelSubscriptionReadSchema = t.Object({ subscriptionEndsAt: ISO8601DateTimeSchema })

export const OrganizationPaymentConfigReadSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  paymentStatus: t.UnionEnum(
    ['uninitialized', 'okay', 'grace_period', 'disabled', 'locked', 'manual'],
    { default: undefined },
  ),
  subscriptionStatus: t.UnionEnum(['pre_subscription', 'subscribed', 'unsubscribed'], {
    default: undefined,
  }),
  paymentProviderId: t.Optional(t.String()),
  gracePeriodEndAt: t.Optional(ISO8601DateTimeSchema),
  usageCategoryOverwrite: t.Optional(t.UnionEnum(['free', 'internal'], { default: undefined })),
})

export const OrganizationPaymentConfigUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  paymentStatus: t.UnionEnum(
    ['uninitialized', 'okay', 'grace_period', 'disabled', 'locked', 'manual'],
    { default: undefined },
  ),
  paymentProviderId: t.Optional(t.String()),
  usageCategoryOverwrite: t.Optional(t.UnionEnum(['free', 'internal'], { default: undefined })),
  gracePeriodEndAt: t.Optional(ISO8601DateTimeSchema),
  newGracePeriodReason: t.Optional(t.String()),
})

export const BillingNotificationSettingsReadSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  configured: t.Boolean({
    description:
      'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
  }),
  recipientEmail: t.Optional(
    t.Union([
      t.String({
        format: 'email',
        description:
          'Address that receives billing alerts. Null means the payment provider email is used.',
      }),
      t.Null(),
    ]),
  ),
  syncCreditThreshold: t.Number({
    description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
  }),
  invoiceAmountThreshold: t.Number({
    description: 'Billing period amount in USD. 0 disables the alert.',
  }),
})

export const BillingNotificationSettingsUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  recipientEmail: t.Optional(
    t.Union([
      t.String({
        format: 'email',
        maxLength: 256,
        description:
          'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
      }),
      t.Null(),
    ]),
  ),
  syncCreditThreshold: t.Number({
    minimum: 0,
    description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
  }),
  invoiceAmountThreshold: t.Number({
    minimum: 0,
    description: 'Billing period amount in USD. 0 disables the alert.',
  }),
})

export const AuditLogListRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  startTime: t.Optional(
    t.Date({
      example: '2026-08-01T00:00:00Z',
      description: 'Inclusive start of the time range. Defaults to 30 days before endTime.',
    }),
  ),
  endTime: t.Optional(
    t.Date({
      example: '2026-08-14T00:00:00Z',
      description:
        'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
    }),
  ),
  workspaceId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
    }),
  ),
  actorId: t.Optional(
    t.String({
      description:
        'Case-insensitive substring match over the actor id and the actor email of an entry.',
    }),
  ),
  operation: t.Optional(
    t.String({ description: 'Case-insensitive substring match over the operation of an entry.' }),
  ),
  success: t.Optional(t.Boolean()),
  searchText: t.Optional(
    t.String({
      description:
        'Case-insensitive substring match over the operation, actor, and error message of an entry.',
    }),
  ),
  pageSize: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 200, default: 50 })),
  pageToken: t.Optional(
    t.String({
      description:
        "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
    }),
  ),
})

export const AuditLogActorSchema = t.Object({
  actorId: t.String(),
  email: t.Optional(t.String()),
  ipAddress: t.Optional(t.String()),
  userAgent: t.Optional(t.String()),
})

export const AuditLogDetailsSchema = t.Object(
  {},
  {
    description:
      "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  },
)

export const AuditLogReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Epoch milliseconds at which the audited action occurred.',
  }),
  actor: t.Optional(AuditLogActorSchema),
  operation: t.String(),
  request: t.Optional(AuditLogDetailsSchema),
  response: t.Optional(AuditLogDetailsSchema),
  success: t.Boolean(),
  errorMessage: t.Optional(t.String()),
  organizationId: t.Optional(t.String({ format: 'uuid' })),
  workspaceId: t.Optional(t.String({ format: 'uuid' })),
})

export const AuditLogReadListSchema = t.Object({
  auditLogs: t.Array(AuditLogReadSchema),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Present when more entries are available; pass as pageToken in a follow-up request.',
    }),
  ),
})

export const OrganizationIdRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
})

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  semanticSearchEnabled: t.Boolean(),
})

export const OrganizationSemanticSearchEnablementReadSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  semanticSearchEnabled: t.Boolean(),
})

export const OrganizationOnboardingStatusSchema = t.UnionEnum(
  [
    'survey',
    'choose_method',
    'create_source',
    'create_destination',
    'create_connection',
    'run_first_sync',
    'completed',
    'skipped',
  ],
  {
    description:
      'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
    default: undefined,
  },
)

export const OrganizationOnboardingStatusReadSchema = t.Object({
  status: OrganizationOnboardingStatusSchema,
})

export const OrganizationOnboardingStatusUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  status: OrganizationOnboardingStatusSchema,
})

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  workspaceId: t.String({
    format: 'uuid',
    description: 'The workspace that the email link opens.',
  }),
})

export const OrganizationUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  organizationName: t.Optional(t.String()),
  email: t.Optional(t.String()),
})

export const OrganizationAgenticStatusUpdateRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  isAgentic: t.Boolean(),
})

export const OrganizationCreateRequestBodySchema = t.Object({
  userId: t.String({ format: 'uuid' }),
  organizationName: t.String(),
  email: t.String(),
  isAgentic: t.Optional(t.Boolean({ default: false })),
})

export const OrganizationLimitsSchema = t.Object({
  users: t.Optional(LimitSchema),
  workspaces: t.Optional(LimitSchema),
})

export const OrganizationReadSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  organizationName: t.String(),
  email: t.String(),
  ssoRealm: t.Optional(t.String()),
  isAgentic: t.Optional(t.Boolean()),
  organizationLimits: t.Optional(OrganizationLimitsSchema),
})

export const OrganizationInfoReadSchema = t.Object(
  {
    organizationId: t.String({ format: 'uuid' }),
    organizationName: t.String(),
    sso: t.Boolean(),
    scim: t.Boolean({
      description: 'True when SCIM provisioning is currently enabled for the organization.',
    }),
    billing: t.Optional(
      t.Object({
        subscriptionStatus: t.Optional(
          t.UnionEnum(['pre_subscription', 'unsubscribed', 'subscribed'], { default: undefined }),
        ),
        paymentStatus: t.UnionEnum(
          ['uninitialized', 'okay', 'grace_period', 'disabled', 'locked', 'manual'],
          { default: undefined },
        ),
        accountType: t.Optional(t.UnionEnum(['free', 'internal'], { default: undefined })),
        gracePeriodEndsAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
    organizationPlanId: t.Optional(t.String()),
    onboardingStatus: t.Optional(OrganizationOnboardingStatusSchema),
  },
  {
    description:
      'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  },
)

export const OrganizationReadListSchema = t.Object({
  organizations: t.Array(OrganizationReadSchema),
})

export const ListOrganizationsByUserRequestBodySchema = t.Object({
  userId: t.String({ format: 'uuid' }),
  pagination: t.Optional(PaginationSchema),
  nameContains: t.Optional(t.String()),
})

export const UserIdSchema = t.String({ format: 'uuid', description: 'Internal Airbyte user ID' })

export const PermissionTypeSchema = t.UnionEnum(
  [
    'instance_admin',
    'organization_admin',
    'organization_editor',
    'organization_runner',
    'organization_reader',
    'organization_member',
    'workspace_owner',
    'workspace_admin',
    'workspace_runner',
    'workspace_editor',
    'workspace_source_editor',
    'workspace_destination_editor',
    'workspace_reader',
  ],
  {
    description: 'Describes what actions/endpoints the permission entitles to',
    default: undefined,
  },
)

export const OrganizationUserReadSchema = t.Object({
  name: t.Optional(t.String({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  email: t.String({ format: 'email' }),
  permissionId: t.String({ format: 'uuid' }),
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
})

export const OrganizationUserReadListSchema = t.Object({
  users: t.Array(OrganizationUserReadSchema),
})

export const OrganizationUsageRequestBodySchema = t.Object({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export const IndividualWorkspaceUsageReadSchema = t.Object({
  workspace: t.Object({ id: WorkspaceIdSchema, name: t.String(), tombstoned: t.Boolean() }),
  usage: UsageBucketSchema,
})

export const OrganizationUsageReadSchema = t.Object({
  data: t.Array(IndividualWorkspaceUsageReadSchema),
})

export const OrganizationDataWorkerUsageRequestBodySchema = t.Object({
  organizationId: OrganizationIdSchema,
  startDate: t.Date(),
  endDate: t.Date(),
})

export const DataWorkerUsageSchema = t.Object({
  date: t.Date(),
  used: t.Number({ format: 'double' }),
})

export const WorkspaceDataWorkerUsageSchema = t.Object({
  id: WorkspaceIdSchema,
  name: t.String(),
  dataWorkers: t.Array(DataWorkerUsageSchema),
})

export const RegionDataWorkerUsageSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  name: t.String(),
  workspaces: t.Array(WorkspaceDataWorkerUsageSchema),
})

export const OrganizationDataWorkerUsageReadSchema = t.Object({
  organizationId: OrganizationIdSchema,
  committedDataWorkers: t.Optional(
    t.Number({
      format: 'double',
      description:
        'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
    }),
  ),
  regions: t.Array(RegionDataWorkerUsageSchema),
})

export const ListOrganizationSummariesRequestBodySchema = t.Object({
  userId: UserIdSchema,
  nameContains: t.String(),
  pagination: PaginationSchema,
})

export const OrganizationSummarySchema = t.Object({
  organization: OrganizationReadSchema,
  workspaces: t.Array(WorkspaceReadSchema),
  memberCount: t.Integer({ maximum: 9007199254740991 }),
})

export const ListOrganizationSummariesResponseSchema = t.Object({
  organizationSummaries: t.Optional(t.Array(OrganizationSummarySchema)),
})

export const DomainVerificationIdRequestBodySchema = t.Object({
  domainVerificationId: t.String({ format: 'uuid' }),
})

export const PermissionIdRequestBodySchema = t.Object({
  permissionId: t.String({ format: 'uuid' }),
})

export const PermissionCreateSchema = t.Object({
  permissionId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'This is a temporary and optional field just for dual write purpose during the data migration.',
    }),
  ),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: t.Optional(WorkspaceIdSchema),
  organizationId: t.Optional(OrganizationIdSchema),
})

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = t.Object({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const PermissionReadSchema = t.Object({
  permissionId: t.String({ format: 'uuid' }),
  permissionType: PermissionTypeSchema,
  userId: t.Optional(UserIdSchema),
  workspaceId: t.Optional(WorkspaceIdSchema),
  organizationId: t.Optional(OrganizationIdSchema),
  groupId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
    }),
  ),
})

export const PermissionReadListSchema = t.Object({ permissions: t.Array(PermissionReadSchema) })

export const PermissionUpdateSchema = t.Object({
  permissionId: t.String({ format: 'uuid' }),
  permissionType: t.Optional(PermissionTypeSchema),
})

export const SSOConfigDefaultRoleSchema = t.UnionEnum(
  ['organization_admin', 'organization_editor', 'organization_member'],
  {
    description:
      'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
    default: undefined,
  },
)

export const PublicPermissionTypeSchema = t.UnionEnum(
  [
    'organization_admin',
    'organization_editor',
    'organization_runner',
    'organization_reader',
    'organization_member',
    'workspace_admin',
    'workspace_editor',
    'workspace_source_editor',
    'workspace_destination_editor',
    'workspace_runner',
    'workspace_reader',
  ],
  {
    description:
      'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
    default: undefined,
  },
)

export const PermissionCheckRequestSchema = t.Object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: t.Optional(WorkspaceIdSchema),
  organizationId: t.Optional(OrganizationIdSchema),
})

export const PermissionsCheckMultipleWorkspacesRequestSchema = t.Object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceIds: t.Optional(t.Array(WorkspaceIdSchema)),
})

export const PermissionCheckReadSchema = t.Object({
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
  message: t.Optional(t.String()),
})

export const UserIdRequestBodySchema = t.Object({ userId: UserIdSchema })

export const AuthProviderSchema = t.UnionEnum(['airbyte', 'google_identity_platform', 'keycloak'], {
  description: 'Auth Provider',
  default: 'airbyte',
})

export const UserStatusSchema = t.UnionEnum(['invited', 'registered', 'disabled'], {
  description: 'user status',
  default: undefined,
})

export const UserReadSchema = t.Object({
  name: t.Optional(t.String({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  defaultWorkspaceId: t.Optional(WorkspaceIdSchema),
  status: t.Optional(UserStatusSchema),
  companyName: t.Optional(t.String()),
  email: t.String({ format: 'email' }),
  news: t.Optional(t.Boolean()),
  metadata: t.Object({}, { description: 'UI metadata required by frontend' }),
  agenticEnabledAt: t.Optional(
    t.Date({
      description:
        'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
    }),
  ),
})

export const UserUpdateSchema = t.Object({
  name: t.Optional(t.String({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  defaultWorkspaceId: t.Optional(WorkspaceIdSchema),
  status: t.Optional(UserStatusSchema),
  companyName: t.Optional(t.String()),
  news: t.Optional(t.Boolean()),
  metadata: t.Optional(t.Object({}, { description: 'UI metadata used in frontend' })),
})

export const UserAuthIdRequestBodySchema = t.Object({
  authUserId: t.String(),
  isAgenticUser: t.Optional(
    t.Boolean({
      description:
        'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
    }),
  ),
})

export const UserEmailRequestBodySchema = t.Object({ email: t.String() })

export const UserGetOrCreateByAuthIdResponseSchema = t.Object({
  userRead: UserReadSchema,
  authUserId: t.String({ description: 'The userId from the Auth provider' }),
  authProvider: AuthProviderSchema,
  newUserCreated: t.Optional(t.Boolean({ default: false })),
})

export const LogTypeSchema = t.UnionEnum(['server', 'scheduler'], {
  description: 'type/source of logs produced',
  default: undefined,
})

export const LogsRequestBodySchema = t.Object({ logType: LogTypeSchema })

export const ActorCatalogWithUpdatedAtSchema = t.Object(
  {
    updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    catalog: t.Optional(t.Object({})),
  },
  { description: 'A source actor catalog with the timestamp it was mostly recently updated' },
)

export const DataTypeSchema = t.UnionEnum(['string', 'number', 'boolean', 'object', 'array'], {
  default: undefined,
})

export const JobCreateSchema = t.Object({
  connectionId: ConnectionIdSchema,
  isScheduled: t.Boolean(),
})

export const JobListRequestBodySchema = t.Object({
  configTypes: t.Array(JobConfigTypeSchema),
  configId: t.Optional(t.String()),
  includingJobId: t.Optional(JobIdSchema),
  pagination: t.Optional(PaginationSchema),
  statuses: t.Optional(
    t.Array(JobStatusSchema, { description: 'The Job statuses you want to filter by' }),
  ),
  createdAtStart: t.Optional(t.Date({ description: 'The start datetime to filter by' })),
  createdAtEnd: t.Optional(t.Date({ description: 'The end datetime to filter by' })),
  updatedAtStart: t.Optional(t.Date({ description: 'The start datetime to filter by' })),
  updatedAtEnd: t.Optional(t.Date({ description: 'The end datetime to filter by' })),
  orderByField: t.Optional(
    t.UnionEnum(['createdAt', 'updatedAt'], {
      description: 'The field to order by',
      default: undefined,
    }),
  ),
  orderByMethod: t.Optional(
    t.UnionEnum(['ASC', 'DESC'], { description: 'The order by method', default: undefined }),
  ),
})

export const JobListForWorkspacesRequestBodySchema = t.Object({
  configTypes: t.Array(JobConfigTypeSchema),
  configId: t.Optional(t.String()),
  workspaceIds: t.Optional(t.Array(WorkspaceIdSchema)),
  pagination: t.Optional(PaginationSchema),
  statuses: t.Optional(
    t.Array(JobStatusSchema, { description: 'The Job statuses you want to filter by' }),
  ),
  createdAtStart: t.Optional(t.Date({ description: 'The start datetime to filter by' })),
  createdAtEnd: t.Optional(t.Date({ description: 'The end datetime to filter by' })),
  updatedAtStart: t.Optional(t.Date({ description: 'The start datetime to filter by' })),
  updatedAtEnd: t.Optional(t.Date({ description: 'The end datetime to filter by' })),
  orderByField: t.Optional(
    t.UnionEnum(['createdAt', 'updatedAt'], {
      description: 'The field to order by',
      default: undefined,
    }),
  ),
  orderByMethod: t.Optional(
    t.UnionEnum(['ASC', 'DESC'], { description: 'The order by method', default: undefined }),
  ),
})

export const JobIdRequestBodySchema = t.Object({ id: JobIdSchema })

export const JobReadResponseSchema = t.Object({ job: t.Optional(JobReadSchema) })

export const SyncInputSchema = t.Object({ jobId: JobIdSchema, attemptNumber: AttemptNumberSchema })

export const SyncJobInputReadSchema = t.Unknown()

export const JobDebugReadSchema = t.Object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: t.String(),
  status: JobStatusSchema,
  airbyteVersion: t.String(),
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
})

export const WorkflowStateReadSchema = t.Object({ running: t.Boolean() })

export const AttemptStatusSchema = t.UnionEnum(['running', 'failed', 'succeeded'], {
  default: undefined,
})

export const AttemptStatsSchema = t.Object({
  recordsEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  stateMessagesEmitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsCommitted: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsRejected: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  estimatedRecords: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  estimatedBytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  additionalStats: t.Optional(t.Record(t.String(), t.Number())),
})

export const AttemptStreamStatsSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  stats: AttemptStatsSchema,
})

export const AttemptFailureSummarySchema = t.Object({
  failures: t.Array(FailureReasonSchema),
  partialSuccess: t.Optional(
    t.Boolean({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    }),
  ),
})

export const AttemptReadSchema = t.Object({
  id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: AttemptStatusSchema,
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  endedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  bytesSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recordsSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  totalStats: t.Optional(AttemptStatsSchema),
  streamStats: t.Optional(t.Array(AttemptStreamStatsSchema)),
  failureSummary: t.Optional(AttemptFailureSummarySchema),
})

export const JobWithAttemptsReadSchema = t.Object({
  job: t.Optional(JobReadSchema),
  attempts: t.Optional(t.Array(AttemptReadSchema)),
})

export const JobCreatedAtSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description: 'epoch time of the latest sync job. null if no sync job has taken place.',
})

export const JobReadListSchema = t.Object({
  jobs: t.Array(JobWithAttemptsReadSchema),
  totalJobCount: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'the total count of jobs for the specified connection',
  }),
})

export const AttemptInfoReadSchema = t.Object({
  attempt: AttemptReadSchema,
  logType: t.Optional(LogFormatTypeSchema),
  logs: t.Optional(t.Union([LogEventsSchema, LogReadSchema])),
})

export const JobInfoReadSchema = t.Object({
  job: JobReadSchema,
  attempts: t.Array(AttemptInfoReadSchema),
})

export const JobInfoLightReadSchema = t.Object({ job: JobReadSchema })

export const CheckDataWorkerCapacityReadSchema = t.Object({
  capacityAvailable: t.Boolean(),
  useOnDemandCapacity: t.Boolean(),
})

export const JobOptionalReadSchema = t.Object({ job: t.Optional(JobReadSchema) })

export const JobDebugInfoReadSchema = t.Object({
  job: JobDebugReadSchema,
  attempts: t.Array(AttemptInfoReadSchema),
  workflowState: t.Optional(WorkflowStateReadSchema),
})

export const JobExplainReadSchema = t.Object({ jobId: JobIdSchema, explanation: t.String() })

export const JobLogsSchema = t.Object({
  logType: LogFormatTypeSchema,
  logEvents: t.Optional(LogEventsSchema),
  logLines: t.Optional(t.Array(t.String())),
})

export const HealthCheckReadSchema = t.Object({ available: t.Boolean() })

export const CheckConnectionReadSchema = t.Object({
  status: t.Optional(t.UnionEnum(['succeeded', 'failed'], { default: undefined })),
  message: t.Optional(t.String()),
  jobInfo: SynchronousJobReadSchema,
})

export const StreamFieldStatusChangedSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    streamNamespace: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    fields: t.Optional(t.Array(t.String())),
  },
  { description: 'Describes the fields newly enabled or disabled in a stream.' },
)

export const StreamPrimaryKeyDiffSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    streamNamespace: t.Optional(t.String()),
    prev: t.Optional(t.Array(FieldNameSchema)),
    current: t.Optional(t.Array(FieldNameSchema)),
  },
  { description: 'Primary key changed' },
)

export const StreamCursorFieldDiffSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    streamNamespace: t.Optional(t.String()),
    prev: t.Optional(t.Array(t.String())),
    current: t.Optional(t.Array(t.String())),
  },
  { description: 'Cursor field changed' },
)

export const StreamSyncModeDiffSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    streamNamespace: t.Optional(t.String()),
    prevSourceSyncMode: t.Optional(SyncModeSchema),
    prevDestinationSyncMode: t.Optional(DestinationSyncModeSchema),
    currentSourceSyncMode: t.Optional(SyncModeSchema),
    currentDestinationSyncMode: t.Optional(DestinationSyncModeSchema),
  },
  { description: 'Sync mode changed' },
)

export const CatalogConfigDiffSchema = t.Object(
  {
    streamsEnabled: t.Optional(
      t.Array(StreamFieldStatusChangedSchema, {
        description: 'list of new streams enabled. Order does not matter.',
      }),
    ),
    streamsDisabled: t.Optional(
      t.Array(StreamFieldStatusChangedSchema, {
        description: 'list of streams disabled. Order does not matter.',
      }),
    ),
    fieldsEnabled: t.Optional(
      t.Array(StreamFieldStatusChangedSchema, {
        description: 'list of new fields enabled. Order does not matter.',
      }),
    ),
    fieldsDisabled: t.Optional(
      t.Array(StreamFieldStatusChangedSchema, {
        description: 'list of fields disabled. Order does not matter.',
      }),
    ),
    primaryKeysChanged: t.Optional(
      t.Array(StreamPrimaryKeyDiffSchema, {
        description: 'list of changes for primary keys. Order does not matter.',
      }),
    ),
    cursorFieldsChanged: t.Optional(
      t.Array(StreamCursorFieldDiffSchema, {
        description: 'list of changes for cursor fields. Order does not matter.',
      }),
    ),
    syncModesChanged: t.Optional(
      t.Array(StreamSyncModeDiffSchema, {
        description: 'list of changes for sync mode. Order does not matter.',
      }),
    ),
  },
  { description: 'Describes the difference between two configured catalogs.' },
)

export const AirbyteCatalogDiffSchema = t.Object(
  {
    catalogDiff: t.Optional(CatalogDiffSchema),
    catalogConfigDiff: t.Optional(CatalogConfigDiffSchema),
  },
  {
    description:
      'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  },
)

export const FieldDataTypeDiffSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    streamNamespace: t.Optional(t.String()),
    fieldName: t.Optional(t.String()),
    prev: t.Optional(t.String()),
    current: t.Optional(t.String()),
  },
  { description: 'Field data type changed' },
)

export const ActorDefinitionRequestBodySchema = t.Object(
  { actorDefinitionId: ActorDefinitionIdSchema, actorType: ActorTypeSchema },
  { additionalProperties: false },
)

export const DbMigrationStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DbMigrationReadSchema = t.Object({
  migrationType: t.String(),
  migrationVersion: t.String(),
  migrationDescription: t.String(),
  migrationState: t.Optional(DbMigrationStateSchema),
  migratedBy: t.Optional(t.String()),
  migratedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  migrationScript: t.Optional(t.String()),
})

export const DbMigrationReadListSchema = t.Object({
  migrations: t.Optional(t.Array(DbMigrationReadSchema)),
})

export const DbMigrationExecutionReadSchema = t.Object({
  initialVersion: t.Optional(t.String()),
  targetVersion: t.Optional(t.String()),
  executedMigrations: t.Optional(t.Array(DbMigrationReadSchema)),
})

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export const EmbeddedSourceOauthConsentRequestSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  sourceId: t.Optional(SourceIdSchema),
})

export const SourceOauthConsentRequestSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
  sourceId: t.Optional(SourceIdSchema),
  requestedScopes: t.Optional(
    t.Array(t.String(), {
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    }),
  ),
  requestedOptionalScopes: t.Optional(
    t.Array(t.String(), {
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    }),
  ),
})

export const BuilderProjectOauthConsentRequestSchema = t.Object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
})

export const DestinationOauthConsentRequestSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.String({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
  destinationId: t.Optional(DestinationIdSchema),
})

export const OAuthConsentReadSchema = t.Object({ consentUrl: t.String() })

export const CompleteConnectorBuilderProjectOauthRequestSchema = t.Object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  queryParams: t.Optional(
    t.Object(
      {},
      {
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      },
    ),
  ),
  redirectUrl: t.Optional(
    t.String({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
})

export const CompleteSourceOauthRequestSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.Optional(
    t.String({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  queryParams: t.Optional(
    t.Object(
      {},
      {
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      },
    ),
  ),
  oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
  returnSecretCoordinate: t.Optional(
    t.Boolean({
      description:
        'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
      default: false,
    }),
  ),
  sourceId: t.Optional(SourceIdSchema),
  requestedScopes: t.Optional(
    t.Array(t.String(), {
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    }),
  ),
  requestedOptionalScopes: t.Optional(
    t.Array(t.String(), {
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    }),
  ),
})

export const RevokeSourceOauthTokensRequestSchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export const SourceOAuthScopesRequestSchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const OAuthScopeItemSchema = t.Object({ scope: t.String() })

export const SourceOAuthScopesReadSchema = t.Object({
  scopes: t.Array(OAuthScopeItemSchema),
  optionalScopes: t.Array(OAuthScopeItemSchema),
  scopeJoinStrategy: t.UnionEnum(['space', 'comma', 'plus'], { default: 'space' }),
})

export const CompleteDestinationOAuthRequestSchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: t.Optional(
    t.String({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    }),
  ),
  queryParams: t.Optional(
    t.Object(
      {},
      {
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      },
    ),
  ),
  oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
  destinationId: t.Optional(DestinationIdSchema),
})

export const CompleteOAuthResponseSchema = t.Object({
  request_succeeded: t.Boolean(),
  request_error: t.Optional(t.String()),
  auth_payload: t.Object({}),
})

export const SetInstancewideSourceOauthParamsRequestBodySchema = t.Object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: t.Object({}),
})

export const SetInstancewideDestinationOauthParamsRequestBodySchema = t.Object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: t.Object({}),
})

export const WorkspaceOverrideOauthParamsRequestBodySchema = t.Object({
  definitionId: t.String({ format: 'uuid' }),
  params: t.Object({}),
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
})

export const WebBackendCheckUpdatesReadSchema = t.Object(
  {
    destinationDefinitions: t.Integer({ maximum: 9007199254740991 }),
    sourceDefinitions: t.Integer({ maximum: 9007199254740991 }),
  },
  { description: 'Summary of source and destination definitions that could be updated' },
)

export const WebBackendValidateMappersRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: t.Array(ConfiguredStreamMapperSchema, {
    description: 'Mappers that should be applied to the stream before writing to the destination.',
  }),
})

export const FieldSpecSchema = t.Object({
  name: t.String(),
  isSelectedPrimaryKey: t.Boolean(),
  isSelectedCursor: t.Boolean(),
  type: t.UnionEnum(
    [
      'STRING',
      'BOOLEAN',
      'DATE',
      'TIMESTAMP_WITHOUT_TIMEZONE',
      'TIMESTAMP_WITH_TIMEZONE',
      'TIME_WITHOUT_TIMEZONE',
      'TIME_WITH_TIMEZONE',
      'INTEGER',
      'NUMBER',
      'ARRAY',
      'OBJECT',
      'MULTI',
      'UNKNOWN',
    ],
    { default: undefined },
  ),
})

export const MapperValidationErrorTypeSchema = t.UnionEnum(
  ['MISSING_MAPPER', 'INVALID_MAPPER_CONFIG', 'FIELD_NOT_FOUND', 'FIELD_ALREADY_EXISTS'],
  { default: undefined },
)

export const MapperValidationErrorSchema = t.Object({
  type: MapperValidationErrorTypeSchema,
  message: t.String(),
})

export const MapperValidationResultSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  outputFields: t.Array(FieldSpecSchema),
  inputFields: t.Array(FieldSpecSchema),
  validationError: t.Optional(MapperValidationErrorSchema),
})

export const WebBackendValidateMappersResponseSchema = t.Object({
  initialFields: t.Array(FieldSpecSchema),
  outputFields: t.Array(FieldSpecSchema),
  mappers: t.Array(MapperValidationResultSchema),
})

export const WebBackendConnectionListSortKeySchema = t.UnionEnum(
  [
    'connectionName_asc',
    'connectionName_desc',
    'sourceName_asc',
    'sourceName_desc',
    'destinationName_asc',
    'destinationName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ],
  { description: 'Available sort keys for connection list pagination', default: undefined },
)

export const WebBackendConnectionListFiltersSchema = t.Object({
  sourceDefinitionIds: t.Optional(
    t.Array(SourceDefinitionIdSchema, {
      description: 'Filter connections by source connector definition types',
    }),
  ),
  destinationDefinitionIds: t.Optional(
    t.Array(DestinationDefinitionIdSchema, {
      description: 'Filter connections by destination connector definition types',
    }),
  ),
  statuses: t.Optional(
    t.Array(t.UnionEnum(['healthy', 'failed', 'running', 'paused'], { default: undefined }), {
      description: 'Filter connections by their current sync status',
    }),
  ),
  states: t.Optional(
    t.Array(ActorStatusSchema, {
      description: 'Filter connections by their active/inactive state',
    }),
  ),
  tagIds: t.Optional(t.Array(TagIdSchema, { description: 'Filter connections by tags' })),
  searchTerm: t.Optional(
    t.String({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    }),
  ),
  onDemandEnabled: t.Optional(
    t.Boolean({
      description: 'Filter connections by whether on-demand capacity fallback is enabled',
    }),
  ),
})

export const WebBackendConnectionListRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  sourceId: t.Optional(t.Array(SourceIdSchema)),
  destinationId: t.Optional(t.Array(DestinationIdSchema)),
  cursor: t.Optional(ConnectionIdSchema),
  sortKey: t.Optional(WebBackendConnectionListSortKeySchema),
  filters: t.Optional(WebBackendConnectionListFiltersSchema),
  pageSize: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Number of connections to return in the list',
    }),
  ),
})

export const WebBackendConnectionListItemSchema = t.Object(
  {
    connectionId: ConnectionIdSchema,
    name: t.String(),
    scheduleType: t.Optional(ConnectionScheduleTypeSchema),
    scheduleData: t.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    source: SourceSnippetReadSchema,
    destination: DestinationSnippetReadSchema,
    latestSyncJobCreatedAt: t.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: t.Optional(JobStatusSchema),
    isSyncing: t.Boolean(),
    schemaChange: SchemaChangeSchema,
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: t.Array(TagSchema),
    onDemandEnabled: t.Boolean({
      description:
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  },
  { description: 'Information about a connection that shows up in the connection list view.' },
)

export const WebBackendConnectionReadSchema = t.Object({
  connectionId: ConnectionIdSchema,
  name: t.String(),
  namespaceDefinition: t.Optional(NamespaceDefinitionTypeSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    }),
  ),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  schedule: t.Optional(ConnectionScheduleSchema),
  scheduleType: t.Optional(ConnectionScheduleTypeSchema),
  scheduleData: t.Optional(ConnectionScheduleDataSchema),
  status: ConnectionStatusSchema,
  statusReason: t.Optional(
    t.Union([
      t.String({ description: 'Optional reason explaining the current state of the connection' }),
      t.Null(),
    ]),
  ),
  operationIds: t.Optional(t.Array(OperationIdSchema)),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  operations: t.Optional(t.Array(OperationReadSchema)),
  latestSyncJobCreatedAt: t.Optional(JobCreatedAtSchema),
  latestSyncJobStatus: t.Optional(JobStatusSchema),
  isSyncing: t.Boolean(),
  resourceRequirements: t.Optional(ResourceRequirementsSchema),
  catalogId: t.Optional(t.String({ format: 'uuid' })),
  destinationCatalogId: t.Optional(t.String({ format: 'uuid' })),
  catalogDiff: t.Optional(CatalogDiffSchema),
  dataplaneGroupId: t.Optional(t.String({ format: 'uuid' })),
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: t.Boolean(),
  notifySchemaChangesByEmail: t.Boolean(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  backfillPreference: t.Optional(SchemaChangeBackfillPreferenceSchema),
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: t.Array(TagSchema),
  onDemandEnabled: t.Boolean({
    description:
      'Whether this connection will use on-demand capacity if committed capacity is exhausted',
  }),
})

export const WebBackendDescribeCronExpressionRequestBodySchema = t.Object({
  cronExpression: t.String(),
})

export const WebBackendCronExpressionDescriptionSchema = t.Object({
  cronExpression: t.String(),
  description: t.String(),
  nextExecutions: t.Array(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp of a scheduled execution',
    }),
    { description: 'Array of Unix timestamps for the next execution times' },
  ),
})

export const WebBackendConnectionReadListSchema = t.Object({
  connections: t.Array(WebBackendConnectionListItemSchema),
  page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  num_connections: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AirbyteArchiveSchema = t.File({
  description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
})

export const ImportReadSchema = t.Object({
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
  reason: t.Optional(t.String()),
})

export const ResourceIdSchema = t.String({ format: 'uuid' })

export const UploadReadSchema = t.Object({
  status: t.UnionEnum(['succeeded', 'failed'], { default: undefined }),
  resourceId: t.Optional(ResourceIdSchema),
})

export const ImportRequestBodySchema = t.Object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const WorkflowIdSchema = t.String()

export const SaveStatsRequestBodySchema = t.Object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  streamStats: t.Optional(t.Array(AttemptStreamStatsSchema)),
  connectionId: t.Optional(ConnectionIdSchema),
})

export const StreamAttemptMetadataSchema = t.Object({
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  wasBackfilled: t.Boolean(),
  wasResumed: t.Boolean(),
})

export const SaveStreamAttemptMetadataRequestBodySchema = t.Object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  streamMetadata: t.Optional(t.Array(StreamAttemptMetadataSchema)),
})

export const AttemptSyncConfigSchema = t.Object({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  state: t.Optional(ConnectionStateSchema),
})

export const SaveAttemptSyncConfigRequestBodySchema = t.Object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export const GetAttemptStatsRequestBodySchema = t.Object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
})

export const InternalOperationResultSchema = t.Object({ succeeded: t.Boolean() })

export const DiscoverCatalogResultSchema = t.Object({ catalogId: t.String({ format: 'uuid' }) })

export const StreamStatusIdSchema = t.String({ format: 'uuid' })

export const StreamStatusRunStateSchema = t.UnionEnum(
  ['PENDING', 'RUNNING', 'COMPLETE', 'INCOMPLETE', 'RATE_LIMITED'],
  {
    description:
      'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
    default: undefined,
  },
)

export const StreamStatusIncompleteRunCauseSchema = t.UnionEnum(['FAILED', 'CANCELED'], {
  description:
    'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  default: undefined,
})

export const StreamStatusJobTypeSchema = t.UnionEnum(['SYNC', 'RESET'], { default: undefined })

export const StreamStatusRateLimitedMetadataSchema = t.Object({
  quotaReset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const StreamStatusListRequestBodySchema = t.Object({
  attemptNumber: t.Optional(AttemptNumberSchema),
  connectionId: t.Optional(ConnectionIdSchema),
  jobId: t.Optional(JobIdSchema),
  jobType: t.Optional(StreamStatusJobTypeSchema),
  pagination: PaginationSchema,
  streamName: t.Optional(t.String()),
  streamNamespace: t.Optional(t.String()),
  workspaceId: WorkspaceIdSchema,
})

export const StreamStatusCreateRequestBodySchema = t.Object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: t.Optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  transitionedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  workspaceId: WorkspaceIdSchema,
  metadata: t.Optional(StreamStatusRateLimitedMetadataSchema),
})

export const StreamStatusUpdateRequestBodySchema = t.Intersect([
  StreamStatusCreateRequestBodySchema,
  t.Object({ id: StreamStatusIdSchema }),
])

export const AuthConfigurationSchema = t.Object({
  mode: t.UnionEnum(['none', 'simple', 'oidc'], { default: undefined }),
  clientId: t.Optional(t.String({ default: 'airbyte-webapp' })),
  defaultRealm: t.Optional(t.String({ default: 'airbyte' })),
  authorizationServerUrl: t.Optional(t.String()),
  audience: t.Optional(t.String()),
  extraScopes: t.Optional(t.String()),
})

export const InstanceConfigurationResponseSchema = t.Object({
  edition: t.UnionEnum(['community', 'pro', 'trial'], { default: undefined }),
  version: t.String({ description: 'release version for the corresponding edition' }),
  auth: AuthConfigurationSchema,
  airbyteUrl: t.String(),
  initialSetupComplete: t.Boolean(),
  defaultUserId: t.String({ format: 'uuid' }),
  defaultOrganizationId: t.String({ format: 'uuid' }),
  defaultOrganizationEmail: t.String({ format: 'email' }),
  defaultWorkspaceId: t.Optional(t.String({ format: 'uuid' })),
  trackingStrategy: t.UnionEnum(['logging', 'segment'], { default: undefined }),
})

export const InstanceConfigurationSetupRequestBodySchema = t.Object({
  email: t.String(),
  anonymousDataCollection: t.Boolean(),
  initialSetupComplete: t.Boolean(),
  displaySetupWizard: t.Boolean(),
  userName: t.Optional(
    t.String({
      description:
        "Optional name of the user to create. Defaults to 'Default User' if not specified.",
    }),
  ),
  organizationName: t.Optional(
    t.String({
      description:
        "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
    }),
  ),
})

export const StreamStatusReadSchema = t.Object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: t.Optional(StreamStatusIncompleteRunCauseSchema),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: t.String(),
  streamNamespace: t.Optional(t.String()),
  transitionedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  workspaceId: WorkspaceIdSchema,
  metadata: t.Optional(StreamStatusRateLimitedMetadataSchema),
})

export const WebappConfigResponseSchema = t.Object({
  version: t.String(),
  edition: t.String(),
  datadogApplicationId: t.Optional(t.String()),
  datadogClientToken: t.Optional(t.String()),
  datadogSite: t.Optional(t.String()),
  datadogService: t.Optional(t.String()),
  datadogEnv: t.Optional(t.String()),
  hockeystackApiKey: t.Optional(t.String()),
  keycloakBaseUrl: t.Optional(t.String()),
  launchdarklyKey: t.Optional(t.String()),
  osanoKey: t.Optional(t.String()),
  segmentToken: t.Optional(t.String()),
  sonarApiUrl: t.Optional(t.String()),
  coralAgentsApiUrl: t.Optional(t.String()),
  zendeskKey: t.Optional(t.String()),
  fullstoryGuidesOrgId: t.Optional(t.String()),
})

export const StreamStatusReadListSchema = t.Object({
  streamStatuses: t.Optional(t.Array(StreamStatusReadSchema)),
})

export const NotificationWebhookConfigValidationRequestBodySchema = t.Object({
  slackConfiguration: SlackNotificationConfigurationSchema,
  notificationTrigger: t.Optional(NotificationTriggerSchema),
})

export const RetryStateReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: t.Integer({ maximum: 9007199254740991 }),
  totalCompleteFailures: t.Integer({ maximum: 9007199254740991 }),
  successivePartialFailures: t.Integer({ maximum: 9007199254740991 }),
  totalPartialFailures: t.Integer({ maximum: 9007199254740991 }),
})

export const JobRetryStateRequestBodySchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: t.Integer({ maximum: 9007199254740991 }),
  totalCompleteFailures: t.Integer({ maximum: 9007199254740991 }),
  successivePartialFailures: t.Integer({ maximum: 9007199254740991 }),
  totalPartialFailures: t.Integer({ maximum: 9007199254740991 }),
})

export const ListWorkspacesInOrganizationRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  pagination: t.Optional(PaginationSchema),
  nameContains: t.Optional(t.String()),
})

export const ListWorkspacesByUserRequestBodySchema = t.Object({
  userId: t.String({ format: 'uuid' }),
  pagination: t.Optional(PaginationSchema),
  nameContains: t.Optional(t.String()),
})

export const WorkspaceUserReadSchema = t.Object({
  name: t.Optional(t.String({ description: 'Caption name for the user' })),
  userId: UserIdSchema,
  isDefaultWorkspace: t.Optional(t.Boolean()),
  email: t.String({ format: 'email' }),
  permissionId: t.String({ format: 'uuid' }),
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
})

export const WorkspaceUserReadListSchema = t.Object({ users: t.Array(WorkspaceUserReadSchema) })

export const UserWithPermissionInfoReadSchema = t.Object({
  name: t.Optional(t.String({ description: 'Caption name for the user' })),
  userId: t.Optional(UserIdSchema),
  email: t.Optional(t.String({ format: 'email' })),
  permissionId: t.Optional(t.String({ format: 'uuid' })),
})

export const UserWithPermissionInfoReadListSchema = t.Object({
  users: t.Array(UserWithPermissionInfoReadSchema),
})

export const WorkspaceUserAccessInfoReadSchema = t.Object(
  {
    userId: UserIdSchema,
    userEmail: t.String({ format: 'email' }),
    userName: t.String(),
    workspaceId: WorkspaceIdSchema,
    workspacePermission: t.Optional(PermissionReadSchema),
    organizationPermission: t.Optional(PermissionReadSchema),
  },
  {
    description:
      "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  },
)

export const WorkspaceUserAccessInfoReadListSchema = t.Object({
  usersWithAccess: t.Array(WorkspaceUserAccessInfoReadSchema),
})

export const InvalidInputPropertySchema = t.Object({
  propertyPath: t.String(),
  invalidValue: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const DeploymentMetadataReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  mode: t.String(),
  version: t.String(),
})

export const TagListRequestBodySchema = t.Object({ workspaceId: WorkspaceIdSchema })

export const TagUpdateRequestBodySchema = t.Object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  color: t.String(),
})

export const TagDeleteRequestBodySchema = t.Object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export const TagCreateRequestBodySchema = t.Object({
  workspaceId: WorkspaceIdSchema,
  name: t.String(),
  color: t.String(),
})

export const NotFoundKnownExceptionInfoSchema = t.Object({
  id: t.Optional(t.String()),
  message: t.Optional(t.String()),
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  rootCauseExceptionClassName: t.Optional(t.String()),
  rootCauseExceptionStack: t.Optional(t.Array(t.String())),
  errorId: t.Optional(t.String({ format: 'uuid' })),
})

export const KnownExceptionInfoSchema = t.Object({
  message: t.Optional(
    t.String({ description: 'Absent when the underlying exception has no message.' }),
  ),
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  rootCauseExceptionClassName: t.Optional(t.String()),
  rootCauseExceptionStack: t.Optional(t.Array(t.String())),
  details: t.Optional(t.Object({})),
  errorId: t.Optional(t.String({ format: 'uuid' })),
})

export const InvalidInputExceptionInfoSchema = t.Object({
  message: t.String(),
  exceptionClassName: t.Optional(t.String()),
  exceptionStack: t.Optional(t.Array(t.String())),
  validationErrors: t.Array(InvalidInputPropertySchema),
})

export const ConnectionJobRequestBodySchema = t.Object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export const PersistCancelJobRequestBodySchema = t.Object({
  attemptFailureSummary: t.Object(
    {},
    { description: 'Attempt failure summary serialized as a raw object' },
  ),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export const BooleanReadSchema = t.Object({ value: t.Boolean() })

export const SecretStorageTypeSchema = t.UnionEnum(
  ['local_testing', 'google_secret_manager', 'vault', 'aws_secrets_manager', 'azure_key_vault'],
  { default: undefined },
)

export const SecretPersistenceConfigurationJsonSchema = t.Object({})

export const SecretStorageCreateRequestBodySchema = t.Object(
  {
    descriptor: t.String(),
    secretStorageType: SecretStorageTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: t.Optional(SecretPersistenceConfigurationJsonSchema),
    isConfiguredFromEnvironment: t.Optional(t.Boolean()),
  },
  { description: 'Object representing a secret storage create request' },
)

export const SecretStorageListRequestBodySchema = t.Object(
  { scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema },
  { description: 'Request body for listing secret storage' },
)

export const SecretPersistenceTypeSchema = t.UnionEnum(
  ['testing', 'google', 'vault', 'aws', 'azure'],
  { default: undefined },
)

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = t.Object(
  {
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: t.Object({}),
    scope: ScopeTypeSchema,
    scopeId: t.String({ format: 'uuid' }),
  },
  { description: 'Object representing a secret persistence configuration create/update request' },
)

export const SecretPersistenceConfigSchema = t.Object(
  {
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: SecretPersistenceConfigurationJsonSchema,
    scopeType: ScopeTypeSchema,
    scopeId: t.String({ format: 'uuid' }),
  },
  { description: 'Object representing a secret persistence configuration' },
)

export const SecretPersistenceConfigGetRequestBodySchema = t.Object(
  { scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema },
  { description: 'Request body for getting secret persistence config' },
)

export const SecretStorageIdSchema = t.String({ format: 'uuid' })

export const SecretStorageIdRequestBodySchema = t.Object(
  { secretStorageId: SecretStorageIdSchema },
  { description: 'Request body containing a secret storage ID' },
)

export const MigrateSecretStorageRequestBodySchema = t.Object(
  {
    fromSecretStorageId: SecretStorageIdSchema,
    toSecretStorageId: SecretStorageIdSchema,
    scopeType: ScopeTypeSchema,
    scopeId: t.String({ format: 'uuid' }),
  },
  { description: 'Request body for migrating secret storage' },
)

export const SecretStorageReadSchema = t.Object(
  {
    id: SecretStorageIdSchema,
    descriptor: t.Optional(t.String()),
    secretStorageType: SecretStorageTypeSchema,
    isConfiguredFromEnvironment: t.Boolean(),
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: t.Optional(SecretPersistenceConfigurationJsonSchema),
  },
  { description: 'Object representing a secret storage' },
)

export const SecretStorageReadListSchema = t.Object(
  { secretStorages: t.Array(SecretStorageReadSchema) },
  { description: 'Object representing a list of secret storages' },
)

export const ApplicationCreateSchema = t.Object({ name: t.String() })

export const ApplicationIdSchema = t.String({ format: 'uuid' })

export const ApplicationIdRequestBodySchema = t.Object({
  applicationId: ApplicationIdSchema,
  includeTombstone: t.Optional(t.Boolean()),
})

export const ApplicationReadSchema = t.Object({
  id: t.String(),
  name: t.String(),
  clientId: t.String(),
  clientSecret: t.String(),
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const ApplicationReadListSchema = t.Object({ applications: t.Array(ApplicationReadSchema) })

export const ApplicationTokenRequestSchema = t.Object({
  client_id: t.String(),
  client_secret: t.String(),
})

export const ApplicationTokenRequestWithGrantSchema = t.Object({
  client_id: t.String(),
  client_secret: t.String(),
  'grant-type': t.Optional(t.Literal('client_credentials')),
})

export const AccessTokenSchema = t.Object({ access_token: t.String() })

export const PublicAccessTokenResponseSchema = t.Object({
  access_token: t.String(),
  token_type: t.Literal('Bearer'),
  expires_in: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const UserInvitationCreateRequestBodySchema = t.Object({
  invitedEmail: t.String({ format: 'email' }),
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: t.String({ format: 'uuid' }),
})

export const UserInvitationCreateResponseSchema = t.Object({
  directlyAdded: t.Optional(
    t.Boolean({
      description:
        'True if the request resulted in the user being directly added, without a created invitation.',
    }),
  ),
})

export const UserInvitationStatusSchema = t.UnionEnum(
  ['pending', 'accepted', 'cancelled', 'declined'],
  { default: undefined },
)

export const UserInvitationAdminReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  inviterUserId: t.String({ format: 'uuid' }),
  invitedEmail: t.String({ format: 'email' }),
  scopeId: t.String({ format: 'uuid' }),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const UserInvitationListRequestBodySchema = t.Object({
  scopeType: ScopeTypeSchema,
  scopeId: t.String({ format: 'uuid' }),
})

export const UserInvitationReadSchema = t.Object({
  id: t.String({ format: 'uuid' }),
  inviteCode: t.String(),
  inviterUserId: t.String({ format: 'uuid' }),
  invitedEmail: t.String({ format: 'email' }),
  scopeId: t.String({ format: 'uuid' }),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updatedAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const InviteCodeRequestBodySchema = t.Object({ inviteCode: t.String() })

export const UserInvitationCancelRequestBodySchema = t.Object(
  { id: t.Optional(t.String({ format: 'uuid' })), inviteCode: t.Optional(t.String()) },
  { minProperties: 1 },
)

export const RedirectUrlResponseSchema = t.Object(
  { redirectUrl: t.Optional(t.String({ format: 'url' })) },
  {
    example: { redirectUrl: 'https://example.com' },
    title: 'Root Type for RedirectUrlResponse',
    description: '',
  },
)

export const JobStatusEnumSchema = t.UnionEnum(
  ['pending', 'queued', 'running', 'incomplete', 'failed', 'succeeded', 'cancelled'],
  { default: undefined },
)

export const JobTypeEnumSchema = t.UnionEnum(['sync', 'reset', 'refresh', 'clear'], {
  description:
    'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  default: undefined,
})

export const JobResponseSchema = t.Object(
  {
    jobId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    status: JobStatusEnumSchema,
    jobType: JobTypeEnumSchema,
    startTime: t.String(),
    connectionId: t.String(),
    lastUpdatedAt: t.Optional(t.String()),
    duration: t.Optional(t.String({ description: 'Duration of a sync in ISO_8601 format' })),
    bytesSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    rowsSynced: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    example: {
      id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
      status: 'running',
      jobType: 'sync',
      startTime: '2023-03-25T01:30:50Z',
      duration: 'PT8H6M12S',
    },
    title: 'Root Type for JobResponse',
    description: 'Provides details of a single job.',
  },
)

export const JobsResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(JobResponseSchema),
  },
  {
    example: {
      next: 'https://api.airbyte.com/v1/jobs?limit=5&offset=10',
      previous: 'https://api.airbyte.com/v1/jobs?limit=5&offset=0',
      data: [
        {
          id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          status: 'running',
          jobType: 'sync',
          startTime: '2023-03-25T01:30:50Z',
        },
      ],
    },
    title: 'Root Type for JobsResponse',
    description: '',
  },
)

export const ConnectionSyncModeEnumSchema = t.UnionEnum(
  [
    'full_refresh_overwrite',
    'full_refresh_overwrite_deduped',
    'full_refresh_append',
    'full_refresh_update',
    'full_refresh_soft_delete',
    'incremental_append',
    'incremental_deduped_history',
    'incremental_update',
    'incremental_soft_delete',
  ],
  { default: undefined },
)

export const StreamConfigurationSchema = t.Object(
  {
    name: t.String(),
    namespace: t.Optional(t.String({ description: 'Namespace of the stream.' })),
    syncMode: t.Optional(ConnectionSyncModeEnumSchema),
    cursorField: t.Optional(
      t.Array(t.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
      }),
    ),
    primaryKey: t.Optional(
      t.Array(t.Array(t.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
      }),
    ),
    includeFiles: t.Optional(
      t.Boolean({
        description:
          'Whether to move raw files from the source to the destination during the sync.',
      }),
    ),
    destinationObjectName: t.Optional(
      t.String({
        description:
          'The name of the destination object that this stream will be written to, used for data activation destinations.',
      }),
    ),
    selectedFields: t.Optional(SelectedFieldsSchema),
    mappers: t.Optional(
      t.Array(ConfiguredStreamMapperSchema, {
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      }),
    ),
  },
  { description: 'Configurations for a single stream.' },
)

export const StreamConfigurationsSchema = t.Object(
  { streams: t.Optional(t.Array(StreamConfigurationSchema)) },
  { description: 'A list of configured stream options for a connection.' },
)

export const ScheduleTypeEnumSchema = t.UnionEnum(['manual', 'cron'], { default: undefined })

export const AirbyteApiConnectionScheduleSchema = t.Object(
  {
    scheduleType: ScheduleTypeEnumSchema,
    cronExpression: t.Optional(t.String()),
    cronTimeZone: t.Optional(
      t.String({
        description:
          'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
      }),
    ),
  },
  { description: 'schedule for when the the connection should run, per the schedule type' },
)

export const NamespaceDefinitionEnumSchema = t.UnionEnum(
  ['source', 'destination', 'custom_format'],
  {
    description: 'Define the location where the data will be stored in the destination',
    default: 'destination',
  },
)

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = t.UnionEnum(
  ['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully'],
  {
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
    default: 'ignore',
  },
)

export const ConnectionStatusEnumSchema = t.UnionEnum(
  ['active', 'inactive', 'deprecated', 'locked'],
  { default: undefined },
)

export const ConnectionCreateRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  sourceId: t.String({ format: 'uuid' }),
  destinationId: t.String({ format: 'uuid' }),
  configurations: t.Optional(StreamConfigurationsSchema),
  schedule: t.Optional(AirbyteApiConnectionScheduleSchema),
  dataResidency: t.Optional(t.String({ deprecated: true })),
  namespaceDefinition: t.Optional(NamespaceDefinitionEnumSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
      default: '',
    }),
  ),
  nonBreakingSchemaUpdatesBehavior: t.Optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
  notifySchemaChanges: t.Optional(
    t.Boolean({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
    }),
  ),
  status: t.Optional(ConnectionStatusEnumSchema),
  tags: t.Optional(t.Array(TagSchema)),
})

export const NamespaceDefinitionEnumNoDefaultSchema = t.UnionEnum(
  ['source', 'destination', 'custom_format'],
  {
    description: 'Define the location where the data will be stored in the destination',
    default: undefined,
  },
)

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = t.UnionEnum(
  ['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully'],
  {
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
    default: undefined,
  },
)

export const ConnectionPatchRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Optional name of the connection' })),
  configurations: t.Optional(StreamConfigurationsSchema),
  schedule: t.Optional(AirbyteApiConnectionScheduleSchema),
  dataResidency: t.Optional(t.String({ deprecated: true })),
  namespaceDefinition: t.Optional(NamespaceDefinitionEnumNoDefaultSchema),
  namespaceFormat: t.Optional(
    t.String({
      example: '${SOURCE_NAMESPACE}',
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      default: null,
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    }),
  ),
  nonBreakingSchemaUpdatesBehavior: t.Optional(NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema),
  notifySchemaChanges: t.Optional(
    t.Boolean({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
    }),
  ),
  status: t.Optional(ConnectionStatusEnumSchema),
  tags: t.Optional(t.Array(TagSchema)),
})

export const JobCreateRequestSchema = t.Object(
  { connectionId: t.String(), jobType: JobTypeEnumSchema },
  {
    example: { connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' },
    title: 'Root Type for JobCreate',
    description: 'Creates a new Job from the configuration provided in the request body.',
  },
)

export const FusionSearchStreamSelectorSchema = t.Object(
  {
    source_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Required for destination search; must match the route for source search.',
        }),
        t.Null(),
      ]),
    ),
    namespace: t.Optional(
      t.Union([
        t.String({
          description:
            'Stream namespace, preserved as supplied without normalizing null or empty values.',
        }),
        t.Null(),
      ]),
    ),
    stream_name: t.String({ minLength: 1, maxLength: 1024 }),
    fields: t.Optional(
      t.Union([
        t.Array(t.String({ minLength: 1, maxLength: 1024 }), {
          description:
            'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FusionSearchRequestSchema = t.Object(
  {
    type: t.UnionEnum(['keyword', 'semantic', 'hybrid'], { default: undefined }),
    prompt: t.String({ pattern: '\\S', minLength: 1, maxLength: 2048 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    max_context_chars: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 32768 }), t.Null()])),
    min_similarity: t.Optional(
      t.Union([t.Number({ format: 'double', minimum: -1, maximum: 1, default: 0.25 }), t.Null()]),
    ),
    max_similarity_diff: t.Optional(
      t.Union([t.Number({ format: 'double', minimum: 0, maximum: 2, default: 0.15 }), t.Null()]),
    ),
    lookback_s: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 316224000 }), t.Null()])),
    streams: t.Optional(
      t.Union([
        t.Array(FusionSearchStreamSelectorSchema, {
          maxItems: 64,
          description: 'Null or omission searches all eligible streams; empty searches none.',
        }),
        t.Null(),
      ]),
    ),
    destination_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const FusionSearchHitSchema = t.Object({
  source_id: t.String({ format: 'uuid' }),
  stream_name: t.String(),
  entity_id: t.String(),
  entity_data: t.Object({}),
  score: t.Number({ format: 'double' }),
  context: t.Union([t.String(), t.Null()]),
})

export const FusionSearchSegmentVersionSchema = t.Object({
  segment_id: t.String({ format: 'uuid' }),
  serving_version: t.Union([
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Published version of this active segment, or null before publication.',
    }),
    t.Null(),
  ]),
})

export const FusionSearchIndexMetadataSchema = t.Object({
  index_id: t.Optional(t.String({ format: 'uuid' })),
  segment_versions: t.Optional(t.Array(FusionSearchSegmentVersionSchema)),
  source_id: t.String({ format: 'uuid' }),
  destination_id: t.String({ format: 'uuid' }),
  namespace: t.Optional(
    t.Union([
      t.String({
        description:
          'Stream namespace, preserved as supplied without normalizing null or empty values.',
      }),
      t.Null(),
    ]),
  ),
  stream_name: t.String(),
  index_name: t.String(),
  error: t.Union([t.String(), t.Null()]),
  search_time_ms: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const FusionSearchResponseSchema = t.Object({
  hits: t.Array(FusionSearchHitSchema),
  metadata: t.Array(FusionSearchIndexMetadataSchema),
  response_time_ms: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const FusionSearchStatusBackfillSchema = t.Object({
  backfill_start_time: t.Union([t.Date(), t.Null()]),
  expected_total_records: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  collected_records: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  indexed_records: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  started_at: t.Union([t.Date(), t.Null()]),
  completed_at: t.Union([t.Date(), t.Null()]),
  failed_at: t.Optional(t.Union([t.Date(), t.Null()])),
  cancelled_at: t.Optional(t.Union([t.Date(), t.Null()])),
  status: t.UnionEnum(['starting', 'running', 'finalizing', 'complete', 'failed', 'cancelled'], {
    default: undefined,
  }),
  error_code: t.Optional(
    t.Union([
      t.String({
        description:
          'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
      }),
      t.Null(),
    ]),
  ),
  error: t.Optional(
    t.Union([
      t.String({
        description:
          "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
      }),
      t.Null(),
    ]),
  ),
})

export const FusionSearchStatusGapsSchema = t.Object({
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Minibatches of synced input whose records have not reached the searchable index version.',
  }),
  stuck: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
  }),
  oldest_at: t.Union([
    t.Date({
      description: "When the oldest gap's input first arrived for indexing; null without gaps.",
    }),
    t.Null(),
  ]),
})

export const FusionSearchStatusPublicationHoldSchema = t.Object({
  since: t.Date({
    description:
      'When search started serving an older version while a newer one waits for optimization.',
  }),
  reason: t.Union([
    t.String({
      description: 'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
    }),
    t.Null(),
  ]),
})

export const FusionSearchStatusIndexSchema = t.Object({
  index_id: t.Optional(t.String({ format: 'uuid' })),
  segment_versions: t.Optional(t.Array(FusionSearchSegmentVersionSchema)),
  type: t.UnionEnum(['keyword', 'semantic'], { default: undefined }),
  name: t.Union([t.String(), t.Null()]),
  indexed_records: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  physical_rows: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  optimized_physical_rows: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  updated_at: t.Union([t.Date(), t.Null()]),
  status: t.UnionEnum(['backfilling', 'updating', 'optimizing', 'truncating', 'idle'], {
    default: undefined,
  }),
  storage_size_mb: t.Number({ format: 'double' }),
  stats_error: t.Optional(
    t.Union([
      t.String({
        description:
          "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
      }),
      t.Null(),
    ]),
  ),
  gaps: t.Optional(FusionSearchStatusGapsSchema),
  publication_held: t.Optional(t.Union([FusionSearchStatusPublicationHoldSchema, t.Null()])),
  held_records: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
    }),
  ),
  segments: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "The index's active hash segments; each is a dataset the totals above add up.",
    }),
  ),
})

export const FusionSearchStatusStreamSchema = t.Object({
  namespace: t.Optional(t.Union([t.String(), t.Null()])),
  name: t.String(),
  needs_backfill: t.Optional(
    t.Boolean({
      description:
        "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
    }),
  ),
  backfill: t.Union([FusionSearchStatusBackfillSchema, t.Null()]),
  indexes: t.Array(FusionSearchStatusIndexSchema),
  gaps: t.Optional(FusionSearchStatusGapsSchema),
})

export const FusionSearchStatusSourceSchema = t.Object({
  source_id: t.String({ format: 'uuid' }),
  destination_id: t.String({ format: 'uuid' }),
  connection_id: t.String({ format: 'uuid' }),
  needs_backfill: t.Optional(
    t.Boolean({
      description:
        "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
    }),
  ),
  streams: t.Array(FusionSearchStatusStreamSchema),
  gaps: t.Optional(FusionSearchStatusGapsSchema),
})

export const FusionSearchStatusDestinationSchema = t.Object({
  destination_id: t.String({ format: 'uuid' }),
  needs_backfill: t.Boolean({
    description:
      'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
  }),
})

export const FusionSearchStatusResponseSchema = t.Object({
  sources: t.Array(FusionSearchStatusSourceSchema),
  destinations: t.Optional(
    t.Array(FusionSearchStatusDestinationSchema, {
      description:
        "The destinations of the listed connections and of the status's actor's enabled connections.",
    }),
  ),
})

export const FusionConnectionBackfillRequestSchema = t.Object(
  {
    streams: t.Optional(
      t.Array(t.String({ minLength: 1 }), {
        minItems: 1,
        description:
          "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
      }),
    ),
    start_time: t.Optional(
      t.Union([
        t.Date({
          description:
            'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const FusionConnectionBackfillRunSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    stream_name: t.String(),
    connection_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    source_id: t.String({ format: 'uuid' }),
    destination_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    workspace_id: t.String({ format: 'uuid' }),
    requested_at: t.Optional(t.Union([t.Date(), t.Null()])),
    started_at: t.Optional(t.Union([t.Date(), t.Null()])),
    completed_at: t.Optional(t.Union([t.Date(), t.Null()])),
    failed_at: t.Optional(t.Union([t.Date(), t.Null()])),
    cancel_requested_at: t.Optional(t.Union([t.Date(), t.Null()])),
    cancelled_at: t.Optional(t.Union([t.Date(), t.Null()])),
    expected_total_rows: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    error: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  },
)

export const FusionConnectionBackfillStreamOutcomeSchema = t.Object({
  stream_name: t.String(),
  outcome: t.UnionEnum(['requested', 'running', 'failed'], { default: undefined }),
  run_id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  backfill: FusionConnectionBackfillRunSchema,
})

export const FusionConnectionBackfillResponseSchema = t.Object({
  streams: t.Array(FusionConnectionBackfillStreamOutcomeSchema, {
    description: 'Per-stream outcome.',
  }),
})

export const SourceExecuteParamsSchema = t.Object(
  {},
  {
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  },
)

export const SourceExecuteRequestSchema = t.Object(
  {
    entity: t.String({ minLength: 1 }),
    action: t.String({
      minLength: 1,
      description:
        'Direct read action, such as get, list or api_search, when supported by the connector.',
    }),
    params: t.Optional(SourceExecuteParamsSchema),
    select_fields: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
        }),
        t.Null(),
      ]),
    ),
    exclude_fields: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Dot-path fields to omit when select_fields is not provided.',
        }),
        t.Null(),
      ]),
    ),
    skip_truncation: t.Optional(
      t.Boolean({
        description: 'Disable truncation of long text fields in list and api_search responses.',
        default: true,
      }),
    ),
    intent: t.Optional(
      t.Union([
        t.String({
          maxLength: 512,
          description: 'Caller-provided purpose recorded with execution auditing.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const SourceExecuteDataSchema = t.Unknown()

export const SourceExecuteMetaSchema = t.Object(
  {},
  {
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  },
)

export const SourceExecuteResponseSchema = t.Object({
  data: SourceExecuteDataSchema,
  meta: t.Optional(SourceExecuteMetaSchema),
})

export const DestinationExecuteParamsSchema = t.Object(
  {},
  {
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  },
)

export const DestinationExecuteRequestSchema = t.Object(
  {
    entity: t.String({ minLength: 1 }),
    action: t.String({
      minLength: 1,
      description: 'Read-only destination action, such as sql_select.',
    }),
    params: t.Optional(DestinationExecuteParamsSchema),
    select_fields: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
        }),
        t.Null(),
      ]),
    ),
    exclude_fields: t.Optional(
      t.Union([
        t.Array(t.String(), {
          description: 'Dot-path fields to omit when select_fields is not provided.',
        }),
        t.Null(),
      ]),
    ),
    skip_truncation: t.Optional(
      t.Boolean({
        description: 'Disable truncation of long text fields in query results.',
        default: true,
      }),
    ),
    intent: t.Optional(
      t.Union([
        t.String({
          maxLength: 512,
          description: 'Caller-provided purpose recorded with execution auditing.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DestinationExecuteDataSchema = t.Unknown()

export const DestinationExecuteMetaSchema = t.Object(
  {},
  {
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  },
)

export const DestinationExecuteResponseSchema = t.Object({
  data: DestinationExecuteDataSchema,
  meta: t.Optional(DestinationExecuteMetaSchema),
})

export const SkillDocsResponseSchema = t.Object({})

export const SourceExecuteProblemSchema = t.Object({
  status: t.Integer({ maximum: 9007199254740991 }),
  type: t.String(),
  title: t.String(),
  detail: t.String(),
  documentationUrl: t.Optional(t.Union([t.String(), t.Null()])),
  data: t.Optional(t.Unknown()),
})

export const SourceCreateRequestSchema = t.Object({
  name: t.String({ description: 'Name of the source e.g. dev-mysql-instance.' }),
  definitionId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
    }),
  ),
  workspaceId: t.String({ format: 'uuid' }),
  configuration: SourceConfigurationSchema,
  secretId: t.Optional(
    t.String({ description: 'Optional secretID obtained through the  OAuth redirect flow.' }),
  ),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const SourcePutRequestSchema = t.Object({
  name: t.String(),
  configuration: SourceConfigurationSchema,
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const SourcePatchRequestSchema = t.Object({
  name: t.Optional(t.String({ example: 'My source' })),
  workspaceId: t.Optional(t.String({ format: 'uuid' })),
  configuration: t.Optional(SourceConfigurationSchema),
  secretId: t.Optional(
    t.String({ description: 'Optional secretID obtained through the  OAuth redirect flow.' }),
  ),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const TagCreateRequestSchema = t.Object({
  name: t.String(),
  color: t.String(),
  workspaceId: WorkspaceIdSchema,
})

export const TagPatchRequestSchema = t.Object({ name: t.String(), color: t.String() })

export const InitiateOauthRequestSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The name of the source to authenticate to. Deprecated - use sourceType instead.',
      }),
    ),
    sourceType: t.Optional(t.String({ description: 'The name of the source to authenticate to' })),
    redirectUrl: t.String({
      description:
        'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
    }),
    clientType: t.Optional(
      t.UnionEnum(['api', 'webapp'], {
        description:
          'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
        default: undefined,
      }),
    ),
    workspaceId: t.String({
      format: 'uuid',
      description: 'The workspace to create the secret and eventually the full source.',
    }),
    oAuthInputConfiguration: t.Optional(OAuthInputConfigurationSchema),
    requestedScopes: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      }),
    ),
    requestedOptionalScopes: t.Optional(
      t.Array(t.String(), {
        description:
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      }),
    ),
  },
  {
    example: {
      redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
      workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
    },
    title: 'Root Type for initiate-oauth-post-body',
  },
)

export const ActorTypeEnumSchema = t.UnionEnum(['source', 'destination'], {
  description: "Whether you're setting this override for a source or destination",
  default: undefined,
})

export const OAuthCredentialsConfigurationSchema = t.Object(
  {},
  {
    example: {
      credentials: { client_id: '871d9b60-11d1-44cb-8c92-c246d53bf87e', client_secret: 'shhhhhh' },
    },
    description:
      'The configuration for this source/destination based on the OAuth section of the relevant specification.',
  },
)

export const WorkspaceOAuthCredentialsRequestSchema = t.Object(
  {
    actorType: ActorTypeEnumSchema,
    name: t.String({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  },
  {
    title: 'Root Type for WorkspaceOAuthCredentials',
    description: 'POST body for creating/updating workspace level OAuth credentials',
  },
)

export const OrganizationOAuthCredentialsRequestSchema = t.Object(
  {
    actorType: ActorTypeEnumSchema,
    name: t.String({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  },
  {
    title: 'Root Type for OrganizationOAuthCredentials',
    description: 'POST body for creating/updating organization level OAuth credentials',
  },
)

export const ScheduleTypeWithBasicEnumSchema = t.UnionEnum(['manual', 'cron', 'basic'], {
  default: undefined,
})

export const ConnectionScheduleResponseSchema = t.Object(
  {
    scheduleType: ScheduleTypeWithBasicEnumSchema,
    cronExpression: t.Optional(t.String()),
    basicTiming: t.Optional(t.String()),
  },
  { description: 'schedule for when the the connection should run, per the schedule type' },
)

export const ConnectionResponseSchema = t.Object(
  {
    connectionId: t.String(),
    name: t.String(),
    sourceId: t.String(),
    destinationId: t.String(),
    workspaceId: t.String(),
    status: ConnectionStatusEnumSchema,
    schedule: ConnectionScheduleResponseSchema,
    nonBreakingSchemaUpdatesBehavior: t.Optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
    notifySchemaChanges: t.Optional(
      t.Boolean({
        description:
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      }),
    ),
    namespaceDefinition: t.Optional(NamespaceDefinitionEnumSchema),
    namespaceFormat: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    configurations: StreamConfigurationsSchema,
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    tags: t.Array(TagSchema),
    statusReason: t.Optional(t.String()),
  },
  {
    title: 'Root Type for ConnectionResponse',
    description: 'Provides details of a single connection.',
  },
)

export const DestinationResponseSchema = t.Object(
  {
    destinationId: t.String(),
    name: t.String(),
    destinationType: t.String(),
    definitionId: t.String(),
    workspaceId: t.String(),
    configuration: DestinationConfigurationSchema,
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  },
  {
    example: {
      destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
      name: 'Analytics Team Postgres',
      destinationType: 'postgres',
      workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
    },
    title: 'Root Type for DestinationResponse',
    description: 'Provides details of a single destination.',
  },
)

export const SourceResponseSchema = t.Object(
  {
    sourceId: t.String(),
    name: t.String(),
    sourceType: t.String(),
    definitionId: t.String(),
    workspaceId: t.String(),
    configuration: SourceConfigurationSchema,
    createdAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
  },
  {
    example: {
      sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
      name: 'Analytics Team Postgres',
      sourceType: 'postgres',
      workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
    },
    title: 'Root Type for SourceResponse',
    description: 'Provides details of a single source.',
  },
)

export const ConnectorTypeSchema = t.UnionEnum(['source', 'destination'], { default: undefined })

export const ConnectorDefinitionResponseSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    connectorDefinitionType: ConnectorTypeSchema,
    version: t.String(),
  },
  {
    example: {
      id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
      name: 'Postgres',
      connectorDefinnitionType: 'source',
      version: '0.2.0',
    },
    title: 'Root Type for ConnectorDefinitionResponse',
    description: 'Provides details of a single connector definition.',
  },
)

export const TagResponseSchema = t.Object(
  {
    tagId: TagIdSchema,
    name: t.String(),
    color: t.String({ description: 'A hexadecimal color value' }),
    workspaceId: WorkspaceIdSchema,
  },
  {
    example: {
      tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
      name: 'Analytics Team',
      color: 'FF5733',
      workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
    },
    title: 'Root Type for TagResponse',
    description: 'Provides details of a single tag.',
  },
)

export const DestinationCreateRequestSchema = t.Object({
  name: t.String({ description: 'Name of the destination e.g. dev-mysql-instance.' }),
  definitionId: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
    }),
  ),
  workspaceId: t.String({ format: 'uuid' }),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const DestinationPatchRequestSchema = t.Object({
  name: t.Optional(t.String()),
  configuration: t.Optional(DestinationConfigurationSchema),
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const DestinationPutRequestSchema = t.Object({
  name: t.String(),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: t.Optional(ScopedResourceRequirementsSchema),
})

export const WorkspaceCreateRequestSchema = t.Object({
  name: t.String({ description: 'Name of the workspace' }),
  organizationId: t.Optional(
    t.String({ format: 'uuid', description: 'ID of organization to add workspace to.' }),
  ),
  notifications: t.Optional(NotificationsConfigSchema),
  regionId: t.Optional(t.String({ format: 'uuid' })),
})

export const WorkspaceUpdateRequestSchema = t.Object({
  name: t.Optional(t.String({ description: 'Name of the workspace' })),
  notifications: t.Optional(NotificationsConfigSchema),
  regionId: t.Optional(t.String({ format: 'uuid' })),
})

export const WorkspaceResponseSchema = t.Object(
  {
    workspaceId: t.String(),
    name: t.String(),
    dataResidency: t.String(),
    notifications: NotificationsConfigSchema,
  },
  {
    title: 'Root Type for WorkspaceResponse',
    description: 'Provides details of a single workspace.',
  },
)

export const UserResponseSchema = t.Object(
  {
    name: t.String({ description: 'Name of the user' }),
    id: UserIdSchema,
    email: t.String({ format: 'email' }),
  },
  {
    title: 'Root Type for UserResponse',
    description: 'Provides details of a single user in an organization.',
  },
)

export const UsersResponseSchema = t.Object(
  { data: t.Array(UserResponseSchema) },
  {
    title: 'Root Type for UsersResponse',
    description: 'List/Array of multiple users in an organization',
  },
)

export const PermissionCreateRequestSchema = t.Object({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: t.Optional(WorkspaceIdSchema),
  organizationId: t.Optional(OrganizationIdSchema),
})

export const PermissionUpdateRequestSchema = t.Object({ permissionType: PermissionTypeSchema })

export const PermissionResponseSchema = t.Object(
  {
    permissionId: t.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: t.Optional(WorkspaceIdSchema),
    organizationId: t.Optional(OrganizationIdSchema),
  },
  {
    title: 'Root Type for PermissionResponse',
    description: 'Provides details of a single permission.',
  },
)

export const PermissionScopeSchema = t.UnionEnum(['workspace', 'organization', 'none'], {
  description: 'Scope of a single permission, e.g. workspace, organization',
  default: undefined,
})

export const PermissionResponseReadSchema = t.Object(
  {
    permissionId: t.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    scopeId: t.String({ format: 'uuid' }),
    scope: PermissionScopeSchema,
  },
  {
    title: 'Root type for PermissionResponseRead',
    description: 'Reformat PermissionResponse with permission scope',
  },
)

export const PermissionsResponseSchema = t.Object(
  { data: t.Array(PermissionResponseReadSchema) },
  { title: 'Root Type for PermissionsResponse', description: 'List/Array of multiple permissions' },
)

export const GroupReadSchema = t.Object({
  groupId: t.String({ format: 'uuid' }),
  name: t.String(),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  organizationId: t.String({ format: 'uuid' }),
  memberCount: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const GroupReadListSchema = t.Object({ groups: t.Array(GroupReadSchema) })

export const GroupCreateSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  name: t.String({ minLength: 1, maxLength: 256 }),
  description: t.Optional(t.String({ maxLength: 1024 })),
})

export const GroupUpdateSchema = t.Object({
  groupId: t.String({ format: 'uuid' }),
  name: t.String({ minLength: 1, maxLength: 256 }),
  description: t.Optional(t.Union([t.String({ maxLength: 1024 }), t.Null()])),
})

export const GroupIdRequestBodySchema = t.Object({ groupId: t.String({ format: 'uuid' }) })

export const GroupMemberReadSchema = t.Object({
  memberId: t.String({ format: 'uuid' }),
  groupId: t.String({ format: 'uuid' }),
  userId: t.String({ format: 'uuid' }),
  userEmail: t.String({ format: 'email' }),
  userName: t.String(),
})

export const GroupMemberReadListSchema = t.Object({ members: t.Array(GroupMemberReadSchema) })

export const GroupMemberRequestBodySchema = t.Object({
  groupId: t.String({ format: 'uuid' }),
  userId: t.String({ format: 'uuid' }),
})

export const GroupResponseSchema = t.Object(
  {
    groupId: t.String({ format: 'uuid', description: 'The ID of the group' }),
    name: t.String({ description: 'The name of the group' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description of the group' }), t.Null()]),
    ),
    organizationId: t.String({
      format: 'uuid',
      description: 'The ID of the organization the group belongs to',
    }),
    memberCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of members in the group',
    }),
  },
  { title: 'Root Type for GroupResponse', description: 'Provides details of a single group' },
)

export const GroupsResponseSchema = t.Object(
  {
    data: t.Array(GroupResponseSchema),
    next: t.Optional(
      t.Union([t.String({ description: 'Link to the next page of results' }), t.Null()]),
    ),
    previous: t.Optional(
      t.Union([t.String({ description: 'Link to the previous page of results' }), t.Null()]),
    ),
  },
  { title: 'Root Type for GroupsResponse', description: 'List/Array of multiple groups' },
)

export const GroupCreateRequestSchema = t.Object(
  {
    name: t.String({ description: 'The name of the group' }),
    description: t.Optional(
      t.Union([t.String({ description: 'Optional description of the group' }), t.Null()]),
    ),
    organizationId: t.String({
      format: 'uuid',
      description: 'The ID of the organization the group belongs to',
    }),
  },
  { title: 'Root Type for GroupCreateRequest', description: 'Request body for creating a group' },
)

export const GroupUpdateRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The updated name of the group' })),
    description: t.Optional(
      t.Union([t.String({ description: 'The updated description of the group' }), t.Null()]),
    ),
  },
  { title: 'Root Type for GroupUpdateRequest', description: 'Request body for updating a group' },
)

export const GroupMemberResponseSchema = t.Object(
  {
    memberId: t.String({ format: 'uuid', description: 'The ID of the group membership' }),
    groupId: t.String({ format: 'uuid', description: 'The ID of the group' }),
    userId: t.String({ format: 'uuid', description: 'The ID of the user' }),
    userEmail: t.String({ format: 'email', description: 'The email of the user' }),
    userName: t.String({ description: 'The name of the user' }),
  },
  {
    title: 'Root Type for GroupMemberResponse',
    description: 'Provides details of a single group member',
  },
)

export const GroupMembersResponseSchema = t.Object(
  {
    data: t.Array(GroupMemberResponseSchema),
    next: t.Optional(
      t.Union([t.String({ description: 'Link to the next page of results' }), t.Null()]),
    ),
    previous: t.Optional(
      t.Union([t.String({ description: 'Link to the previous page of results' }), t.Null()]),
    ),
  },
  { title: 'Root Type for GroupMembersResponse', description: 'List/Array of group members' },
)

export const GroupMemberAddRequestSchema = t.Object(
  { userId: t.String({ format: 'uuid', description: 'The ID of the user to add to the group' }) },
  {
    title: 'Root Type for GroupMemberAddRequest',
    description: 'Request body for adding a member to a group',
  },
)

export const GroupPermissionResponseSchema = t.Object(
  {
    permissionId: t.String({ format: 'uuid', description: 'The ID of the permission' }),
    groupId: t.String({ format: 'uuid', description: 'The ID of the group' }),
    permissionType: PermissionTypeSchema,
    workspaceId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The workspace ID for workspace-scoped permissions',
        }),
        t.Null(),
      ]),
    ),
    organizationId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'The organization ID for organization-scoped permissions',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Root Type for GroupPermissionResponse',
    description: 'Provides details of a single group permission',
  },
)

export const GroupPermissionsResponseSchema = t.Object(
  { data: t.Array(GroupPermissionResponseSchema) },
  {
    title: 'Root Type for GroupPermissionsResponse',
    description: 'List/Array of group permissions',
  },
)

export const GroupPermissionCreateRequestSchema = t.Object(
  {
    permissionType: PermissionTypeSchema,
    workspaceId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Required for workspace-scoped permissions' }),
        t.Null(),
      ]),
    ),
    organizationId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', description: 'Required for organization-scoped permissions' }),
        t.Null(),
      ]),
    ),
  },
  {
    title: 'Root Type for GroupPermissionCreateRequest',
    description:
      'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  },
)

export const GroupPermissionReadSchema = t.Object({
  permissionId: t.String({ format: 'uuid' }),
  groupId: t.String({ format: 'uuid' }),
  permissionType: PermissionTypeSchema,
  workspaceId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  organizationId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
})

export const GroupPermissionReadListSchema = t.Object({
  permissions: t.Array(GroupPermissionReadSchema),
})

export const GroupPermissionCreateSchema = t.Object(
  {
    groupId: t.String({ format: 'uuid' }),
    permissionType: PublicPermissionTypeSchema,
    workspaceId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
    organizationId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  },
  {
    description:
      'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  },
)

export const GroupPermissionIdRequestBodySchema = t.Object({
  groupId: t.String({ format: 'uuid' }),
  permissionId: t.String({ format: 'uuid' }),
})

export const OrganizationResponseSchema = t.Object(
  {
    organizationId: OrganizationIdSchema,
    organizationName: t.String(),
    email: t.String({ format: 'email' }),
  },
  {
    title: 'Root Type for OrganizationResponse',
    description: 'Provides details of a single organization for a user.',
  },
)

export const OrganizationsResponseSchema = t.Object(
  { data: t.Array(OrganizationResponseSchema) },
  {
    title: 'Root Type for OrganizationsResponse',
    description: 'List/Array of multiple organizations.',
  },
)

export const ConnectionsResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(ConnectionResponseSchema, { default: [] }),
  },
  {
    example: {
      next: 'https://api.airbyte.com/v1/connections?limit=5&offset=10',
      previous: 'https://api.airbyte.com/v1/connections?limit=5&offset=0',
      data: [
        { name: 'test-connection' },
        { connection_id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826' },
        { sourceId: '49237019-645d-47d4-b45b-5eddf97775ce' },
        { destinationId: 'al312fs-0ab1-4f72-9ed7-0b8fc27c5826' },
        { schedule: { scheduleType: 'manual' } },
        { status: 'active' },
      ],
    },
    title: 'Root Type for ConnectionsResponse',
    description: '',
  },
)

export const SourcesResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(SourceResponseSchema),
  },
  {
    example: {
      next: 'https://api.airbyte.com/v1/sources?limit=5&offset=10',
      previous: 'https://api.airbyte.com/v1/sources?limit=5&offset=0',
      data: {
        sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        sourceType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    },
    title: 'Root Type for SourcesResponse',
    description: '',
  },
)

export const DestinationsResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(DestinationResponseSchema),
  },
  {
    example: {
      next: 'https://api.airbyte.com/v1/destinations?limit=5&offset=10',
      previous: 'https://api.airbyte.com/v1/destinations?limit=5&offset=0',
      data: {
        destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        destinationType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    },
    title: 'Root Type for DestinationsResponse',
    description: '',
  },
)

export const ConnectorDefinitionsResponseSchema = t.Object(
  { data: t.Array(ConnectorDefinitionResponseSchema) },
  { title: 'Root Type for DefinitionsResponse', description: '' },
)

export const CreateDeclarativeSourceDefinitionRequestSchema = t.Object({
  name: t.String(),
  manifest: DeclarativeManifestSchema,
})

export const UpdateDeclarativeSourceDefinitionRequestSchema = t.Object({
  manifest: DeclarativeManifestSchema,
})

export const DeclarativeSourceDefinitionResponseSchema = t.Object({
  id: t.String(),
  name: t.String(),
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
})

export const DeclarativeSourceDefinitionsResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(DeclarativeSourceDefinitionResponseSchema),
  },
  { title: 'Root Type for DeclarativeSourceDefinitionsResponse', description: '' },
)

export const CreateDefinitionRequestSchema = t.Object({
  name: t.String(),
  dockerRepository: t.String(),
  dockerImageTag: t.String(),
  documentationUrl: t.Optional(t.String({ format: 'uri' })),
})

export const UpdateDefinitionRequestSchema = t.Object({
  name: t.String(),
  dockerImageTag: t.String(),
})

export const DefinitionResponseSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    dockerRepository: t.String(),
    dockerImageTag: t.String(),
    documentationUrl: t.Optional(t.String()),
  },
  {
    title: 'Root Type for DefinitionResponse',
    description: 'Provides details of a single connector definition.',
  },
)

export const DefinitionsResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(DefinitionResponseSchema),
  },
  { title: 'Root Type for DefinitionsResponse', description: '' },
)

export const WorkspacesResponseSchema = t.Object(
  {
    previous: t.Optional(t.String()),
    next: t.Optional(t.String()),
    data: t.Array(WorkspaceResponseSchema),
  },
  {
    example: {
      next: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=10',
      previous: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=0',
      data: {
        workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Acme Company',
        dataResidency: 'auto',
      },
    },
    title: 'Root Type for WorkspacesResponse',
    description: '',
  },
)

export const TagsResponseSchema = t.Object(
  { data: t.Array(TagResponseSchema) },
  { title: 'Root Type for TagsResponse', description: '' },
)

export const StreamPropertiesSchema = t.Object(
  {
    streamName: t.Optional(t.String()),
    syncModes: t.Optional(t.Array(ConnectionSyncModeEnumSchema)),
    streamnamespace: t.Optional(t.String()),
    defaultCursorField: t.Optional(t.Array(t.String())),
    sourceDefinedCursorField: t.Optional(t.Boolean()),
    sourceDefinedPrimaryKey: t.Optional(t.Array(t.Array(t.String()))),
    propertyFields: t.Optional(t.Array(t.Array(t.String()))),
  },
  { description: 'The stream properties associated with a connection.' },
)

export const StreamPropertiesResponseSchema = t.Array(StreamPropertiesSchema, {
  description: 'A list of stream properties.',
})

export const DiagnosticReportRequestBodySchema = t.Object({ organizationId: OrganizationIdSchema })

export const SignalInputSchema = t.Object({ workflowType: t.String(), workflowId: t.String() })

export const DataplaneGroupCreateRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  name: t.String(),
  enabled: t.Boolean(),
})

export const DataplaneGroupUpdateRequestBodySchema = t.Object({
  dataplane_group_id: t.String({ format: 'uuid' }),
  name: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const DataplaneGroupDeleteRequestBodySchema = t.Object({
  dataplane_group_id: t.String({ format: 'uuid' }),
})

export const DataplaneGroupListRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
})

export const DataplaneReadSchema = t.Object({
  name: t.String(),
  dataplane_id: t.String({ format: 'uuid' }),
  dataplane_group_id: t.String({ format: 'uuid' }),
  enabled: t.Boolean(),
  created_at: t.Date(),
  updated_at: t.Date(),
})

export const DataplaneGroupReadSchema = t.Object({
  name: t.String(),
  dataplane_group_id: t.String({ format: 'uuid' }),
  organization_id: t.String({ format: 'uuid' }),
  enabled: t.Boolean(),
  created_at: t.Date(),
  updated_at: t.Date(),
  dataplanes: t.Array(DataplaneReadSchema),
})

export const DataplaneGroupListResponseSchema = t.Object({
  dataplaneGroups: t.Optional(t.Array(DataplaneGroupReadSchema)),
})

export const DataWorkerAllocationListRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
})

export const DataWorkerAllocationGetRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  dataplane_group_id: t.String({ format: 'uuid' }),
})

export const DataWorkerReallocateRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  from_dataplane_group_id: t.String({ format: 'uuid' }),
  to_dataplane_group_id: t.String({ format: 'uuid' }),
  amount: t.Number({
    format: 'double',
    description:
      "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
  }),
})

export const DataWorkerAddCapacityRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  dataplane_group_id: t.Optional(
    t.String({
      format: 'uuid',
      description:
        'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
    }),
  ),
  amount: t.Number({
    format: 'double',
    description:
      "Capacity to add to the region, raising the organization's total. Must be positive.",
  }),
})

export const DataWorkerRemoveCapacityRequestBodySchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  dataplane_group_id: t.String({
    format: 'uuid',
    description:
      'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
  }),
  amount: t.Number({
    format: 'double',
    description:
      "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
  }),
})

export const DataWorkerAllocationReadSchema = t.Object({
  dataplane_group_id: t.String({ format: 'uuid' }),
  allocated_capacity: t.Number({
    format: 'double',
    description:
      'Capacity recorded against this region. Zero when the organization holds no capacity here.',
  }),
})

export const DataWorkerAllocationListResponseSchema = t.Object({
  organization_id: t.String({ format: 'uuid' }),
  total_allocated_capacity: t.Number({
    format: 'double',
    description:
      'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
  }),
  allocations: t.Array(DataWorkerAllocationReadSchema),
})

export const DataplaneCreateRequestBodySchema = t.Object({
  dataplane_group_id: t.String({ format: 'uuid' }),
  name: t.String(),
  enabled: t.Boolean(),
  instanceScope: t.Optional(t.Boolean({ default: false })),
})

export const DataplaneCreateResponseSchema = t.Object({
  dataplane_id: t.String({ format: 'uuid' }),
  region_id: t.String({ format: 'uuid' }),
  client_id: t.String(),
  client_secret: t.String(),
})

export const DataplaneUpdateRequestBodySchema = t.Object({
  dataplane_id: t.String({ format: 'uuid' }),
  name: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const DataplaneDeleteRequestBodySchema = t.Object({
  dataplane_id: t.String({ format: 'uuid' }),
})

export const DataplaneListRequestBodySchema = t.Object({
  dataplane_group_id: t.String({ format: 'uuid' }),
})

export const DataplaneListResponseSchema = t.Object({
  dataplanes: t.Optional(t.Array(DataplaneReadSchema)),
})

export const DataplaneTokenRequestBodySchema = t.Object({
  client_id: t.String(),
  client_secret: t.String(),
})

export const DataplaneSecretStoragesRequestBodySchema = t.Object({ client_id: t.String() })

export const DataplaneSecretStorageSchema = t.Object(
  {
    secret_storage_id: t.String({ format: 'uuid' }),
    scope_type: ScopeTypeSchema,
    scope_id: t.String({ format: 'uuid' }),
  },
  { description: 'A secret storage, and the workspace or organization it is configured for.' },
)

export const DataplaneSecretStoragesResponseSchema = t.Object({
  secret_storages: t.Array(DataplaneSecretStorageSchema),
})

export const DataplaneDiagnosticStatusSchema = t.UnionEnum(
  ['PASSED', 'FAILED', 'UNABLE_TO_COMPLETE', 'NOT_CONFIGURED'],
  {
    description:
      'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
    default: undefined,
  },
)

export const DataplaneDiagnosticResultSchema = t.Object(
  {
    kind: t.String({
      description:
        'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
    }),
    target_id: t.String({
      format: 'uuid',
      description:
        'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
    }),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When the check finished, in epoch milliseconds.',
    }),
    error_code: t.Optional(
      t.String({ description: 'Short failure code. Required unless status is PASSED.' }),
    ),
    error_message: t.Optional(
      t.String({
        description:
          'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
      }),
    ),
    observation: t.Optional(
      t.Object(
        {},
        {
          description:
            'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
        },
      ),
    ),
  },
  { description: 'One completed check, as reported by the data plane.' },
)

export const DataplaneHeartbeatRequestBodySchema = t.Object({
  client_id: t.String(),
  diagnostics: t.Optional(
    t.Array(DataplaneDiagnosticResultSchema, {
      description:
        'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
    }),
  ),
})

export const DataplaneHeartbeatResponseSchema = t.Object({
  dataplane_name: t.String(),
  dataplane_id: t.String({ format: 'uuid' }),
  dataplane_enabled: t.Boolean(),
  dataplane_group_name: t.String(),
  dataplane_group_id: t.String({ format: 'uuid' }),
  organization_id: t.Optional(t.String({ format: 'uuid' })),
})

export const HeartbeatRecordSchema = t.Object({
  timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const DataplaneVersionSupportSchema = t.Object(
  {
    status: t.UnionEnum(['SUPPORTED', 'SUPPORT_ENDED', 'UNKNOWN'], {
      description:
        'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
      default: undefined,
    }),
    published_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
    ),
    supported_until: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
    ),
  },
  {
    description:
      'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  },
)

export const DataplaneHealthHistoryBucketSchema = t.Object({
  bucket_start: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Start of the period in epoch milliseconds.',
  }),
  status: t.UnionEnum(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN'], {
    description:
      'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
    default: undefined,
  }),
})

export const DataplaneDiagnosticKindSchema = t.UnionEnum(
  ['SECRET_STORAGE', 'STORAGE_REACHABILITY', 'WORKLOAD_SCHEDULING', 'AUTHENTICATION'],
  { description: 'Which diagnostic check produced the result.', default: undefined },
)

export const DataplaneDiagnosticReadSchema = t.Object(
  {
    kind: DataplaneDiagnosticKindSchema,
    target_id: t.String({ format: 'uuid' }),
    target_name: t.Optional(
      t.String({
        description: "Name of the target when Airbyte knows it, such as a secret store's name.",
      }),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When the check finished, in epoch milliseconds.',
    }),
    updated_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When Airbyte last received this result, in epoch milliseconds.',
    }),
    error_code: t.Optional(t.String()),
    error_message: t.Optional(t.String()),
    observation: t.Optional(
      t.Object(
        {},
        {
          description:
            'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
        },
      ),
    ),
  },
  { description: 'The saved result of one check.' },
)

export const DataplaneHealthReadSchema = t.Object({
  dataplane_id: t.String({ format: 'uuid' }),
  dataplane_name: t.String(),
  dataplane_group_id: t.String({ format: 'uuid' }),
  organization_id: t.String({ format: 'uuid' }),
  status: t.UnionEnum(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN'], { default: undefined }),
  last_heartbeat_timestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  recent_heartbeats: t.Optional(t.Array(HeartbeatRecordSchema)),
  control_plane_version: t.Optional(t.String()),
  dataplane_version: t.Optional(t.String()),
  dataplane_version_support: t.Optional(DataplaneVersionSupportSchema),
  enabled: t.Optional(
    t.Boolean({ description: 'True when both the dataplane and its dataplane group are enabled.' }),
  ),
  health_history: t.Optional(
    t.Array(DataplaneHealthHistoryBucketSchema, {
      description:
        '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
    }),
  ),
  diagnostics: t.Optional(
    t.Array(DataplaneDiagnosticReadSchema, {
      description: 'Saved result of each diagnostic check the data plane has reported.',
    }),
  ),
  unsupported_diagnostic_kinds: t.Optional(
    t.Array(DataplaneDiagnosticKindSchema, {
      description:
        "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
    }),
  ),
})

export const DataplaneHealthListResponseSchema = t.Object({
  dataplanes: t.Array(DataplaneHealthReadSchema),
})

export const DataplaneInitRequestBodySchema = t.Object({ client_id: t.String() })

export const DataplaneInitResponseSchema = t.Object({
  dataplane_name: t.String(),
  dataplane_id: t.String({ format: 'uuid' }),
  dataplane_enabled: t.Boolean(),
  dataplane_group_name: t.String(),
  dataplane_group_id: t.String({ format: 'uuid' }),
  organization_id: t.Optional(t.String({ format: 'uuid' })),
})

export const RegionCreateRequestSchema = t.Object({
  name: t.String(),
  organizationId: t.String({ format: 'uuid' }),
  enabled: t.Optional(t.Boolean()),
})

export const RegionPatchRequestSchema = t.Object({
  name: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const RegionResponseSchema = t.Object({
  regionId: t.String({ format: 'uuid' }),
  name: t.String(),
  organizationId: t.String({ format: 'uuid' }),
  enabled: t.Boolean(),
  createdAt: t.String(),
  updatedAt: t.String(),
})

export const RegionsResponseSchema = t.Object({ data: t.Array(RegionResponseSchema) })

export const DataplaneCreateRequestSchema = t.Object({
  regionId: t.String({ format: 'uuid' }),
  name: t.String(),
  enabled: t.Optional(t.Boolean()),
})

export const DataplaneCreateResponseBodySchema = t.Object({
  dataplaneId: t.String({ format: 'uuid' }),
  regionId: t.String({ format: 'uuid' }),
  clientId: t.String(),
  clientSecret: t.String(),
})

export const DataplanePatchRequestSchema = t.Object({
  name: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
})

export const DataplaneResponseSchema = t.Object({
  dataplaneId: t.String({ format: 'uuid' }),
  name: t.String(),
  regionId: t.String({ format: 'uuid' }),
  enabled: t.Boolean(),
  createdAt: t.String(),
  updatedAt: t.String(),
})

export const DataplanesResponseSchema = t.Object({ data: t.Array(DataplaneResponseSchema) })

export const EmbeddedWidgetRequestSchema = t.Object({
  allowedOrigin: t.String(),
  externalUserId: t.String(),
  organizationId: t.String({ format: 'uuid' }),
})

export const EmbeddedWidgetResponseSchema = t.Object({ token: t.String() })

export const EmbeddedScopedTokenRequestSchema = t.Object({
  workspaceId: t.String({ format: 'uuid' }),
})

export const EmbeddedScopedTokenResponseSchema = t.Object({ token: t.String() })

export const ServiceAccountTokenRequestBodySchema = t.Object({
  service_account_id: t.String({ format: 'uuid' }),
  secret: t.String(),
})

export const EmbeddedOrganizationListItemSchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  organizationName: t.String(),
  permission: PermissionTypeSchema,
})

export const EmbeddedOrganizationsListSchema = t.Object({
  organizations: t.Array(EmbeddedOrganizationListItemSchema),
})

export const GetSSOConfigRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
})

export const SSOConfigStatusSchema = t.UnionEnum(['draft', 'active'], { default: undefined })

export const SSOConfigReadSchema = t.Object({
  organizationId: t.Optional(t.String({ format: 'uuid' })),
  companyIdentifier: t.Optional(t.String()),
  clientId: t.Optional(t.String()),
  clientSecret: t.Optional(t.String()),
  emailDomains: t.Optional(t.Array(t.String())),
  status: t.Optional(SSOConfigStatusSchema),
  defaultRole: t.Optional(SSOConfigDefaultRoleSchema),
})

export const CreateSSOConfigRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  companyIdentifier: t.String({ description: 'Used to name the keycloak realm' }),
  clientId: t.String(),
  clientSecret: t.String(),
  discoveryUrl: t.String({ format: 'url' }),
  emailDomain: t.Optional(t.String()),
  status: SSOConfigStatusSchema,
  defaultRole: t.Optional(SSOConfigDefaultRoleSchema),
})

export const DeleteSSOConfigRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  companyIdentifier: t.String({ description: 'Matches the keycloak realm to be removed' }),
})

export const UpdateSSOCredentialsRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  clientId: t.String(),
  clientSecret: t.String(),
})

export const ValidateSSOTokenRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  accessToken: t.String(),
})

export const ActivateSSOConfigRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  emailDomain: t.Optional(t.String()),
})

export const ScimIdpProviderSchema = t.UnionEnum(['okta', 'microsoft_entra_id'], {
  default: undefined,
})

export const ScimConfigStatusSchema = t.UnionEnum(['not_configured', 'enabled', 'disabled'], {
  default: undefined,
})

export const EnableScimRequestBodySchema = t.Object({
  organizationId: t.String({ format: 'uuid' }),
  idpProvider: ScimIdpProviderSchema,
})

export const ScimConfigResponseSchema = t.Object({
  status: ScimConfigStatusSchema,
  idpProvider: t.Optional(ScimIdpProviderSchema),
  scimBaseUrl: t.String({
    description: 'Absolute Airbyte SCIM endpoint configured in the identity provider.',
  }),
  available: t.Boolean({
    description:
      'Whether SCIM is available to this organization (entitlements and rollout gating).',
  }),
  createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  token: t.Optional(
    t.String({
      description: 'One-time bearer token returned only after initial enable or rotation.',
    }),
  ),
})
