import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FusionUsageWindowSchema = Type.Object(
  {
    limit: Type.Union([
      Type.Integer({ minimum: 0, description: 'Resolved allowance; null means unlimited.' }),
      Type.Null(),
    ]),
    used: Type.Union([
      Type.Integer({
        minimum: 0,
        description:
          'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
      }),
      Type.Null(),
    ]),
    windowStart: Type.String({
      format: 'date-time',
      description: 'Start of the UTC calendar window.',
    }),
    resetsAt: Type.String({
      format: 'date-time',
      description: 'Exclusive end of the UTC calendar window.',
    }),
  },
  { ref: 'FusionUsageWindow' },
)

export type FusionUsageWindow = Static<typeof FusionUsageWindowSchema>

export const FusionUsageReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    freeCapsApplicable: Type.Boolean({
      description: 'Whether free tool-call allowances apply to this organization.',
    }),
    day: FusionUsageWindowSchema,
    month: FusionUsageWindowSchema,
  },
  { ref: 'FusionUsageRead' },
)

export type FusionUsageRead = Static<typeof FusionUsageReadSchema>

export const FusionSourceEnablementStateSchema = Type.Object(
  { enable_agent_access: Type.Boolean(), enable_indexing: Type.Boolean() },
  { ref: 'FusionSourceEnablementState', additionalProperties: false },
)

export type FusionSourceEnablementState = Static<typeof FusionSourceEnablementStateSchema>

export const FusionSourceEnablementCreateSchema = Type.Object(
  { enable_agent_access: Type.Boolean(), enable_indexing: Type.Boolean() },
  { ref: 'FusionSourceEnablementCreate', additionalProperties: false },
)

export type FusionSourceEnablementCreate = Static<typeof FusionSourceEnablementCreateSchema>

export const FusionSourceEnablementUpdateSchema = Type.Object(
  {
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
    expectedState: FusionSourceEnablementStateSchema,
  },
  { ref: 'FusionSourceEnablementUpdate', additionalProperties: false },
)

export type FusionSourceEnablementUpdate = Static<typeof FusionSourceEnablementUpdateSchema>

export const ActorTypeSchema = Type.Union([Type.Literal('source'), Type.Literal('destination')], {
  ref: 'ActorType',
})

export type ActorType = Static<typeof ActorTypeSchema>

export const FusionSourceEnablementReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
    actorId: Type.String({ format: 'uuid' }),
    actorType: ActorTypeSchema,
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
  },
  { ref: 'FusionSourceEnablementRead', additionalProperties: false },
)

export type FusionSourceEnablementRead = Static<typeof FusionSourceEnablementReadSchema>

export const FusionDestinationEnablementStateSchema = Type.Object(
  {
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
    enable_backfill: Type.Boolean(),
    backfill_start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionDestinationEnablementState', additionalProperties: false },
)

export type FusionDestinationEnablementState = Static<typeof FusionDestinationEnablementStateSchema>

export const FusionDestinationEnablementCreateSchema = Type.Object(
  {
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
    enable_backfill: Type.Boolean(),
    backfill_start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionDestinationEnablementCreate', additionalProperties: false },
)

export type FusionDestinationEnablementCreate = Static<
  typeof FusionDestinationEnablementCreateSchema
>

export const FusionDestinationEnablementUpdateSchema = Type.Object(
  {
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
    enable_backfill: Type.Boolean(),
    backfill_start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        Type.Null(),
      ]),
    ),
    expectedState: FusionDestinationEnablementStateSchema,
  },
  { ref: 'FusionDestinationEnablementUpdate', additionalProperties: false },
)

export type FusionDestinationEnablementUpdate = Static<
  typeof FusionDestinationEnablementUpdateSchema
>

export const FusionDestinationEnablementReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
    actorId: Type.String({ format: 'uuid' }),
    actorType: ActorTypeSchema,
    enable_agent_access: Type.Boolean(),
    enable_indexing: Type.Boolean(),
    enable_backfill: Type.Boolean(),
    backfill_start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionDestinationEnablementRead', additionalProperties: false },
)

export type FusionDestinationEnablementRead = Static<typeof FusionDestinationEnablementReadSchema>

export const FusionConnectionEnablementStateSchema = Type.Object(
  { enable_indexing: Type.Boolean() },
  { ref: 'FusionConnectionEnablementState', additionalProperties: false },
)

export type FusionConnectionEnablementState = Static<typeof FusionConnectionEnablementStateSchema>

export const FusionConnectionEnablementCreateSchema = Type.Object(
  { enable_indexing: Type.Boolean() },
  { ref: 'FusionConnectionEnablementCreate', additionalProperties: false },
)

export type FusionConnectionEnablementCreate = Static<typeof FusionConnectionEnablementCreateSchema>

export const FusionConnectionEnablementUpdateSchema = Type.Object(
  { enable_indexing: Type.Boolean(), expectedState: FusionConnectionEnablementStateSchema },
  { ref: 'FusionConnectionEnablementUpdate', additionalProperties: false },
)

export type FusionConnectionEnablementUpdate = Static<typeof FusionConnectionEnablementUpdateSchema>

export const FusionConnectionEnablementReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
    connectionId: Type.String({ format: 'uuid' }),
    enable_indexing: Type.Boolean(),
  },
  { ref: 'FusionConnectionEnablementRead', additionalProperties: false },
)

export type FusionConnectionEnablementRead = Static<typeof FusionConnectionEnablementReadSchema>

export const FusionEnablementResolveRequestSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
    connectionId: Type.String({ format: 'uuid' }),
    sourceId: Type.String({ format: 'uuid' }),
    destinationId: Type.String({ format: 'uuid' }),
    dataplaneGroupId: Type.String({ format: 'uuid' }),
    workloadId: Type.String({ minLength: 1 }),
  },
  { ref: 'FusionEnablementResolveRequest', additionalProperties: false },
)

export type FusionEnablementResolveRequest = Static<typeof FusionEnablementResolveRequestSchema>

export const FusionEnablementResolveResponseSchema = Type.Object(
  {
    destinationEnvironment: Type.Record(Type.String(), Type.String()),
    injectAwsBootstrapCredentials: Type.Boolean(),
    reason: Type.Union([
      Type.Literal('rollout_disabled'),
      Type.Literal('not_enabled'),
      Type.Literal('enabled'),
    ]),
  },
  { ref: 'FusionEnablementResolveResponse' },
)

export type FusionEnablementResolveResponse = Static<typeof FusionEnablementResolveResponseSchema>

export const PrivateLinkStatusSchema = Type.Union(
  [
    Type.Literal('creating'),
    Type.Literal('pending_acceptance'),
    Type.Literal('configuring'),
    Type.Literal('available'),
    Type.Literal('create_failed'),
    Type.Literal('deleting'),
    Type.Literal('delete_failed'),
    Type.Literal('deleted'),
  ],
  { ref: 'PrivateLinkStatus' },
)

export type PrivateLinkStatus = Static<typeof PrivateLinkStatusSchema>

export const PrivateLinkServiceTypeSchema = Type.Union(
  [Type.Literal('endpoint'), Type.Literal('storage')],
  { ref: 'PrivateLinkServiceType' },
)

export type PrivateLinkServiceType = Static<typeof PrivateLinkServiceTypeSchema>

export const WorkspaceIdSchema = Type.String({ ref: 'WorkspaceId', format: 'uuid' })

export type WorkspaceId = Static<typeof WorkspaceIdSchema>

export const EndpointPrivateLinkServiceConfigSchema = Type.Object(
  {
    type: Type.Literal('endpoint'),
    name: Type.String({
      pattern: '^com\\.amazonaws\\.vpce\\.[a-z0-9-]+\\.vpce-svc-[a-z0-9]+$',
      maxLength: 255,
    }),
    region: Type.String({ pattern: '^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\\d+$', maxLength: 30 }),
  },
  { ref: 'EndpointPrivateLinkServiceConfig' },
)

export type EndpointPrivateLinkServiceConfig = Static<typeof EndpointPrivateLinkServiceConfigSchema>

export const StoragePrivateLinkServiceConfigSchema = Type.Object(
  {
    type: Type.Literal('storage'),
    region: Type.String({ pattern: '^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\\d+$', maxLength: 30 }),
    bucket: Type.String({
      pattern: '^(?!.*\\.\\.)(?!\\d+\\.\\d+\\.\\d+\\.\\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$',
      minLength: 3,
      maxLength: 63,
    }),
  },
  { ref: 'StoragePrivateLinkServiceConfig' },
)

export type StoragePrivateLinkServiceConfig = Static<typeof StoragePrivateLinkServiceConfigSchema>

export const PrivateLinkServiceConfigSchema = Type.Union(
  [EndpointPrivateLinkServiceConfigSchema, StoragePrivateLinkServiceConfigSchema],
  {
    ref: 'PrivateLinkServiceConfig',
    description: 'Variant config selected by the `type` field (endpoint or storage).',
  },
)

export type PrivateLinkServiceConfig = Static<typeof PrivateLinkServiceConfigSchema>

export const PrivateLinkCreateRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    name: Type.String({ pattern: '^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$', maxLength: 63 }),
    serviceConfig: PrivateLinkServiceConfigSchema,
  },
  { ref: 'PrivateLinkCreateRequestBody' },
)

export type PrivateLinkCreateRequestBody = Static<typeof PrivateLinkCreateRequestBodySchema>

export const PrivateLinkListRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'PrivateLinkListRequestBody' },
)

export type PrivateLinkListRequestBody = Static<typeof PrivateLinkListRequestBodySchema>

export const PrivateLinkListByStatusRequestBodySchema = Type.Object(
  { status: PrivateLinkStatusSchema },
  { ref: 'PrivateLinkListByStatusRequestBody' },
)

export type PrivateLinkListByStatusRequestBody = Static<
  typeof PrivateLinkListByStatusRequestBodySchema
>

export const PrivateLinkIdRequestBodySchema = Type.Object(
  { privateLinkId: Type.String({ format: 'uuid' }), workspaceId: WorkspaceIdSchema },
  { ref: 'PrivateLinkIdRequestBody' },
)

export type PrivateLinkIdRequestBody = Static<typeof PrivateLinkIdRequestBodySchema>

export const PrivateLinkInternalIdRequestBodySchema = Type.Object(
  { privateLinkId: Type.String({ format: 'uuid' }) },
  {
    ref: 'PrivateLinkInternalIdRequestBody',
    description:
      'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  },
)

export type PrivateLinkInternalIdRequestBody = Static<typeof PrivateLinkInternalIdRequestBodySchema>

export const PrivateLinkUpdateRequestBodySchema = Type.Object(
  {
    privateLinkId: Type.String({ format: 'uuid' }),
    status: Type.Optional(PrivateLinkStatusSchema),
    endpointId: Type.Optional(Type.String()),
    dnsName: Type.Optional(Type.String()),
    scopedConfigurationId: Type.Optional(Type.String({ format: 'uuid' })),
    clearScopedConfigurationId: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'PrivateLinkUpdateRequestBody',
    description:
      'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  },
)

export type PrivateLinkUpdateRequestBody = Static<typeof PrivateLinkUpdateRequestBodySchema>

export const PrivateLinkReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    workspaceId: WorkspaceIdSchema,
    dataplaneGroupId: Type.String({ format: 'uuid' }),
    dataplaneRegion: Type.Optional(
      Type.String({ description: "Region where the private link's VPC endpoint is deployed." }),
    ),
    name: Type.String(),
    status: PrivateLinkStatusSchema,
    serviceConfig: PrivateLinkServiceConfigSchema,
    endpointId: Type.Optional(Type.String()),
    dnsName: Type.Optional(Type.String()),
    scopedConfigurationId: Type.Optional(Type.String({ format: 'uuid' })),
    createdAt: Type.String({ format: 'date-time' }),
    updatedAt: Type.String({ format: 'date-time' }),
  },
  { ref: 'PrivateLinkRead' },
)

export type PrivateLinkRead = Static<typeof PrivateLinkReadSchema>

export const PrivateLinkReadListSchema = Type.Object(
  { privateLinks: Type.Array(PrivateLinkReadSchema) },
  { ref: 'PrivateLinkReadList' },
)

export type PrivateLinkReadList = Static<typeof PrivateLinkReadListSchema>

export const ScopedConfigurationReadSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    value_name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    reference_url: Type.Optional(Type.String()),
    config_key: Type.Optional(Type.String()),
    resource_id: Type.Optional(Type.String()),
    resource_name: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.String()),
    scope_id: Type.Optional(Type.String()),
    scope_type: Type.Optional(Type.String()),
    scope_name: Type.Optional(Type.String()),
    origin: Type.Optional(Type.String()),
    origin_type: Type.Optional(Type.String()),
    origin_name: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    expires_at: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'ScopedConfigurationRead' },
)

export type ScopedConfigurationRead = Static<typeof ScopedConfigurationReadSchema>

export const ScopedConfigurationListRequestBodySchema = Type.Object(
  {
    config_key: Type.Optional(
      Type.String({ description: 'Key of the configuration to filter by' }),
    ),
    origin_type: Type.Optional(Type.String({ description: 'Type of origin to filter by' })),
  },
  { ref: 'ScopedConfigurationListRequestBody', minProperties: 1, maxProperties: 1 },
)

export type ScopedConfigurationListRequestBody = Static<
  typeof ScopedConfigurationListRequestBodySchema
>

export const ScopedConfigurationListResponseSchema = Type.Object(
  { scopedConfigurations: Type.Optional(Type.Array(ScopedConfigurationReadSchema)) },
  { ref: 'ScopedConfigurationListResponse' },
)

export type ScopedConfigurationListResponse = Static<typeof ScopedConfigurationListResponseSchema>

export const ScopedConfigurationCreateRequestBodySchema = Type.Object(
  {
    value: Type.String(),
    description: Type.Optional(Type.String()),
    reference_url: Type.Optional(Type.String()),
    config_key: Type.String(),
    resource_id: Type.Optional(Type.String()),
    resource_type: Type.Optional(Type.String()),
    scope_id: Type.String(),
    scope_type: Type.String(),
    origin: Type.String(),
    origin_type: Type.String(),
    expires_at: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'ScopedConfigurationCreateRequestBody' },
)

export type ScopedConfigurationCreateRequestBody = Static<
  typeof ScopedConfigurationCreateRequestBodySchema
>

export const ScopedConfigurationCreateResponseSchema = Type.Object(
  { data: Type.Optional(ScopedConfigurationReadSchema) },
  { ref: 'ScopedConfigurationCreateResponse' },
)

export type ScopedConfigurationCreateResponse = Static<
  typeof ScopedConfigurationCreateResponseSchema
>

export const ScopedConfigurationContextRequestBodySchema = Type.Object(
  {
    config_key: Type.String(),
    resource_id: Type.String({ format: 'uuid' }),
    resource_type: Type.String(),
    scope_id: Type.String({ format: 'uuid' }),
    scope_type: Type.String(),
  },
  { ref: 'ScopedConfigurationContextRequestBody' },
)

export type ScopedConfigurationContextRequestBody = Static<
  typeof ScopedConfigurationContextRequestBodySchema
>

export const ScopedConfigurationContextResponseSchema = Type.Object(
  {
    activeConfiguration: Type.Optional(ScopedConfigurationReadSchema),
    ancestorConfigurations: Type.Optional(
      Type.Array(ScopedConfigurationReadSchema, {
        description:
          'List of configurations that have been created that will get overridden by the scope currently being configured.',
      }),
    ),
    descendantConfigurations: Type.Optional(
      Type.Array(ScopedConfigurationReadSchema, {
        description:
          'List of configurations that have been created that will override the scope currently being configured.',
      }),
    ),
  },
  { ref: 'ScopedConfigurationContextResponse' },
)

export type ScopedConfigurationContextResponse = Static<
  typeof ScopedConfigurationContextResponseSchema
>

export const ScopedConfigurationReadRequestBodySchema = Type.Object(
  { scopedConfigurationId: Type.String({ format: 'uuid' }) },
  { ref: 'ScopedConfigurationReadRequestBody' },
)

export type ScopedConfigurationReadRequestBody = Static<
  typeof ScopedConfigurationReadRequestBodySchema
>

export const ScopedConfigurationReadResponseSchema = Type.Object(
  { data: Type.Optional(ScopedConfigurationReadSchema) },
  { ref: 'ScopedConfigurationReadResponse' },
)

export type ScopedConfigurationReadResponse = Static<typeof ScopedConfigurationReadResponseSchema>

export const ScopedConfigurationUpdateRequestBodySchema = Type.Object(
  {
    scopedConfigurationId: Type.String({ format: 'uuid' }),
    data: ScopedConfigurationCreateRequestBodySchema,
  },
  { ref: 'ScopedConfigurationUpdateRequestBody' },
)

export type ScopedConfigurationUpdateRequestBody = Static<
  typeof ScopedConfigurationUpdateRequestBodySchema
>

export const ScopedConfigurationUpdateResponseSchema = Type.Object(
  { data: Type.Optional(ScopedConfigurationReadSchema) },
  { ref: 'ScopedConfigurationUpdateResponse' },
)

export type ScopedConfigurationUpdateResponse = Static<
  typeof ScopedConfigurationUpdateResponseSchema
>

export const ScopedConfigurationDeleteRequestBodySchema = Type.Object(
  { scopedConfigurationId: Type.String({ format: 'uuid' }) },
  { ref: 'ScopedConfigurationDeleteRequestBody' },
)

export type ScopedConfigurationDeleteRequestBody = Static<
  typeof ScopedConfigurationDeleteRequestBodySchema
>

export const ScopedConfigurationDeleteResponseSchema = Type.Object(
  { scopedConfigurationId: Type.Optional(Type.String({ format: 'uuid' })) },
  { ref: 'ScopedConfigurationDeleteResponse' },
)

export type ScopedConfigurationDeleteResponse = Static<
  typeof ScopedConfigurationDeleteResponseSchema
>

export const ConnectorRolloutStateSchema = Type.Union(
  [
    Type.Literal('initialized'),
    Type.Literal('workflow_started'),
    Type.Literal('in_progress'),
    Type.Literal('paused'),
    Type.Literal('finalizing'),
    Type.Literal('succeeded'),
    Type.Literal('errored'),
    Type.Literal('failed_rolled_back'),
    Type.Literal('canceled'),
  ],
  { ref: 'ConnectorRolloutState' },
)

export type ConnectorRolloutState = Static<typeof ConnectorRolloutStateSchema>

export const ConnectorRolloutStrategySchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('automated'), Type.Literal('overridden')],
  { ref: 'ConnectorRolloutStrategy' },
)

export type ConnectorRolloutStrategy = Static<typeof ConnectorRolloutStrategySchema>

export const ConnectorRolloutActorSelectionInfoSchema = Type.Object(
  {
    num_actors: Type.Integer(),
    num_actors_eligible_or_already_pinned: Type.Integer(),
    num_pinned_to_connector_rollout: Type.Integer(),
  },
  { ref: 'ConnectorRolloutActorSelectionInfo' },
)

export type ConnectorRolloutActorSelectionInfo = Static<
  typeof ConnectorRolloutActorSelectionInfoSchema
>

export const ConnectorRolloutActorSyncInfoSchema = Type.Object(
  {
    actor_id: Type.String({ format: 'uuid' }),
    num_succeeded: Type.Integer(),
    num_failed: Type.Integer(),
    num_connections: Type.Integer(),
  },
  { ref: 'ConnectorRolloutActorSyncInfo' },
)

export type ConnectorRolloutActorSyncInfo = Static<typeof ConnectorRolloutActorSyncInfoSchema>

export const CustomerTierSchema = Type.Union(
  [Type.Literal('TIER_0'), Type.Literal('TIER_1'), Type.Literal('TIER_2'), Type.Literal('ALL')],
  { ref: 'CustomerTier' },
)

export type CustomerTier = Static<typeof CustomerTierSchema>

export const ConnectorRolloutReadSchema = Type.Object(
  {
    docker_repository: Type.Optional(Type.String()),
    docker_image_tag: Type.Optional(Type.String()),
    id: Type.String({ format: 'uuid' }),
    workflow_run_id: Type.Optional(Type.String()),
    actor_definition_id: Type.String({ format: 'uuid' }),
    release_candidate_version_id: Type.String({ format: 'uuid' }),
    initial_version_id: Type.Optional(Type.String({ format: 'uuid' })),
    state: ConnectorRolloutStateSchema,
    initial_rollout_pct: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    current_target_rollout_pct: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    final_target_rollout_pct: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    has_breaking_changes: Type.Optional(Type.Boolean()),
    max_step_wait_time_mins: Type.Optional(Type.Integer({ minimum: 0 })),
    updated_by: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
    completed_at: Type.Optional(Type.String({ format: 'date-time' })),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
    error_msg: Type.Optional(Type.String()),
    failed_reason: Type.Optional(Type.String()),
    paused_reason: Type.Optional(Type.String()),
    rollout_strategy: Type.Optional(ConnectorRolloutStrategySchema),
    actor_selection_info: Type.Optional(ConnectorRolloutActorSelectionInfoSchema),
    actor_syncs: Type.Optional(Type.Record(Type.String(), ConnectorRolloutActorSyncInfoSchema)),
    tier: Type.Optional(CustomerTierSchema),
    tag: Type.Optional(Type.String()),
  },
  { ref: 'ConnectorRolloutRead' },
)

export type ConnectorRolloutRead = Static<typeof ConnectorRolloutReadSchema>

export const ConnectorRolloutStateTerminalSchema = Type.Union(
  [Type.Literal('succeeded'), Type.Literal('failed_rolled_back'), Type.Literal('canceled')],
  { ref: 'ConnectorRolloutStateTerminal' },
)

export type ConnectorRolloutStateTerminal = Static<typeof ConnectorRolloutStateTerminalSchema>

export const ConnectorRolloutTierFilterSchema = Type.Object(
  { tier: Type.Optional(CustomerTierSchema) },
  { ref: 'ConnectorRolloutTierFilter' },
)

export type ConnectorRolloutTierFilter = Static<typeof ConnectorRolloutTierFilterSchema>

export const ConnectorRolloutJobBypassFilterSchema = Type.Object(
  { shouldIgnoreJobs: Type.Optional(Type.Boolean()) },
  { ref: 'ConnectorRolloutJobBypassFilter' },
)

export type ConnectorRolloutJobBypassFilter = Static<typeof ConnectorRolloutJobBypassFilterSchema>

export const ConnectorRolloutFiltersSchema = Type.Object(
  {
    tierFilter: Type.Optional(ConnectorRolloutTierFilterSchema),
    jobBypassFilter: Type.Optional(ConnectorRolloutJobBypassFilterSchema),
  },
  { ref: 'ConnectorRolloutFilters' },
)

export type ConnectorRolloutFilters = Static<typeof ConnectorRolloutFiltersSchema>

export const ConnectorRolloutListRequestBodySchema = Type.Object(
  {
    docker_repository: Type.Optional(Type.String()),
    docker_image_tag: Type.String(),
    actor_definition_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'ConnectorRolloutListRequestBody' },
)

export type ConnectorRolloutListRequestBody = Static<typeof ConnectorRolloutListRequestBodySchema>

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = Type.Object(
  { actor_definition_id: Type.String({ format: 'uuid' }) },
  { ref: 'ConnectorRolloutListByActorDefinitionIdRequestBody' },
)

export type ConnectorRolloutListByActorDefinitionIdRequestBody = Static<
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema
>

export const ConnectorRolloutListResponseSchema = Type.Object(
  { connectorRollouts: Type.Optional(Type.Array(ConnectorRolloutReadSchema)) },
  { ref: 'ConnectorRolloutListResponse' },
)

export type ConnectorRolloutListResponse = Static<typeof ConnectorRolloutListResponseSchema>

export const ConnectorRolloutReadRequestBodySchema = Type.Object(
  { id: Type.String({ format: 'uuid' }) },
  { ref: 'ConnectorRolloutReadRequestBody' },
)

export type ConnectorRolloutReadRequestBody = Static<typeof ConnectorRolloutReadRequestBodySchema>

export const ConnectorRolloutReadResponseSchema = Type.Object(
  { data: ConnectorRolloutReadSchema },
  { ref: 'ConnectorRolloutReadResponse' },
)

export type ConnectorRolloutReadResponse = Static<typeof ConnectorRolloutReadResponseSchema>

export const ConnectorRolloutStartRequestBodySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    workflow_run_id: Type.String(),
    rollout_strategy: ConnectorRolloutStrategySchema,
    updated_by: Type.Optional(Type.String({ format: 'uuid' })),
    migrate_pins: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ConnectorRolloutStartRequestBody' },
)

export type ConnectorRolloutStartRequestBody = Static<typeof ConnectorRolloutStartRequestBodySchema>

export const ConnectorRolloutStartResponseSchema = Type.Object(
  { data: ConnectorRolloutReadSchema },
  { ref: 'ConnectorRolloutStartResponse' },
)

export type ConnectorRolloutStartResponse = Static<typeof ConnectorRolloutStartResponseSchema>

export const ActorIdSchema = Type.String({
  ref: 'ActorId',
  format: 'uuid',
  description: 'A unique identifier for an actor.',
})

export type ActorId = Static<typeof ActorIdSchema>

export const ConnectorRolloutRequestBodySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    actor_ids: Type.Optional(Type.Array(ActorIdSchema)),
    target_percentage: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    rollout_strategy: ConnectorRolloutStrategySchema,
    updated_by: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ConnectorRolloutRequestBody' },
)

export type ConnectorRolloutRequestBody = Static<typeof ConnectorRolloutRequestBodySchema>

export const ConnectorRolloutResponseSchema = Type.Object(
  { data: ConnectorRolloutReadSchema },
  { ref: 'ConnectorRolloutResponse' },
)

export type ConnectorRolloutResponse = Static<typeof ConnectorRolloutResponseSchema>

export const ConnectorRolloutUpdateStateRequestBodySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    docker_repository: Type.Optional(Type.String()),
    docker_image_tag: Type.Optional(Type.String()),
    actor_definition_id: Type.Optional(Type.String({ format: 'uuid' })),
    state: ConnectorRolloutStateSchema,
    error_msg: Type.Optional(Type.String()),
    failed_reason: Type.Optional(Type.String()),
    paused_reason: Type.Optional(Type.String()),
    updated_by: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'ConnectorRolloutUpdateStateRequestBody' },
)

export type ConnectorRolloutUpdateStateRequestBody = Static<
  typeof ConnectorRolloutUpdateStateRequestBodySchema
>

export const ConnectorRolloutFinalizeRequestBodySchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    state: ConnectorRolloutStateTerminalSchema,
    error_msg: Type.Optional(Type.String()),
    failed_reason: Type.Optional(Type.String()),
    rollout_strategy: ConnectorRolloutStrategySchema,
    updated_by: Type.Optional(Type.String({ format: 'uuid' })),
    retain_pins_on_cancellation: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ConnectorRolloutFinalizeRequestBody' },
)

export type ConnectorRolloutFinalizeRequestBody = Static<
  typeof ConnectorRolloutFinalizeRequestBodySchema
>

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = Type.Object(
  { id: Type.String({ format: 'uuid' }) },
  { ref: 'ConnectorRolloutGetActorSyncInfoRequestBody' },
)

export type ConnectorRolloutGetActorSyncInfoRequestBody = Static<
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema
>

export const ConnectorRolloutActorSyncInfoResponseSchema = Type.Object(
  {
    data: Type.Object({
      actor_selection_info: Type.Optional(ConnectorRolloutActorSelectionInfoSchema),
      syncs: Type.Optional(Type.Record(Type.String(), ConnectorRolloutActorSyncInfoSchema)),
    }),
  },
  { ref: 'ConnectorRolloutActorSyncInfoResponse' },
)

export type ConnectorRolloutActorSyncInfoResponse = Static<
  typeof ConnectorRolloutActorSyncInfoResponseSchema
>

export const ConnectorRolloutManualRolloutResponseSchema = Type.Object(
  { status: Type.Optional(Type.String()), data: Type.Unknown() },
  { ref: 'ConnectorRolloutManualRolloutResponse' },
)

export type ConnectorRolloutManualRolloutResponse = Static<
  typeof ConnectorRolloutManualRolloutResponseSchema
>

export const ConnectorRolloutManualFinalizeResponseSchema = Type.Object(
  { status: Type.Optional(Type.String()), data: Type.Unknown() },
  { ref: 'ConnectorRolloutManualFinalizeResponse' },
)

export type ConnectorRolloutManualFinalizeResponse = Static<
  typeof ConnectorRolloutManualFinalizeResponseSchema
>

export const ConnectorRolloutFinalizeResponseSchema = Type.Object(
  { data: ConnectorRolloutReadSchema },
  { ref: 'ConnectorRolloutFinalizeResponse' },
)

export type ConnectorRolloutFinalizeResponse = Static<typeof ConnectorRolloutFinalizeResponseSchema>

export const ConnectorRolloutManualStartRequestBodySchema = Type.Object(
  {
    docker_repository: Type.String(),
    docker_image_tag: Type.String(),
    actor_definition_id: Type.String({ format: 'uuid' }),
    updated_by: Type.String({ format: 'uuid' }),
    rollout_strategy: ConnectorRolloutStrategySchema,
    initial_rollout_pct: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    final_target_rollout_pct: Type.Optional(Type.Integer({ minimum: 0, maximum: 100 })),
    migrate_pins: Type.Optional(Type.Boolean({ default: true })),
    filters: Type.Optional(ConnectorRolloutFiltersSchema),
  },
  { ref: 'ConnectorRolloutManualStartRequestBody' },
)

export type ConnectorRolloutManualStartRequestBody = Static<
  typeof ConnectorRolloutManualStartRequestBodySchema
>

export const ConnectorRolloutManualRolloutRequestBodySchema = Type.Object(
  {
    docker_repository: Type.String(),
    docker_image_tag: Type.String(),
    actor_definition_id: Type.String({ format: 'uuid' }),
    id: Type.String({ format: 'uuid' }),
    updated_by: Type.String({ format: 'uuid' }),
    actor_ids: Type.Optional(Type.Array(ActorIdSchema)),
    target_percentage: Type.Optional(Type.Integer({ minimum: 1, maximum: 100 })),
    migrate_pins: Type.Optional(Type.Boolean({ default: true })),
    filters: Type.Optional(ConnectorRolloutFiltersSchema),
  },
  { ref: 'ConnectorRolloutManualRolloutRequestBody' },
)

export type ConnectorRolloutManualRolloutRequestBody = Static<
  typeof ConnectorRolloutManualRolloutRequestBodySchema
>

export const ConnectorRolloutManualFinalizeRequestBodySchema = Type.Object(
  {
    docker_repository: Type.String(),
    docker_image_tag: Type.String(),
    actor_definition_id: Type.String({ format: 'uuid' }),
    id: Type.String({ format: 'uuid' }),
    updated_by: Type.String({ format: 'uuid' }),
    state: ConnectorRolloutStateTerminalSchema,
    error_msg: Type.Optional(Type.String()),
    failed_reason: Type.Optional(Type.String()),
    retain_pins_on_cancellation: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'ConnectorRolloutManualFinalizeRequestBody' },
)

export type ConnectorRolloutManualFinalizeRequestBody = Static<
  typeof ConnectorRolloutManualFinalizeRequestBodySchema
>

export const OrganizationIsEntitledRequestBodySchema = Type.Object(
  { organization_id: Type.String({ format: 'uuid' }), feature_id: Type.String() },
  { ref: 'OrganizationIsEntitledRequestBody' },
)

export type OrganizationIsEntitledRequestBody = Static<
  typeof OrganizationIsEntitledRequestBodySchema
>

export const OrganizationIsEntitledResponseSchema = Type.Object(
  {
    feature_id: Type.String(),
    is_entitled: Type.Boolean(),
    access_denied_reason: Type.Optional(Type.String()),
    feature_name: Type.Optional(Type.String()),
    value: Type.Optional(
      Type.Integer({
        description:
          'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
      }),
    ),
    is_unlimited: Type.Optional(
      Type.Boolean({
        description:
          'True when the entitlement is a granted numeric entitlement that is unlimited.',
      }),
    ),
  },
  { ref: 'OrganizationIsEntitledResponse' },
)

export type OrganizationIsEntitledResponse = Static<typeof OrganizationIsEntitledResponseSchema>

export const GetEntitlementsByOrganizationIdRequestBodySchema = Type.Object(
  { organization_id: Type.String({ format: 'uuid' }) },
  { ref: 'GetEntitlementsByOrganizationIdRequestBody' },
)

export type GetEntitlementsByOrganizationIdRequestBody = Static<
  typeof GetEntitlementsByOrganizationIdRequestBodySchema
>

export const GetEntitlementsByOrganizationIdResponseSchema = Type.Object(
  { entitlements: Type.Array(OrganizationIsEntitledResponseSchema) },
  { ref: 'GetEntitlementsByOrganizationIdResponse' },
)

export type GetEntitlementsByOrganizationIdResponse = Static<
  typeof GetEntitlementsByOrganizationIdResponseSchema
>

export const EntitlementPlanInfoSchema = Type.Object(
  { plan_id: Type.String(), plan_name: Type.String() },
  { ref: 'EntitlementPlanInfo' },
)

export type EntitlementPlanInfo = Static<typeof EntitlementPlanInfoSchema>

export const ListAllEntitlementPlansResponseSchema = Type.Object(
  { plans: Type.Array(EntitlementPlanInfoSchema) },
  { ref: 'ListAllEntitlementPlansResponse' },
)

export type ListAllEntitlementPlansResponse = Static<typeof ListAllEntitlementPlansResponseSchema>

export const UpdateOrganizationEntitlementPlanRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    plan_name: Type.Union([
      Type.Literal('CORE'),
      Type.Literal('STANDARD'),
      Type.Literal('STANDARD_TRIAL'),
      Type.Literal('PRO'),
      Type.Literal('PARTNER'),
      Type.Literal('POV'),
      Type.Literal('FLEX'),
      Type.Literal('EMBEDDED_PAYG'),
      Type.Literal('EMBEDDED_ANNUAL_COMMITMENT'),
    ]),
  },
  { ref: 'UpdateOrganizationEntitlementPlanRequestBody' },
)

export type UpdateOrganizationEntitlementPlanRequestBody = Static<
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema
>

export const UpdateOrganizationEntitlementPlanResponseSchema = Type.Object(
  { organization_id: Type.String({ format: 'uuid' }), plan_name: Type.String() },
  { ref: 'UpdateOrganizationEntitlementPlanResponse' },
)

export type UpdateOrganizationEntitlementPlanResponse = Static<
  typeof UpdateOrganizationEntitlementPlanResponseSchema
>

export const DomainVerificationCreateRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), domain: Type.String() },
  { ref: 'DomainVerificationCreateRequestBody' },
)

export type DomainVerificationCreateRequestBody = Static<
  typeof DomainVerificationCreateRequestBodySchema
>

export const DomainVerificationResponseSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    organizationId: Type.String({ format: 'uuid' }),
    domain: Type.String(),
    verificationMethod: Type.Union([Type.Literal('DNS_TXT'), Type.Literal('LEGACY')]),
    status: Type.Union([
      Type.Literal('PENDING'),
      Type.Literal('VERIFIED'),
      Type.Literal('FAILED'),
      Type.Literal('EXPIRED'),
    ]),
    dnsRecordName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dnsRecordValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    attempts: Type.Integer(),
    expiresAt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    verifiedAt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    lastCheckedAt: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    createdAt: Type.Integer(),
  },
  { ref: 'DomainVerificationResponse' },
)

export type DomainVerificationResponse = Static<typeof DomainVerificationResponseSchema>

export const DomainVerificationListResponseSchema = Type.Object(
  { domainVerifications: Type.Array(DomainVerificationResponseSchema) },
  { ref: 'DomainVerificationListResponse' },
)

export type DomainVerificationListResponse = Static<typeof DomainVerificationListResponseSchema>

export const AirbyteReleaseCreateRequestBodySchema = Type.Object(
  {
    version: Type.String({ description: 'Published application version, such as 2.1.0.' }),
    sourceCommit: Type.String({ description: 'Full commit SHA the release was built from.' }),
    publishedAt: Type.String({
      format: 'date-time',
      description: 'When chart publication completed.',
    }),
  },
  { ref: 'AirbyteReleaseCreateRequestBody' },
)

export type AirbyteReleaseCreateRequestBody = Static<typeof AirbyteReleaseCreateRequestBodySchema>

export const AirbyteReleaseReadSchema = Type.Object(
  {
    version: Type.String({ description: 'Published application version, such as 2.1.0.' }),
    sourceCommit: Type.String({ description: 'Full commit SHA the release was built from.' }),
    publishedAt: Type.String({
      format: 'date-time',
      description: 'When chart publication completed.',
    }),
  },
  { ref: 'AirbyteReleaseRead' },
)

export type AirbyteReleaseRead = Static<typeof AirbyteReleaseReadSchema>

export const CustomerIdSchema = Type.String({ ref: 'CustomerId', format: 'uuid' })

export type CustomerId = Static<typeof CustomerIdSchema>

export const NotificationTypeSchema = Type.Union(
  [Type.Literal('slack'), Type.Literal('customerio')],
  { ref: 'NotificationType' },
)

export type NotificationType = Static<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = Type.Object(
  { webhook: Type.String() },
  { ref: 'SlackNotificationConfiguration' },
)

export type SlackNotificationConfiguration = Static<typeof SlackNotificationConfigurationSchema>

export const CustomerioNotificationConfigurationSchema = Type.Object(
  {},
  { ref: 'CustomerioNotificationConfiguration' },
)

export type CustomerioNotificationConfiguration = Static<
  typeof CustomerioNotificationConfigurationSchema
>

export const NotificationSchema = Type.Object(
  {
    notificationType: NotificationTypeSchema,
    sendOnSuccess: Type.Optional(Type.Boolean({ default: false })),
    sendOnFailure: Type.Optional(Type.Boolean({ default: true })),
    slackConfiguration: Type.Optional(SlackNotificationConfigurationSchema),
    customerioConfiguration: Type.Optional(CustomerioNotificationConfigurationSchema),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationItemSchema = Type.Object(
  {
    notificationType: Type.Optional(Type.Array(NotificationTypeSchema)),
    slackConfiguration: Type.Optional(SlackNotificationConfigurationSchema),
    customerioConfiguration: Type.Optional(CustomerioNotificationConfigurationSchema),
  },
  { ref: 'NotificationItem' },
)

export type NotificationItem = Static<typeof NotificationItemSchema>

export const NotificationSettingsSchema = Type.Object(
  {
    sendOnSuccess: Type.Optional(NotificationItemSchema),
    sendOnFailure: Type.Optional(NotificationItemSchema),
    sendOnSyncDisabled: Type.Optional(NotificationItemSchema),
    sendOnSyncDisabledWarning: Type.Optional(NotificationItemSchema),
    sendOnConnectionUpdate: Type.Optional(NotificationItemSchema),
    sendOnConnectionUpdateActionRequired: Type.Optional(NotificationItemSchema),
    sendOnBreakingChangeWarning: Type.Optional(NotificationItemSchema),
    sendOnBreakingChangeSyncsDisabled: Type.Optional(NotificationItemSchema),
    sendOnConnectionSyncQueued: Type.Optional(NotificationItemSchema),
  },
  { ref: 'NotificationSettings' },
)

export type NotificationSettings = Static<typeof NotificationSettingsSchema>

export const WebhookConfigWriteSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'human readable name for this webhook e.g. for UI display.' }),
    ),
    authToken: Type.Optional(
      Type.String({
        description:
          'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
      }),
    ),
    validationUrl: Type.Optional(
      Type.String({
        description:
          'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
      }),
    ),
    customDbtHost: Type.Optional(
      Type.String({
        description:
          'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
      }),
    ),
  },
  { ref: 'WebhookConfigWrite' },
)

export type WebhookConfigWrite = Static<typeof WebhookConfigWriteSchema>

export const OrganizationIdSchema = Type.String({ ref: 'OrganizationId', format: 'uuid' })

export type OrganizationId = Static<typeof OrganizationIdSchema>

export const WorkspaceCreateSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    name: Type.String(),
    news: Type.Optional(Type.Boolean()),
    securityUpdates: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    notificationSettings: Type.Optional(NotificationSettingsSchema),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigWriteSchema)),
    organizationId: OrganizationIdSchema,
  },
  { ref: 'WorkspaceCreate' },
)

export type WorkspaceCreate = Static<typeof WorkspaceCreateSchema>

export const WorkspaceCreateWithIdSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    email: Type.Optional(Type.String({ format: 'email' })),
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    name: Type.String(),
    news: Type.Optional(Type.Boolean()),
    securityUpdates: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    notificationSettings: Type.Optional(NotificationSettingsSchema),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigWriteSchema)),
    organizationId: Type.Optional(OrganizationIdSchema),
  },
  { ref: 'WorkspaceCreateWithId' },
)

export type WorkspaceCreateWithId = Static<typeof WorkspaceCreateWithIdSchema>

export const NotificationTriggerSchema = Type.Union(
  [
    Type.Literal('sync_success'),
    Type.Literal('sync_failure'),
    Type.Literal('sync_disabled'),
    Type.Literal('sync_disabled_warning'),
    Type.Literal('connection_update'),
    Type.Literal('connection_update_action_required'),
    Type.Literal('breaking_change_warning'),
    Type.Literal('breaking_change_syncs_disabled'),
    Type.Literal('connection_sync_queued'),
  ],
  { ref: 'NotificationTrigger' },
)

export type NotificationTrigger = Static<typeof NotificationTriggerSchema>

export const NotificationReadSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
    message: Type.Optional(Type.String()),
  },
  { ref: 'NotificationRead' },
)

export type NotificationRead = Static<typeof NotificationReadSchema>

export const WorkspaceIdRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, includeTombstone: Type.Optional(Type.Boolean()) },
  { ref: 'WorkspaceIdRequestBody' },
)

export type WorkspaceIdRequestBody = Static<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceIdActorDefinitionRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    includeTombstone: Type.Optional(Type.Boolean()),
    filterByUsed: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'WorkspaceIdActorDefinitionRequestBody' },
)

export type WorkspaceIdActorDefinitionRequestBody = Static<
  typeof WorkspaceIdActorDefinitionRequestBodySchema
>

export const PaginationSchema = Type.Object(
  { pageSize: Type.Optional(Type.Integer()), rowOffset: Type.Optional(Type.Integer()) },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const TagIdSchema = Type.String({ ref: 'TagId', format: 'uuid' })

export type TagId = Static<typeof TagIdSchema>

export const ListConnectionsForWorkspacesRequestBodySchema = Type.Object(
  {
    workspaceIds: Type.Array(WorkspaceIdSchema),
    userId: Type.String({ format: 'uuid' }),
    pagination: Type.Optional(PaginationSchema),
    includeDeleted: Type.Optional(Type.Boolean({ default: false })),
    tagIds: Type.Optional(Type.Array(TagIdSchema)),
  },
  { ref: 'ListConnectionsForWorkspacesRequestBody' },
)

export type ListConnectionsForWorkspacesRequestBody = Static<
  typeof ListConnectionsForWorkspacesRequestBodySchema
>

export const ListResourcesForWorkspacesRequestBodySchema = Type.Object(
  {
    workspaceIds: Type.Array(WorkspaceIdSchema),
    includeDeleted: Type.Optional(Type.Boolean({ default: false })),
    pagination: PaginationSchema,
    nameContains: Type.Optional(Type.String()),
  },
  { ref: 'ListResourcesForWorkspacesRequestBody' },
)

export type ListResourcesForWorkspacesRequestBody = Static<
  typeof ListResourcesForWorkspacesRequestBodySchema
>

export const WebhookConfigReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.Optional(Type.String({ description: 'human-readable name e.g. for display in UI' })),
    customDbtHost: Type.Optional(
      Type.String({ description: 'If this is a dbt Cloud webhook, this is the custom host' }),
    ),
  },
  {
    ref: 'WebhookConfigRead',
    description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
  },
)

export type WebhookConfigRead = Static<typeof WebhookConfigReadSchema>

export const LimitSchema = Type.Object(
  {
    current: Type.Integer(),
    max: Type.Optional(Type.Integer({ description: 'Absent when the dimension has no limit.' })),
  },
  { ref: 'Limit' },
)

export type Limit = Static<typeof LimitSchema>

export const WorkspaceLimitsSchema = Type.Object(
  { sources: LimitSchema, destinations: LimitSchema, activeConnections: LimitSchema },
  { ref: 'WorkspaceLimits' },
)

export type WorkspaceLimits = Static<typeof WorkspaceLimitsSchema>

export const WorkspaceReadSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    customerId: CustomerIdSchema,
    email: Type.Optional(Type.String({ format: 'email' })),
    name: Type.String(),
    slug: Type.String(),
    initialSetupComplete: Type.Boolean(),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    news: Type.Optional(Type.Boolean()),
    securityUpdates: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    notificationSettings: Type.Optional(NotificationSettingsSchema),
    firstCompletedSync: Type.Optional(Type.Boolean()),
    feedbackDone: Type.Optional(Type.Boolean()),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookConfigs: Type.Optional(Type.Array(WebhookConfigReadSchema)),
    organizationId: OrganizationIdSchema,
    tombstone: Type.Optional(Type.Boolean()),
    workspaceLimits: Type.Optional(WorkspaceLimitsSchema),
  },
  { ref: 'WorkspaceRead' },
)

export type WorkspaceRead = Static<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = Type.Object(
  {
    workspaces: Type.Array(WorkspaceReadSchema),
    total_workspace_count: Type.Optional(
      Type.Integer({
        description:
          'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
      }),
    ),
  },
  { ref: 'WorkspaceReadList' },
)

export type WorkspaceReadList = Static<typeof WorkspaceReadListSchema>

export const TimeWindowRequestBodySchema = Type.Object(
  { timeWindowInHours: Type.Integer({ description: 'Time window value (in hours), e.g. 48' }) },
  {
    ref: 'TimeWindowRequestBody',
    description:
      'Input to filter workspaces with most recently running jobs within the given time window',
  },
)

export type TimeWindowRequestBody = Static<typeof TimeWindowRequestBodySchema>

export const WorkspaceIdListSchema = Type.Object(
  { workspaceIds: Type.Array(WorkspaceIdSchema) },
  { ref: 'WorkspaceIdList', description: 'List of workspace IDs' },
)

export type WorkspaceIdList = Static<typeof WorkspaceIdListSchema>

export const WorkspaceUpdateNameSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, name: Type.String() },
  { ref: 'WorkspaceUpdateName' },
)

export type WorkspaceUpdateName = Static<typeof WorkspaceUpdateNameSchema>

export const WorkspaceUpdateOrganizationSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, organizationId: OrganizationIdSchema },
  { ref: 'WorkspaceUpdateOrganization' },
)

export type WorkspaceUpdateOrganization = Static<typeof WorkspaceUpdateOrganizationSchema>

export const EmailNotificationConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()) },
  { ref: 'EmailNotificationConfig', description: 'Configures an email notification.' },
)

export type EmailNotificationConfig = Static<typeof EmailNotificationConfigSchema>

export const WebhookNotificationConfigSchema = Type.Object(
  { enabled: Type.Optional(Type.Boolean()), url: Type.Optional(Type.String()) },
  { ref: 'WebhookNotificationConfig', description: 'Configures a webhook notification.' },
)

export type WebhookNotificationConfig = Static<typeof WebhookNotificationConfigSchema>

export const NotificationConfigSchema = Type.Object(
  {
    email: Type.Optional(EmailNotificationConfigSchema),
    webhook: Type.Optional(WebhookNotificationConfigSchema),
  },
  { ref: 'NotificationConfig', description: 'Configures a notification.' },
)

export type NotificationConfig = Static<typeof NotificationConfigSchema>

export const NotificationsConfigSchema = Type.Object(
  {
    failure: Type.Optional(NotificationConfigSchema),
    success: Type.Optional(NotificationConfigSchema),
    connectionUpdate: Type.Optional(NotificationConfigSchema),
    connectionUpdateActionRequired: Type.Optional(NotificationConfigSchema),
    syncDisabled: Type.Optional(NotificationConfigSchema),
    syncDisabledWarning: Type.Optional(NotificationConfigSchema),
  },
  { ref: 'NotificationsConfig', description: 'Configures workspace notifications.' },
)

export type NotificationsConfig = Static<typeof NotificationsConfigSchema>

export const WorkspaceUpdateSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String({ format: 'email' })),
    initialSetupComplete: Type.Optional(Type.Boolean()),
    displaySetupWizard: Type.Optional(Type.Boolean()),
    anonymousDataCollection: Type.Optional(Type.Boolean()),
    news: Type.Optional(Type.Boolean()),
    securityUpdates: Type.Optional(Type.Boolean()),
    notifications: Type.Optional(Type.Array(NotificationSchema)),
    notificationSettings: Type.Optional(NotificationSettingsSchema),
    notificationsConfig: Type.Optional(NotificationsConfigSchema),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    webhookConfigs: Type.Optional(
      Type.Union([
        Type.Array(WebhookConfigWriteSchema, {
          description:
            'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WorkspaceUpdate',
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  },
)

export type WorkspaceUpdate = Static<typeof WorkspaceUpdateSchema>

export const WorkspaceGetDbtJobsRequestSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    dbtConfigId: Type.String({
      format: 'uuid',
      description:
        'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
    }),
  },
  {
    ref: 'WorkspaceGetDbtJobsRequest',
    description: 'Get the available dbt Cloud jobs associated with the given workspace config.',
  },
)

export type WorkspaceGetDbtJobsRequest = Static<typeof WorkspaceGetDbtJobsRequestSchema>

export const DbtCloudJobInfoSchema = Type.Object(
  {
    accountId: Type.Integer({ description: 'The account id associated with the job' }),
    jobId: Type.Integer({ description: 'The the specific job id returned by the dbt Cloud API' }),
    jobName: Type.String({
      description: 'The human-readable name of the job returned by the dbt Cloud API',
    }),
  },
  { ref: 'DbtCloudJobInfo', description: 'A dbt Cloud job' },
)

export type DbtCloudJobInfo = Static<typeof DbtCloudJobInfoSchema>

export const WorkspaceGetDbtJobsResponseSchema = Type.Object(
  { availableDbtJobs: Type.Array(DbtCloudJobInfoSchema) },
  {
    ref: 'WorkspaceGetDbtJobsResponse',
    description: 'The available dbt Cloud jobs for the requested workspace config',
  },
)

export type WorkspaceGetDbtJobsResponse = Static<typeof WorkspaceGetDbtJobsResponseSchema>

export const ConsumptionTimeWindowSchema = Type.Optional(
  Type.Union([Type.Literal('lastMonth'), Type.Literal('lastSixMonths'), Type.Literal('lastYear')], {
    ref: 'ConsumptionTimeWindow',
    default: 'lastMonth',
  }),
)

export type ConsumptionTimeWindow = Static<typeof ConsumptionTimeWindowSchema>

export const WorkspaceUsageRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, timeWindow: ConsumptionTimeWindowSchema },
  { ref: 'WorkspaceUsageRequestBody' },
)

export type WorkspaceUsageRequestBody = Static<typeof WorkspaceUsageRequestBodySchema>

export const ConnectionIdSchema = Type.String({ ref: 'ConnectionId', format: 'uuid' })

export type ConnectionId = Static<typeof ConnectionIdSchema>

export const NamespaceDefinitionTypeSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('destination'), Type.Literal('customformat')],
  {
    ref: 'NamespaceDefinitionType',
    description: 'Method used for computing final namespace in destination',
  },
)

export type NamespaceDefinitionType = Static<typeof NamespaceDefinitionTypeSchema>

export const SourceIdSchema = Type.String({ ref: 'SourceId', format: 'uuid' })

export type SourceId = Static<typeof SourceIdSchema>

export const DestinationIdSchema = Type.String({ ref: 'DestinationId', format: 'uuid' })

export type DestinationId = Static<typeof DestinationIdSchema>

export const OperationIdSchema = Type.String({ ref: 'OperationId', format: 'uuid' })

export type OperationId = Static<typeof OperationIdSchema>

export const StreamJsonSchemaSchema = Type.Object(
  {},
  { ref: 'StreamJsonSchema', description: 'Stream schema using Json Schema specs.' },
)

export type StreamJsonSchema = Static<typeof StreamJsonSchemaSchema>

export const SyncModeSchema = Type.Union(
  [Type.Literal('full_refresh'), Type.Literal('incremental')],
  { ref: 'SyncMode' },
)

export type SyncMode = Static<typeof SyncModeSchema>

export const AirbyteStreamSchema = Type.Object(
  {
    name: Type.String({ description: "Stream's name." }),
    jsonSchema: Type.Optional(StreamJsonSchemaSchema),
    supportedSyncModes: Type.Optional(Type.Array(SyncModeSchema)),
    sourceDefinedCursor: Type.Optional(
      Type.Boolean({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      }),
    ),
    defaultCursorField: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      }),
    ),
    sourceDefinedPrimaryKey: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      }),
    ),
    isResumable: Type.Optional(Type.Boolean()),
    isFileBased: Type.Optional(
      Type.Boolean({ description: 'If the stream supports FileReference.' }),
    ),
    json_schema: Type.Unknown(),
  },
  {
    ref: 'AirbyteStream',
    additionalProperties: false,
    description: 'the immutable schema defined by the source',
  },
)

export type AirbyteStream = Static<typeof AirbyteStreamSchema>

export const DestinationSyncModeSchema = Type.Union(
  [
    Type.Literal('append'),
    Type.Literal('overwrite'),
    Type.Literal('append_dedup'),
    Type.Literal('overwrite_dedup'),
    Type.Literal('update'),
    Type.Literal('soft_delete'),
  ],
  { ref: 'DestinationSyncMode' },
)

export type DestinationSyncMode = Static<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = Type.Object(
  { fieldPath: Type.Optional(Type.Array(Type.String())) },
  {
    ref: 'SelectedFieldInfo',
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  },
)

export type SelectedFieldInfo = Static<typeof SelectedFieldInfoSchema>

export const SelectedFieldsSchema = Type.Array(SelectedFieldInfoSchema, {
  ref: 'SelectedFields',
  description: 'Paths to the fields that will be included in the configured catalog.',
})

export type SelectedFields = Static<typeof SelectedFieldsSchema>

export const StreamMapperTypeSchema = Type.Union(
  [
    Type.Literal('hashing'),
    Type.Literal('field-renaming'),
    Type.Literal('row-filtering'),
    Type.Literal('encryption'),
    Type.Literal('field-filtering'),
  ],
  { ref: 'StreamMapperType' },
)

export type StreamMapperType = Static<typeof StreamMapperTypeSchema>

export const HashingMapperConfigurationSchema = Type.Object(
  {
    fieldNameSuffix: Type.String({
      description: 'The suffix to append to the field name after hashing.',
    }),
    method: Type.Union(
      [
        Type.Literal('MD2'),
        Type.Literal('MD5'),
        Type.Literal('SHA-1'),
        Type.Literal('SHA-224'),
        Type.Literal('SHA-256'),
        Type.Literal('SHA-384'),
        Type.Literal('SHA-512'),
      ],
      { description: 'The hashing algorithm to use.' },
    ),
    targetField: Type.String({ description: 'The name of the field to be hashed.' }),
  },
  { ref: 'HashingMapperConfiguration' },
)

export type HashingMapperConfiguration = Static<typeof HashingMapperConfigurationSchema>

export const FieldFilteringMapperConfigurationSchema = Type.Object(
  { targetField: Type.String({ description: 'The name of the field to filter.' }) },
  { ref: 'FieldFilteringMapperConfiguration' },
)

export type FieldFilteringMapperConfiguration = Static<
  typeof FieldFilteringMapperConfigurationSchema
>

export const FieldRenamingMapperConfigurationSchema = Type.Object(
  {
    newFieldName: Type.String({ description: 'The new name for the field after renaming.' }),
    originalFieldName: Type.String({ description: 'The current name of the field to rename.' }),
  },
  { ref: 'FieldRenamingMapperConfiguration' },
)

export type FieldRenamingMapperConfiguration = Static<typeof FieldRenamingMapperConfigurationSchema>

export const RowFilteringOperationTypeSchema = Type.Union(
  [Type.Literal('EQUAL'), Type.Literal('NOT')],
  { ref: 'RowFilteringOperationType' },
)

export type RowFilteringOperationType = Static<typeof RowFilteringOperationTypeSchema>

export const RowFilteringOperationEqualSchema = Type.Object(
  {
    comparisonValue: Type.String({ description: 'The value to compare the field against.' }),
    fieldName: Type.String({ description: 'The name of the field to apply the operation on.' }),
    type: RowFilteringOperationTypeSchema,
  },
  { ref: 'RowFilteringOperationEqual' },
)

export type RowFilteringOperationEqual = Static<typeof RowFilteringOperationEqualSchema>

export const RowFilteringOperationSchema = Type.Cyclic(
  {
    RowFilteringOperationNotSchema: Type.Object({
      conditions: Type.Array(Type.Ref('RowFilteringOperationSchema'), {
        minItems: 1,
        description: 'Conditions to evaluate with the NOT operator.',
      }),
      type: RowFilteringOperationTypeSchema,
    }),
    RowFilteringOperationSchema: Type.Union([
      Type.Intersect([
        RowFilteringOperationEqualSchema,
        Type.Object({ type: Type.Literal('EQUAL') }),
      ]),
      Type.Intersect([
        Type.Ref('RowFilteringOperationNotSchema'),
        Type.Object({ type: Type.Literal('NOT') }),
      ]),
    ]),
  },
  'RowFilteringOperationSchema',
  { ref: 'RowFilteringOperation' },
)

export type RowFilteringOperation = Static<typeof RowFilteringOperationSchema>

export const RowFilteringOperationNotSchema = Type.Cyclic(
  {
    RowFilteringOperationSchema: Type.Union([
      Type.Intersect([
        RowFilteringOperationEqualSchema,
        Type.Object({ type: Type.Literal('EQUAL') }),
      ]),
      Type.Intersect([
        Type.Ref('RowFilteringOperationNotSchema'),
        Type.Object({ type: Type.Literal('NOT') }),
      ]),
    ]),
    RowFilteringOperationNotSchema: Type.Object({
      conditions: Type.Array(Type.Ref('RowFilteringOperationSchema'), {
        minItems: 1,
        description: 'Conditions to evaluate with the NOT operator.',
      }),
      type: RowFilteringOperationTypeSchema,
    }),
  },
  'RowFilteringOperationNotSchema',
  { ref: 'RowFilteringOperationNot' },
)

export type RowFilteringOperationNot = Static<typeof RowFilteringOperationNotSchema>

export const RowFilteringMapperConfigurationSchema = Type.Object(
  { conditions: RowFilteringOperationSchema },
  { ref: 'RowFilteringMapperConfiguration' },
)

export type RowFilteringMapperConfiguration = Static<typeof RowFilteringMapperConfigurationSchema>

export const EncryptionMapperAlgorithmSchema = Type.Union(
  [Type.Literal('RSA'), Type.Literal('AES')],
  { ref: 'EncryptionMapperAlgorithm' },
)

export type EncryptionMapperAlgorithm = Static<typeof EncryptionMapperAlgorithmSchema>

export const EncryptionMapperRSAConfigurationSchema = Type.Object(
  {
    algorithm: EncryptionMapperAlgorithmSchema,
    fieldNameSuffix: Type.String(),
    publicKey: Type.String(),
    targetField: Type.String(),
  },
  { ref: 'EncryptionMapperRSAConfiguration' },
)

export type EncryptionMapperRSAConfiguration = Static<typeof EncryptionMapperRSAConfigurationSchema>

export const EncryptionMapperAESConfigurationSchema = Type.Object(
  {
    algorithm: EncryptionMapperAlgorithmSchema,
    fieldNameSuffix: Type.String(),
    key: Type.String(),
    mode: Type.Union([
      Type.Literal('CBC'),
      Type.Literal('CFB'),
      Type.Literal('OFB'),
      Type.Literal('CTR'),
      Type.Literal('GCM'),
      Type.Literal('ECB'),
    ]),
    padding: Type.Union([Type.Literal('NoPadding'), Type.Literal('PKCS5Padding')]),
    targetField: Type.String(),
  },
  { ref: 'EncryptionMapperAESConfiguration' },
)

export type EncryptionMapperAESConfiguration = Static<typeof EncryptionMapperAESConfigurationSchema>

export const EncryptionMapperConfigurationSchema = Type.Union(
  [
    Type.Intersect([
      EncryptionMapperRSAConfigurationSchema,
      Type.Object({ algorithm: Type.Literal('RSA') }),
    ]),
    Type.Intersect([
      EncryptionMapperAESConfigurationSchema,
      Type.Object({ algorithm: Type.Literal('AES') }),
    ]),
  ],
  { ref: 'EncryptionMapperConfiguration' },
)

export type EncryptionMapperConfiguration = Static<typeof EncryptionMapperConfigurationSchema>

export const MapperConfigurationSchema = Type.Union(
  [
    HashingMapperConfigurationSchema,
    FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfigurationSchema,
    RowFilteringMapperConfigurationSchema,
    EncryptionMapperConfigurationSchema,
  ],
  { ref: 'MapperConfiguration', description: 'The values required to configure the mapper.' },
)

export type MapperConfiguration = Static<typeof MapperConfigurationSchema>

export const ConfiguredStreamMapperSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    type: StreamMapperTypeSchema,
    mapperConfiguration: MapperConfigurationSchema,
  },
  { ref: 'ConfiguredStreamMapper' },
)

export type ConfiguredStreamMapper = Static<typeof ConfiguredStreamMapperSchema>

export const AirbyteStreamConfigurationSchema = Type.Object(
  {
    syncMode: SyncModeSchema,
    cursorField: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      }),
    ),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: Type.Optional(Type.String({ description: 'Namespace of the stream.' })),
    primaryKey: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      }),
    ),
    aliasName: Type.Optional(
      Type.String({ description: 'Alias name to the stream to be used in the destination' }),
    ),
    selected: Type.Optional(
      Type.Boolean({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      }),
    ),
    suggested: Type.Optional(
      Type.Boolean({
        description: 'Does the connector suggest that this stream be enabled by default?',
      }),
    ),
    destinationObjectName: Type.Optional(
      Type.String({
        description:
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
      }),
    ),
    includeFiles: Type.Optional(
      Type.Boolean({
        description: 'Should the sync move raw files from the source to the destination?',
      }),
    ),
    fieldSelectionEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      }),
    ),
    selectedFields: Type.Optional(SelectedFieldsSchema),
    hashedFields: Type.Optional(SelectedFieldsSchema),
    mappers: Type.Optional(
      Type.Array(ConfiguredStreamMapperSchema, {
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      }),
    ),
    minimumGenerationId: Type.Optional(
      Type.Integer({ description: 'The minimum generation Id of the stream' }),
    ),
    generationId: Type.Optional(Type.Integer({ description: 'Generation Id of the stream' })),
    syncId: Type.Optional(Type.Integer({ description: 'Sync id of the stream.' })),
  },
  {
    ref: 'AirbyteStreamConfiguration',
    additionalProperties: false,
    description: 'the mutable part of the stream to configure the destination',
  },
)

export type AirbyteStreamConfiguration = Static<typeof AirbyteStreamConfigurationSchema>

export const AirbyteStreamAndConfigurationSchema = Type.Object(
  {
    stream: Type.Optional(AirbyteStreamSchema),
    config: Type.Optional(AirbyteStreamConfigurationSchema),
  },
  {
    ref: 'AirbyteStreamAndConfiguration',
    additionalProperties: false,
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  },
)

export type AirbyteStreamAndConfiguration = Static<typeof AirbyteStreamAndConfigurationSchema>

export const AirbyteCatalogSchema = Type.Object(
  { streams: Type.Array(AirbyteStreamAndConfigurationSchema) },
  { ref: 'AirbyteCatalog', description: 'describes the available schema (catalog).' },
)

export type AirbyteCatalog = Static<typeof AirbyteCatalogSchema>

export const ConnectionScheduleSchema = Type.Object(
  {
    units: Type.Integer(),
    timeUnit: Type.Union([
      Type.Literal('minutes'),
      Type.Literal('hours'),
      Type.Literal('days'),
      Type.Literal('weeks'),
      Type.Literal('months'),
    ]),
  },
  { ref: 'ConnectionSchedule', description: 'if null, then no schedule is set.' },
)

export type ConnectionSchedule = Static<typeof ConnectionScheduleSchema>

export const ConnectionScheduleTypeSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('basic'), Type.Literal('cron')],
  {
    ref: 'ConnectionScheduleType',
    description: 'determine how the schedule data should be interpreted',
  },
)

export type ConnectionScheduleType = Static<typeof ConnectionScheduleTypeSchema>

export const ConnectionScheduleDataSchema = Type.Object(
  {
    basicSchedule: Type.Optional(
      Type.Object({
        timeUnit: Type.Union([
          Type.Literal('minutes'),
          Type.Literal('hours'),
          Type.Literal('days'),
          Type.Literal('weeks'),
          Type.Literal('months'),
        ]),
        units: Type.Integer(),
      }),
    ),
    cron: Type.Optional(
      Type.Object({ cronExpression: Type.String(), cronTimeZone: Type.String() }),
    ),
  },
  {
    ref: 'ConnectionScheduleData',
    description: 'schedule for when the the connection should run, per the schedule type',
  },
)

export type ConnectionScheduleData = Static<typeof ConnectionScheduleDataSchema>

export const ConnectionStatusSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('inactive'),
    Type.Literal('deprecated'),
    Type.Literal('locked'),
  ],
  {
    ref: 'ConnectionStatus',
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const ResourceRequirementsSchema = Type.Object(
  {
    cpu_request: Type.Optional(Type.String()),
    cpu_limit: Type.Optional(Type.String()),
    memory_request: Type.Optional(Type.String()),
    memory_limit: Type.Optional(Type.String()),
    ephemeral_storage_request: Type.Optional(Type.String()),
    ephemeral_storage_limit: Type.Optional(Type.String()),
  },
  {
    ref: 'ResourceRequirements',
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  },
)

export type ResourceRequirements = Static<typeof ResourceRequirementsSchema>

export const NonBreakingChangesPreferenceSchema = Type.Union(
  [
    Type.Literal('ignore'),
    Type.Literal('disable'),
    Type.Literal('propagate_columns'),
    Type.Literal('propagate_fully'),
  ],
  { ref: 'NonBreakingChangesPreference' },
)

export type NonBreakingChangesPreference = Static<typeof NonBreakingChangesPreferenceSchema>

export const SchemaChangeBackfillPreferenceSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabled')],
  { ref: 'SchemaChangeBackfillPreference' },
)

export type SchemaChangeBackfillPreference = Static<typeof SchemaChangeBackfillPreferenceSchema>

export const TagSchema = Type.Object(
  { tagId: TagIdSchema, workspaceId: WorkspaceIdSchema, name: Type.String(), color: Type.String() },
  {
    ref: 'Tag',
    description:
      'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  },
)

export type Tag = Static<typeof TagSchema>

export const ConnectionReadSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    name: Type.String(),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    syncCatalog: AirbyteCatalogSchema,
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    statusReason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional reason explaining the current status of the connection',
        }),
        Type.Null(),
      ]),
    ),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    breakingChange: Type.Boolean(),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    notifySchemaChangesByEmail: Type.Optional(Type.Boolean()),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    created_at: Type.Optional(Type.Integer()),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    workspaceId: Type.Optional(WorkspaceIdSchema),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    tags: Type.Optional(Type.Array(TagSchema)),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      }),
    ),
    enableIndexing: Type.Optional(
      Type.Boolean({ description: 'Whether Fusion indexing is enabled for this connection.' }),
    ),
  },
  { ref: 'ConnectionRead' },
)

export type ConnectionRead = Static<typeof ConnectionReadSchema>

export const SourceDefinitionIdSchema = Type.String({ ref: 'SourceDefinitionId', format: 'uuid' })

export type SourceDefinitionId = Static<typeof SourceDefinitionIdSchema>

export const SourceConfigurationSchema = Type.Object(
  {},
  {
    ref: 'SourceConfiguration',
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
    examples: [{ user: 'charles' }],
  },
)

export type SourceConfiguration = Static<typeof SourceConfigurationSchema>

export const DeadlineActionSchema = Type.Union(
  [Type.Literal('auto_upgrade'), Type.Literal('disable')],
  { ref: 'DeadlineAction' },
)

export type DeadlineAction = Static<typeof DeadlineActionSchema>

export const ActorDefinitionBreakingChangeSchema = Type.Object(
  {
    version: Type.String(),
    message: Type.String(),
    upgradeDeadline: Type.String({ format: 'date' }),
    migrationDocumentationUrl: Type.String(),
    deadlineAction: Type.Optional(DeadlineActionSchema),
  },
  { ref: 'ActorDefinitionBreakingChange' },
)

export type ActorDefinitionBreakingChange = Static<typeof ActorDefinitionBreakingChangeSchema>

export const ActorDefinitionVersionBreakingChangesSchema = Type.Object(
  {
    upcomingBreakingChanges: Type.Array(ActorDefinitionBreakingChangeSchema),
    minUpgradeDeadline: Type.String({ format: 'date' }),
    deadlineAction: Type.Optional(DeadlineActionSchema),
  },
  { ref: 'ActorDefinitionVersionBreakingChanges' },
)

export type ActorDefinitionVersionBreakingChanges = Static<
  typeof ActorDefinitionVersionBreakingChangesSchema
>

export const SupportStateSchema = Type.Union(
  [Type.Literal('supported'), Type.Literal('unsupported'), Type.Literal('deprecated')],
  { ref: 'SupportState' },
)

export type SupportState = Static<typeof SupportStateSchema>

export const ActorStatusSchema = Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
  ref: 'ActorStatus',
  description:
    'An actor(source/destination) is active if it has at least one active or manual connection.',
})

export type ActorStatus = Static<typeof ActorStatusSchema>

export const JobTypeSchema = Type.Union(
  [
    Type.Literal('get_spec'),
    Type.Literal('check_connection'),
    Type.Literal('discover_schema'),
    Type.Literal('sync'),
    Type.Literal('reset_connection'),
    Type.Literal('connection_updater'),
    Type.Literal('replicate'),
  ],
  {
    ref: 'JobType',
    description: 'enum that describes the different types of jobs that the platform runs.',
  },
)

export type JobType = Static<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = Type.Object(
  { jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema },
  {
    ref: 'JobTypeResourceLimit',
    additionalProperties: false,
    description:
      'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  },
)

export type JobTypeResourceLimit = Static<typeof JobTypeResourceLimitSchema>

export const ScopedResourceRequirementsSchema = Type.Object(
  {
    default: Type.Optional(ResourceRequirementsSchema),
    jobSpecific: Type.Optional(Type.Array(JobTypeResourceLimitSchema)),
  },
  {
    ref: 'ScopedResourceRequirements',
    additionalProperties: false,
    description:
      'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  },
)

export type ScopedResourceRequirements = Static<typeof ScopedResourceRequirementsSchema>

export const SourceReadSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceId: SourceIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    name: Type.String(),
    sourceName: Type.String(),
    icon: Type.Optional(Type.String()),
    isVersionOverrideApplied: Type.Optional(Type.Boolean()),
    isEntitled: Type.Optional(Type.Boolean()),
    breakingChanges: Type.Optional(ActorDefinitionVersionBreakingChangesSchema),
    supportState: Type.Optional(SupportStateSchema),
    status: Type.Optional(ActorStatusSchema),
    createdAt: Type.Integer(),
    isDraft: Type.Optional(Type.Boolean()),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
    numConnections: Type.Optional(Type.Integer()),
    lastSync: Type.Optional(Type.Integer()),
    connectionJobStatuses: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description: 'Map of job status to count of connections whose latest job has that status',
      }),
    ),
  },
  { ref: 'SourceRead' },
)

export type SourceRead = Static<typeof SourceReadSchema>

export const SupportLevelSchema = Type.Union(
  [
    Type.Literal('community'),
    Type.Literal('certified'),
    Type.Literal('archived'),
    Type.Literal('none'),
  ],
  { ref: 'SupportLevel' },
)

export type SupportLevel = Static<typeof SupportLevelSchema>

export const ReleaseStageSchema = Type.Union(
  [
    Type.Literal('alpha'),
    Type.Literal('beta'),
    Type.Literal('generally_available'),
    Type.Literal('custom'),
  ],
  { ref: 'ReleaseStage' },
)

export type ReleaseStage = Static<typeof ReleaseStageSchema>

export const ISO8601DateTimeSchema = Type.String({ ref: 'ISO8601DateTime', format: 'date-time' })

export type ISO8601DateTime = Static<typeof ISO8601DateTimeSchema>

export const SourceDefinitionReadSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.Optional(Type.String({ format: 'uri' })),
    icon: Type.Optional(Type.String()),
    protocolVersion: Type.Optional(
      Type.String({ description: 'The Airbyte Protocol version supported by the connector' }),
    ),
    custom: Type.Optional(
      Type.Boolean({ description: 'Whether the connector is custom or not', default: false }),
    ),
    enterprise: Type.Optional(
      Type.Boolean({
        description: 'Whether the connector is an enterprise connector',
        default: false,
      }),
    ),
    supportLevel: Type.Optional(SupportLevelSchema),
    releaseStage: Type.Optional(ReleaseStageSchema),
    releaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      }),
    ),
    sourceType: Type.Optional(
      Type.Union([
        Type.Literal('api'),
        Type.Literal('file'),
        Type.Literal('database'),
        Type.Literal('custom'),
      ]),
    ),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    maxSecondsBetweenMessages: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
      }),
    ),
    lastPublished: Type.Optional(ISO8601DateTimeSchema),
    cdkVersion: Type.Optional(
      Type.String({
        description:
          'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      }),
    ),
    metrics: Type.Optional(Type.Object({}, { description: 'Public metrics for the connector' })),
    language: Type.Optional(
      Type.String({ description: 'The language the connector is written in' }),
    ),
  },
  { ref: 'SourceDefinitionRead' },
)

export type SourceDefinitionRead = Static<typeof SourceDefinitionReadSchema>

export const DestinationDefinitionIdSchema = Type.String({
  ref: 'DestinationDefinitionId',
  format: 'uuid',
})

export type DestinationDefinitionId = Static<typeof DestinationDefinitionIdSchema>

export const DestinationConfigurationSchema = Type.Object(
  {},
  {
    ref: 'DestinationConfiguration',
    description:
      'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
    examples: [{ user: 'charles' }],
  },
)

export type DestinationConfiguration = Static<typeof DestinationConfigurationSchema>

export const DestinationReadSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationId: DestinationIdSchema,
    workspaceId: WorkspaceIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: Type.String(),
    destinationName: Type.String(),
    icon: Type.Optional(Type.String()),
    isVersionOverrideApplied: Type.Optional(Type.Boolean()),
    isEntitled: Type.Optional(Type.Boolean()),
    breakingChanges: Type.Optional(ActorDefinitionVersionBreakingChangesSchema),
    supportState: Type.Optional(SupportStateSchema),
    status: Type.Optional(ActorStatusSchema),
    createdAt: Type.Integer(),
    isDraft: Type.Optional(Type.Boolean()),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
    numConnections: Type.Optional(Type.Integer()),
    lastSync: Type.Optional(Type.Integer()),
    connectionJobStatuses: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), {
        description: 'Map of job status to count of connections whose latest job has that status',
      }),
    ),
  },
  { ref: 'DestinationRead' },
)

export type DestinationRead = Static<typeof DestinationReadSchema>

export const DestinationDefinitionReadSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    protocolVersion: Type.Optional(
      Type.String({ description: 'The Airbyte Protocol version supported by the connector' }),
    ),
    custom: Type.Optional(
      Type.Boolean({ description: 'Whether the connector is custom or not', default: false }),
    ),
    enterprise: Type.Optional(
      Type.Boolean({
        description: 'Whether the connector is an enterprise connector',
        default: false,
      }),
    ),
    supportLevel: Type.Optional(SupportLevelSchema),
    releaseStage: Type.Optional(ReleaseStageSchema),
    releaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'The date when this connector was first released, in yyyy-mm-dd format.',
      }),
    ),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    lastPublished: Type.Optional(ISO8601DateTimeSchema),
    cdkVersion: Type.Optional(
      Type.String({
        description:
          'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      }),
    ),
    metrics: Type.Optional(Type.Object({}, { description: 'Public metrics for the connector' })),
    language: Type.Optional(
      Type.String({ description: 'The language the connector is written in' }),
    ),
    supportsDataActivation: Type.Optional(
      Type.Boolean({ description: 'Whether the connector supports data activation' }),
    ),
  },
  { ref: 'DestinationDefinitionRead' },
)

export type DestinationDefinitionRead = Static<typeof DestinationDefinitionReadSchema>

export const TimeframeUsageSchema = Type.Object(
  { timeframeStart: Type.String(), timeframeEnd: Type.String(), quantity: Type.Number() },
  { ref: 'TimeframeUsage' },
)

export type TimeframeUsage = Static<typeof TimeframeUsageSchema>

export const UsageBucketSchema = Type.Object(
  {
    free: Type.Array(TimeframeUsageSchema),
    regular: Type.Array(TimeframeUsageSchema),
    internal: Type.Array(TimeframeUsageSchema),
  },
  { ref: 'UsageBucket' },
)

export type UsageBucket = Static<typeof UsageBucketSchema>

export const ConnectionUsageReadSchema = Type.Object(
  {
    connection: ConnectionReadSchema,
    source: SourceReadSchema,
    sourceDefinition: SourceDefinitionReadSchema,
    destination: DestinationReadSchema,
    destinationDefinition: DestinationDefinitionReadSchema,
    usage: UsageBucketSchema,
  },
  { ref: 'ConnectionUsageRead' },
)

export type ConnectionUsageRead = Static<typeof ConnectionUsageReadSchema>

export const WorkspaceUsageReadSchema = Type.Object(
  { data: Type.Array(ConnectionUsageReadSchema) },
  { ref: 'WorkspaceUsageRead' },
)

export type WorkspaceUsageRead = Static<typeof WorkspaceUsageReadSchema>

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, organizationId: OrganizationIdSchema },
  { ref: 'WorkspaceDataWorkerAvailabilityRequestBody' },
)

export type WorkspaceDataWorkerAvailabilityRequestBody = Static<
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema
>

export const WorkspaceDataWorkerAvailabilityReadSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    organizationId: OrganizationIdSchema,
    outOfDataWorkers: Type.Boolean({
      description: 'Whether the Data Worker capacity available to this workspace is exhausted.',
    }),
    enforcementEnabled: Type.Boolean({
      description:
        "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
    }),
    currentDataWorkers: Type.Number({
      description: 'Data Worker usage counted against the committed capacity below.',
    }),
    committedDataWorkers: Type.Number({
      description: 'Committed Data Worker capacity available to this workspace.',
    }),
  },
  { ref: 'WorkspaceDataWorkerAvailabilityRead' },
)

export type WorkspaceDataWorkerAvailabilityRead = Static<
  typeof WorkspaceDataWorkerAvailabilityReadSchema
>

export const WorkspaceGiveFeedbackSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'WorkspaceGiveFeedback' },
)

export type WorkspaceGiveFeedback = Static<typeof WorkspaceGiveFeedbackSchema>

export const WebBackendWorkspaceStateSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'WebBackendWorkspaceState' },
)

export type WebBackendWorkspaceState = Static<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = Type.Object(
  { hasConnections: Type.Boolean(), hasSources: Type.Boolean(), hasDestinations: Type.Boolean() },
  { ref: 'WebBackendWorkspaceStateResult' },
)

export type WebBackendWorkspaceStateResult = Static<typeof WebBackendWorkspaceStateResultSchema>

export const WebBackendConnectionStatusCountsSchema = Type.Object(
  {
    running: Type.Integer({ description: 'Number of connections currently running/syncing' }),
    queued: Type.Integer({
      description: 'Number of connections currently queued and waiting to start',
    }),
    healthy: Type.Integer({ description: 'Number of connections with last sync succeeded' }),
    failed: Type.Integer({
      description: 'Number of connections with last sync failed/cancelled/incomplete',
    }),
    paused: Type.Integer({ description: 'Number of connections that are inactive' }),
    notSynced: Type.Integer({ description: 'Number of connections that have not yet synced' }),
  },
  { ref: 'WebBackendConnectionStatusCounts' },
)

export type WebBackendConnectionStatusCounts = Static<typeof WebBackendConnectionStatusCountsSchema>

export const SlugRequestBodySchema = Type.Object(
  { slug: Type.String() },
  { ref: 'SlugRequestBody' },
)

export type SlugRequestBody = Static<typeof SlugRequestBodySchema>

export const ConnectorBuilderProjectIdSchema = Type.String({
  ref: 'ConnectorBuilderProjectId',
  format: 'uuid',
})

export type ConnectorBuilderProjectId = Static<typeof ConnectorBuilderProjectIdSchema>

export const DeclarativeManifestSchema = Type.Object(
  {},
  { ref: 'DeclarativeManifest', description: 'Low code CDK manifest JSON object' },
)

export type DeclarativeManifest = Static<typeof DeclarativeManifestSchema>

export const DeclarativeManifestBaseImageReadSchema = Type.Object(
  { baseImage: Type.Optional(Type.String()) },
  {
    ref: 'DeclarativeManifestBaseImageRead',
    description: 'Base image associated with a declarative manifest',
  },
)

export type DeclarativeManifestBaseImageRead = Static<typeof DeclarativeManifestBaseImageReadSchema>

export const ManifestVersionSchema = Type.Integer({ ref: 'ManifestVersion' })

export type ManifestVersion = Static<typeof ManifestVersionSchema>

export const DeclarativeManifestReadSchema = Type.Object(
  {
    manifest: Type.Optional(DeclarativeManifestSchema),
    isDraft: Type.Optional(Type.Boolean()),
    version: Type.Optional(ManifestVersionSchema),
    description: Type.Optional(Type.String()),
  },
  { ref: 'DeclarativeManifestRead' },
)

export type DeclarativeManifestRead = Static<typeof DeclarativeManifestReadSchema>

export const DeclarativeManifestRequestBodySchema = Type.Object(
  { manifest: DeclarativeManifestSchema },
  { ref: 'DeclarativeManifestRequestBody' },
)

export type DeclarativeManifestRequestBody = Static<typeof DeclarativeManifestRequestBodySchema>

export const NullableActorDefinitionVersionIdSchema = Type.Union([
  Type.String({ ref: 'NullableActorDefinitionVersionId', format: 'uuid' }),
  Type.Null(),
])

export type NullableActorDefinitionVersionId = Static<typeof NullableActorDefinitionVersionIdSchema>

export const ConnectorBuilderProjectDetailsSchema = Type.Object(
  {
    name: Type.String(),
    draftManifest: Type.Optional(DeclarativeManifestSchema),
    yamlManifest: Type.Optional(Type.String()),
    componentsFileContent: Type.Optional(Type.String()),
    baseActorDefinitionVersionId: Type.Optional(NullableActorDefinitionVersionIdSchema),
    contributionPullRequestUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    contributionActorDefinitionId: Type.Optional(
      Type.Union([Type.String({ format: 'uuid' }), Type.Null()]),
    ),
  },
  { ref: 'ConnectorBuilderProjectDetails' },
)

export type ConnectorBuilderProjectDetails = Static<typeof ConnectorBuilderProjectDetailsSchema>

export const ActorDefinitionIdSchema = Type.String({
  ref: 'ActorDefinitionId',
  format: 'uuid',
  description: 'A unique identifier for an actor definition.',
})

export type ActorDefinitionId = Static<typeof ActorDefinitionIdSchema>

export const BaseActorDefinitionVersionInfoSchema = Type.Object(
  {
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    actorDefinitionId: ActorDefinitionIdSchema,
    icon: Type.Optional(Type.String()),
    documentationUrl: Type.Optional(Type.String()),
  },
  { ref: 'BaseActorDefinitionVersionInfo' },
)

export type BaseActorDefinitionVersionInfo = Static<typeof BaseActorDefinitionVersionInfoSchema>

export const ContributionInfoSchema = Type.Object(
  { pullRequestUrl: Type.String(), actorDefinitionId: ActorDefinitionIdSchema },
  { ref: 'ContributionInfo' },
)

export type ContributionInfo = Static<typeof ContributionInfoSchema>

export const ConnectorBuilderProjectDetailsReadSchema = Type.Object(
  {
    name: Type.String(),
    builderProjectId: ConnectorBuilderProjectIdSchema,
    sourceDefinitionId: Type.Optional(SourceDefinitionIdSchema),
    activeDeclarativeManifestVersion: Type.Optional(ManifestVersionSchema),
    hasDraft: Type.Boolean(),
    updatedAt: Type.Optional(
      Type.Integer({
        description: 'Absent when reading a specific manifest version of the project.',
      }),
    ),
    baseActorDefinitionVersionInfo: Type.Optional(BaseActorDefinitionVersionInfoSchema),
    contributionInfo: Type.Optional(ContributionInfoSchema),
    componentsFileContent: Type.Optional(Type.String()),
  },
  { ref: 'ConnectorBuilderProjectDetailsRead' },
)

export type ConnectorBuilderProjectDetailsRead = Static<
  typeof ConnectorBuilderProjectDetailsReadSchema
>

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    builderProjectId: ConnectorBuilderProjectIdSchema,
    version: Type.Optional(ManifestVersionSchema),
  },
  { ref: 'ConnectorBuilderProjectIdWithWorkspaceId' },
)

export type ConnectorBuilderProjectIdWithWorkspaceId = Static<
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectForkRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, baseActorDefinitionId: SourceDefinitionIdSchema },
  { ref: 'ConnectorBuilderProjectForkRequestBody' },
)

export type ConnectorBuilderProjectForkRequestBody = Static<
  typeof ConnectorBuilderProjectForkRequestBodySchema
>

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    builderProjectId: ConnectorBuilderProjectIdSchema,
    builderProject: ConnectorBuilderProjectDetailsSchema,
  },
  { ref: 'ExistingConnectorBuilderProjectWithWorkspaceId' },
)

export type ExistingConnectorBuilderProjectWithWorkspaceId = Static<
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectWithWorkspaceIdSchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, builderProject: ConnectorBuilderProjectDetailsSchema },
  { ref: 'ConnectorBuilderProjectWithWorkspaceId' },
)

export type ConnectorBuilderProjectWithWorkspaceId = Static<
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema
>

export const BuilderProjectForDefinitionRequestBodySchema = Type.Object(
  { actorDefinitionId: ActorDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'BuilderProjectForDefinitionRequestBody' },
)

export type BuilderProjectForDefinitionRequestBody = Static<
  typeof BuilderProjectForDefinitionRequestBodySchema
>

export const BuilderProjectForDefinitionResponseSchema = Type.Object(
  {
    builderProjectId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    workspaceId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'BuilderProjectForDefinitionResponse' },
)

export type BuilderProjectForDefinitionResponse = Static<
  typeof BuilderProjectForDefinitionResponseSchema
>

export const ConnectorBuilderProjectTestingValuesSchema = Type.Object(
  {},
  {
    ref: 'ConnectorBuilderProjectTestingValues',
    description: 'The config blob containing the user inputs for testing',
  },
)

export type ConnectorBuilderProjectTestingValues = Static<
  typeof ConnectorBuilderProjectTestingValuesSchema
>

export const ConnectorBuilderProjectReadSchema = Type.Object(
  {
    builderProject: ConnectorBuilderProjectDetailsReadSchema,
    declarativeManifest: Type.Optional(DeclarativeManifestReadSchema),
    testingValues: Type.Optional(ConnectorBuilderProjectTestingValuesSchema),
  },
  { ref: 'ConnectorBuilderProjectRead' },
)

export type ConnectorBuilderProjectRead = Static<typeof ConnectorBuilderProjectReadSchema>

export const ConnectorBuilderProjectReadListSchema = Type.Object(
  { projects: Type.Array(ConnectorBuilderProjectDetailsReadSchema) },
  { ref: 'ConnectorBuilderProjectReadList' },
)

export type ConnectorBuilderProjectReadList = Static<typeof ConnectorBuilderProjectReadListSchema>

export const SourceDefinitionSpecificationSchema = Type.Object(
  {},
  {
    ref: 'SourceDefinitionSpecification',
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    examples: [{ user: { type: 'string' } }],
  },
)

export type SourceDefinitionSpecification = Static<typeof SourceDefinitionSpecificationSchema>

export const DeclarativeSourceManifestSchema = Type.Object(
  {
    description: Type.String(),
    manifest: DeclarativeManifestSchema,
    spec: SourceDefinitionSpecificationSchema,
    version: ManifestVersionSchema,
  },
  { ref: 'DeclarativeSourceManifest' },
)

export type DeclarativeSourceManifest = Static<typeof DeclarativeSourceManifestSchema>

export const ConnectorBuilderPublishRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    builderProjectId: ConnectorBuilderProjectIdSchema,
    name: Type.String(),
    initialDeclarativeManifest: DeclarativeSourceManifestSchema,
    componentsFileContent: Type.Optional(Type.String()),
  },
  { ref: 'ConnectorBuilderPublishRequestBody' },
)

export type ConnectorBuilderPublishRequestBody = Static<
  typeof ConnectorBuilderPublishRequestBodySchema
>

export const ConnectorBuilderProjectTestingValuesUpdateSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    builderProjectId: ConnectorBuilderProjectIdSchema,
    spec: SourceDefinitionSpecificationSchema,
    testingValues: ConnectorBuilderProjectTestingValuesSchema,
  },
  { ref: 'ConnectorBuilderProjectTestingValuesUpdate' },
)

export type ConnectorBuilderProjectTestingValuesUpdate = Static<
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema
>

export const ConnectorBuilderProjectStreamReadRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    builderProjectId: ConnectorBuilderProjectIdSchema,
    manifest: DeclarativeManifestSchema,
    streamName: Type.String({ description: 'Name of the stream to read' }),
    customComponentsCode: Type.Optional(
      Type.String({ description: 'Custom components python code to use during source execution' }),
    ),
    formGeneratedManifest: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
        default: false,
      }),
    ),
    recordLimit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10000,
        description:
          'Maximum number of records that will be returned to the client from connector builder test reads',
        default: 1000,
      }),
    ),
    pageLimit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'Maximum number of pages that will be returned to the client from connector builder test reads',
        default: 5,
      }),
    ),
    sliceLimit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'Maximum number of slices that will be returned to the client from connector builder test reads',
        default: 5,
      }),
    ),
    state: Type.Optional(
      Type.Array(
        Type.Object(
          {},
          {
            description:
              'The AirbyteStateMessage object to use as the starting state for this read',
          },
        ),
      ),
    ),
  },
  { ref: 'ConnectorBuilderProjectStreamReadRequestBody' },
)

export type ConnectorBuilderProjectStreamReadRequestBody = Static<
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema
>

export const ConnectorBuilderHttpRequestSchema = Type.Object(
  {
    url: Type.String({ description: 'URL that the request was sent to' }),
    parameters: Type.Optional(
      Type.Object(
        {},
        { description: 'The request parameters that were set on the HTTP request, if any' },
      ),
    ),
    body: Type.Optional(Type.String({ description: 'The body of the HTTP request, if present' })),
    headers: Type.Optional(
      Type.Object({}, { description: 'The headers of the HTTP request, if any' }),
    ),
    http_method: Type.Union(
      [Type.Literal('GET'), Type.Literal('POST'), Type.Literal('PUT'), Type.Literal('PATCH')],
      { description: 'The http method of the request ("GET", "POST", "PUT", or "PATCH")' },
    ),
  },
  { ref: 'ConnectorBuilderHttpRequest' },
)

export type ConnectorBuilderHttpRequest = Static<typeof ConnectorBuilderHttpRequestSchema>

export const ConnectorBuilderHttpResponseSchema = Type.Object(
  {
    status: Type.Integer({ description: 'The status of the response' }),
    body: Type.Optional(Type.String({ description: 'The body of the HTTP response, if present' })),
    headers: Type.Optional(
      Type.Object({}, { description: 'The headers of the HTTP response, if any' }),
    ),
  },
  { ref: 'ConnectorBuilderHttpResponse' },
)

export type ConnectorBuilderHttpResponse = Static<typeof ConnectorBuilderHttpResponseSchema>

export const ConnectorBuilderAuxiliaryRequestSchema = Type.Object(
  {
    description: Type.String(),
    request: ConnectorBuilderHttpRequestSchema,
    response: ConnectorBuilderHttpResponseSchema,
    title: Type.String(),
    type: Type.Union([
      Type.Literal('HTTP'),
      Type.Literal('AUTH'),
      Type.Literal('PARENT_STREAM'),
      Type.Literal('ASYNC_CREATE'),
      Type.Literal('ASYNC_POLL'),
      Type.Literal('ASYNC_ABORT'),
      Type.Literal('ASYNC_DELETE'),
    ]),
  },
  { ref: 'ConnectorBuilderAuxiliaryRequest' },
)

export type ConnectorBuilderAuxiliaryRequest = Static<typeof ConnectorBuilderAuxiliaryRequestSchema>

export const ConnectorBuilderProjectStreamReadSchema = Type.Object(
  {
    logs: Type.Array(
      Type.Object({
        message: Type.String(),
        level: Type.Union([
          Type.Literal('INFO'),
          Type.Literal('WARN'),
          Type.Literal('ERROR'),
          Type.Literal('FATAL'),
        ]),
        internal_message: Type.Optional(Type.String()),
        stacktrace: Type.Optional(Type.String()),
      }),
      { description: 'The LOG AirbyteMessages that were emitted during the read of this slice' },
    ),
    slices: Type.Array(
      Type.Object({
        pages: Type.Array(
          Type.Object({
            records: Type.Array(Type.Object({}), {
              description:
                'The RECORD AirbyteMessages coming from the read operation for this page',
            }),
            request: Type.Optional(ConnectorBuilderHttpRequestSchema),
            response: Type.Optional(ConnectorBuilderHttpResponseSchema),
          }),
          {
            description:
              'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
          },
        ),
        slice_descriptor: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
            },
          ),
        ),
        state: Type.Optional(
          Type.Array(
            Type.Object(
              {},
              {
                description:
                  'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
              },
            ),
          ),
        ),
        auxiliary_requests: Type.Optional(
          Type.Array(ConnectorBuilderAuxiliaryRequestSchema, {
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
    test_read_limit_reached: Type.Boolean({
      description:
        'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
    }),
    auxiliary_requests: Type.Optional(Type.Array(ConnectorBuilderAuxiliaryRequestSchema)),
    inferred_schema: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
        },
      ),
    ),
    inferred_datetime_formats: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
        },
      ),
    ),
    latest_config_update: Type.Optional(ConnectorBuilderProjectTestingValuesSchema),
  },
  { ref: 'ConnectorBuilderProjectStreamRead' },
)

export type ConnectorBuilderProjectStreamRead = Static<
  typeof ConnectorBuilderProjectStreamReadSchema
>

export const ConnectorBuilderProjectFullResolveRequestBodySchema = Type.Object(
  {
    workspaceId: Type.Optional(WorkspaceIdSchema),
    builderProjectId: Type.Optional(ConnectorBuilderProjectIdSchema),
    streamLimit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Maximum number of generated streams that will be returned to the client from connector builder test reads',
        default: 5,
      }),
    ),
    manifest: DeclarativeManifestSchema,
  },
  { ref: 'ConnectorBuilderProjectFullResolveRequestBody' },
)

export type ConnectorBuilderProjectFullResolveRequestBody = Static<
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema
>

export const ConnectorBuilderResolvedManifestSchema = Type.Object(
  {
    manifest: Type.Object(
      {},
      {
        description:
          'The config-based connector manifest contents with $refs and $parameters resolved',
      },
    ),
  },
  { ref: 'ConnectorBuilderResolvedManifest' },
)

export type ConnectorBuilderResolvedManifest = Static<typeof ConnectorBuilderResolvedManifestSchema>

export const ConnectorBuilderProjectResolveRequestBodySchema = Type.Object(
  {
    workspaceId: Type.Optional(WorkspaceIdSchema),
    builderProjectId: Type.Optional(ConnectorBuilderProjectIdSchema),
    manifest: DeclarativeManifestSchema,
  },
  { ref: 'ConnectorBuilderProjectResolveRequestBody' },
)

export type ConnectorBuilderProjectResolveRequestBody = Static<
  typeof ConnectorBuilderProjectResolveRequestBodySchema
>

export const ConnectorBuilderCapabilitiesSchema = Type.Object(
  {
    customCodeExecution: Type.Boolean({
      description: 'Whether custom code execution is supported',
    }),
  },
  { ref: 'ConnectorBuilderCapabilities' },
)

export type ConnectorBuilderCapabilities = Static<typeof ConnectorBuilderCapabilitiesSchema>

export const CheckContributionRequestBodySchema = Type.Object(
  {
    connector_image_name: Type.String({
      description: 'The id of the connector being submitted for contribution',
    }),
  },
  { ref: 'CheckContributionRequestBody' },
)

export type CheckContributionRequestBody = Static<typeof CheckContributionRequestBodySchema>

export const CheckContributionReadSchema = Type.Object(
  {
    connector_name: Type.Optional(
      Type.String({ description: 'The name of the connector in Github, if it exists' }),
    ),
    connector_description: Type.Optional(
      Type.String({ description: 'The text description of the connector in Github, if it exists' }),
    ),
    github_url: Type.Optional(
      Type.String({
        description: 'The Github URL of the connector in the airbyte repository, if it exists',
      }),
    ),
    connector_exists: Type.Boolean({
      description: 'Indicates whether a connector already exists with the provided image name',
    }),
  },
  { ref: 'CheckContributionRead' },
)

export type CheckContributionRead = Static<typeof CheckContributionReadSchema>

export const GenerateContributionRequestBodySchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the connector being contributed, e.g. Google Sheets',
    }),
    connector_image_name: Type.String({
      description: 'The name of the connector module, e.g. source-google-sheets',
    }),
    connector_description: Type.String({
      description: 'Brief description of the connector and the API it integrates',
    }),
    github_token: Type.String({
      description: 'Github Personal Access Token that should be used to create the PR',
    }),
    manifest_yaml: Type.String({ description: 'The connector manifest in YAML form' }),
    custom_components: Type.Optional(
      Type.String({
        description: '(Optional) The file contents for any custom python CDK components',
      }),
    ),
    base_image: Type.String({ description: 'The base image to use for the connector' }),
    contribution_description: Type.String({
      description:
        'Message describing the content of the contribution, including any changes to the connector',
    }),
  },
  { ref: 'GenerateContributionRequestBody' },
)

export type GenerateContributionRequestBody = Static<typeof GenerateContributionRequestBodySchema>

export const GenerateContributionResponseSchema = Type.Object(
  {
    pull_request_url: Type.String({ description: 'URL of the PR that was created or updated' }),
    actor_definition_id: Type.String({
      format: 'uuid',
      description: 'The definition ID of the connector that was contributed to',
    }),
  },
  { ref: 'GenerateContributionResponse' },
)

export type GenerateContributionResponse = Static<typeof GenerateContributionResponseSchema>

export const AssistV1ProcessRequestBodySchema = Type.Any({ ref: 'AssistV1ProcessRequestBody' })

export type AssistV1ProcessRequestBody = Static<typeof AssistV1ProcessRequestBodySchema>

export const AssistV1ProcessSchema = Type.Any({ ref: 'AssistV1Process' })

export type AssistV1Process = Static<typeof AssistV1ProcessSchema>

export const SourceDefinitionIdBodySchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema },
  { ref: 'SourceDefinitionIdBody' },
)

export type SourceDefinitionIdBody = Static<typeof SourceDefinitionIdBodySchema>

export const ConnectorDocumentationRequestBodySchema = Type.Object(
  {
    actorType: ActorTypeSchema,
    actorDefinitionId: ActorDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    actorId: Type.Optional(ActorIdSchema),
  },
  { ref: 'ConnectorDocumentationRequestBody' },
)

export type ConnectorDocumentationRequestBody = Static<
  typeof ConnectorDocumentationRequestBodySchema
>

export const ConnectorDocumentationReadSchema = Type.Object(
  { doc: Type.String() },
  { ref: 'ConnectorDocumentationRead' },
)

export type ConnectorDocumentationRead = Static<typeof ConnectorDocumentationReadSchema>

export const SourceDefinitionIdRequestBodySchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema },
  { ref: 'SourceDefinitionIdRequestBody' },
)

export type SourceDefinitionIdRequestBody = Static<typeof SourceDefinitionIdRequestBodySchema>

export const SourceDefinitionCreateSchema = Type.Object(
  {
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    connectorSpecification: Type.Optional(SourceDefinitionSpecificationSchema),
  },
  { ref: 'SourceDefinitionCreate' },
)

export type SourceDefinitionCreate = Static<typeof SourceDefinitionCreateSchema>

export const SourceDefinitionUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    sourceDefinitionId: SourceDefinitionIdSchema,
    dockerImageTag: Type.String(),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  },
  {
    ref: 'SourceDefinitionUpdate',
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  },
)

export type SourceDefinitionUpdate = Static<typeof SourceDefinitionUpdateSchema>

export const SourceDefinitionReadListSchema = Type.Object(
  { sourceDefinitions: Type.Array(SourceDefinitionReadSchema) },
  { ref: 'SourceDefinitionReadList' },
)

export type SourceDefinitionReadList = Static<typeof SourceDefinitionReadListSchema>

export const EnterpriseConnectorStubSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
    }),
    definitionId: Type.Optional(
      Type.String({
        description:
          'The id of the source definition associated with the enterprise connector, if one exists',
      }),
    ),
    name: Type.String({ description: 'The name of the enterprise connector' }),
    url: Type.String({
      description:
        'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
    }),
    icon: Type.String({ description: "The url of the connector's icon" }),
    label: Type.Optional(Type.String({ description: 'The connector\'s label (ie, "enterprise")' })),
    type: Type.Optional(
      Type.String({ description: 'The connector\'s type (ie, "enterprise_source")' }),
    ),
  },
  { ref: 'EnterpriseConnectorStub' },
)

export type EnterpriseConnectorStub = Static<typeof EnterpriseConnectorStubSchema>

export const EnterpriseConnectorStubsReadListSchema = Type.Object(
  {
    enterpriseConnectorStubs: Type.Array(EnterpriseConnectorStubSchema, {
      description: 'A list of source stubs fetched from a JSON file.',
    }),
  },
  { ref: 'EnterpriseConnectorStubsReadList' },
)

export type EnterpriseConnectorStubsReadList = Static<typeof EnterpriseConnectorStubsReadListSchema>

export const ScopeIdSchema = Type.String({ ref: 'ScopeId', format: 'uuid' })

export type ScopeId = Static<typeof ScopeIdSchema>

export const ScopeTypeSchema = Type.Union(
  [Type.Literal('workspace'), Type.Literal('organization')],
  { ref: 'ScopeType' },
)

export type ScopeType = Static<typeof ScopeTypeSchema>

export const CustomSourceDefinitionCreateSchema = Type.Object(
  {
    workspaceId: Type.Optional(WorkspaceIdSchema),
    scopeId: Type.Optional(ScopeIdSchema),
    scopeType: Type.Optional(ScopeTypeSchema),
    sourceDefinition: SourceDefinitionCreateSchema,
  },
  { ref: 'CustomSourceDefinitionCreate' },
)

export type CustomSourceDefinitionCreate = Static<typeof CustomSourceDefinitionCreateSchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'SourceDefinitionIdWithWorkspaceId' },
)

export type SourceDefinitionIdWithWorkspaceId = Static<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const ActorDefinitionIdWithScopeSchema = Type.Object(
  {
    actorDefinitionId: ActorDefinitionIdSchema,
    scopeId: ScopeIdSchema,
    scopeType: ScopeTypeSchema,
  },
  { ref: 'ActorDefinitionIdWithScope' },
)

export type ActorDefinitionIdWithScope = Static<typeof ActorDefinitionIdWithScopeSchema>

export const ActorDefinitionSpecSchema = Type.Object(
  {
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'ActorDefinitionSpec' },
)

export type ActorDefinitionSpec = Static<typeof ActorDefinitionSpecSchema>

export const ActorUpdateRequestSchema = Type.Object(
  {
    actorType: ActorTypeSchema,
    actorDefinitionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The actor definition ID (null for create operations, required for updates)',
      }),
    ),
    imageName: Type.String({ description: 'The Docker image name/repository' }),
    imageTag: Type.String({ description: 'The Docker image tag' }),
  },
  { ref: 'ActorUpdateRequest' },
)

export type ActorUpdateRequest = Static<typeof ActorUpdateRequestSchema>

export const ActorDefinitionMetadataSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The name of the actor definition' })),
    icon: Type.Optional(Type.String({ description: 'URL or path to the icon' })),
    documentationUrl: Type.Optional(
      Type.String({ description: 'URL to the connector documentation' }),
    ),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'ActorDefinitionMetadata' },
)

export type ActorDefinitionMetadata = Static<typeof ActorDefinitionMetadataSchema>

export const ActorDefinitionFinishRequestSchema = Type.Object(
  {
    actorUpdateRequest: ActorUpdateRequestSchema,
    metadata: ActorDefinitionMetadataSchema,
    commandId: Type.Optional(
      Type.String({ description: 'The command ID from the spec command that was executed' }),
    ),
    workspaceId: Type.String({ format: 'uuid', description: 'The workspace ID' }),
  },
  { ref: 'ActorDefinitionFinishRequest' },
)

export type ActorDefinitionFinishRequest = Static<typeof ActorDefinitionFinishRequestSchema>

export const ResolveActorDefinitionVersionRequestBodySchema = Type.Object(
  {
    actorDefinitionId: ActorDefinitionIdSchema,
    actorType: ActorTypeSchema,
    dockerImageTag: Type.String(),
  },
  { ref: 'ResolveActorDefinitionVersionRequestBody' },
)

export type ResolveActorDefinitionVersionRequestBody = Static<
  typeof ResolveActorDefinitionVersionRequestBodySchema
>

export const GetActorDefinitionVersionDefaultRequestBodySchema = Type.Object(
  { actorDefinitionId: ActorDefinitionIdSchema },
  { ref: 'GetActorDefinitionVersionDefaultRequestBody' },
)

export type GetActorDefinitionVersionDefaultRequestBody = Static<
  typeof GetActorDefinitionVersionDefaultRequestBodySchema
>

export const ListDeclarativeManifestsRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, sourceDefinitionId: SourceDefinitionIdSchema },
  { ref: 'ListDeclarativeManifestsRequestBody' },
)

export type ListDeclarativeManifestsRequestBody = Static<
  typeof ListDeclarativeManifestsRequestBodySchema
>

export const DeclarativeManifestVersionReadSchema = Type.Object(
  { version: Type.Integer(), isActive: Type.Boolean(), description: Type.String() },
  { ref: 'DeclarativeManifestVersionRead' },
)

export type DeclarativeManifestVersionRead = Static<typeof DeclarativeManifestVersionReadSchema>

export const DeclarativeManifestsReadListSchema = Type.Object(
  { manifestVersions: Type.Array(DeclarativeManifestVersionReadSchema) },
  { ref: 'DeclarativeManifestsReadList' },
)

export type DeclarativeManifestsReadList = Static<typeof DeclarativeManifestsReadListSchema>

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
    setAsActiveManifest: Type.Boolean(),
    declarativeManifest: DeclarativeSourceManifestSchema,
    componentsFileContent: Type.Optional(Type.String()),
  },
  { ref: 'DeclarativeSourceDefinitionCreateManifestRequestBody' },
)

export type DeclarativeSourceDefinitionCreateManifestRequestBody = Static<
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema
>

export const UpdateActiveManifestRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
    version: ManifestVersionSchema,
  },
  { ref: 'UpdateActiveManifestRequestBody' },
)

export type UpdateActiveManifestRequestBody = Static<typeof UpdateActiveManifestRequestBodySchema>

export const PrivateSourceDefinitionReadSchema = Type.Object(
  { sourceDefinition: SourceDefinitionReadSchema, granted: Type.Boolean() },
  { ref: 'PrivateSourceDefinitionRead' },
)

export type PrivateSourceDefinitionRead = Static<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = Type.Object(
  { sourceDefinitions: Type.Array(PrivateSourceDefinitionReadSchema) },
  { ref: 'PrivateSourceDefinitionReadList' },
)

export type PrivateSourceDefinitionReadList = Static<typeof PrivateSourceDefinitionReadListSchema>

export const OAuthConfigurationSchema = Type.Any({
  ref: 'OAuthConfiguration',
  description:
    'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
})

export type OAuthConfiguration = Static<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = Type.Object(
  {
    oauthUserInputFromConnectorConfigSpecification: Type.Optional(OAuthConfigurationSchema),
    completeOAuthOutputSpecification: Type.Optional(OAuthConfigurationSchema),
    completeOAuthServerInputSpecification: Type.Optional(OAuthConfigurationSchema),
    completeOAuthServerOutputSpecification: Type.Optional(OAuthConfigurationSchema),
  },
  { ref: 'OAuthConfigSpecification' },
)

export type OAuthConfigSpecification = Static<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = Type.Object(
  {
    authFlowType: Type.Optional(Type.Union([Type.Literal('oauth2.0'), Type.Literal('oauth1.0')])),
    predicateKey: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
      }),
    ),
    predicateValue: Type.Optional(
      Type.String({
        description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
      }),
    ),
    oauthConfigSpecification: Type.Optional(OAuthConfigSpecificationSchema),
  },
  { ref: 'AdvancedAuth' },
)

export type AdvancedAuth = Static<typeof AdvancedAuthSchema>

export const JobConfigTypeSchema = Type.Union(
  [
    Type.Literal('check_connection_source'),
    Type.Literal('check_connection_destination'),
    Type.Literal('discover_schema'),
    Type.Literal('get_spec'),
    Type.Literal('sync'),
    Type.Literal('reset_connection'),
    Type.Literal('refresh'),
    Type.Literal('clear'),
  ],
  { ref: 'JobConfigType' },
)

export type JobConfigType = Static<typeof JobConfigTypeSchema>

export const LogFormatTypeSchema = Type.Union(
  [Type.Literal('formatted'), Type.Literal('structured')],
  { ref: 'LogFormatType' },
)

export type LogFormatType = Static<typeof LogFormatTypeSchema>

export const LogLevelSchema = Type.Union(
  [
    Type.Literal('debug'),
    Type.Literal('error'),
    Type.Literal('info'),
    Type.Literal('trace'),
    Type.Literal('warn'),
  ],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const LogSourceSchema = Type.Union(
  [
    Type.Literal('destination'),
    Type.Literal('source'),
    Type.Literal('platform'),
    Type.Literal('replication-orchestrator'),
  ],
  { ref: 'LogSource' },
)

export type LogSource = Static<typeof LogSourceSchema>

export const LogCallerSchema = Type.Object(
  {
    className: Type.Optional(Type.String()),
    methodName: Type.Optional(Type.String()),
    lineNumber: Type.Optional(Type.Integer()),
    threadName: Type.Optional(Type.String()),
  },
  { ref: 'LogCaller' },
)

export type LogCaller = Static<typeof LogCallerSchema>

export const LogEventSchema = Type.Object(
  {
    timestamp: Type.Integer(),
    message: Type.String(),
    level: LogLevelSchema,
    logSource: LogSourceSchema,
    caller: Type.Optional(LogCallerSchema),
    stackTrace: Type.Optional(Type.String()),
  },
  { ref: 'LogEvent' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const LogEventsSchema = Type.Object(
  { events: Type.Array(LogEventSchema), version: Type.Optional(Type.String()) },
  { ref: 'LogEvents' },
)

export type LogEvents = Static<typeof LogEventsSchema>

export const LogReadSchema = Type.Object(
  { logLines: Type.Array(Type.String()) },
  { ref: 'LogRead' },
)

export type LogRead = Static<typeof LogReadSchema>

export const FailureOriginSchema = Type.Union(
  [
    Type.Literal('source'),
    Type.Literal('destination'),
    Type.Literal('replication'),
    Type.Literal('persistence'),
    Type.Literal('airbyte_platform'),
    Type.Literal('normalization'),
    Type.Literal('dbt'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'FailureOrigin',
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
  },
)

export type FailureOrigin = Static<typeof FailureOriginSchema>

export const FailureTypeSchema = Type.Union(
  [
    Type.Literal('config_error'),
    Type.Literal('system_error'),
    Type.Literal('manual_cancellation'),
    Type.Literal('refresh_schema'),
    Type.Literal('heartbeat_timeout'),
    Type.Literal('destination_timeout'),
    Type.Literal('transient_error'),
  ],
  {
    ref: 'FailureType',
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  },
)

export type FailureType = Static<typeof FailureTypeSchema>

export const StreamDescriptorSchema = Type.Object(
  { name: Type.String(), namespace: Type.Optional(Type.String()) },
  { ref: 'StreamDescriptor' },
)

export type StreamDescriptor = Static<typeof StreamDescriptorSchema>

export const FailureReasonSchema = Type.Object(
  {
    failureOrigin: Type.Optional(FailureOriginSchema),
    failureType: Type.Optional(FailureTypeSchema),
    externalMessage: Type.Optional(Type.String()),
    internalMessage: Type.Optional(Type.String()),
    stacktrace: Type.Optional(Type.String()),
    retryable: Type.Optional(
      Type.Boolean({
        description:
          'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
      }),
    ),
    timestamp: Type.Integer(),
    fromTraceMessage: Type.Optional(Type.Boolean()),
    streamDescriptor: Type.Optional(StreamDescriptorSchema),
  },
  { ref: 'FailureReason' },
)

export type FailureReason = Static<typeof FailureReasonSchema>

export const SynchronousJobReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    configType: JobConfigTypeSchema,
    configId: Type.Optional(
      Type.String({ description: 'only present if a config id was provided.' }),
    ),
    createdAt: Type.Integer(),
    endedAt: Type.Integer(),
    succeeded: Type.Boolean(),
    connectorConfigurationUpdated: Type.Optional(Type.Boolean({ default: false })),
    logType: Type.Optional(LogFormatTypeSchema),
    logs: Type.Optional(Type.Union([LogEventsSchema, LogReadSchema])),
    failureReason: Type.Optional(FailureReasonSchema),
  },
  { ref: 'SynchronousJobRead' },
)

export type SynchronousJobRead = Static<typeof SynchronousJobReadSchema>

export const SourceDefinitionSpecificationReadSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    documentationUrl: Type.Optional(Type.String()),
    connectionSpecification: Type.Optional(SourceDefinitionSpecificationSchema),
    advancedAuth: Type.Optional(AdvancedAuthSchema),
    advancedAuthGlobalCredentialsAvailable: Type.Optional(Type.Boolean()),
    jobInfo: SynchronousJobReadSchema,
  },
  { ref: 'SourceDefinitionSpecificationRead' },
)

export type SourceDefinitionSpecificationRead = Static<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceIdRequestBodySchema = Type.Object(
  { sourceId: SourceIdSchema },
  { ref: 'SourceIdRequestBody' },
)

export type SourceIdRequestBody = Static<typeof SourceIdRequestBodySchema>

export const SourceIdWithSecretCoordinatesRequestBodySchema = Type.Object(
  {
    sourceId: SourceIdSchema,
    includeSecretCoordinates: Type.Optional(
      Type.Boolean({
        description:
          'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
        default: false,
      }),
    ),
  },
  { ref: 'SourceIdWithSecretCoordinatesRequestBody' },
)

export type SourceIdWithSecretCoordinatesRequestBody = Static<
  typeof SourceIdWithSecretCoordinatesRequestBodySchema
>

export const SourceCloneConfigurationSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(SourceConfigurationSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'SourceCloneConfiguration' },
)

export type SourceCloneConfiguration = Static<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = Type.Object(
  {
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: Type.Optional(SourceCloneConfigurationSchema),
  },
  {
    ref: 'SourceCloneRequestBody',
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  },
)

export type SourceCloneRequestBody = Static<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = Type.Object(
  {
    sourceId: Type.Optional(SourceIdSchema),
    sourceDefinitionId: SourceDefinitionIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'SourceCoreConfig' },
)

export type SourceCoreConfig = Static<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
    name: Type.String(),
    secretId: Type.Optional(
      Type.String({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
    createAsDraft: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'SourceCreate' },
)

export type SourceCreate = Static<typeof SourceCreateSchema>

export const WorkloadPrioritySchema = Type.Union([Type.Literal('high'), Type.Literal('default')], {
  ref: 'WorkloadPriority',
})

export type WorkloadPriority = Static<typeof WorkloadPrioritySchema>

export const SourceDiscoverSchemaRequestBodySchema = Type.Object(
  {
    sourceId: SourceIdSchema,
    connectionId: Type.Optional(Type.String({ format: 'uuid' })),
    disable_cache: Type.Optional(Type.Boolean()),
    priority: Type.Optional(WorkloadPrioritySchema),
  },
  { ref: 'SourceDiscoverSchemaRequestBody' },
)

export type SourceDiscoverSchemaRequestBody = Static<typeof SourceDiscoverSchemaRequestBodySchema>

export const DestinationDiscoverSchemaRequestBodySchema = Type.Object(
  { destinationId: DestinationIdSchema, disableCache: Type.Optional(Type.Boolean()) },
  { ref: 'DestinationDiscoverSchemaRequestBody' },
)

export type DestinationDiscoverSchemaRequestBody = Static<
  typeof DestinationDiscoverSchemaRequestBodySchema
>

export const PostprocessDiscoveredCatalogRequestBodySchema = Type.Object(
  { catalogId: Type.String({ format: 'uuid' }), connectionId: Type.String({ format: 'uuid' }) },
  { ref: 'PostprocessDiscoveredCatalogRequestBody' },
)

export type PostprocessDiscoveredCatalogRequestBody = Static<
  typeof PostprocessDiscoveredCatalogRequestBodySchema
>

export const FieldNameSchema = Type.Array(Type.String(), {
  ref: 'FieldName',
  description: 'A field name is a list of strings that form the path to the field.',
})

export type FieldName = Static<typeof FieldNameSchema>

export const FieldSchemaSchema = Type.Object(
  {},
  { ref: 'FieldSchema', description: 'JSONSchema representation of the field' },
)

export type FieldSchema = Static<typeof FieldSchemaSchema>

export const FieldAddSchema = Type.Object(
  { schema: Type.Optional(FieldSchemaSchema) },
  { ref: 'FieldAdd' },
)

export type FieldAdd = Static<typeof FieldAddSchema>

export const FieldRemoveSchema = Type.Object(
  { schema: Type.Optional(FieldSchemaSchema) },
  { ref: 'FieldRemove' },
)

export type FieldRemove = Static<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = Type.Object(
  { oldSchema: FieldSchemaSchema, newSchema: FieldSchemaSchema },
  { ref: 'FieldSchemaUpdate' },
)

export type FieldSchemaUpdate = Static<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = Type.Object(
  {
    transformType: Type.Union([
      Type.Literal('add_field'),
      Type.Literal('remove_field'),
      Type.Literal('update_field_schema'),
    ]),
    fieldName: FieldNameSchema,
    breaking: Type.Boolean(),
    addField: Type.Optional(FieldAddSchema),
    removeField: Type.Optional(FieldRemoveSchema),
    updateFieldSchema: Type.Optional(FieldSchemaUpdateSchema),
  },
  {
    ref: 'FieldTransform',
    description: 'Describes the difference in a field between two Streams.',
  },
)

export type FieldTransform = Static<typeof FieldTransformSchema>

export const StreamAttributePrimaryKeyUpdateSchema = Type.Object(
  {
    oldPrimaryKey: Type.Optional(Type.Array(FieldNameSchema)),
    newPrimaryKey: Type.Optional(Type.Array(FieldNameSchema)),
  },
  { ref: 'StreamAttributePrimaryKeyUpdate' },
)

export type StreamAttributePrimaryKeyUpdate = Static<typeof StreamAttributePrimaryKeyUpdateSchema>

export const StreamAttributeTransformSchema = Type.Object(
  {
    transformType: Type.Literal('update_primary_key'),
    breaking: Type.Boolean(),
    updatePrimaryKey: Type.Optional(StreamAttributePrimaryKeyUpdateSchema),
  },
  {
    ref: 'StreamAttributeTransform',
    description: 'Describes the difference in an attribute between two Streams.',
  },
)

export type StreamAttributeTransform = Static<typeof StreamAttributeTransformSchema>

export const StreamTransformSchema = Type.Object(
  {
    transformType: Type.Union([
      Type.Literal('add_stream'),
      Type.Literal('remove_stream'),
      Type.Literal('update_stream'),
    ]),
    streamDescriptor: StreamDescriptorSchema,
    updateStream: Type.Optional(
      Type.Object({
        fieldTransforms: Type.Array(FieldTransformSchema, {
          description: 'list of field transformations. order does not matter.',
        }),
        streamAttributeTransforms: Type.Array(StreamAttributeTransformSchema, {
          description: 'list of stream attribute transformations. order does not matter.',
        }),
      }),
    ),
  },
  { ref: 'StreamTransform' },
)

export type StreamTransform = Static<typeof StreamTransformSchema>

export const CatalogDiffSchema = Type.Object(
  {
    transforms: Type.Array(StreamTransformSchema, {
      description: 'list of stream transformations. order does not matter.',
    }),
  },
  { ref: 'CatalogDiff', description: 'Describes the difference between two Airbyte catalogs.' },
)

export type CatalogDiff = Static<typeof CatalogDiffSchema>

export const PostprocessDiscoveredCatalogResultSchema = Type.Object(
  { appliedDiff: Type.Optional(CatalogDiffSchema) },
  { ref: 'PostprocessDiscoveredCatalogResult' },
)

export type PostprocessDiscoveredCatalogResult = Static<
  typeof PostprocessDiscoveredCatalogResultSchema
>

export const PartialSourceUpdateSchema = Type.Object(
  {
    sourceId: SourceIdSchema,
    connectionConfiguration: Type.Optional(SourceConfigurationSchema),
    name: Type.Optional(Type.String()),
    secretId: Type.Optional(
      Type.String({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'PartialSourceUpdate' },
)

export type PartialSourceUpdate = Static<typeof PartialSourceUpdateSchema>

export const SourceUpdateSchema = Type.Object(
  {
    sourceId: SourceIdSchema,
    connectionConfiguration: SourceConfigurationSchema,
    name: Type.String(),
    secretId: Type.Optional(
      Type.String({
        examples: [
          'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
        ],
      }),
    ),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'SourceUpdate' },
)

export type SourceUpdate = Static<typeof SourceUpdateSchema>

export const SourceMetadataSchema = Type.Object(
  { workspaceName: Type.String() },
  { ref: 'SourceMetadata' },
)

export type SourceMetadata = Static<typeof SourceMetadataSchema>

export const SourceReadWithMetadataSchema = Type.Intersect(
  [SourceReadSchema, Type.Object({ metadata: SourceMetadataSchema })],
  { ref: 'SourceReadWithMetadata' },
)

export type SourceReadWithMetadata = Static<typeof SourceReadWithMetadataSchema>

export const ActorListSortKeySchema = Type.Union(
  [
    Type.Literal('actorName_asc'),
    Type.Literal('actorName_desc'),
    Type.Literal('actorDefinitionName_asc'),
    Type.Literal('actorDefinitionName_desc'),
    Type.Literal('lastSync_asc'),
    Type.Literal('lastSync_desc'),
  ],
  { ref: 'ActorListSortKey', description: 'Available sort keys for actor list pagination' },
)

export type ActorListSortKey = Static<typeof ActorListSortKeySchema>

export const ActorListFiltersSchema = Type.Object(
  {
    states: Type.Optional(
      Type.Array(ActorStatusSchema, {
        description: 'Filter connections by their active/inactive state',
      }),
    ),
    searchTerm: Type.Optional(
      Type.String({
        description:
          'Search term to filter connections by name, source name, destination name, etc.',
      }),
    ),
  },
  { ref: 'ActorListFilters' },
)

export type ActorListFilters = Static<typeof ActorListFiltersSchema>

export const ActorListCursorPaginatedRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    cursor: Type.Optional(ConnectionIdSchema),
    sortKey: Type.Optional(ActorListSortKeySchema),
    filters: Type.Optional(ActorListFiltersSchema),
    pageSize: Type.Optional(
      Type.Integer({ description: 'Number of actors to return in the list' }),
    ),
  },
  { ref: 'ActorListCursorPaginatedRequestBody' },
)

export type ActorListCursorPaginatedRequestBody = Static<
  typeof ActorListCursorPaginatedRequestBodySchema
>

export const SourceSnippetReadSchema = Type.Object(
  {
    sourceId: SourceIdSchema,
    name: Type.String(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    sourceName: Type.String(),
    icon: Type.Optional(Type.String()),
  },
  { ref: 'SourceSnippetRead' },
)

export type SourceSnippetRead = Static<typeof SourceSnippetReadSchema>

export const SourceReadListSchema = Type.Object(
  {
    sources: Type.Array(SourceReadSchema),
    page_size: Type.Optional(Type.Integer()),
    num_connections: Type.Optional(Type.Integer()),
  },
  { ref: 'SourceReadList' },
)

export type SourceReadList = Static<typeof SourceReadListSchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = Type.Object(
  {
    catalog: AirbyteCatalogSchema,
    sourceId: Type.Optional(SourceIdSchema),
    connectorVersion: Type.Optional(Type.String()),
    configurationHash: Type.Optional(Type.String()),
  },
  {
    ref: 'SourceDiscoverSchemaWriteRequestBody',
    description: 'to write this requested object to database.',
  },
)

export type SourceDiscoverSchemaWriteRequestBody = Static<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const DestinationOperationSchema = Type.Object(
  {
    objectName: Type.String(),
    syncMode: DestinationSyncModeSchema,
    schema: StreamJsonSchemaSchema,
    matchingKeys: Type.Optional(Type.Array(FieldNameSchema)),
  },
  { ref: 'DestinationOperation' },
)

export type DestinationOperation = Static<typeof DestinationOperationSchema>

export const DestinationCatalogSchema = Type.Object(
  { operations: Type.Array(DestinationOperationSchema) },
  { ref: 'DestinationCatalog' },
)

export type DestinationCatalog = Static<typeof DestinationCatalogSchema>

export const DestinationDiscoverSchemaWriteRequestBodySchema = Type.Object(
  {
    catalog: DestinationCatalogSchema,
    destinationId: Type.Optional(DestinationIdSchema),
    connectorVersion: Type.Optional(Type.String()),
    configurationHash: Type.Optional(Type.String()),
  },
  {
    ref: 'DestinationDiscoverSchemaWriteRequestBody',
    description: 'write this requested object to the database',
  },
)

export type DestinationDiscoverSchemaWriteRequestBody = Static<
  typeof DestinationDiscoverSchemaWriteRequestBodySchema
>

export const SourceDiscoverSchemaReadSchema = Type.Object(
  {
    catalog: Type.Optional(AirbyteCatalogSchema),
    jobInfo: Type.Optional(SynchronousJobReadSchema),
    catalogId: Type.Optional(Type.String({ format: 'uuid' })),
    catalogDiff: Type.Optional(CatalogDiffSchema),
    breakingChange: Type.Optional(Type.Boolean()),
    connectionStatus: Type.Optional(ConnectionStatusSchema),
  },
  {
    ref: 'SourceDiscoverSchemaRead',
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  },
)

export type SourceDiscoverSchemaRead = Static<typeof SourceDiscoverSchemaReadSchema>

export const DestinationDiscoverReadSchema = Type.Object(
  { catalog: DestinationCatalogSchema, catalogId: Type.String({ format: 'uuid' }) },
  { ref: 'DestinationDiscoverRead' },
)

export type DestinationDiscoverRead = Static<typeof DestinationDiscoverReadSchema>

export const SourceAutoPropagateChangeSchema = Type.Object(
  {
    catalog: AirbyteCatalogSchema,
    catalogId: Type.String({ format: 'uuid' }),
    sourceId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'SourceAutoPropagateChange',
    description:
      'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  },
)

export type SourceAutoPropagateChange = Static<typeof SourceAutoPropagateChangeSchema>

export const SourceSearchSchema = Type.Object(
  {
    sourceDefinitionId: Type.Optional(SourceDefinitionIdSchema),
    sourceId: Type.Optional(SourceIdSchema),
    workspaceId: Type.Optional(WorkspaceIdSchema),
    connectionConfiguration: Type.Optional(SourceConfigurationSchema),
    name: Type.Optional(Type.String()),
    sourceName: Type.Optional(Type.String()),
  },
  { ref: 'SourceSearch' },
)

export type SourceSearch = Static<typeof SourceSearchSchema>

export const DestinationDefinitionIdRequestBodySchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema },
  { ref: 'DestinationDefinitionIdRequestBody' },
)

export type DestinationDefinitionIdRequestBody = Static<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionSpecificationSchema = Type.Object(
  {},
  {
    ref: 'DestinationDefinitionSpecification',
    description:
      'The specification for what values are required to configure the destinationDefinition.',
    examples: [{ user: { type: 'string' } }],
  },
)

export type DestinationDefinitionSpecification = Static<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionCreateSchema = Type.Object(
  {
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.String({ format: 'uri' }),
    icon: Type.Optional(Type.String()),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    connectorSpecification: Type.Optional(DestinationDefinitionSpecificationSchema),
  },
  { ref: 'DestinationDefinitionCreate' },
)

export type DestinationDefinitionCreate = Static<typeof DestinationDefinitionCreateSchema>

export const DestinationDefinitionUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    dockerImageTag: Type.String(),
    resourceRequirements: Type.Optional(ScopedResourceRequirementsSchema),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationDefinitionUpdate' },
)

export type DestinationDefinitionUpdate = Static<typeof DestinationDefinitionUpdateSchema>

export const DestinationDefinitionReadListSchema = Type.Object(
  { destinationDefinitions: Type.Array(DestinationDefinitionReadSchema) },
  { ref: 'DestinationDefinitionReadList' },
)

export type DestinationDefinitionReadList = Static<typeof DestinationDefinitionReadListSchema>

export const CustomDestinationDefinitionCreateSchema = Type.Object(
  {
    workspaceId: Type.Optional(WorkspaceIdSchema),
    destinationDefinition: DestinationDefinitionCreateSchema,
    scopeId: Type.Optional(ScopeIdSchema),
    scopeType: Type.Optional(ScopeTypeSchema),
  },
  { ref: 'CustomDestinationDefinitionCreate' },
)

export type CustomDestinationDefinitionCreate = Static<
  typeof CustomDestinationDefinitionCreateSchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'DestinationDefinitionIdWithWorkspaceId' },
)

export type DestinationDefinitionIdWithWorkspaceId = Static<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const PrivateDestinationDefinitionReadSchema = Type.Object(
  { destinationDefinition: DestinationDefinitionReadSchema, granted: Type.Boolean() },
  { ref: 'PrivateDestinationDefinitionRead' },
)

export type PrivateDestinationDefinitionRead = Static<typeof PrivateDestinationDefinitionReadSchema>

export const PrivateDestinationDefinitionReadListSchema = Type.Object(
  { destinationDefinitions: Type.Array(PrivateDestinationDefinitionReadSchema) },
  { ref: 'PrivateDestinationDefinitionReadList' },
)

export type PrivateDestinationDefinitionReadList = Static<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationReadSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    documentationUrl: Type.Optional(Type.String()),
    connectionSpecification: Type.Optional(DestinationDefinitionSpecificationSchema),
    advancedAuth: Type.Optional(AdvancedAuthSchema),
    advancedAuthGlobalCredentialsAvailable: Type.Optional(Type.Boolean()),
    jobInfo: SynchronousJobReadSchema,
    supportedDestinationSyncModes: Type.Optional(Type.Array(DestinationSyncModeSchema)),
  },
  { ref: 'DestinationDefinitionSpecificationRead' },
)

export type DestinationDefinitionSpecificationRead = Static<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationIdRequestBodySchema = Type.Object(
  { destinationId: DestinationIdSchema },
  { ref: 'DestinationIdRequestBody' },
)

export type DestinationIdRequestBody = Static<typeof DestinationIdRequestBodySchema>

export const DestinationCoreConfigSchema = Type.Object(
  {
    destinationId: Type.Optional(DestinationIdSchema),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'DestinationCoreConfig' },
)

export type DestinationCoreConfig = Static<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    name: Type.String(),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
    createAsDraft: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'DestinationCreate' },
)

export type DestinationCreate = Static<typeof DestinationCreateSchema>

export const DestinationUpdateSchema = Type.Object(
  {
    destinationId: DestinationIdSchema,
    connectionConfiguration: DestinationConfigurationSchema,
    name: Type.String(),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'DestinationUpdate' },
)

export type DestinationUpdate = Static<typeof DestinationUpdateSchema>

export const PartialDestinationUpdateSchema = Type.Object(
  {
    destinationId: Type.Optional(DestinationIdSchema),
    connectionConfiguration: Type.Optional(DestinationConfigurationSchema),
    name: Type.Optional(Type.String()),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'PartialDestinationUpdate' },
)

export type PartialDestinationUpdate = Static<typeof PartialDestinationUpdateSchema>

export const DestinationCloneConfigurationSchema = Type.Object(
  {
    connectionConfiguration: Type.Optional(DestinationConfigurationSchema),
    name: Type.Optional(Type.String()),
  },
  { ref: 'DestinationCloneConfiguration' },
)

export type DestinationCloneConfiguration = Static<typeof DestinationCloneConfigurationSchema>

export const DestinationCloneRequestBodySchema = Type.Object(
  {
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: Type.Optional(DestinationCloneConfigurationSchema),
  },
  {
    ref: 'DestinationCloneRequestBody',
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  },
)

export type DestinationCloneRequestBody = Static<typeof DestinationCloneRequestBodySchema>

export const DestinationSnippetReadSchema = Type.Object(
  {
    destinationId: DestinationIdSchema,
    name: Type.String(),
    destinationDefinitionId: DestinationDefinitionIdSchema,
    destinationName: Type.String(),
    icon: Type.Optional(Type.String()),
  },
  { ref: 'DestinationSnippetRead' },
)

export type DestinationSnippetRead = Static<typeof DestinationSnippetReadSchema>

export const DestinationReadListSchema = Type.Object(
  {
    destinations: Type.Array(DestinationReadSchema),
    page_size: Type.Optional(Type.Integer()),
    num_connections: Type.Optional(Type.Integer()),
  },
  { ref: 'DestinationReadList' },
)

export type DestinationReadList = Static<typeof DestinationReadListSchema>

export const DestinationSearchSchema = Type.Object(
  {
    destinationDefinitionId: Type.Optional(DestinationDefinitionIdSchema),
    destinationId: Type.Optional(DestinationIdSchema),
    workspaceId: Type.Optional(WorkspaceIdSchema),
    connectionConfiguration: Type.Optional(DestinationConfigurationSchema),
    name: Type.Optional(Type.String()),
    destinationName: Type.Optional(Type.String()),
  },
  { ref: 'DestinationSearch' },
)

export type DestinationSearch = Static<typeof DestinationSearchSchema>

export const ActorDefinitionVersionIdSchema = Type.String({
  ref: 'ActorDefinitionVersionId',
  format: 'uuid',
})

export type ActorDefinitionVersionId = Static<typeof ActorDefinitionVersionIdSchema>

export const ConnectorIPCOptionsSchema = Type.Object(
  {},
  { ref: 'ConnectorIPCOptions', description: 'Connector IPC Options.' },
)

export type ConnectorIPCOptions = Static<typeof ConnectorIPCOptionsSchema>

export const ActorDefinitionVersionReadSchema = Type.Object(
  {
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    supportsRefreshes: Type.Boolean(),
    isVersionOverrideApplied: Type.Boolean(),
    supportLevel: Type.Optional(SupportLevelSchema),
    supportState: SupportStateSchema,
    breakingChanges: Type.Optional(ActorDefinitionVersionBreakingChangesSchema),
    lastPublished: Type.Optional(ISO8601DateTimeSchema),
    cdkVersion: Type.Optional(
      Type.String({
        description:
          'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
      }),
    ),
    supportsFileTransfer: Type.Boolean(),
    supportsDataActivation: Type.Boolean(),
    connectorIPCOptions: Type.Optional(ConnectorIPCOptionsSchema),
  },
  { ref: 'ActorDefinitionVersionRead' },
)

export type ActorDefinitionVersionRead = Static<typeof ActorDefinitionVersionReadSchema>

export const ResolveActorDefinitionVersionResponseSchema = Type.Object(
  {
    versionId: ActorDefinitionVersionIdSchema,
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    supportRefreshes: Type.Boolean(),
    supportFileTransfer: Type.Boolean(),
    supportDataActivation: Type.Boolean(),
    connectorIPCOptions: Type.Optional(ConnectorIPCOptionsSchema),
  },
  { ref: 'ResolveActorDefinitionVersionResponse' },
)

export type ResolveActorDefinitionVersionResponse = Static<
  typeof ResolveActorDefinitionVersionResponseSchema
>

export const ConnectionIdRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema },
  { ref: 'ConnectionIdRequestBody' },
)

export type ConnectionIdRequestBody = Static<typeof ConnectionIdRequestBodySchema>

export const JobIdSchema = Type.Integer({ ref: 'JobId' })

export type JobId = Static<typeof JobIdSchema>

export const ConnectionAndJobIdRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, jobId: JobIdSchema },
  { ref: 'ConnectionAndJobIdRequestBody' },
)

export type ConnectionAndJobIdRequestBody = Static<typeof ConnectionAndJobIdRequestBodySchema>

export const ConnectionUptimeHistoryRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, numberOfJobs: Type.Optional(Type.Integer()) },
  { ref: 'ConnectionUptimeHistoryRequestBody' },
)

export type ConnectionUptimeHistoryRequestBody = Static<
  typeof ConnectionUptimeHistoryRequestBodySchema
>

export const ConnectionDataHistoryRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, numberOfJobs: Type.Integer() },
  { ref: 'ConnectionDataHistoryRequestBody' },
)

export type ConnectionDataHistoryRequestBody = Static<typeof ConnectionDataHistoryRequestBodySchema>

export const ConnectionStreamHistoryRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, timezone: Type.String() },
  { ref: 'ConnectionStreamHistoryRequestBody' },
)

export type ConnectionStreamHistoryRequestBody = Static<
  typeof ConnectionStreamHistoryRequestBodySchema
>

export const ConnectionLastJobPerStreamRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema },
  { ref: 'ConnectionLastJobPerStreamRequestBody' },
)

export type ConnectionLastJobPerStreamRequestBody = Static<
  typeof ConnectionLastJobPerStreamRequestBodySchema
>

export const ConnectionStreamSchema = Type.Object(
  { streamName: Type.String(), streamNamespace: Type.Optional(Type.String()) },
  { ref: 'ConnectionStream' },
)

export type ConnectionStream = Static<typeof ConnectionStreamSchema>

export const ConnectionStreamRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, streams: Type.Array(ConnectionStreamSchema) },
  { ref: 'ConnectionStreamRequestBody' },
)

export type ConnectionStreamRequestBody = Static<typeof ConnectionStreamRequestBodySchema>

export const RefreshModeSchema = Type.Union([Type.Literal('Truncate'), Type.Literal('Merge')], {
  ref: 'RefreshMode',
})

export type RefreshMode = Static<typeof RefreshModeSchema>

export const ConnectionStreamRefreshRequestBodySchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    refreshMode: RefreshModeSchema,
    streams: Type.Optional(Type.Array(ConnectionStreamSchema)),
  },
  { ref: 'ConnectionStreamRefreshRequestBody' },
)

export type ConnectionStreamRefreshRequestBody = Static<
  typeof ConnectionStreamRefreshRequestBodySchema
>

export const DbMigrationRequestBodySchema = Type.Object(
  { database: Type.String() },
  { ref: 'DbMigrationRequestBody' },
)

export type DbMigrationRequestBody = Static<typeof DbMigrationRequestBodySchema>

export const WebBackendConnectionRequestBodySchema = Type.Object(
  { withRefreshedCatalog: Type.Optional(Type.Boolean()), connectionId: ConnectionIdSchema },
  { ref: 'WebBackendConnectionRequestBody' },
)

export type WebBackendConnectionRequestBody = Static<typeof WebBackendConnectionRequestBodySchema>

export const ConnectionCreateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    notifySchemaChangesByEmail: Type.Optional(Type.Boolean()),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    tags: Type.Optional(Type.Array(TagSchema)),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        default: false,
      }),
    ),
    enableIndexing: Type.Optional(
      Type.Boolean({
        description:
          'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
        default: false,
      }),
    ),
  },
  { ref: 'ConnectionCreate' },
)

export type ConnectionCreate = Static<typeof ConnectionCreateSchema>

export const OperatorTypeSchema = Type.Union(
  [Type.Literal('normalization'), Type.Literal('dbt'), Type.Literal('webhook')],
  { ref: 'OperatorType' },
)

export type OperatorType = Static<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = Type.Object(
  {
    webhookConfigId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The id of the webhook configs to use from the workspace.',
      }),
    ),
    webhookType: Type.Optional(Type.Literal('dbtCloud')),
    dbtCloud: Type.Optional(
      Type.Object({
        accountId: Type.Integer({ description: 'The account id associated with the job' }),
        jobId: Type.Integer({ description: 'The job id associated with the job' }),
      }),
    ),
    executionUrl: Type.Optional(
      Type.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
    ),
    executionBody: Type.Optional(
      Type.String({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true }),
    ),
  },
  { ref: 'OperatorWebhook' },
)

export type OperatorWebhook = Static<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = Type.Object(
  { operatorType: OperatorTypeSchema, webhook: Type.Optional(OperatorWebhookSchema) },
  { ref: 'OperatorConfiguration' },
)

export type OperatorConfiguration = Static<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    name: Type.String(),
    operatorConfiguration: OperatorConfigurationSchema,
  },
  { ref: 'OperationCreate' },
)

export type OperationCreate = Static<typeof OperationCreateSchema>

export const WebBackendConnectionCreateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    operations: Type.Optional(Type.Array(OperationCreateSchema)),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    tags: Type.Optional(Type.Array(TagSchema)),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
        default: false,
      }),
    ),
  },
  { ref: 'WebBackendConnectionCreate' },
)

export type WebBackendConnectionCreate = Static<typeof WebBackendConnectionCreateSchema>

export const ConnectionStateTypeSchema = Type.Union(
  [Type.Literal('global'), Type.Literal('stream'), Type.Literal('legacy'), Type.Literal('not_set')],
  { ref: 'ConnectionStateType' },
)

export type ConnectionStateType = Static<typeof ConnectionStateTypeSchema>

export const StateBlobSchema = Type.Object({}, { ref: 'StateBlob' })

export type StateBlob = Static<typeof StateBlobSchema>

export const StreamStateSchema = Type.Object(
  { streamDescriptor: StreamDescriptorSchema, streamState: Type.Optional(StateBlobSchema) },
  { ref: 'StreamState' },
)

export type StreamState = Static<typeof StreamStateSchema>

export const GlobalStateSchema = Type.Object(
  { shared_state: Type.Optional(StateBlobSchema), streamStates: Type.Array(StreamStateSchema) },
  { ref: 'GlobalState' },
)

export type GlobalState = Static<typeof GlobalStateSchema>

export const ConnectionStateSchema = Type.Object(
  {
    stateType: ConnectionStateTypeSchema,
    connectionId: ConnectionIdSchema,
    state: Type.Optional(StateBlobSchema),
    streamState: Type.Optional(Type.Array(StreamStateSchema)),
    globalState: Type.Optional(GlobalStateSchema),
  },
  {
    ref: 'ConnectionState',
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  },
)

export type ConnectionState = Static<typeof ConnectionStateSchema>

export const ConnectionStateCreateOrUpdateSchema = Type.Object(
  { connectionId: ConnectionIdSchema, connectionState: ConnectionStateSchema },
  { ref: 'ConnectionStateCreateOrUpdate' },
)

export type ConnectionStateCreateOrUpdate = Static<typeof ConnectionStateCreateOrUpdateSchema>

export const ConnectionUpdateSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name that will be set to this connection' })),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    operationIds: Type.Optional(Type.Union([Type.Array(OperationIdSchema), Type.Null()])),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: Type.Optional(ConnectionStatusSchema),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    notifySchemaChangesByEmail: Type.Optional(Type.Boolean()),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    breakingChange: Type.Optional(Type.Boolean()),
    tags: Type.Optional(Type.Union([Type.Array(TagSchema), Type.Null()])),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      }),
    ),
    enableIndexing: Type.Optional(
      Type.Boolean({
        description:
          "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
      }),
    ),
  },
  {
    ref: 'ConnectionUpdate',
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export type ConnectionUpdate = Static<typeof ConnectionUpdateSchema>

export const ConnectionUpdateWithReasonSchema = Type.Object(
  {
    connectionUpdate: ConnectionUpdateSchema,
    updateReason: Type.Optional(Type.String()),
    autoUpdate: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ConnectionUpdateWithReason' },
)

export type ConnectionUpdateWithReason = Static<typeof ConnectionUpdateWithReasonSchema>

export const WebBackendOperationCreateOrUpdateSchema = Type.Object(
  {
    operationId: Type.Optional(OperationIdSchema),
    workspaceId: WorkspaceIdSchema,
    name: Type.String(),
    operatorConfiguration: OperatorConfigurationSchema,
  },
  { ref: 'WebBackendOperationCreateOrUpdate' },
)

export type WebBackendOperationCreateOrUpdate = Static<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name that will be set to the connection' })),
    connectionId: ConnectionIdSchema,
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    syncCatalog: Type.Optional(AirbyteCatalogSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: Type.Optional(ConnectionStatusSchema),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    skipReset: Type.Optional(Type.Boolean()),
    operations: Type.Optional(
      Type.Union([Type.Array(WebBackendOperationCreateOrUpdateSchema), Type.Null()]),
    ),
    sourceCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    notifySchemaChanges: Type.Optional(Type.Boolean()),
    notifySchemaChangesByEmail: Type.Optional(Type.Boolean()),
    nonBreakingChangesPreference: Type.Optional(NonBreakingChangesPreferenceSchema),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    tags: Type.Optional(Type.Union([Type.Array(TagSchema), Type.Null()])),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      }),
    ),
  },
  {
    ref: 'WebBackendConnectionUpdate',
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  },
)

export type WebBackendConnectionUpdate = Static<typeof WebBackendConnectionUpdateSchema>

export const ConnectionStatusesRequestBodySchema = Type.Object(
  { connectionIds: Type.Array(ConnectionIdSchema) },
  { ref: 'ConnectionStatusesRequestBody' },
)

export type ConnectionStatusesRequestBody = Static<typeof ConnectionStatusesRequestBodySchema>

export const ConnectionSyncStatusSchema = Type.Union(
  [
    Type.Literal('running'),
    Type.Literal('queued'),
    Type.Literal('failed'),
    Type.Literal('paused'),
    Type.Literal('pending'),
    Type.Literal('incomplete'),
    Type.Literal('synced'),
  ],
  {
    ref: 'ConnectionSyncStatus',
    description:
      "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  },
)

export type ConnectionSyncStatus = Static<typeof ConnectionSyncStatusSchema>

export const JobStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('incomplete'),
    Type.Literal('failed'),
    Type.Literal('succeeded'),
    Type.Literal('cancelled'),
  ],
  { ref: 'JobStatus' },
)

export type JobStatus = Static<typeof JobStatusSchema>

export const ResetConfigSchema = Type.Object(
  { streamsToReset: Type.Optional(Type.Array(StreamDescriptorSchema)) },
  {
    ref: 'ResetConfig',
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  },
)

export type ResetConfig = Static<typeof ResetConfigSchema>

export const JobRefreshConfigSchema = Type.Object(
  { streamsToRefresh: Type.Optional(Type.Array(StreamDescriptorSchema)) },
  {
    ref: 'JobRefreshConfig',
    description:
      'contains information about how a refresh was configured. only populated if the job was a refresh.',
  },
)

export type JobRefreshConfig = Static<typeof JobRefreshConfigSchema>

export const JobAggregatedStatsSchema = Type.Object(
  {
    recordsEmitted: Type.Integer(),
    bytesEmitted: Type.Integer(),
    recordsCommitted: Type.Integer(),
    bytesCommitted: Type.Integer(),
    recordsRejected: Type.Integer(),
  },
  { ref: 'JobAggregatedStats' },
)

export type JobAggregatedStats = Static<typeof JobAggregatedStatsSchema>

export const StreamStatsSchema = Type.Object(
  {
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    recordsEmitted: Type.Integer(),
    bytesEmitted: Type.Integer(),
    recordsCommitted: Type.Integer(),
    bytesCommitted: Type.Integer(),
    recordsRejected: Type.Integer(),
    wasBackfilled: Type.Optional(Type.Boolean()),
    wasResumed: Type.Optional(Type.Boolean()),
  },
  { ref: 'StreamStats' },
)

export type StreamStats = Static<typeof StreamStatsSchema>

export const StreamAggregatedStatsSchema = Type.Array(StreamStatsSchema, {
  ref: 'StreamAggregatedStats',
})

export type StreamAggregatedStats = Static<typeof StreamAggregatedStatsSchema>

export const JobReadSchema = Type.Object(
  {
    id: JobIdSchema,
    configType: JobConfigTypeSchema,
    configId: Type.String(),
    enabledStreams: Type.Optional(Type.Array(StreamDescriptorSchema)),
    createdAt: Type.Integer(),
    updatedAt: Type.Integer(),
    startedAt: Type.Optional(Type.Integer()),
    status: JobStatusSchema,
    resetConfig: Type.Optional(ResetConfigSchema),
    refreshConfig: Type.Optional(JobRefreshConfigSchema),
    aggregatedStats: Type.Optional(JobAggregatedStatsSchema),
    streamAggregatedStats: Type.Optional(StreamAggregatedStatsSchema),
  },
  { ref: 'JobRead' },
)

export type JobRead = Static<typeof JobReadSchema>

export const AttemptNumberSchema = Type.Integer({ ref: 'AttemptNumber' })

export type AttemptNumber = Static<typeof AttemptNumberSchema>

export const ConnectionStatusReadSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    connectionSyncStatus: ConnectionSyncStatusSchema,
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    lastSuccessfulSync: Type.Optional(Type.Integer()),
    activeJob: Type.Optional(JobReadSchema),
    lastSyncJobId: Type.Optional(JobIdSchema),
    lastSyncAttemptNumber: Type.Optional(AttemptNumberSchema),
    lastSyncJobCreatedAt: Type.Optional(Type.Integer()),
    failureReason: Type.Optional(FailureReasonSchema),
  },
  { ref: 'ConnectionStatusRead' },
)

export type ConnectionStatusRead = Static<typeof ConnectionStatusReadSchema>

export const ConnectionStatusesReadSchema = Type.Array(ConnectionStatusReadSchema, {
  ref: 'ConnectionStatusesRead',
})

export type ConnectionStatusesRead = Static<typeof ConnectionStatusesReadSchema>

export const StreamSyncProgressReadItemSchema = Type.Object(
  {
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    recordsEmitted: Type.Optional(Type.Integer()),
    bytesEmitted: Type.Optional(Type.Integer()),
    recordsCommitted: Type.Optional(Type.Integer()),
    bytesCommitted: Type.Optional(Type.Integer()),
    recordsRejected: Type.Optional(Type.Integer()),
    configType: JobConfigTypeSchema,
  },
  { ref: 'StreamSyncProgressReadItem' },
)

export type StreamSyncProgressReadItem = Static<typeof StreamSyncProgressReadItemSchema>

export const ConnectionSyncProgressReadSchema = Type.Object(
  {
    connectionId: Type.String({ format: 'uuid' }),
    jobId: Type.Optional(Type.Integer()),
    streams: Type.Array(StreamSyncProgressReadItemSchema),
    recordsEmitted: Type.Optional(Type.Integer()),
    recordsCommitted: Type.Optional(Type.Integer()),
    recordsRejected: Type.Optional(Type.Integer()),
    bytesEmitted: Type.Optional(Type.Integer()),
    bytesCommitted: Type.Optional(Type.Integer()),
    syncStartedAt: Type.Optional(Type.Integer()),
    configType: Type.Optional(JobConfigTypeSchema),
  },
  { ref: 'ConnectionSyncProgressRead' },
)

export type ConnectionSyncProgressRead = Static<typeof ConnectionSyncProgressReadSchema>

export const ConnectionContextReadSchema = Type.Object(
  {
    connectionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the relevant connection.' }),
    ),
    sourceId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the relevant source.' }),
    ),
    destinationId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the relevant destination.' }),
    ),
    sourceDefinitionId: Type.Optional(
      Type.String({ format: 'uuid', description: 'The ID of the relevant source definition.' }),
    ),
    destinationDefinitionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the relevant destination definition.',
      }),
    ),
    workspaceId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the workspace related to this workflow',
      }),
    ),
    organizationId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of the organization related to this workflow',
      }),
    ),
  },
  {
    ref: 'ConnectionContextRead',
    description: 'Ids of related contextual domain models for a connection given connection.',
  },
)

export type ConnectionContextRead = Static<typeof ConnectionContextReadSchema>

export const ConnectionSyncResultReadSchema = Type.Object(
  {
    status: JobStatusSchema,
    streamName: Type.String(),
    streamNamespace: Type.Optional(
      Type.String({ description: 'Absent for streams without a namespace.' }),
    ),
  },
  { ref: 'ConnectionSyncResultRead' },
)

export type ConnectionSyncResultRead = Static<typeof ConnectionSyncResultReadSchema>

export const JobSyncResultReadSchema = Type.Object(
  {
    jobId: JobIdSchema,
    jobCreatedAt: Type.Integer(),
    jobUpdatedAt: Type.Integer(),
    streamStatuses: Type.Array(ConnectionSyncResultReadSchema),
    configType: JobConfigTypeSchema,
    recordsEmitted: Type.Integer(),
    recordsCommitted: Type.Integer(),
    bytesEmitted: Type.Integer(),
    bytesCommitted: Type.Integer(),
    recordsRejected: Type.Integer(),
  },
  { ref: 'JobSyncResultRead' },
)

export type JobSyncResultRead = Static<typeof JobSyncResultReadSchema>

export const ConnectionUptimeHistoryReadSchema = Type.Array(JobSyncResultReadSchema, {
  ref: 'ConnectionUptimeHistoryRead',
})

export type ConnectionUptimeHistoryRead = Static<typeof ConnectionUptimeHistoryReadSchema>

export const ConnectionDataHistoryReadItemSchema = Type.Object(
  {
    timestamp: Type.Integer(),
    recordsCommitted: Type.Integer(),
    recordsEmitted: Type.Optional(Type.Integer()),
    jobId: Type.Optional(Type.Integer()),
  },
  { ref: 'ConnectionDataHistoryReadItem' },
)

export type ConnectionDataHistoryReadItem = Static<typeof ConnectionDataHistoryReadItemSchema>

export const ConnectionDataHistoryReadSchema = Type.Array(ConnectionDataHistoryReadItemSchema, {
  ref: 'ConnectionDataHistoryRead',
})

export type ConnectionDataHistoryRead = Static<typeof ConnectionDataHistoryReadSchema>

export const ConnectionStreamHistoryReadItemSchema = Type.Object(
  {
    timestamp: Type.Integer(),
    streamName: Type.String(),
    streamNamespace: Type.String(),
    recordsCommitted: Type.Integer(),
  },
  { ref: 'ConnectionStreamHistoryReadItem' },
)

export type ConnectionStreamHistoryReadItem = Static<typeof ConnectionStreamHistoryReadItemSchema>

export const ConnectionStreamHistoryReadSchema = Type.Array(ConnectionStreamHistoryReadItemSchema, {
  ref: 'ConnectionStreamHistoryRead',
})

export type ConnectionStreamHistoryRead = Static<typeof ConnectionStreamHistoryReadSchema>

export const ConnectionEventIdSchema = Type.String({ ref: 'ConnectionEventId', format: 'uuid' })

export type ConnectionEventId = Static<typeof ConnectionEventIdSchema>

export const ConnectionEventIdRequestBodySchema = Type.Object(
  { connectionEventId: ConnectionEventIdSchema, connectionId: ConnectionIdSchema },
  { ref: 'ConnectionEventIdRequestBody' },
)

export type ConnectionEventIdRequestBody = Static<typeof ConnectionEventIdRequestBodySchema>

export const ConnectionEventTypeSchema = Type.Union(
  [
    Type.Literal('SYNC_STARTED'),
    Type.Literal('SYNC_SUCCEEDED'),
    Type.Literal('SYNC_INCOMPLETE'),
    Type.Literal('SYNC_FAILED'),
    Type.Literal('SYNC_CANCELLED'),
    Type.Literal('REFRESH_STARTED'),
    Type.Literal('REFRESH_SUCCEEDED'),
    Type.Literal('REFRESH_INCOMPLETE'),
    Type.Literal('REFRESH_FAILED'),
    Type.Literal('REFRESH_CANCELLED'),
    Type.Literal('CLEAR_STARTED'),
    Type.Literal('CLEAR_SUCCEEDED'),
    Type.Literal('CLEAR_INCOMPLETE'),
    Type.Literal('CLEAR_FAILED'),
    Type.Literal('CLEAR_CANCELLED'),
    Type.Literal('CONNECTION_SETTINGS_UPDATE'),
    Type.Literal('CONNECTION_ENABLED'),
    Type.Literal('CONNECTION_DISABLED'),
    Type.Literal('SCHEMA_UPDATE'),
    Type.Literal('SCHEMA_CONFIG_UPDATE'),
    Type.Literal('CONNECTOR_UPDATE'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'ConnectionEventType' },
)

export type ConnectionEventType = Static<typeof ConnectionEventTypeSchema>

export const UserReadInConnectionEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    email: Type.Optional(Type.String({ format: 'email' })),
    name: Type.Optional(Type.String()),
    isDeleted: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'UserReadInConnectionEvent' },
)

export type UserReadInConnectionEvent = Static<typeof UserReadInConnectionEventSchema>

export const ConnectionEventSchema = Type.Object(
  {
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: Type.Object({}, { description: 'JSON object without event details' }),
    createdAt: Type.Optional(Type.Integer()),
    user: Type.Optional(UserReadInConnectionEventSchema),
    created_at: Type.Unknown(),
  },
  { ref: 'ConnectionEvent' },
)

export type ConnectionEvent = Static<typeof ConnectionEventSchema>

export const ConnectionEventMinimalSchema = Type.Object(
  {
    eventId: ConnectionEventIdSchema,
    connectionName: Type.String(),
    connectionId: ConnectionIdSchema,
    createdAt: ISO8601DateTimeSchema,
    eventType: ConnectionEventTypeSchema,
  },
  { ref: 'ConnectionEventMinimal' },
)

export type ConnectionEventMinimal = Static<typeof ConnectionEventMinimalSchema>

export const ConnectionEventWithDetailsSchema = Type.Object(
  {
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: Type.Object({}, { description: 'JSON object without event details' }),
    details: Type.Optional(
      Type.Object({}, { description: 'JSON object with event details. Not populated yet.' }),
    ),
    createdAt: Type.Optional(Type.Integer()),
    user: Type.Optional(UserReadInConnectionEventSchema),
    created_at: Type.Unknown(),
  },
  { ref: 'ConnectionEventWithDetails' },
)

export type ConnectionEventWithDetails = Static<typeof ConnectionEventWithDetailsSchema>

export const ConnectionEventListSchema = Type.Object(
  { events: Type.Array(ConnectionEventSchema) },
  { ref: 'ConnectionEventList' },
)

export type ConnectionEventList = Static<typeof ConnectionEventListSchema>

export const ConnectionEventListMinimalSchema = Type.Object(
  { events: Type.Array(ConnectionEventMinimalSchema) },
  { ref: 'ConnectionEventListMinimal' },
)

export type ConnectionEventListMinimal = Static<typeof ConnectionEventListMinimalSchema>

export const ConnectionEventsRequestBodySchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    eventTypes: Type.Optional(
      Type.Array(ConnectionEventTypeSchema, {
        description: 'filter events by event types (optional)',
      }),
    ),
    pagination: Type.Optional(PaginationSchema),
    createdAtStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The start datetime of a time range to filter by',
      }),
    ),
    createdAtEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The end datetime of a time range to filter by',
      }),
    ),
  },
  { ref: 'ConnectionEventsRequestBody' },
)

export type ConnectionEventsRequestBody = Static<typeof ConnectionEventsRequestBodySchema>

export const ConnectionEventsListMinimalRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    eventTypes: Type.Array(ConnectionEventTypeSchema, {
      description: 'filter events by event types',
    }),
    createdAtStart: Type.String({
      format: 'date-time',
      description: 'The start datetime of a time range to filter by',
    }),
    createdAtEnd: Type.String({
      format: 'date-time',
      description: 'The end datetime of a time range to filter by',
    }),
  },
  { ref: 'ConnectionEventsListMinimalRequestBody' },
)

export type ConnectionEventsListMinimalRequestBody = Static<
  typeof ConnectionEventsListMinimalRequestBodySchema
>

export const ConnectionEventsBackfillRequestBodySchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    createdAtStart: Type.String({
      format: 'date-time',
      description: 'The start datetime of a time range to backfill events',
    }),
    createdAtEnd: Type.String({
      format: 'date-time',
      description: 'The end datetime of a time range to backfill events',
    }),
  },
  { ref: 'ConnectionEventsBackfillRequestBody' },
)

export type ConnectionEventsBackfillRequestBody = Static<
  typeof ConnectionEventsBackfillRequestBodySchema
>

export const ConnectionLastJobPerStreamReadItemSchema = Type.Object(
  {
    streamName: Type.String(),
    streamNamespace: Type.Optional(
      Type.String({ description: 'Absent for streams without a namespace.' }),
    ),
    jobId: JobIdSchema,
    configType: JobConfigTypeSchema,
    jobStatus: JobStatusSchema,
    recordsCommitted: Type.Optional(
      Type.Integer({ description: 'Absent when the job has no stats for the stream.' }),
    ),
    bytesCommitted: Type.Optional(
      Type.Integer({ description: 'Absent when the job has no stats for the stream.' }),
    ),
    startedAt: Type.Optional(
      Type.Integer({ description: 'Absent when the job has no recorded start time.' }),
    ),
    endedAt: Type.Integer(),
  },
  { ref: 'ConnectionLastJobPerStreamReadItem' },
)

export type ConnectionLastJobPerStreamReadItem = Static<
  typeof ConnectionLastJobPerStreamReadItemSchema
>

export const ConnectionLastJobPerStreamReadSchema = Type.Array(
  ConnectionLastJobPerStreamReadItemSchema,
  { ref: 'ConnectionLastJobPerStreamRead' },
)

export type ConnectionLastJobPerStreamRead = Static<typeof ConnectionLastJobPerStreamReadSchema>

export const SchemaChangeSchema = Type.Union(
  [Type.Literal('no_change'), Type.Literal('non_breaking'), Type.Literal('breaking')],
  { ref: 'SchemaChange' },
)

export type SchemaChange = Static<typeof SchemaChangeSchema>

export const ConnectionSearchSchema = Type.Object(
  {
    connectionId: Type.Optional(ConnectionIdSchema),
    name: Type.Optional(Type.String()),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    sourceId: Type.Optional(SourceIdSchema),
    destinationId: Type.Optional(DestinationIdSchema),
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: Type.Optional(ConnectionStatusSchema),
    source: Type.Optional(SourceSearchSchema),
    destination: Type.Optional(DestinationSearchSchema),
  },
  { ref: 'ConnectionSearch' },
)

export type ConnectionSearch = Static<typeof ConnectionSearchSchema>

export const ConnectionReadListSchema = Type.Object(
  { connections: Type.Array(ConnectionReadSchema) },
  { ref: 'ConnectionReadList' },
)

export type ConnectionReadList = Static<typeof ConnectionReadListSchema>

export const ConnectionAutoPropagateSchemaChangeSchema = Type.Object(
  {
    catalog: AirbyteCatalogSchema,
    catalogId: Type.String({ format: 'uuid' }),
    connectionId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'ConnectionAutoPropagateSchemaChange',
    description:
      'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  },
)

export type ConnectionAutoPropagateSchemaChange = Static<
  typeof ConnectionAutoPropagateSchemaChangeSchema
>

export const ConnectionAutoPropagateResultSchema = Type.Object(
  { propagatedDiff: Type.Optional(CatalogDiffSchema) },
  {
    ref: 'ConnectionAutoPropagateResult',
    description:
      'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  },
)

export type ConnectionAutoPropagateResult = Static<typeof ConnectionAutoPropagateResultSchema>

export const OperationIdRequestBodySchema = Type.Object(
  { operationId: OperationIdSchema },
  { ref: 'OperationIdRequestBody' },
)

export type OperationIdRequestBody = Static<typeof OperationIdRequestBodySchema>

export const OperationUpdateSchema = Type.Object(
  {
    operationId: OperationIdSchema,
    name: Type.String(),
    operatorConfiguration: OperatorConfigurationSchema,
  },
  { ref: 'OperationUpdate' },
)

export type OperationUpdate = Static<typeof OperationUpdateSchema>

export const OperationReadSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    operationId: OperationIdSchema,
    name: Type.String(),
    operatorConfiguration: OperatorConfigurationSchema,
  },
  { ref: 'OperationRead' },
)

export type OperationRead = Static<typeof OperationReadSchema>

export const OperationReadListSchema = Type.Object(
  { operations: Type.Array(OperationReadSchema) },
  { ref: 'OperationReadList' },
)

export type OperationReadList = Static<typeof OperationReadListSchema>

export const CheckOperationReadSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
    message: Type.Optional(Type.String()),
  },
  { ref: 'CheckOperationRead' },
)

export type CheckOperationRead = Static<typeof CheckOperationReadSchema>

export const BillingBackfillUsageRequestSchema = Type.Object(
  { jobIds: Type.Array(Type.Integer()), backfillId: Type.String() },
  { ref: 'BillingBackfillUsageRequest' },
)

export type BillingBackfillUsageRequest = Static<typeof BillingBackfillUsageRequestSchema>

export const CustomerPortalRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    returnUrl: Type.String(),
    flow: Type.Optional(
      Type.Union([Type.Literal('portal'), Type.Literal('payment_method'), Type.Literal('setup')], {
        default: 'portal',
      }),
    ),
    plan: Type.Optional(
      Type.Union(
        [
          Type.Literal('standard'),
          Type.Literal('plus'),
          Type.Literal('plus_40'),
          Type.Literal('plus_100'),
          Type.Literal('plus_250'),
          Type.Literal('plus_500'),
          Type.Literal('plus_1000'),
          Type.Literal('plus_2000'),
        ],
        {
          description:
            'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
          default: 'standard',
        },
      ),
    ),
  },
  { ref: 'CustomerPortalRequestBody' },
)

export type CustomerPortalRequestBody = Static<typeof CustomerPortalRequestBodySchema>

export const CustomerPortalReadSchema = Type.Object(
  { url: Type.String() },
  { ref: 'CustomerPortalRead' },
)

export type CustomerPortalRead = Static<typeof CustomerPortalReadSchema>

export const BillingEventSchema = Type.Any({
  ref: 'BillingEvent',
  description: 'Generic event for billing, mapped to a JsonNode',
})

export type BillingEvent = Static<typeof BillingEventSchema>

export const InvoiceReadSchema = Type.Object(
  {
    id: Type.String(),
    number: Type.Optional(Type.String()),
    total: Type.Integer(),
    currency: Type.String(),
    invoiceDate: Type.Integer(),
    status: Type.Union([
      Type.Literal('draft'),
      Type.Literal('open'),
      Type.Literal('paid'),
      Type.Literal('void'),
      Type.Literal('uncollectible'),
    ]),
    pdfUrl: Type.String(),
    invoiceUrl: Type.String(),
  },
  { ref: 'InvoiceRead' },
)

export type InvoiceRead = Static<typeof InvoiceReadSchema>

export const ListInvoicesReadSchema = Type.Object(
  { invoices: Type.Array(InvoiceReadSchema), hasMore: Type.Boolean() },
  { ref: 'ListInvoicesRead' },
)

export type ListInvoicesRead = Static<typeof ListInvoicesReadSchema>

export const AddressReadSchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    postalCode: Type.Optional(Type.String()),
    line1: Type.Optional(Type.String()),
    line2: Type.Optional(Type.String()),
  },
  { ref: 'AddressRead' },
)

export type AddressRead = Static<typeof AddressReadSchema>

export const PaymentMethodReadSchema = Type.Object(
  {
    type: Type.String(),
    cardBrand: Type.Optional(Type.String()),
    cardLastDigits: Type.Optional(Type.String()),
    cardExpireMonth: Type.Optional(Type.Integer()),
    cardExpireYear: Type.Optional(Type.Integer()),
  },
  { ref: 'PaymentMethodRead' },
)

export type PaymentMethodRead = Static<typeof PaymentMethodReadSchema>

export const PaymentInformationReadSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.Object({
        email: Type.Optional(Type.String()),
        customerAddress: Type.Optional(AddressReadSchema),
        shippingAddress: Type.Optional(AddressReadSchema),
        defaultPaymentMethod: Type.Optional(PaymentMethodReadSchema),
      }),
    ),
  },
  { ref: 'PaymentInformationRead' },
)

export type PaymentInformationRead = Static<typeof PaymentInformationReadSchema>

export const LocalDateSchema = Type.String({ ref: 'LocalDate', format: 'date' })

export type LocalDate = Static<typeof LocalDateSchema>

export const CreditBlockReadSchema = Type.Object(
  { amount: Type.Number(), expiryDate: Type.Optional(ISO8601DateTimeSchema) },
  { ref: 'CreditBlockRead' },
)

export type CreditBlockRead = Static<typeof CreditBlockReadSchema>

export const EntitlementPlanResponseSchema = Type.Object(
  { planEnum: Type.String(), planId: Type.String(), planName: Type.String() },
  { ref: 'EntitlementPlanResponse' },
)

export type EntitlementPlanResponse = Static<typeof EntitlementPlanResponseSchema>

export const OrganizationSubscriptionInfoReadSchema = Type.Object(
  {
    name: Type.String(),
    selfServeSubscription: Type.Boolean(),
    cancellationDate: Type.Optional(ISO8601DateTimeSchema),
    balanceHidden: Type.Boolean({
      description:
        'Whether the organization balance is hidden and should not be shown to the user.',
    }),
    upcomingInvoice: Type.Optional(
      Type.Object(
        {
          currency: Type.String(),
          amount: Type.String({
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
    credits: Type.Optional(
      Type.Object({ balance: Type.Number(), blocks: Type.Array(CreditBlockReadSchema) }),
    ),
    entitlementPlan: Type.Optional(EntitlementPlanResponseSchema),
    selfServePlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('standard'),
          Type.Literal('plus_40'),
          Type.Literal('plus_100'),
          Type.Literal('plus_250'),
          Type.Literal('plus_500'),
          Type.Literal('plus_1000'),
          Type.Literal('plus_2000'),
        ],
        {
          description:
            "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
        },
      ),
    ),
    pendingPlanChange: Type.Optional(
      Type.Object(
        {
          effectiveDate: ISO8601DateTimeSchema,
          planName: Type.String(),
          selfServePlan: Type.Optional(
            Type.Union(
              [
                Type.Literal('standard'),
                Type.Literal('plus_40'),
                Type.Literal('plus_100'),
                Type.Literal('plus_250'),
                Type.Literal('plus_500'),
                Type.Literal('plus_1000'),
                Type.Literal('plus_2000'),
              ],
              {
                description:
                  'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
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
  },
  { ref: 'OrganizationSubscriptionInfoRead' },
)

export type OrganizationSubscriptionInfoRead = Static<typeof OrganizationSubscriptionInfoReadSchema>

export const OrganizationTrialStatusReadSchema = Type.Object(
  {
    trialStatus: Type.Union(
      [Type.Literal('pre_trial'), Type.Literal('in_trial'), Type.Literal('post_trial')],
      { description: 'Indicates the status of the trial for an organization' },
    ),
    trialEndsAt: Type.Optional(ISO8601DateTimeSchema),
  },
  { ref: 'OrganizationTrialStatusRead' },
)

export type OrganizationTrialStatusRead = Static<typeof OrganizationTrialStatusReadSchema>

export const CancelSubscriptionReadSchema = Type.Object(
  { subscriptionEndsAt: ISO8601DateTimeSchema },
  { ref: 'CancelSubscriptionRead' },
)

export type CancelSubscriptionRead = Static<typeof CancelSubscriptionReadSchema>

export const OrganizationPaymentConfigReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    paymentStatus: Type.Union([
      Type.Literal('uninitialized'),
      Type.Literal('okay'),
      Type.Literal('grace_period'),
      Type.Literal('disabled'),
      Type.Literal('locked'),
      Type.Literal('manual'),
    ]),
    subscriptionStatus: Type.Union([
      Type.Literal('pre_subscription'),
      Type.Literal('subscribed'),
      Type.Literal('unsubscribed'),
    ]),
    paymentProviderId: Type.Optional(Type.String()),
    gracePeriodEndAt: Type.Optional(ISO8601DateTimeSchema),
    usageCategoryOverwrite: Type.Optional(
      Type.Union([Type.Literal('free'), Type.Literal('internal')]),
    ),
  },
  { ref: 'OrganizationPaymentConfigRead' },
)

export type OrganizationPaymentConfigRead = Static<typeof OrganizationPaymentConfigReadSchema>

export const OrganizationPaymentConfigUpdateRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    paymentStatus: Type.Union([
      Type.Literal('uninitialized'),
      Type.Literal('okay'),
      Type.Literal('grace_period'),
      Type.Literal('disabled'),
      Type.Literal('locked'),
      Type.Literal('manual'),
    ]),
    paymentProviderId: Type.Optional(Type.String()),
    usageCategoryOverwrite: Type.Optional(
      Type.Union([Type.Literal('free'), Type.Literal('internal')]),
    ),
    gracePeriodEndAt: Type.Optional(ISO8601DateTimeSchema),
    newGracePeriodReason: Type.Optional(Type.String()),
  },
  { ref: 'OrganizationPaymentConfigUpdateRequestBody' },
)

export type OrganizationPaymentConfigUpdateRequestBody = Static<
  typeof OrganizationPaymentConfigUpdateRequestBodySchema
>

export const BillingNotificationSettingsReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    configured: Type.Boolean({
      description:
        'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
    }),
    recipientEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          description:
            'Address that receives billing alerts. Null means the payment provider email is used.',
        }),
        Type.Null(),
      ]),
    ),
    syncCreditThreshold: Type.Number({
      description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
    }),
    invoiceAmountThreshold: Type.Number({
      description: 'Billing period amount in USD. 0 disables the alert.',
    }),
  },
  { ref: 'BillingNotificationSettingsRead' },
)

export type BillingNotificationSettingsRead = Static<typeof BillingNotificationSettingsReadSchema>

export const BillingNotificationSettingsUpdateRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    recipientEmail: Type.Optional(
      Type.Union([
        Type.String({
          format: 'email',
          maxLength: 256,
          description:
            'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
        }),
        Type.Null(),
      ]),
    ),
    syncCreditThreshold: Type.Number({
      minimum: 0,
      description: 'Estimated credits consumed by a single sync. 0 disables the alert.',
    }),
    invoiceAmountThreshold: Type.Number({
      minimum: 0,
      description: 'Billing period amount in USD. 0 disables the alert.',
    }),
  },
  { ref: 'BillingNotificationSettingsUpdateRequestBody' },
)

export type BillingNotificationSettingsUpdateRequestBody = Static<
  typeof BillingNotificationSettingsUpdateRequestBodySchema
>

export const AuditLogListRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    startTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Inclusive start of the time range. Defaults to 30 days before endTime.',
        examples: ['2026-08-01T00:00:00Z'],
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
        examples: ['2026-08-14T00:00:00Z'],
      }),
    ),
    workspaceId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
      }),
    ),
    actorId: Type.Optional(
      Type.String({
        description:
          'Case-insensitive substring match over the actor id and the actor email of an entry.',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description: 'Case-insensitive substring match over the operation of an entry.',
      }),
    ),
    success: Type.Optional(Type.Boolean()),
    searchText: Type.Optional(
      Type.String({
        description:
          'Case-insensitive substring match over the operation, actor, and error message of an entry.',
      }),
    ),
    pageSize: Type.Optional(Type.Integer({ minimum: 1, maximum: 200, default: 50 })),
    pageToken: Type.Optional(
      Type.String({
        description:
          "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
      }),
    ),
  },
  { ref: 'AuditLogListRequestBody' },
)

export type AuditLogListRequestBody = Static<typeof AuditLogListRequestBodySchema>

export const AuditLogActorSchema = Type.Object(
  {
    actorId: Type.String(),
    email: Type.Optional(Type.String()),
    ipAddress: Type.Optional(Type.String()),
    userAgent: Type.Optional(Type.String()),
  },
  { ref: 'AuditLogActor' },
)

export type AuditLogActor = Static<typeof AuditLogActorSchema>

export const AuditLogDetailsSchema = Type.Object(
  {},
  {
    ref: 'AuditLogDetails',
    description:
      "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  },
)

export type AuditLogDetails = Static<typeof AuditLogDetailsSchema>

export const AuditLogReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    timestamp: Type.Integer({
      description: 'Epoch milliseconds at which the audited action occurred.',
    }),
    actor: Type.Optional(AuditLogActorSchema),
    operation: Type.String(),
    request: Type.Optional(AuditLogDetailsSchema),
    response: Type.Optional(AuditLogDetailsSchema),
    success: Type.Boolean(),
    errorMessage: Type.Optional(Type.String()),
    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
    workspaceId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'AuditLogRead' },
)

export type AuditLogRead = Static<typeof AuditLogReadSchema>

export const AuditLogReadListSchema = Type.Object(
  {
    auditLogs: Type.Array(AuditLogReadSchema),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Present when more entries are available; pass as pageToken in a follow-up request.',
      }),
    ),
  },
  { ref: 'AuditLogReadList' },
)

export type AuditLogReadList = Static<typeof AuditLogReadListSchema>

export const OrganizationIdRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }) },
  { ref: 'OrganizationIdRequestBody' },
)

export type OrganizationIdRequestBody = Static<typeof OrganizationIdRequestBodySchema>

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), semanticSearchEnabled: Type.Boolean() },
  { ref: 'OrganizationSemanticSearchEnablementUpdateRequestBody' },
)

export type OrganizationSemanticSearchEnablementUpdateRequestBody = Static<
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema
>

export const OrganizationSemanticSearchEnablementReadSchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), semanticSearchEnabled: Type.Boolean() },
  { ref: 'OrganizationSemanticSearchEnablementRead' },
)

export type OrganizationSemanticSearchEnablementRead = Static<
  typeof OrganizationSemanticSearchEnablementReadSchema
>

export const OrganizationOnboardingStatusSchema = Type.Union(
  [
    Type.Literal('survey'),
    Type.Literal('choose_method'),
    Type.Literal('create_source'),
    Type.Literal('create_destination'),
    Type.Literal('create_connection'),
    Type.Literal('run_first_sync'),
    Type.Literal('completed'),
    Type.Literal('skipped'),
  ],
  {
    ref: 'OrganizationOnboardingStatus',
    description:
      'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  },
)

export type OrganizationOnboardingStatus = Static<typeof OrganizationOnboardingStatusSchema>

export const OrganizationOnboardingStatusReadSchema = Type.Object(
  { status: OrganizationOnboardingStatusSchema },
  { ref: 'OrganizationOnboardingStatusRead' },
)

export type OrganizationOnboardingStatusRead = Static<typeof OrganizationOnboardingStatusReadSchema>

export const OrganizationOnboardingStatusUpdateRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), status: OrganizationOnboardingStatusSchema },
  { ref: 'OrganizationOnboardingStatusUpdateRequestBody' },
)

export type OrganizationOnboardingStatusUpdateRequestBody = Static<
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema
>

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    workspaceId: Type.String({
      format: 'uuid',
      description: 'The workspace that the email link opens.',
    }),
  },
  { ref: 'OrganizationOnboardingMobileHandoffEmailRequestBody' },
)

export type OrganizationOnboardingMobileHandoffEmailRequestBody = Static<
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema
>

export const OrganizationUpdateRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    organizationName: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
  },
  { ref: 'OrganizationUpdateRequestBody' },
)

export type OrganizationUpdateRequestBody = Static<typeof OrganizationUpdateRequestBodySchema>

export const OrganizationAgenticStatusUpdateRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), isAgentic: Type.Boolean() },
  { ref: 'OrganizationAgenticStatusUpdateRequestBody' },
)

export type OrganizationAgenticStatusUpdateRequestBody = Static<
  typeof OrganizationAgenticStatusUpdateRequestBodySchema
>

export const OrganizationCreateRequestBodySchema = Type.Object(
  {
    userId: Type.String({ format: 'uuid' }),
    organizationName: Type.String(),
    email: Type.String(),
    isAgentic: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'OrganizationCreateRequestBody' },
)

export type OrganizationCreateRequestBody = Static<typeof OrganizationCreateRequestBodySchema>

export const OrganizationLimitsSchema = Type.Object(
  { users: Type.Optional(LimitSchema), workspaces: Type.Optional(LimitSchema) },
  { ref: 'OrganizationLimits' },
)

export type OrganizationLimits = Static<typeof OrganizationLimitsSchema>

export const OrganizationReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    organizationName: Type.String(),
    email: Type.String(),
    ssoRealm: Type.Optional(Type.String()),
    isAgentic: Type.Optional(Type.Boolean()),
    organizationLimits: Type.Optional(OrganizationLimitsSchema),
  },
  { ref: 'OrganizationRead' },
)

export type OrganizationRead = Static<typeof OrganizationReadSchema>

export const OrganizationInfoReadSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    organizationName: Type.String(),
    sso: Type.Boolean(),
    scim: Type.Boolean({
      description: 'True when SCIM provisioning is currently enabled for the organization.',
    }),
    billing: Type.Optional(
      Type.Object({
        subscriptionStatus: Type.Optional(
          Type.Union([
            Type.Literal('pre_subscription'),
            Type.Literal('unsubscribed'),
            Type.Literal('subscribed'),
          ]),
        ),
        paymentStatus: Type.Union([
          Type.Literal('uninitialized'),
          Type.Literal('okay'),
          Type.Literal('grace_period'),
          Type.Literal('disabled'),
          Type.Literal('locked'),
          Type.Literal('manual'),
        ]),
        accountType: Type.Optional(Type.Union([Type.Literal('free'), Type.Literal('internal')])),
        gracePeriodEndsAt: Type.Optional(Type.Integer()),
      }),
    ),
    organizationPlanId: Type.Optional(Type.String()),
    onboardingStatus: Type.Optional(OrganizationOnboardingStatusSchema),
  },
  {
    ref: 'OrganizationInfoRead',
    description:
      'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  },
)

export type OrganizationInfoRead = Static<typeof OrganizationInfoReadSchema>

export const OrganizationReadListSchema = Type.Object(
  { organizations: Type.Array(OrganizationReadSchema) },
  { ref: 'OrganizationReadList' },
)

export type OrganizationReadList = Static<typeof OrganizationReadListSchema>

export const ListOrganizationsByUserRequestBodySchema = Type.Object(
  {
    userId: Type.String({ format: 'uuid' }),
    pagination: Type.Optional(PaginationSchema),
    nameContains: Type.Optional(Type.String()),
  },
  { ref: 'ListOrganizationsByUserRequestBody' },
)

export type ListOrganizationsByUserRequestBody = Static<
  typeof ListOrganizationsByUserRequestBodySchema
>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  format: 'uuid',
  description: 'Internal Airbyte user ID',
})

export type UserId = Static<typeof UserIdSchema>

export const PermissionTypeSchema = Type.Union(
  [
    Type.Literal('instance_admin'),
    Type.Literal('organization_admin'),
    Type.Literal('organization_editor'),
    Type.Literal('organization_runner'),
    Type.Literal('organization_reader'),
    Type.Literal('organization_member'),
    Type.Literal('workspace_owner'),
    Type.Literal('workspace_admin'),
    Type.Literal('workspace_runner'),
    Type.Literal('workspace_editor'),
    Type.Literal('workspace_source_editor'),
    Type.Literal('workspace_destination_editor'),
    Type.Literal('workspace_reader'),
  ],
  {
    ref: 'PermissionType',
    description: 'Describes what actions/endpoints the permission entitles to',
  },
)

export type PermissionType = Static<typeof PermissionTypeSchema>

export const OrganizationUserReadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Caption name for the user' })),
    userId: UserIdSchema,
    email: Type.String({ format: 'email' }),
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    organizationId: OrganizationIdSchema,
  },
  { ref: 'OrganizationUserRead' },
)

export type OrganizationUserRead = Static<typeof OrganizationUserReadSchema>

export const OrganizationUserReadListSchema = Type.Object(
  { users: Type.Array(OrganizationUserReadSchema) },
  { ref: 'OrganizationUserReadList' },
)

export type OrganizationUserReadList = Static<typeof OrganizationUserReadListSchema>

export const OrganizationUsageRequestBodySchema = Type.Object(
  { organizationId: OrganizationIdSchema, timeWindow: ConsumptionTimeWindowSchema },
  { ref: 'OrganizationUsageRequestBody' },
)

export type OrganizationUsageRequestBody = Static<typeof OrganizationUsageRequestBodySchema>

export const IndividualWorkspaceUsageReadSchema = Type.Object(
  {
    workspace: Type.Object({
      id: WorkspaceIdSchema,
      name: Type.String(),
      tombstoned: Type.Boolean(),
    }),
    usage: UsageBucketSchema,
  },
  { ref: 'IndividualWorkspaceUsageRead' },
)

export type IndividualWorkspaceUsageRead = Static<typeof IndividualWorkspaceUsageReadSchema>

export const OrganizationUsageReadSchema = Type.Object(
  { data: Type.Array(IndividualWorkspaceUsageReadSchema) },
  { ref: 'OrganizationUsageRead' },
)

export type OrganizationUsageRead = Static<typeof OrganizationUsageReadSchema>

export const OrganizationDataWorkerUsageRequestBodySchema = Type.Object(
  {
    organizationId: OrganizationIdSchema,
    startDate: Type.String({ format: 'date' }),
    endDate: Type.String({ format: 'date' }),
  },
  { ref: 'OrganizationDataWorkerUsageRequestBody' },
)

export type OrganizationDataWorkerUsageRequestBody = Static<
  typeof OrganizationDataWorkerUsageRequestBodySchema
>

export const DataWorkerUsageSchema = Type.Object(
  { date: Type.String({ format: 'date-time' }), used: Type.Number() },
  { ref: 'DataWorkerUsage' },
)

export type DataWorkerUsage = Static<typeof DataWorkerUsageSchema>

export const WorkspaceDataWorkerUsageSchema = Type.Object(
  { id: WorkspaceIdSchema, name: Type.String(), dataWorkers: Type.Array(DataWorkerUsageSchema) },
  { ref: 'WorkspaceDataWorkerUsage' },
)

export type WorkspaceDataWorkerUsage = Static<typeof WorkspaceDataWorkerUsageSchema>

export const RegionDataWorkerUsageSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    workspaces: Type.Array(WorkspaceDataWorkerUsageSchema),
  },
  { ref: 'RegionDataWorkerUsage' },
)

export type RegionDataWorkerUsage = Static<typeof RegionDataWorkerUsageSchema>

export const OrganizationDataWorkerUsageReadSchema = Type.Object(
  {
    organizationId: OrganizationIdSchema,
    committedDataWorkers: Type.Optional(
      Type.Number({
        description:
          'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
      }),
    ),
    regions: Type.Array(RegionDataWorkerUsageSchema),
  },
  { ref: 'OrganizationDataWorkerUsageRead' },
)

export type OrganizationDataWorkerUsageRead = Static<typeof OrganizationDataWorkerUsageReadSchema>

export const ListOrganizationSummariesRequestBodySchema = Type.Object(
  { userId: UserIdSchema, nameContains: Type.String(), pagination: PaginationSchema },
  { ref: 'ListOrganizationSummariesRequestBody' },
)

export type ListOrganizationSummariesRequestBody = Static<
  typeof ListOrganizationSummariesRequestBodySchema
>

export const OrganizationSummarySchema = Type.Object(
  {
    organization: OrganizationReadSchema,
    workspaces: Type.Array(WorkspaceReadSchema),
    memberCount: Type.Integer(),
  },
  { ref: 'OrganizationSummary' },
)

export type OrganizationSummary = Static<typeof OrganizationSummarySchema>

export const ListOrganizationSummariesResponseSchema = Type.Object(
  { organizationSummaries: Type.Optional(Type.Array(OrganizationSummarySchema)) },
  { ref: 'ListOrganizationSummariesResponse' },
)

export type ListOrganizationSummariesResponse = Static<
  typeof ListOrganizationSummariesResponseSchema
>

export const DomainVerificationIdRequestBodySchema = Type.Object(
  { domainVerificationId: Type.String({ format: 'uuid' }) },
  { ref: 'DomainVerificationIdRequestBody' },
)

export type DomainVerificationIdRequestBody = Static<typeof DomainVerificationIdRequestBodySchema>

export const PermissionIdRequestBodySchema = Type.Object(
  { permissionId: Type.String({ format: 'uuid' }) },
  { ref: 'PermissionIdRequestBody' },
)

export type PermissionIdRequestBody = Static<typeof PermissionIdRequestBodySchema>

export const PermissionCreateSchema = Type.Object(
  {
    permissionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'This is a temporary and optional field just for dual write purpose during the data migration.',
      }),
    ),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: Type.Optional(WorkspaceIdSchema),
    organizationId: Type.Optional(OrganizationIdSchema),
  },
  { ref: 'PermissionCreate' },
)

export type PermissionCreate = Static<typeof PermissionCreateSchema>

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = Type.Object(
  { userId: UserIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'PermissionDeleteUserFromWorkspaceRequestBody' },
)

export type PermissionDeleteUserFromWorkspaceRequestBody = Static<
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema
>

export const PermissionReadSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    userId: Type.Optional(UserIdSchema),
    workspaceId: Type.Optional(WorkspaceIdSchema),
    organizationId: Type.Optional(OrganizationIdSchema),
    groupId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
      }),
    ),
  },
  { ref: 'PermissionRead' },
)

export type PermissionRead = Static<typeof PermissionReadSchema>

export const PermissionReadListSchema = Type.Object(
  { permissions: Type.Array(PermissionReadSchema) },
  { ref: 'PermissionReadList' },
)

export type PermissionReadList = Static<typeof PermissionReadListSchema>

export const PermissionUpdateSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: Type.Optional(PermissionTypeSchema),
  },
  { ref: 'PermissionUpdate' },
)

export type PermissionUpdate = Static<typeof PermissionUpdateSchema>

export const SSOConfigDefaultRoleSchema = Type.Union(
  [
    Type.Literal('organization_admin'),
    Type.Literal('organization_editor'),
    Type.Literal('organization_member'),
  ],
  {
    ref: 'SSOConfigDefaultRole',
    description:
      'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  },
)

export type SSOConfigDefaultRole = Static<typeof SSOConfigDefaultRoleSchema>

export const PublicPermissionTypeSchema = Type.Union(
  [
    Type.Literal('organization_admin'),
    Type.Literal('organization_editor'),
    Type.Literal('organization_runner'),
    Type.Literal('organization_reader'),
    Type.Literal('organization_member'),
    Type.Literal('workspace_admin'),
    Type.Literal('workspace_editor'),
    Type.Literal('workspace_source_editor'),
    Type.Literal('workspace_destination_editor'),
    Type.Literal('workspace_runner'),
    Type.Literal('workspace_reader'),
  ],
  {
    ref: 'PublicPermissionType',
    description:
      'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
  },
)

export type PublicPermissionType = Static<typeof PublicPermissionTypeSchema>

export const PermissionCheckRequestSchema = Type.Object(
  {
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: Type.Optional(WorkspaceIdSchema),
    organizationId: Type.Optional(OrganizationIdSchema),
  },
  { ref: 'PermissionCheckRequest' },
)

export type PermissionCheckRequest = Static<typeof PermissionCheckRequestSchema>

export const PermissionsCheckMultipleWorkspacesRequestSchema = Type.Object(
  {
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceIds: Type.Optional(Type.Array(WorkspaceIdSchema)),
  },
  { ref: 'PermissionsCheckMultipleWorkspacesRequest' },
)

export type PermissionsCheckMultipleWorkspacesRequest = Static<
  typeof PermissionsCheckMultipleWorkspacesRequestSchema
>

export const PermissionCheckReadSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
    message: Type.Optional(Type.String()),
  },
  { ref: 'PermissionCheckRead' },
)

export type PermissionCheckRead = Static<typeof PermissionCheckReadSchema>

export const UserIdRequestBodySchema = Type.Object(
  { userId: UserIdSchema },
  { ref: 'UserIdRequestBody' },
)

export type UserIdRequestBody = Static<typeof UserIdRequestBodySchema>

export const AuthProviderSchema = Type.Optional(
  Type.Union(
    [Type.Literal('airbyte'), Type.Literal('google_identity_platform'), Type.Literal('keycloak')],
    { ref: 'AuthProvider', description: 'Auth Provider', default: 'airbyte' },
  ),
)

export type AuthProvider = Static<typeof AuthProviderSchema>

export const UserStatusSchema = Type.Union(
  [Type.Literal('invited'), Type.Literal('registered'), Type.Literal('disabled')],
  { ref: 'UserStatus', description: 'user status' },
)

export type UserStatus = Static<typeof UserStatusSchema>

export const UserReadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Caption name for the user' })),
    userId: UserIdSchema,
    defaultWorkspaceId: Type.Optional(WorkspaceIdSchema),
    status: Type.Optional(UserStatusSchema),
    companyName: Type.Optional(Type.String()),
    email: Type.String({ format: 'email' }),
    news: Type.Optional(Type.Boolean()),
    metadata: Type.Object({}, { description: 'UI metadata required by frontend' }),
    agenticEnabledAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
      }),
    ),
  },
  { ref: 'UserRead' },
)

export type UserRead = Static<typeof UserReadSchema>

export const UserUpdateSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Caption name for the user' })),
    userId: UserIdSchema,
    defaultWorkspaceId: Type.Optional(WorkspaceIdSchema),
    status: Type.Optional(UserStatusSchema),
    companyName: Type.Optional(Type.String()),
    news: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(Type.Object({}, { description: 'UI metadata used in frontend' })),
  },
  { ref: 'UserUpdate' },
)

export type UserUpdate = Static<typeof UserUpdateSchema>

export const UserAuthIdRequestBodySchema = Type.Object(
  {
    authUserId: Type.String(),
    isAgenticUser: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
      }),
    ),
  },
  { ref: 'UserAuthIdRequestBody' },
)

export type UserAuthIdRequestBody = Static<typeof UserAuthIdRequestBodySchema>

export const UserEmailRequestBodySchema = Type.Object(
  { email: Type.String() },
  { ref: 'UserEmailRequestBody' },
)

export type UserEmailRequestBody = Static<typeof UserEmailRequestBodySchema>

export const UserGetOrCreateByAuthIdResponseSchema = Type.Object(
  {
    userRead: UserReadSchema,
    authUserId: Type.String({ description: 'The userId from the Auth provider' }),
    authProvider: AuthProviderSchema,
    newUserCreated: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'UserGetOrCreateByAuthIdResponse' },
)

export type UserGetOrCreateByAuthIdResponse = Static<typeof UserGetOrCreateByAuthIdResponseSchema>

export const LogTypeSchema = Type.Union([Type.Literal('server'), Type.Literal('scheduler')], {
  ref: 'LogType',
  description: 'type/source of logs produced',
})

export type LogType = Static<typeof LogTypeSchema>

export const LogsRequestBodySchema = Type.Object(
  { logType: LogTypeSchema },
  { ref: 'LogsRequestBody' },
)

export type LogsRequestBody = Static<typeof LogsRequestBodySchema>

export const ActorCatalogWithUpdatedAtSchema = Type.Object(
  { updatedAt: Type.Optional(Type.Integer()), catalog: Type.Optional(Type.Object({})) },
  {
    ref: 'ActorCatalogWithUpdatedAt',
    description: 'A source actor catalog with the timestamp it was mostly recently updated',
  },
)

export type ActorCatalogWithUpdatedAt = Static<typeof ActorCatalogWithUpdatedAtSchema>

export const DataTypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('number'),
    Type.Literal('boolean'),
    Type.Literal('object'),
    Type.Literal('array'),
  ],
  { ref: 'DataType' },
)

export type DataType = Static<typeof DataTypeSchema>

export const JobCreateSchema = Type.Object(
  { connectionId: ConnectionIdSchema, isScheduled: Type.Boolean() },
  { ref: 'JobCreate' },
)

export type JobCreate = Static<typeof JobCreateSchema>

export const JobListRequestBodySchema = Type.Object(
  {
    configTypes: Type.Array(JobConfigTypeSchema),
    configId: Type.Optional(Type.String()),
    includingJobId: Type.Optional(JobIdSchema),
    pagination: Type.Optional(PaginationSchema),
    statuses: Type.Optional(
      Type.Array(JobStatusSchema, { description: 'The Job statuses you want to filter by' }),
    ),
    createdAtStart: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start datetime to filter by' }),
    ),
    createdAtEnd: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end datetime to filter by' }),
    ),
    updatedAtStart: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start datetime to filter by' }),
    ),
    updatedAtEnd: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end datetime to filter by' }),
    ),
    orderByField: Type.Optional(
      Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt')], {
        description: 'The field to order by',
      }),
    ),
    orderByMethod: Type.Optional(
      Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
        description: 'The order by method',
      }),
    ),
  },
  { ref: 'JobListRequestBody' },
)

export type JobListRequestBody = Static<typeof JobListRequestBodySchema>

export const JobListForWorkspacesRequestBodySchema = Type.Object(
  {
    configTypes: Type.Array(JobConfigTypeSchema),
    configId: Type.Optional(Type.String()),
    workspaceIds: Type.Optional(Type.Array(WorkspaceIdSchema)),
    pagination: Type.Optional(PaginationSchema),
    statuses: Type.Optional(
      Type.Array(JobStatusSchema, { description: 'The Job statuses you want to filter by' }),
    ),
    createdAtStart: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start datetime to filter by' }),
    ),
    createdAtEnd: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end datetime to filter by' }),
    ),
    updatedAtStart: Type.Optional(
      Type.String({ format: 'date-time', description: 'The start datetime to filter by' }),
    ),
    updatedAtEnd: Type.Optional(
      Type.String({ format: 'date-time', description: 'The end datetime to filter by' }),
    ),
    orderByField: Type.Optional(
      Type.Union([Type.Literal('createdAt'), Type.Literal('updatedAt')], {
        description: 'The field to order by',
      }),
    ),
    orderByMethod: Type.Optional(
      Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
        description: 'The order by method',
      }),
    ),
  },
  { ref: 'JobListForWorkspacesRequestBody' },
)

export type JobListForWorkspacesRequestBody = Static<typeof JobListForWorkspacesRequestBodySchema>

export const JobIdRequestBodySchema = Type.Object({ id: JobIdSchema }, { ref: 'JobIdRequestBody' })

export type JobIdRequestBody = Static<typeof JobIdRequestBodySchema>

export const JobReadResponseSchema = Type.Object(
  { job: Type.Optional(JobReadSchema) },
  { ref: 'JobReadResponse' },
)

export type JobReadResponse = Static<typeof JobReadResponseSchema>

export const SyncInputSchema = Type.Object(
  { jobId: JobIdSchema, attemptNumber: AttemptNumberSchema },
  { ref: 'SyncInput' },
)

export type SyncInput = Static<typeof SyncInputSchema>

export const SyncJobInputReadSchema = Type.Any({
  ref: 'SyncJobInputRead',
  description:
    'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
})

export type SyncJobInputRead = Static<typeof SyncJobInputReadSchema>

export const JobDebugReadSchema = Type.Object(
  {
    id: JobIdSchema,
    configType: JobConfigTypeSchema,
    configId: Type.String(),
    status: JobStatusSchema,
    airbyteVersion: Type.String(),
    sourceDefinition: SourceDefinitionReadSchema,
    destinationDefinition: DestinationDefinitionReadSchema,
  },
  { ref: 'JobDebugRead' },
)

export type JobDebugRead = Static<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = Type.Object(
  { running: Type.Boolean() },
  { ref: 'WorkflowStateRead' },
)

export type WorkflowStateRead = Static<typeof WorkflowStateReadSchema>

export const AttemptStatusSchema = Type.Union(
  [Type.Literal('running'), Type.Literal('failed'), Type.Literal('succeeded')],
  { ref: 'AttemptStatus' },
)

export type AttemptStatus = Static<typeof AttemptStatusSchema>

export const AttemptStatsSchema = Type.Object(
  {
    recordsEmitted: Type.Optional(Type.Integer()),
    bytesEmitted: Type.Optional(Type.Integer()),
    stateMessagesEmitted: Type.Optional(Type.Integer()),
    bytesCommitted: Type.Optional(Type.Integer()),
    recordsCommitted: Type.Optional(Type.Integer()),
    recordsRejected: Type.Optional(Type.Integer()),
    estimatedRecords: Type.Optional(Type.Integer()),
    estimatedBytes: Type.Optional(Type.Integer()),
    additionalStats: Type.Optional(Type.Record(Type.String(), Type.Number())),
  },
  { ref: 'AttemptStats' },
)

export type AttemptStats = Static<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = Type.Object(
  {
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    stats: AttemptStatsSchema,
  },
  { ref: 'AttemptStreamStats' },
)

export type AttemptStreamStats = Static<typeof AttemptStreamStatsSchema>

export const AttemptFailureSummarySchema = Type.Object(
  {
    failures: Type.Array(FailureReasonSchema),
    partialSuccess: Type.Optional(
      Type.Boolean({
        description:
          'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
      }),
    ),
  },
  { ref: 'AttemptFailureSummary' },
)

export type AttemptFailureSummary = Static<typeof AttemptFailureSummarySchema>

export const AttemptReadSchema = Type.Object(
  {
    id: Type.Integer(),
    status: AttemptStatusSchema,
    createdAt: Type.Integer(),
    updatedAt: Type.Integer(),
    endedAt: Type.Optional(Type.Integer()),
    bytesSynced: Type.Optional(Type.Integer()),
    recordsSynced: Type.Optional(Type.Integer()),
    totalStats: Type.Optional(AttemptStatsSchema),
    streamStats: Type.Optional(Type.Array(AttemptStreamStatsSchema)),
    failureSummary: Type.Optional(AttemptFailureSummarySchema),
  },
  { ref: 'AttemptRead' },
)

export type AttemptRead = Static<typeof AttemptReadSchema>

export const JobWithAttemptsReadSchema = Type.Object(
  { job: Type.Optional(JobReadSchema), attempts: Type.Optional(Type.Array(AttemptReadSchema)) },
  { ref: 'JobWithAttemptsRead' },
)

export type JobWithAttemptsRead = Static<typeof JobWithAttemptsReadSchema>

export const JobCreatedAtSchema = Type.Integer({
  ref: 'JobCreatedAt',
  description: 'epoch time of the latest sync job. null if no sync job has taken place.',
})

export type JobCreatedAt = Static<typeof JobCreatedAtSchema>

export const JobReadListSchema = Type.Object(
  {
    jobs: Type.Array(JobWithAttemptsReadSchema),
    totalJobCount: Type.Integer({
      description: 'the total count of jobs for the specified connection',
    }),
  },
  { ref: 'JobReadList' },
)

export type JobReadList = Static<typeof JobReadListSchema>

export const AttemptInfoReadSchema = Type.Object(
  {
    attempt: AttemptReadSchema,
    logType: Type.Optional(LogFormatTypeSchema),
    logs: Type.Optional(Type.Union([LogEventsSchema, LogReadSchema])),
  },
  { ref: 'AttemptInfoRead' },
)

export type AttemptInfoRead = Static<typeof AttemptInfoReadSchema>

export const JobInfoReadSchema = Type.Object(
  { job: JobReadSchema, attempts: Type.Array(AttemptInfoReadSchema) },
  { ref: 'JobInfoRead' },
)

export type JobInfoRead = Static<typeof JobInfoReadSchema>

export const JobInfoLightReadSchema = Type.Object(
  { job: JobReadSchema },
  { ref: 'JobInfoLightRead' },
)

export type JobInfoLightRead = Static<typeof JobInfoLightReadSchema>

export const CheckDataWorkerCapacityReadSchema = Type.Object(
  { capacityAvailable: Type.Boolean(), useOnDemandCapacity: Type.Boolean() },
  { ref: 'CheckDataWorkerCapacityRead' },
)

export type CheckDataWorkerCapacityRead = Static<typeof CheckDataWorkerCapacityReadSchema>

export const JobOptionalReadSchema = Type.Object(
  { job: Type.Optional(JobReadSchema) },
  { ref: 'JobOptionalRead' },
)

export type JobOptionalRead = Static<typeof JobOptionalReadSchema>

export const JobDebugInfoReadSchema = Type.Object(
  {
    job: JobDebugReadSchema,
    attempts: Type.Array(AttemptInfoReadSchema),
    workflowState: Type.Optional(WorkflowStateReadSchema),
  },
  { ref: 'JobDebugInfoRead' },
)

export type JobDebugInfoRead = Static<typeof JobDebugInfoReadSchema>

export const JobExplainReadSchema = Type.Object(
  { jobId: JobIdSchema, explanation: Type.String() },
  { ref: 'JobExplainRead' },
)

export type JobExplainRead = Static<typeof JobExplainReadSchema>

export const JobLogsSchema = Type.Object(
  {
    logType: LogFormatTypeSchema,
    logEvents: Type.Optional(LogEventsSchema),
    logLines: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'JobLogs' },
)

export type JobLogs = Static<typeof JobLogsSchema>

export const HealthCheckReadSchema = Type.Object(
  { available: Type.Boolean() },
  { ref: 'HealthCheckRead' },
)

export type HealthCheckRead = Static<typeof HealthCheckReadSchema>

export const CheckConnectionReadSchema = Type.Object(
  {
    status: Type.Optional(Type.Union([Type.Literal('succeeded'), Type.Literal('failed')])),
    message: Type.Optional(Type.String()),
    jobInfo: SynchronousJobReadSchema,
  },
  { ref: 'CheckConnectionRead' },
)

export type CheckConnectionRead = Static<typeof CheckConnectionReadSchema>

export const StreamFieldStatusChangedSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    status: Type.Optional(Type.Union([Type.Literal('enabled'), Type.Literal('disabled')])),
    fields: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'StreamFieldStatusChanged',
    description: 'Describes the fields newly enabled or disabled in a stream.',
  },
)

export type StreamFieldStatusChanged = Static<typeof StreamFieldStatusChangedSchema>

export const StreamPrimaryKeyDiffSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    prev: Type.Optional(Type.Array(FieldNameSchema)),
    current: Type.Optional(Type.Array(FieldNameSchema)),
  },
  { ref: 'StreamPrimaryKeyDiff', description: 'Primary key changed' },
)

export type StreamPrimaryKeyDiff = Static<typeof StreamPrimaryKeyDiffSchema>

export const StreamCursorFieldDiffSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    prev: Type.Optional(Type.Array(Type.String())),
    current: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'StreamCursorFieldDiff', description: 'Cursor field changed' },
)

export type StreamCursorFieldDiff = Static<typeof StreamCursorFieldDiffSchema>

export const StreamSyncModeDiffSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    prevSourceSyncMode: Type.Optional(SyncModeSchema),
    prevDestinationSyncMode: Type.Optional(DestinationSyncModeSchema),
    currentSourceSyncMode: Type.Optional(SyncModeSchema),
    currentDestinationSyncMode: Type.Optional(DestinationSyncModeSchema),
  },
  { ref: 'StreamSyncModeDiff', description: 'Sync mode changed' },
)

export type StreamSyncModeDiff = Static<typeof StreamSyncModeDiffSchema>

export const CatalogConfigDiffSchema = Type.Object(
  {
    streamsEnabled: Type.Optional(
      Type.Array(StreamFieldStatusChangedSchema, {
        description: 'list of new streams enabled. Order does not matter.',
      }),
    ),
    streamsDisabled: Type.Optional(
      Type.Array(StreamFieldStatusChangedSchema, {
        description: 'list of streams disabled. Order does not matter.',
      }),
    ),
    fieldsEnabled: Type.Optional(
      Type.Array(StreamFieldStatusChangedSchema, {
        description: 'list of new fields enabled. Order does not matter.',
      }),
    ),
    fieldsDisabled: Type.Optional(
      Type.Array(StreamFieldStatusChangedSchema, {
        description: 'list of fields disabled. Order does not matter.',
      }),
    ),
    primaryKeysChanged: Type.Optional(
      Type.Array(StreamPrimaryKeyDiffSchema, {
        description: 'list of changes for primary keys. Order does not matter.',
      }),
    ),
    cursorFieldsChanged: Type.Optional(
      Type.Array(StreamCursorFieldDiffSchema, {
        description: 'list of changes for cursor fields. Order does not matter.',
      }),
    ),
    syncModesChanged: Type.Optional(
      Type.Array(StreamSyncModeDiffSchema, {
        description: 'list of changes for sync mode. Order does not matter.',
      }),
    ),
  },
  {
    ref: 'CatalogConfigDiff',
    description: 'Describes the difference between two configured catalogs.',
  },
)

export type CatalogConfigDiff = Static<typeof CatalogConfigDiffSchema>

export const AirbyteCatalogDiffSchema = Type.Object(
  {
    catalogDiff: Type.Optional(CatalogDiffSchema),
    catalogConfigDiff: Type.Optional(CatalogConfigDiffSchema),
  },
  {
    ref: 'AirbyteCatalogDiff',
    description:
      'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  },
)

export type AirbyteCatalogDiff = Static<typeof AirbyteCatalogDiffSchema>

export const FieldDataTypeDiffSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    fieldName: Type.Optional(Type.String()),
    prev: Type.Optional(Type.String()),
    current: Type.Optional(Type.String()),
  },
  { ref: 'FieldDataTypeDiff', description: 'Field data type changed' },
)

export type FieldDataTypeDiff = Static<typeof FieldDataTypeDiffSchema>

export const ActorDefinitionRequestBodySchema = Type.Object(
  { actorDefinitionId: ActorDefinitionIdSchema, actorType: ActorTypeSchema },
  { ref: 'ActorDefinitionRequestBody', additionalProperties: false },
)

export type ActorDefinitionRequestBody = Static<typeof ActorDefinitionRequestBodySchema>

export const DbMigrationStateSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('above_target'),
    Type.Literal('below_baseline'),
    Type.Literal('baseline'),
    Type.Literal('ignored'),
    Type.Literal('missing_success'),
    Type.Literal('missing_failed'),
    Type.Literal('success'),
    Type.Literal('undone'),
    Type.Literal('available'),
    Type.Literal('failed'),
    Type.Literal('out_of_order'),
    Type.Literal('future_success'),
    Type.Literal('future_failed'),
    Type.Literal('outdated'),
    Type.Literal('superseded'),
    Type.Literal('deleted'),
  ],
  { ref: 'DbMigrationState' },
)

export type DbMigrationState = Static<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = Type.Object(
  {
    migrationType: Type.String(),
    migrationVersion: Type.String(),
    migrationDescription: Type.String(),
    migrationState: Type.Optional(DbMigrationStateSchema),
    migratedBy: Type.Optional(Type.String()),
    migratedAt: Type.Optional(Type.Integer()),
    migrationScript: Type.Optional(Type.String()),
  },
  { ref: 'DbMigrationRead' },
)

export type DbMigrationRead = Static<typeof DbMigrationReadSchema>

export const DbMigrationReadListSchema = Type.Object(
  { migrations: Type.Optional(Type.Array(DbMigrationReadSchema)) },
  { ref: 'DbMigrationReadList' },
)

export type DbMigrationReadList = Static<typeof DbMigrationReadListSchema>

export const DbMigrationExecutionReadSchema = Type.Object(
  {
    initialVersion: Type.Optional(Type.String()),
    targetVersion: Type.Optional(Type.String()),
    executedMigrations: Type.Optional(Type.Array(DbMigrationReadSchema)),
  },
  { ref: 'DbMigrationExecutionRead' },
)

export type DbMigrationExecutionRead = Static<typeof DbMigrationExecutionReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = Static<typeof OAuthInputConfigurationSchema>

export const EmbeddedSourceOauthConsentRequestSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    sourceId: Type.Optional(SourceIdSchema),
  },
  { ref: 'EmbeddedSourceOauthConsentRequest' },
)

export type EmbeddedSourceOauthConsentRequest = Static<
  typeof EmbeddedSourceOauthConsentRequestSchema
>

export const SourceOauthConsentRequestSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
    sourceId: Type.Optional(SourceIdSchema),
    requestedScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      }),
    ),
    requestedOptionalScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      }),
    ),
  },
  { ref: 'SourceOauthConsentRequest' },
)

export type SourceOauthConsentRequest = Static<typeof SourceOauthConsentRequestSchema>

export const BuilderProjectOauthConsentRequestSchema = Type.Object(
  {
    builderProjectId: ConnectorBuilderProjectIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
  },
  { ref: 'BuilderProjectOauthConsentRequest' },
)

export type BuilderProjectOauthConsentRequest = Static<
  typeof BuilderProjectOauthConsentRequestSchema
>

export const DestinationOauthConsentRequestSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.String({
      description: 'The url to redirect to after getting the user consent',
    }),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
    destinationId: Type.Optional(DestinationIdSchema),
  },
  { ref: 'DestinationOauthConsentRequest' },
)

export type DestinationOauthConsentRequest = Static<typeof DestinationOauthConsentRequestSchema>

export const OAuthConsentReadSchema = Type.Object(
  { consentUrl: Type.String() },
  { ref: 'OAuthConsentRead' },
)

export type OAuthConsentRead = Static<typeof OAuthConsentReadSchema>

export const CompleteConnectorBuilderProjectOauthRequestSchema = Type.Object(
  {
    builderProjectId: ConnectorBuilderProjectIdSchema,
    workspaceId: WorkspaceIdSchema,
    queryParams: Type.Optional(
      Type.Any({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      }),
    ),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      }),
    ),
  },
  { ref: 'CompleteConnectorBuilderProjectOauthRequest' },
)

export type CompleteConnectorBuilderProjectOauthRequest = Static<
  typeof CompleteConnectorBuilderProjectOauthRequestSchema
>

export const CompleteSourceOauthRequestSchema = Type.Object(
  {
    sourceDefinitionId: SourceDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      }),
    ),
    queryParams: Type.Optional(
      Type.Any({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      }),
    ),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
    returnSecretCoordinate: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
        default: false,
      }),
    ),
    sourceId: Type.Optional(SourceIdSchema),
    requestedScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      }),
    ),
    requestedOptionalScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      }),
    ),
  },
  { ref: 'CompleteSourceOauthRequest' },
)

export type CompleteSourceOauthRequest = Static<typeof CompleteSourceOauthRequestSchema>

export const RevokeSourceOauthTokensRequestSchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    sourceId: SourceIdSchema,
    sourceDefinitionId: SourceDefinitionIdSchema,
  },
  { ref: 'RevokeSourceOauthTokensRequest' },
)

export type RevokeSourceOauthTokensRequest = Static<typeof RevokeSourceOauthTokensRequestSchema>

export const SourceOAuthScopesRequestSchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'SourceOAuthScopesRequest' },
)

export type SourceOAuthScopesRequest = Static<typeof SourceOAuthScopesRequestSchema>

export const OAuthScopeItemSchema = Type.Object({ scope: Type.String() }, { ref: 'OAuthScopeItem' })

export type OAuthScopeItem = Static<typeof OAuthScopeItemSchema>

export const SourceOAuthScopesReadSchema = Type.Object(
  {
    scopes: Type.Array(OAuthScopeItemSchema),
    optionalScopes: Type.Array(OAuthScopeItemSchema),
    scopeJoinStrategy: Type.Optional(
      Type.Union([Type.Literal('space'), Type.Literal('comma'), Type.Literal('plus')], {
        default: 'space',
      }),
    ),
  },
  { ref: 'SourceOAuthScopesRead' },
)

export type SourceOAuthScopesRead = Static<typeof SourceOAuthScopesReadSchema>

export const CompleteDestinationOAuthRequestSchema = Type.Object(
  {
    destinationDefinitionId: DestinationDefinitionIdSchema,
    workspaceId: WorkspaceIdSchema,
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
      }),
    ),
    queryParams: Type.Optional(
      Type.Any({
        description:
          'The query parameters present in the redirect URL after a user granted consent e.g auth code',
      }),
    ),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
    destinationId: Type.Optional(DestinationIdSchema),
  },
  { ref: 'CompleteDestinationOAuthRequest' },
)

export type CompleteDestinationOAuthRequest = Static<typeof CompleteDestinationOAuthRequestSchema>

export const CompleteOAuthResponseSchema = Type.Object(
  {
    request_succeeded: Type.Boolean(),
    request_error: Type.Optional(Type.String()),
    auth_payload: Type.Any(),
  },
  { ref: 'CompleteOAuthResponse' },
)

export type CompleteOAuthResponse = Static<typeof CompleteOAuthResponseSchema>

export const SetInstancewideSourceOauthParamsRequestBodySchema = Type.Object(
  { sourceDefinitionId: SourceDefinitionIdSchema, params: Type.Any() },
  { ref: 'SetInstancewideSourceOauthParamsRequestBody' },
)

export type SetInstancewideSourceOauthParamsRequestBody = Static<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = Type.Object(
  { destinationDefinitionId: DestinationDefinitionIdSchema, params: Type.Any() },
  { ref: 'SetInstancewideDestinationOauthParamsRequestBody' },
)

export type SetInstancewideDestinationOauthParamsRequestBody = Static<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const WorkspaceOverrideOauthParamsRequestBodySchema = Type.Object(
  {
    definitionId: Type.String({ format: 'uuid' }),
    params: Type.Any(),
    workspaceId: WorkspaceIdSchema,
    actorType: ActorTypeSchema,
  },
  { ref: 'WorkspaceOverrideOauthParamsRequestBody' },
)

export type WorkspaceOverrideOauthParamsRequestBody = Static<
  typeof WorkspaceOverrideOauthParamsRequestBodySchema
>

export const WebBackendCheckUpdatesReadSchema = Type.Object(
  { destinationDefinitions: Type.Integer(), sourceDefinitions: Type.Integer() },
  {
    ref: 'WebBackendCheckUpdatesRead',
    description: 'Summary of source and destination definitions that could be updated',
  },
)

export type WebBackendCheckUpdatesRead = Static<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendValidateMappersRequestBodySchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    streamDescriptor: StreamDescriptorSchema,
    mappers: Type.Array(ConfiguredStreamMapperSchema, {
      description:
        'Mappers that should be applied to the stream before writing to the destination.',
    }),
  },
  { ref: 'WebBackendValidateMappersRequestBody' },
)

export type WebBackendValidateMappersRequestBody = Static<
  typeof WebBackendValidateMappersRequestBodySchema
>

export const FieldSpecSchema = Type.Object(
  {
    name: Type.String(),
    isSelectedPrimaryKey: Type.Boolean(),
    isSelectedCursor: Type.Boolean(),
    type: Type.Union([
      Type.Literal('STRING'),
      Type.Literal('BOOLEAN'),
      Type.Literal('DATE'),
      Type.Literal('TIMESTAMP_WITHOUT_TIMEZONE'),
      Type.Literal('TIMESTAMP_WITH_TIMEZONE'),
      Type.Literal('TIME_WITHOUT_TIMEZONE'),
      Type.Literal('TIME_WITH_TIMEZONE'),
      Type.Literal('INTEGER'),
      Type.Literal('NUMBER'),
      Type.Literal('ARRAY'),
      Type.Literal('OBJECT'),
      Type.Literal('MULTI'),
      Type.Literal('UNKNOWN'),
    ]),
  },
  { ref: 'FieldSpec' },
)

export type FieldSpec = Static<typeof FieldSpecSchema>

export const MapperValidationErrorTypeSchema = Type.Union(
  [
    Type.Literal('MISSING_MAPPER'),
    Type.Literal('INVALID_MAPPER_CONFIG'),
    Type.Literal('FIELD_NOT_FOUND'),
    Type.Literal('FIELD_ALREADY_EXISTS'),
  ],
  { ref: 'MapperValidationErrorType' },
)

export type MapperValidationErrorType = Static<typeof MapperValidationErrorTypeSchema>

export const MapperValidationErrorSchema = Type.Object(
  { type: MapperValidationErrorTypeSchema, message: Type.String() },
  { ref: 'MapperValidationError' },
)

export type MapperValidationError = Static<typeof MapperValidationErrorSchema>

export const MapperValidationResultSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    outputFields: Type.Array(FieldSpecSchema),
    inputFields: Type.Array(FieldSpecSchema),
    validationError: Type.Optional(MapperValidationErrorSchema),
  },
  { ref: 'MapperValidationResult' },
)

export type MapperValidationResult = Static<typeof MapperValidationResultSchema>

export const WebBackendValidateMappersResponseSchema = Type.Object(
  {
    initialFields: Type.Array(FieldSpecSchema),
    outputFields: Type.Array(FieldSpecSchema),
    mappers: Type.Array(MapperValidationResultSchema),
  },
  { ref: 'WebBackendValidateMappersResponse' },
)

export type WebBackendValidateMappersResponse = Static<
  typeof WebBackendValidateMappersResponseSchema
>

export const WebBackendConnectionListSortKeySchema = Type.Union(
  [
    Type.Literal('connectionName_asc'),
    Type.Literal('connectionName_desc'),
    Type.Literal('sourceName_asc'),
    Type.Literal('sourceName_desc'),
    Type.Literal('destinationName_asc'),
    Type.Literal('destinationName_desc'),
    Type.Literal('lastSync_asc'),
    Type.Literal('lastSync_desc'),
  ],
  {
    ref: 'WebBackendConnectionListSortKey',
    description: 'Available sort keys for connection list pagination',
  },
)

export type WebBackendConnectionListSortKey = Static<typeof WebBackendConnectionListSortKeySchema>

export const WebBackendConnectionListFiltersSchema = Type.Object(
  {
    sourceDefinitionIds: Type.Optional(
      Type.Array(SourceDefinitionIdSchema, {
        description: 'Filter connections by source connector definition types',
      }),
    ),
    destinationDefinitionIds: Type.Optional(
      Type.Array(DestinationDefinitionIdSchema, {
        description: 'Filter connections by destination connector definition types',
      }),
    ),
    statuses: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('healthy'),
          Type.Literal('failed'),
          Type.Literal('running'),
          Type.Literal('paused'),
        ]),
        { description: 'Filter connections by their current sync status' },
      ),
    ),
    states: Type.Optional(
      Type.Array(ActorStatusSchema, {
        description: 'Filter connections by their active/inactive state',
      }),
    ),
    tagIds: Type.Optional(Type.Array(TagIdSchema, { description: 'Filter connections by tags' })),
    searchTerm: Type.Optional(
      Type.String({
        description:
          'Search term to filter connections by name, source name, destination name, etc.',
      }),
    ),
    onDemandEnabled: Type.Optional(
      Type.Boolean({
        description: 'Filter connections by whether on-demand capacity fallback is enabled',
      }),
    ),
  },
  { ref: 'WebBackendConnectionListFilters' },
)

export type WebBackendConnectionListFilters = Static<typeof WebBackendConnectionListFiltersSchema>

export const WebBackendConnectionListRequestBodySchema = Type.Object(
  {
    workspaceId: WorkspaceIdSchema,
    sourceId: Type.Optional(Type.Array(SourceIdSchema)),
    destinationId: Type.Optional(Type.Array(DestinationIdSchema)),
    cursor: Type.Optional(ConnectionIdSchema),
    sortKey: Type.Optional(WebBackendConnectionListSortKeySchema),
    filters: Type.Optional(WebBackendConnectionListFiltersSchema),
    pageSize: Type.Optional(
      Type.Integer({ description: 'Number of connections to return in the list' }),
    ),
  },
  { ref: 'WebBackendConnectionListRequestBody' },
)

export type WebBackendConnectionListRequestBody = Static<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionListItemSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    name: Type.String(),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    source: SourceSnippetReadSchema,
    destination: DestinationSnippetReadSchema,
    latestSyncJobCreatedAt: Type.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: Type.Optional(JobStatusSchema),
    isSyncing: Type.Boolean(),
    schemaChange: SchemaChangeSchema,
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: Type.Array(TagSchema),
    onDemandEnabled: Type.Boolean({
      description:
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  },
  {
    ref: 'WebBackendConnectionListItem',
    description: 'Information about a connection that shows up in the connection list view.',
  },
)

export type WebBackendConnectionListItem = Static<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionReadSchema = Type.Object(
  {
    connectionId: ConnectionIdSchema,
    name: Type.String(),
    namespaceDefinition: Type.Optional(NamespaceDefinitionTypeSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      }),
    ),
    sourceId: SourceIdSchema,
    destinationId: DestinationIdSchema,
    syncCatalog: AirbyteCatalogSchema,
    schedule: Type.Optional(ConnectionScheduleSchema),
    scheduleType: Type.Optional(ConnectionScheduleTypeSchema),
    scheduleData: Type.Optional(ConnectionScheduleDataSchema),
    status: ConnectionStatusSchema,
    statusReason: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Optional reason explaining the current state of the connection',
        }),
        Type.Null(),
      ]),
    ),
    operationIds: Type.Optional(Type.Array(OperationIdSchema)),
    source: SourceReadSchema,
    destination: DestinationReadSchema,
    operations: Type.Optional(Type.Array(OperationReadSchema)),
    latestSyncJobCreatedAt: Type.Optional(JobCreatedAtSchema),
    latestSyncJobStatus: Type.Optional(JobStatusSchema),
    isSyncing: Type.Boolean(),
    resourceRequirements: Type.Optional(ResourceRequirementsSchema),
    catalogId: Type.Optional(Type.String({ format: 'uuid' })),
    destinationCatalogId: Type.Optional(Type.String({ format: 'uuid' })),
    catalogDiff: Type.Optional(CatalogDiffSchema),
    dataplaneGroupId: Type.Optional(Type.String({ format: 'uuid' })),
    schemaChange: SchemaChangeSchema,
    notifySchemaChanges: Type.Boolean(),
    notifySchemaChangesByEmail: Type.Boolean(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
    createdAt: Type.Optional(Type.Integer()),
    backfillPreference: Type.Optional(SchemaChangeBackfillPreferenceSchema),
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: Type.Array(TagSchema),
    onDemandEnabled: Type.Boolean({
      description:
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    }),
  },
  { ref: 'WebBackendConnectionRead' },
)

export type WebBackendConnectionRead = Static<typeof WebBackendConnectionReadSchema>

export const WebBackendDescribeCronExpressionRequestBodySchema = Type.Object(
  { cronExpression: Type.String() },
  { ref: 'WebBackendDescribeCronExpressionRequestBody' },
)

export type WebBackendDescribeCronExpressionRequestBody = Static<
  typeof WebBackendDescribeCronExpressionRequestBodySchema
>

export const WebBackendCronExpressionDescriptionSchema = Type.Object(
  {
    cronExpression: Type.String(),
    description: Type.String(),
    nextExecutions: Type.Array(
      Type.Integer({ description: 'Unix timestamp of a scheduled execution' }),
      { description: 'Array of Unix timestamps for the next execution times' },
    ),
  },
  { ref: 'WebBackendCronExpressionDescription' },
)

export type WebBackendCronExpressionDescription = Static<
  typeof WebBackendCronExpressionDescriptionSchema
>

export const WebBackendConnectionReadListSchema = Type.Object(
  {
    connections: Type.Array(WebBackendConnectionListItemSchema),
    page_size: Type.Optional(Type.Integer()),
    num_connections: Type.Optional(Type.Integer()),
  },
  { ref: 'WebBackendConnectionReadList' },
)

export type WebBackendConnectionReadList = Static<typeof WebBackendConnectionReadListSchema>

export const AirbyteArchiveSchema = Type.String({
  ref: 'AirbyteArchive',
  description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database',
})

export type AirbyteArchive = Static<typeof AirbyteArchiveSchema>

export const ImportReadSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'ImportRead' },
)

export type ImportRead = Static<typeof ImportReadSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', format: 'uuid' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const UploadReadSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('succeeded'), Type.Literal('failed')]),
    resourceId: Type.Optional(ResourceIdSchema),
  },
  { ref: 'UploadRead' },
)

export type UploadRead = Static<typeof UploadReadSchema>

export const ImportRequestBodySchema = Type.Object(
  { resourceId: ResourceIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'ImportRequestBody' },
)

export type ImportRequestBody = Static<typeof ImportRequestBodySchema>

export const WorkflowIdSchema = Type.String({ ref: 'WorkflowId' })

export type WorkflowId = Static<typeof WorkflowIdSchema>

export const SaveStatsRequestBodySchema = Type.Object(
  {
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    stats: AttemptStatsSchema,
    streamStats: Type.Optional(Type.Array(AttemptStreamStatsSchema)),
    connectionId: Type.Optional(ConnectionIdSchema),
  },
  { ref: 'SaveStatsRequestBody' },
)

export type SaveStatsRequestBody = Static<typeof SaveStatsRequestBodySchema>

export const StreamAttemptMetadataSchema = Type.Object(
  {
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    wasBackfilled: Type.Boolean(),
    wasResumed: Type.Boolean(),
  },
  { ref: 'StreamAttemptMetadata' },
)

export type StreamAttemptMetadata = Static<typeof StreamAttemptMetadataSchema>

export const SaveStreamAttemptMetadataRequestBodySchema = Type.Object(
  {
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    streamMetadata: Type.Optional(Type.Array(StreamAttemptMetadataSchema)),
    stats: Type.Unknown(),
  },
  { ref: 'SaveStreamAttemptMetadataRequestBody' },
)

export type SaveStreamAttemptMetadataRequestBody = Static<
  typeof SaveStreamAttemptMetadataRequestBodySchema
>

export const AttemptSyncConfigSchema = Type.Object(
  {
    sourceConfiguration: SourceConfigurationSchema,
    destinationConfiguration: DestinationConfigurationSchema,
    state: Type.Optional(ConnectionStateSchema),
  },
  { ref: 'AttemptSyncConfig' },
)

export type AttemptSyncConfig = Static<typeof AttemptSyncConfigSchema>

export const SaveAttemptSyncConfigRequestBodySchema = Type.Object(
  { jobId: JobIdSchema, attemptNumber: AttemptNumberSchema, syncConfig: AttemptSyncConfigSchema },
  { ref: 'SaveAttemptSyncConfigRequestBody' },
)

export type SaveAttemptSyncConfigRequestBody = Static<typeof SaveAttemptSyncConfigRequestBodySchema>

export const GetAttemptStatsRequestBodySchema = Type.Object(
  { jobId: JobIdSchema, attemptNumber: AttemptNumberSchema },
  { ref: 'GetAttemptStatsRequestBody' },
)

export type GetAttemptStatsRequestBody = Static<typeof GetAttemptStatsRequestBodySchema>

export const InternalOperationResultSchema = Type.Object(
  { succeeded: Type.Boolean() },
  { ref: 'InternalOperationResult' },
)

export type InternalOperationResult = Static<typeof InternalOperationResultSchema>

export const DiscoverCatalogResultSchema = Type.Object(
  { catalogId: Type.String({ format: 'uuid' }) },
  { ref: 'DiscoverCatalogResult' },
)

export type DiscoverCatalogResult = Static<typeof DiscoverCatalogResultSchema>

export const StreamStatusIdSchema = Type.String({ ref: 'StreamStatusId', format: 'uuid' })

export type StreamStatusId = Static<typeof StreamStatusIdSchema>

export const StreamStatusRunStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('RUNNING'),
    Type.Literal('COMPLETE'),
    Type.Literal('INCOMPLETE'),
    Type.Literal('RATE_LIMITED'),
  ],
  {
    ref: 'StreamStatusRunState',
    description:
      'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  },
)

export type StreamStatusRunState = Static<typeof StreamStatusRunStateSchema>

export const StreamStatusIncompleteRunCauseSchema = Type.Union(
  [Type.Literal('FAILED'), Type.Literal('CANCELED')],
  {
    ref: 'StreamStatusIncompleteRunCause',
    description:
      'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  },
)

export type StreamStatusIncompleteRunCause = Static<typeof StreamStatusIncompleteRunCauseSchema>

export const StreamStatusJobTypeSchema = Type.Union([Type.Literal('SYNC'), Type.Literal('RESET')], {
  ref: 'StreamStatusJobType',
})

export type StreamStatusJobType = Static<typeof StreamStatusJobTypeSchema>

export const StreamStatusRateLimitedMetadataSchema = Type.Object(
  { quotaReset: Type.Optional(Type.Integer()) },
  { ref: 'StreamStatusRateLimitedMetadata' },
)

export type StreamStatusRateLimitedMetadata = Static<typeof StreamStatusRateLimitedMetadataSchema>

export const StreamStatusListRequestBodySchema = Type.Object(
  {
    attemptNumber: Type.Optional(AttemptNumberSchema),
    connectionId: Type.Optional(ConnectionIdSchema),
    jobId: Type.Optional(JobIdSchema),
    jobType: Type.Optional(StreamStatusJobTypeSchema),
    pagination: PaginationSchema,
    streamName: Type.Optional(Type.String()),
    streamNamespace: Type.Optional(Type.String()),
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'StreamStatusListRequestBody' },
)

export type StreamStatusListRequestBody = Static<typeof StreamStatusListRequestBodySchema>

export const StreamStatusCreateRequestBodySchema = Type.Object(
  {
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    jobId: JobIdSchema,
    incompleteRunCause: Type.Optional(StreamStatusIncompleteRunCauseSchema),
    jobType: StreamStatusJobTypeSchema,
    runState: StreamStatusRunStateSchema,
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    transitionedAt: Type.Integer(),
    workspaceId: WorkspaceIdSchema,
    metadata: Type.Optional(StreamStatusRateLimitedMetadataSchema),
  },
  { ref: 'StreamStatusCreateRequestBody' },
)

export type StreamStatusCreateRequestBody = Static<typeof StreamStatusCreateRequestBodySchema>

export const StreamStatusUpdateRequestBodySchema = Type.Intersect(
  [StreamStatusCreateRequestBodySchema, Type.Object({ id: StreamStatusIdSchema })],
  { ref: 'StreamStatusUpdateRequestBody' },
)

export type StreamStatusUpdateRequestBody = Static<typeof StreamStatusUpdateRequestBodySchema>

export const AuthConfigurationSchema = Type.Object(
  {
    mode: Type.Union([Type.Literal('none'), Type.Literal('simple'), Type.Literal('oidc')]),
    clientId: Type.Optional(Type.String({ default: 'airbyte-webapp' })),
    defaultRealm: Type.Optional(Type.String({ default: 'airbyte' })),
    authorizationServerUrl: Type.Optional(Type.String()),
    audience: Type.Optional(Type.String()),
    extraScopes: Type.Optional(Type.String()),
  },
  { ref: 'AuthConfiguration' },
)

export type AuthConfiguration = Static<typeof AuthConfigurationSchema>

export const InstanceConfigurationResponseSchema = Type.Object(
  {
    edition: Type.Union([Type.Literal('community'), Type.Literal('pro'), Type.Literal('trial')]),
    version: Type.String({ description: 'release version for the corresponding edition' }),
    auth: AuthConfigurationSchema,
    airbyteUrl: Type.String(),
    initialSetupComplete: Type.Boolean(),
    defaultUserId: Type.String({ format: 'uuid' }),
    defaultOrganizationId: Type.String({ format: 'uuid' }),
    defaultOrganizationEmail: Type.String({ format: 'email' }),
    defaultWorkspaceId: Type.Optional(Type.String({ format: 'uuid' })),
    trackingStrategy: Type.Union([Type.Literal('logging'), Type.Literal('segment')]),
  },
  { ref: 'InstanceConfigurationResponse' },
)

export type InstanceConfigurationResponse = Static<typeof InstanceConfigurationResponseSchema>

export const InstanceConfigurationSetupRequestBodySchema = Type.Object(
  {
    email: Type.String(),
    anonymousDataCollection: Type.Boolean(),
    initialSetupComplete: Type.Boolean(),
    displaySetupWizard: Type.Boolean(),
    userName: Type.Optional(
      Type.String({
        description:
          "Optional name of the user to create. Defaults to 'Default User' if not specified.",
      }),
    ),
    organizationName: Type.Optional(
      Type.String({
        description:
          "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
      }),
    ),
  },
  { ref: 'InstanceConfigurationSetupRequestBody' },
)

export type InstanceConfigurationSetupRequestBody = Static<
  typeof InstanceConfigurationSetupRequestBodySchema
>

export const StreamStatusReadSchema = Type.Object(
  {
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    id: StreamStatusIdSchema,
    jobId: JobIdSchema,
    incompleteRunCause: Type.Optional(StreamStatusIncompleteRunCauseSchema),
    jobType: StreamStatusJobTypeSchema,
    runState: StreamStatusRunStateSchema,
    streamName: Type.String(),
    streamNamespace: Type.Optional(Type.String()),
    transitionedAt: Type.Integer(),
    workspaceId: WorkspaceIdSchema,
    metadata: Type.Optional(StreamStatusRateLimitedMetadataSchema),
  },
  { ref: 'StreamStatusRead' },
)

export type StreamStatusRead = Static<typeof StreamStatusReadSchema>

export const WebappConfigResponseSchema = Type.Object(
  {
    version: Type.String(),
    edition: Type.String(),
    datadogApplicationId: Type.Optional(Type.String()),
    datadogClientToken: Type.Optional(Type.String()),
    datadogSite: Type.Optional(Type.String()),
    datadogService: Type.Optional(Type.String()),
    datadogEnv: Type.Optional(Type.String()),
    hockeystackApiKey: Type.Optional(Type.String()),
    keycloakBaseUrl: Type.Optional(Type.String()),
    launchdarklyKey: Type.Optional(Type.String()),
    osanoKey: Type.Optional(Type.String()),
    segmentToken: Type.Optional(Type.String()),
    sonarApiUrl: Type.Optional(Type.String()),
    coralAgentsApiUrl: Type.Optional(Type.String()),
    zendeskKey: Type.Optional(Type.String()),
    fullstoryGuidesOrgId: Type.Optional(Type.String()),
  },
  { ref: 'WebappConfigResponse' },
)

export type WebappConfigResponse = Static<typeof WebappConfigResponseSchema>

export const StreamStatusReadListSchema = Type.Object(
  { streamStatuses: Type.Optional(Type.Array(StreamStatusReadSchema)) },
  { ref: 'StreamStatusReadList' },
)

export type StreamStatusReadList = Static<typeof StreamStatusReadListSchema>

export const NotificationWebhookConfigValidationRequestBodySchema = Type.Object(
  {
    slackConfiguration: SlackNotificationConfigurationSchema,
    notificationTrigger: Type.Optional(NotificationTriggerSchema),
    NotificationTrigger: Type.Unknown(),
  },
  { ref: 'NotificationWebhookConfigValidationRequestBody' },
)

export type NotificationWebhookConfigValidationRequestBody = Static<
  typeof NotificationWebhookConfigValidationRequestBodySchema
>

export const RetryStateReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    connectionId: ConnectionIdSchema,
    jobId: JobIdSchema,
    successiveCompleteFailures: Type.Integer(),
    totalCompleteFailures: Type.Integer(),
    successivePartialFailures: Type.Integer(),
    totalPartialFailures: Type.Integer(),
  },
  { ref: 'RetryStateRead' },
)

export type RetryStateRead = Static<typeof RetryStateReadSchema>

export const JobRetryStateRequestBodySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    connectionId: ConnectionIdSchema,
    jobId: JobIdSchema,
    successiveCompleteFailures: Type.Integer(),
    totalCompleteFailures: Type.Integer(),
    successivePartialFailures: Type.Integer(),
    totalPartialFailures: Type.Integer(),
  },
  { ref: 'JobRetryStateRequestBody' },
)

export type JobRetryStateRequestBody = Static<typeof JobRetryStateRequestBodySchema>

export const ListWorkspacesInOrganizationRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    pagination: Type.Optional(PaginationSchema),
    nameContains: Type.Optional(Type.String()),
  },
  { ref: 'ListWorkspacesInOrganizationRequestBody' },
)

export type ListWorkspacesInOrganizationRequestBody = Static<
  typeof ListWorkspacesInOrganizationRequestBodySchema
>

export const ListWorkspacesByUserRequestBodySchema = Type.Object(
  {
    userId: Type.String({ format: 'uuid' }),
    pagination: Type.Optional(PaginationSchema),
    nameContains: Type.Optional(Type.String()),
  },
  { ref: 'ListWorkspacesByUserRequestBody' },
)

export type ListWorkspacesByUserRequestBody = Static<typeof ListWorkspacesByUserRequestBodySchema>

export const WorkspaceUserReadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Caption name for the user' })),
    userId: UserIdSchema,
    isDefaultWorkspace: Type.Optional(Type.Boolean()),
    email: Type.String({ format: 'email' }),
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    workspaceId: WorkspaceIdSchema,
  },
  { ref: 'WorkspaceUserRead' },
)

export type WorkspaceUserRead = Static<typeof WorkspaceUserReadSchema>

export const WorkspaceUserReadListSchema = Type.Object(
  { users: Type.Array(WorkspaceUserReadSchema) },
  { ref: 'WorkspaceUserReadList' },
)

export type WorkspaceUserReadList = Static<typeof WorkspaceUserReadListSchema>

export const UserWithPermissionInfoReadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Caption name for the user' })),
    userId: Type.Optional(UserIdSchema),
    email: Type.Optional(Type.String({ format: 'email' })),
    permissionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'UserWithPermissionInfoRead' },
)

export type UserWithPermissionInfoRead = Static<typeof UserWithPermissionInfoReadSchema>

export const UserWithPermissionInfoReadListSchema = Type.Object(
  { users: Type.Array(UserWithPermissionInfoReadSchema) },
  { ref: 'UserWithPermissionInfoReadList' },
)

export type UserWithPermissionInfoReadList = Static<typeof UserWithPermissionInfoReadListSchema>

export const WorkspaceUserAccessInfoReadSchema = Type.Object(
  {
    userId: UserIdSchema,
    userEmail: Type.String({ format: 'email' }),
    userName: Type.String(),
    workspaceId: WorkspaceIdSchema,
    workspacePermission: Type.Optional(PermissionReadSchema),
    organizationPermission: Type.Optional(PermissionReadSchema),
  },
  {
    ref: 'WorkspaceUserAccessInfoRead',
    description:
      "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  },
)

export type WorkspaceUserAccessInfoRead = Static<typeof WorkspaceUserAccessInfoReadSchema>

export const WorkspaceUserAccessInfoReadListSchema = Type.Object(
  { usersWithAccess: Type.Array(WorkspaceUserAccessInfoReadSchema) },
  { ref: 'WorkspaceUserAccessInfoReadList' },
)

export type WorkspaceUserAccessInfoReadList = Static<typeof WorkspaceUserAccessInfoReadListSchema>

export const InvalidInputPropertySchema = Type.Object(
  {
    propertyPath: Type.String(),
    invalidValue: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'InvalidInputProperty' },
)

export type InvalidInputProperty = Static<typeof InvalidInputPropertySchema>

export const DeploymentMetadataReadSchema = Type.Object(
  { id: Type.String({ format: 'uuid' }), mode: Type.String(), version: Type.String() },
  { ref: 'DeploymentMetadataRead' },
)

export type DeploymentMetadataRead = Static<typeof DeploymentMetadataReadSchema>

export const TagListRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema },
  { ref: 'TagListRequestBody' },
)

export type TagListRequestBody = Static<typeof TagListRequestBodySchema>

export const TagUpdateRequestBodySchema = Type.Object(
  { tagId: TagIdSchema, workspaceId: WorkspaceIdSchema, name: Type.String(), color: Type.String() },
  { ref: 'TagUpdateRequestBody' },
)

export type TagUpdateRequestBody = Static<typeof TagUpdateRequestBodySchema>

export const TagDeleteRequestBodySchema = Type.Object(
  { tagId: TagIdSchema, workspaceId: WorkspaceIdSchema },
  { ref: 'TagDeleteRequestBody' },
)

export type TagDeleteRequestBody = Static<typeof TagDeleteRequestBodySchema>

export const TagCreateRequestBodySchema = Type.Object(
  { workspaceId: WorkspaceIdSchema, name: Type.String(), color: Type.String() },
  { ref: 'TagCreateRequestBody' },
)

export type TagCreateRequestBody = Static<typeof TagCreateRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    rootCauseExceptionClassName: Type.Optional(Type.String()),
    rootCauseExceptionStack: Type.Optional(Type.Array(Type.String())),
    errorId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'NotFoundKnownExceptionInfo' },
)

export type NotFoundKnownExceptionInfo = Static<typeof NotFoundKnownExceptionInfoSchema>

export const KnownExceptionInfoSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Absent when the underlying exception has no message.' }),
    ),
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    rootCauseExceptionClassName: Type.Optional(Type.String()),
    rootCauseExceptionStack: Type.Optional(Type.Array(Type.String())),
    details: Type.Optional(Type.Object({})),
    errorId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'KnownExceptionInfo' },
)

export type KnownExceptionInfo = Static<typeof KnownExceptionInfoSchema>

export const InvalidInputExceptionInfoSchema = Type.Object(
  {
    message: Type.String(),
    exceptionClassName: Type.Optional(Type.String()),
    exceptionStack: Type.Optional(Type.Array(Type.String())),
    validationErrors: Type.Array(InvalidInputPropertySchema),
  },
  { ref: 'InvalidInputExceptionInfo' },
)

export type InvalidInputExceptionInfo = Static<typeof InvalidInputExceptionInfoSchema>

export const ConnectionJobRequestBodySchema = Type.Object(
  { connectionId: ConnectionIdSchema, jobId: JobIdSchema },
  { ref: 'ConnectionJobRequestBody' },
)

export type ConnectionJobRequestBody = Static<typeof ConnectionJobRequestBodySchema>

export const PersistCancelJobRequestBodySchema = Type.Object(
  {
    attemptFailureSummary: Type.Object(
      {},
      { description: 'Attempt failure summary serialized as a raw object' },
    ),
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    jobId: JobIdSchema,
  },
  { ref: 'PersistCancelJobRequestBody' },
)

export type PersistCancelJobRequestBody = Static<typeof PersistCancelJobRequestBodySchema>

export const BooleanReadSchema = Type.Object({ value: Type.Boolean() }, { ref: 'BooleanRead' })

export type BooleanRead = Static<typeof BooleanReadSchema>

export const SecretStorageTypeSchema = Type.Union(
  [
    Type.Literal('local_testing'),
    Type.Literal('google_secret_manager'),
    Type.Literal('vault'),
    Type.Literal('aws_secrets_manager'),
    Type.Literal('azure_key_vault'),
  ],
  { ref: 'SecretStorageType' },
)

export type SecretStorageType = Static<typeof SecretStorageTypeSchema>

export const SecretPersistenceConfigurationJsonSchema = Type.Object(
  {},
  { ref: 'SecretPersistenceConfigurationJson' },
)

export type SecretPersistenceConfigurationJson = Static<
  typeof SecretPersistenceConfigurationJsonSchema
>

export const SecretStorageCreateRequestBodySchema = Type.Object(
  {
    descriptor: Type.String(),
    secretStorageType: SecretStorageTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: Type.Optional(SecretPersistenceConfigurationJsonSchema),
    isConfiguredFromEnvironment: Type.Optional(Type.Boolean()),
  },
  {
    ref: 'SecretStorageCreateRequestBody',
    description: 'Object representing a secret storage create request',
  },
)

export type SecretStorageCreateRequestBody = Static<typeof SecretStorageCreateRequestBodySchema>

export const SecretStorageListRequestBodySchema = Type.Object(
  { scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema },
  { ref: 'SecretStorageListRequestBody', description: 'Request body for listing secret storage' },
)

export type SecretStorageListRequestBody = Static<typeof SecretStorageListRequestBodySchema>

export const SecretPersistenceTypeSchema = Type.Union(
  [
    Type.Literal('testing'),
    Type.Literal('google'),
    Type.Literal('vault'),
    Type.Literal('aws'),
    Type.Literal('azure'),
  ],
  { ref: 'SecretPersistenceType' },
)

export type SecretPersistenceType = Static<typeof SecretPersistenceTypeSchema>

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = Type.Object(
  {
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: Type.Object({}),
    scope: ScopeTypeSchema,
    scopeId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'CreateOrUpdateSecretsPersistenceConfigRequestBody',
    description: 'Object representing a secret persistence configuration create/update request',
  },
)

export type CreateOrUpdateSecretsPersistenceConfigRequestBody = Static<
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema
>

export const SecretPersistenceConfigSchema = Type.Object(
  {
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: SecretPersistenceConfigurationJsonSchema,
    scopeType: ScopeTypeSchema,
    scopeId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'SecretPersistenceConfig',
    description: 'Object representing a secret persistence configuration',
  },
)

export type SecretPersistenceConfig = Static<typeof SecretPersistenceConfigSchema>

export const SecretPersistenceConfigGetRequestBodySchema = Type.Object(
  { scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema },
  {
    ref: 'SecretPersistenceConfigGetRequestBody',
    description: 'Request body for getting secret persistence config',
  },
)

export type SecretPersistenceConfigGetRequestBody = Static<
  typeof SecretPersistenceConfigGetRequestBodySchema
>

export const SecretStorageIdSchema = Type.String({ ref: 'SecretStorageId', format: 'uuid' })

export type SecretStorageId = Static<typeof SecretStorageIdSchema>

export const SecretStorageIdRequestBodySchema = Type.Object(
  { secretStorageId: SecretStorageIdSchema },
  { ref: 'SecretStorageIdRequestBody', description: 'Request body containing a secret storage ID' },
)

export type SecretStorageIdRequestBody = Static<typeof SecretStorageIdRequestBodySchema>

export const MigrateSecretStorageRequestBodySchema = Type.Object(
  {
    fromSecretStorageId: SecretStorageIdSchema,
    toSecretStorageId: SecretStorageIdSchema,
    scopeType: ScopeTypeSchema,
    scopeId: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'MigrateSecretStorageRequestBody',
    description: 'Request body for migrating secret storage',
  },
)

export type MigrateSecretStorageRequestBody = Static<typeof MigrateSecretStorageRequestBodySchema>

export const SecretStorageReadSchema = Type.Object(
  {
    id: SecretStorageIdSchema,
    descriptor: Type.Optional(Type.String()),
    secretStorageType: SecretStorageTypeSchema,
    isConfiguredFromEnvironment: Type.Boolean(),
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: Type.Optional(SecretPersistenceConfigurationJsonSchema),
  },
  { ref: 'SecretStorageRead', description: 'Object representing a secret storage' },
)

export type SecretStorageRead = Static<typeof SecretStorageReadSchema>

export const SecretStorageReadListSchema = Type.Object(
  { secretStorages: Type.Array(SecretStorageReadSchema) },
  { ref: 'SecretStorageReadList', description: 'Object representing a list of secret storages' },
)

export type SecretStorageReadList = Static<typeof SecretStorageReadListSchema>

export const ApplicationCreateSchema = Type.Object(
  { name: Type.String() },
  { ref: 'ApplicationCreate' },
)

export type ApplicationCreate = Static<typeof ApplicationCreateSchema>

export const ApplicationIdSchema = Type.String({ ref: 'ApplicationId', format: 'uuid' })

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const ApplicationIdRequestBodySchema = Type.Object(
  { applicationId: ApplicationIdSchema, includeTombstone: Type.Optional(Type.Boolean()) },
  { ref: 'ApplicationIdRequestBody' },
)

export type ApplicationIdRequestBody = Static<typeof ApplicationIdRequestBodySchema>

export const ApplicationReadSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    clientId: Type.String(),
    clientSecret: Type.String(),
    createdAt: Type.Integer(),
  },
  { ref: 'ApplicationRead' },
)

export type ApplicationRead = Static<typeof ApplicationReadSchema>

export const ApplicationReadListSchema = Type.Object(
  { applications: Type.Array(ApplicationReadSchema) },
  { ref: 'ApplicationReadList' },
)

export type ApplicationReadList = Static<typeof ApplicationReadListSchema>

export const ApplicationTokenRequestSchema = Type.Object(
  { client_id: Type.String(), client_secret: Type.String() },
  { ref: 'ApplicationTokenRequest' },
)

export type ApplicationTokenRequest = Static<typeof ApplicationTokenRequestSchema>

export const ApplicationTokenRequestWithGrantSchema = Type.Object(
  {
    client_id: Type.String(),
    client_secret: Type.String(),
    'grant-type': Type.Optional(Type.Literal('client_credentials')),
    grant_type: Type.Unknown(),
  },
  { ref: 'ApplicationTokenRequestWithGrant' },
)

export type ApplicationTokenRequestWithGrant = Static<typeof ApplicationTokenRequestWithGrantSchema>

export const AccessTokenSchema = Type.Object(
  { access_token: Type.String() },
  { ref: 'AccessToken' },
)

export type AccessToken = Static<typeof AccessTokenSchema>

export const PublicAccessTokenResponseSchema = Type.Object(
  { access_token: Type.String(), token_type: Type.Literal('Bearer'), expires_in: Type.Integer() },
  { ref: 'PublicAccessTokenResponse' },
)

export type PublicAccessTokenResponse = Static<typeof PublicAccessTokenResponseSchema>

export const UserInvitationCreateRequestBodySchema = Type.Object(
  {
    invitedEmail: Type.String({ format: 'email' }),
    permissionType: PermissionTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: Type.String({ format: 'uuid' }),
  },
  { ref: 'UserInvitationCreateRequestBody' },
)

export type UserInvitationCreateRequestBody = Static<typeof UserInvitationCreateRequestBodySchema>

export const UserInvitationCreateResponseSchema = Type.Object(
  {
    directlyAdded: Type.Optional(
      Type.Boolean({
        description:
          'True if the request resulted in the user being directly added, without a created invitation.',
      }),
    ),
  },
  { ref: 'UserInvitationCreateResponse' },
)

export type UserInvitationCreateResponse = Static<typeof UserInvitationCreateResponseSchema>

export const UserInvitationStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('accepted'),
    Type.Literal('cancelled'),
    Type.Literal('declined'),
  ],
  { ref: 'UserInvitationStatus' },
)

export type UserInvitationStatus = Static<typeof UserInvitationStatusSchema>

export const UserInvitationAdminReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    inviterUserId: Type.String({ format: 'uuid' }),
    invitedEmail: Type.String({ format: 'email' }),
    scopeId: Type.String({ format: 'uuid' }),
    scopeType: ScopeTypeSchema,
    permissionType: PermissionTypeSchema,
    status: UserInvitationStatusSchema,
    createdAt: Type.Integer(),
    updatedAt: Type.Integer(),
  },
  { ref: 'UserInvitationAdminRead' },
)

export type UserInvitationAdminRead = Static<typeof UserInvitationAdminReadSchema>

export const UserInvitationListRequestBodySchema = Type.Object(
  { scopeType: ScopeTypeSchema, scopeId: Type.String({ format: 'uuid' }) },
  { ref: 'UserInvitationListRequestBody' },
)

export type UserInvitationListRequestBody = Static<typeof UserInvitationListRequestBodySchema>

export const UserInvitationReadSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    inviteCode: Type.String(),
    inviterUserId: Type.String({ format: 'uuid' }),
    invitedEmail: Type.String({ format: 'email' }),
    scopeId: Type.String({ format: 'uuid' }),
    scopeType: ScopeTypeSchema,
    permissionType: PermissionTypeSchema,
    status: UserInvitationStatusSchema,
    createdAt: Type.Integer(),
    updatedAt: Type.Integer(),
  },
  { ref: 'UserInvitationRead' },
)

export type UserInvitationRead = Static<typeof UserInvitationReadSchema>

export const InviteCodeRequestBodySchema = Type.Object(
  { inviteCode: Type.String() },
  { ref: 'InviteCodeRequestBody' },
)

export type InviteCodeRequestBody = Static<typeof InviteCodeRequestBodySchema>

export const UserInvitationCancelRequestBodySchema = Type.Object(
  { id: Type.Optional(Type.String({ format: 'uuid' })), inviteCode: Type.Optional(Type.String()) },
  { ref: 'UserInvitationCancelRequestBody', minProperties: 1 },
)

export type UserInvitationCancelRequestBody = Static<typeof UserInvitationCancelRequestBodySchema>

export const RedirectUrlResponseSchema = Type.Object(
  { redirectUrl: Type.Optional(Type.String()) },
  {
    ref: 'RedirectUrlResponse',
    description: '',
    examples: [{ redirectUrl: 'https://example.com' }],
  },
)

export type RedirectUrlResponse = Static<typeof RedirectUrlResponseSchema>

export const JobStatusEnumSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('queued'),
    Type.Literal('running'),
    Type.Literal('incomplete'),
    Type.Literal('failed'),
    Type.Literal('succeeded'),
    Type.Literal('cancelled'),
  ],
  { ref: 'JobStatusEnum' },
)

export type JobStatusEnum = Static<typeof JobStatusEnumSchema>

export const JobTypeEnumSchema = Type.Union(
  [Type.Literal('sync'), Type.Literal('reset'), Type.Literal('refresh'), Type.Literal('clear')],
  {
    ref: 'JobTypeEnum',
    description:
      'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  },
)

export type JobTypeEnum = Static<typeof JobTypeEnumSchema>

export const JobResponseSchema = Type.Object(
  {
    jobId: Type.Integer(),
    status: JobStatusEnumSchema,
    jobType: JobTypeEnumSchema,
    startTime: Type.String(),
    connectionId: Type.String(),
    lastUpdatedAt: Type.Optional(Type.String()),
    duration: Type.Optional(Type.String({ description: 'Duration of a sync in ISO_8601 format' })),
    bytesSynced: Type.Optional(Type.Integer()),
    rowsSynced: Type.Optional(Type.Integer()),
  },
  {
    ref: 'JobResponse',
    description: 'Provides details of a single job.',
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        status: 'running',
        jobType: 'sync',
        startTime: '2023-03-25T01:30:50Z',
        duration: 'PT8H6M12S',
      },
    ],
  },
)

export type JobResponse = Static<typeof JobResponseSchema>

export const JobsResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(JobResponseSchema),
  },
  {
    ref: 'JobsResponse',
    description: '',
    examples: [
      {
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
    ],
  },
)

export type JobsResponse = Static<typeof JobsResponseSchema>

export const ConnectionSyncModeEnumSchema = Type.Union(
  [
    Type.Literal('full_refresh_overwrite'),
    Type.Literal('full_refresh_overwrite_deduped'),
    Type.Literal('full_refresh_append'),
    Type.Literal('full_refresh_update'),
    Type.Literal('full_refresh_soft_delete'),
    Type.Literal('incremental_append'),
    Type.Literal('incremental_deduped_history'),
    Type.Literal('incremental_update'),
    Type.Literal('incremental_soft_delete'),
  ],
  { ref: 'ConnectionSyncModeEnum' },
)

export type ConnectionSyncModeEnum = Static<typeof ConnectionSyncModeEnumSchema>

export const StreamConfigurationSchema = Type.Object(
  {
    name: Type.String(),
    namespace: Type.Optional(Type.String({ description: 'Namespace of the stream.' })),
    syncMode: Type.Optional(ConnectionSyncModeEnumSchema),
    cursorField: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
      }),
    ),
    primaryKey: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
      }),
    ),
    includeFiles: Type.Optional(
      Type.Boolean({
        description:
          'Whether to move raw files from the source to the destination during the sync.',
      }),
    ),
    destinationObjectName: Type.Optional(
      Type.String({
        description:
          'The name of the destination object that this stream will be written to, used for data activation destinations.',
      }),
    ),
    selectedFields: Type.Optional(SelectedFieldsSchema),
    mappers: Type.Optional(
      Type.Array(ConfiguredStreamMapperSchema, {
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      }),
    ),
  },
  { ref: 'StreamConfiguration', description: 'Configurations for a single stream.' },
)

export type StreamConfiguration = Static<typeof StreamConfigurationSchema>

export const StreamConfigurationsSchema = Type.Object(
  { streams: Type.Optional(Type.Array(StreamConfigurationSchema)) },
  {
    ref: 'StreamConfigurations',
    description: 'A list of configured stream options for a connection.',
  },
)

export type StreamConfigurations = Static<typeof StreamConfigurationsSchema>

export const ScheduleTypeEnumSchema = Type.Union([Type.Literal('manual'), Type.Literal('cron')], {
  ref: 'ScheduleTypeEnum',
})

export type ScheduleTypeEnum = Static<typeof ScheduleTypeEnumSchema>

export const AirbyteApiConnectionScheduleSchema = Type.Object(
  {
    scheduleType: ScheduleTypeEnumSchema,
    cronExpression: Type.Optional(Type.String()),
    cronTimeZone: Type.Optional(
      Type.String({
        description:
          'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
      }),
    ),
  },
  {
    ref: 'AirbyteApiConnectionSchedule',
    description: 'schedule for when the the connection should run, per the schedule type',
  },
)

export type AirbyteApiConnectionSchedule = Static<typeof AirbyteApiConnectionScheduleSchema>

export const NamespaceDefinitionEnumSchema = Type.Optional(
  Type.Union([Type.Literal('source'), Type.Literal('destination'), Type.Literal('custom_format')], {
    ref: 'NamespaceDefinitionEnum',
    description: 'Define the location where the data will be stored in the destination',
    default: 'destination',
  }),
)

export type NamespaceDefinitionEnum = Static<typeof NamespaceDefinitionEnumSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('ignore'),
      Type.Literal('disable_connection'),
      Type.Literal('propagate_columns'),
      Type.Literal('propagate_fully'),
    ],
    {
      ref: 'NonBreakingSchemaUpdatesBehaviorEnum',
      description:
        'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
      default: 'ignore',
    },
  ),
)

export type NonBreakingSchemaUpdatesBehaviorEnum = Static<
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema
>

export const ConnectionStatusEnumSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('inactive'),
    Type.Literal('deprecated'),
    Type.Literal('locked'),
  ],
  { ref: 'ConnectionStatusEnum' },
)

export type ConnectionStatusEnum = Static<typeof ConnectionStatusEnumSchema>

export const ConnectionCreateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    sourceId: Type.String({ format: 'uuid' }),
    destinationId: Type.String({ format: 'uuid' }),
    configurations: Type.Optional(StreamConfigurationsSchema),
    schedule: Type.Optional(AirbyteApiConnectionScheduleSchema),
    dataResidency: Type.Optional(Type.String({ deprecated: true })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionEnumSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
        default: '',
      }),
    ),
    nonBreakingSchemaUpdatesBehavior: Type.Optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
    notifySchemaChanges: Type.Optional(
      Type.Boolean({
        description:
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
      }),
    ),
    status: Type.Optional(ConnectionStatusEnumSchema),
    tags: Type.Optional(Type.Array(TagSchema)),
  },
  { ref: 'ConnectionCreateRequest' },
)

export type ConnectionCreateRequest = Static<typeof ConnectionCreateRequestSchema>

export const NamespaceDefinitionEnumNoDefaultSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('destination'), Type.Literal('custom_format')],
  {
    ref: 'NamespaceDefinitionEnumNoDefault',
    description: 'Define the location where the data will be stored in the destination',
  },
)

export type NamespaceDefinitionEnumNoDefault = Static<typeof NamespaceDefinitionEnumNoDefaultSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = Type.Union(
  [
    Type.Literal('ignore'),
    Type.Literal('disable_connection'),
    Type.Literal('propagate_columns'),
    Type.Literal('propagate_fully'),
  ],
  {
    ref: 'NonBreakingSchemaUpdatesBehaviorEnumNoDefault',
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  },
)

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault = Static<
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema
>

export const ConnectionPatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Optional name of the connection' })),
    configurations: Type.Optional(StreamConfigurationsSchema),
    schedule: Type.Optional(AirbyteApiConnectionScheduleSchema),
    dataResidency: Type.Optional(Type.String({ deprecated: true })),
    namespaceDefinition: Type.Optional(NamespaceDefinitionEnumNoDefaultSchema),
    namespaceFormat: Type.Optional(
      Type.String({
        description:
          "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
      }),
    ),
    nonBreakingSchemaUpdatesBehavior: Type.Optional(
      NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema,
    ),
    notifySchemaChanges: Type.Optional(
      Type.Boolean({
        description:
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      }),
    ),
    status: Type.Optional(ConnectionStatusEnumSchema),
    tags: Type.Optional(Type.Array(TagSchema)),
  },
  { ref: 'ConnectionPatchRequest' },
)

export type ConnectionPatchRequest = Static<typeof ConnectionPatchRequestSchema>

export const JobCreateRequestSchema = Type.Object(
  { connectionId: Type.String(), jobType: JobTypeEnumSchema },
  {
    ref: 'JobCreateRequest',
    description: 'Creates a new Job from the configuration provided in the request body.',
    examples: [{ connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' }],
  },
)

export type JobCreateRequest = Static<typeof JobCreateRequestSchema>

export const FusionSearchStreamSelectorSchema = Type.Object(
  {
    source_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Required for destination search; must match the route for source search.',
        }),
        Type.Null(),
      ]),
    ),
    namespace: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Stream namespace, preserved as supplied without normalizing null or empty values.',
        }),
        Type.Null(),
      ]),
    ),
    stream_name: Type.String({ minLength: 1, maxLength: 1024 }),
    fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String({ minLength: 1, maxLength: 1024 }), {
          description:
            'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionSearchStreamSelector', additionalProperties: false },
)

export type FusionSearchStreamSelector = Static<typeof FusionSearchStreamSelectorSchema>

export const FusionSearchRequestSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('keyword'), Type.Literal('semantic'), Type.Literal('hybrid')]),
    prompt: Type.String({ pattern: '\\S', minLength: 1, maxLength: 2048 }),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 10 })),
    max_context_chars: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 32768 }), Type.Null()]),
    ),
    min_similarity: Type.Optional(
      Type.Union([Type.Number({ minimum: -1, maximum: 1, default: 0.25 }), Type.Null()]),
    ),
    max_similarity_diff: Type.Optional(
      Type.Union([Type.Number({ minimum: 0, maximum: 2, default: 0.15 }), Type.Null()]),
    ),
    lookback_s: Type.Optional(
      Type.Union([Type.Integer({ minimum: 0, maximum: 316224000 }), Type.Null()]),
    ),
    streams: Type.Optional(
      Type.Union([
        Type.Array(FusionSearchStreamSelectorSchema, {
          maxItems: 64,
          description: 'Null or omission searches all eligible streams; empty searches none.',
        }),
        Type.Null(),
      ]),
    ),
    destination_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'FusionSearchRequest', additionalProperties: false },
)

export type FusionSearchRequest = Static<typeof FusionSearchRequestSchema>

export const FusionSearchHitSchema = Type.Object(
  {
    source_id: Type.String({ format: 'uuid' }),
    stream_name: Type.String(),
    entity_id: Type.String(),
    entity_data: Type.Any(),
    score: Type.Number(),
    context: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'FusionSearchHit' },
)

export type FusionSearchHit = Static<typeof FusionSearchHitSchema>

export const FusionSearchSegmentVersionSchema = Type.Object(
  {
    segment_id: Type.String({ format: 'uuid' }),
    serving_version: Type.Union([
      Type.Integer({
        description: 'Published version of this active segment, or null before publication.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'FusionSearchSegmentVersion' },
)

export type FusionSearchSegmentVersion = Static<typeof FusionSearchSegmentVersionSchema>

export const FusionSearchIndexMetadataSchema = Type.Object(
  {
    index_id: Type.Optional(Type.String({ format: 'uuid' })),
    segment_versions: Type.Optional(Type.Array(FusionSearchSegmentVersionSchema)),
    source_id: Type.String({ format: 'uuid' }),
    destination_id: Type.String({ format: 'uuid' }),
    namespace: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Stream namespace, preserved as supplied without normalizing null or empty values.',
        }),
        Type.Null(),
      ]),
    ),
    stream_name: Type.String(),
    index_name: Type.String(),
    error: Type.Union([Type.String(), Type.Null()]),
    search_time_ms: Type.Integer(),
  },
  { ref: 'FusionSearchIndexMetadata' },
)

export type FusionSearchIndexMetadata = Static<typeof FusionSearchIndexMetadataSchema>

export const FusionSearchResponseSchema = Type.Object(
  {
    hits: Type.Array(FusionSearchHitSchema),
    metadata: Type.Array(FusionSearchIndexMetadataSchema),
    response_time_ms: Type.Integer(),
  },
  { ref: 'FusionSearchResponse' },
)

export type FusionSearchResponse = Static<typeof FusionSearchResponseSchema>

export const FusionSearchStatusBackfillSchema = Type.Object(
  {
    backfill_start_time: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    expected_total_records: Type.Integer(),
    collected_records: Type.Integer(),
    indexed_records: Type.Integer(),
    started_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    completed_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    failed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    cancelled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Union([
      Type.Literal('starting'),
      Type.Literal('running'),
      Type.Literal('finalizing'),
      Type.Literal('complete'),
      Type.Literal('failed'),
      Type.Literal('cancelled'),
    ]),
    error_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
        }),
        Type.Null(),
      ]),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionSearchStatusBackfill' },
)

export type FusionSearchStatusBackfill = Static<typeof FusionSearchStatusBackfillSchema>

export const FusionSearchStatusGapsSchema = Type.Object(
  {
    count: Type.Integer({
      description:
        'Minibatches of synced input whose records have not reached the searchable index version.',
    }),
    stuck: Type.Integer({
      description:
        'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    }),
    oldest_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: "When the oldest gap's input first arrived for indexing; null without gaps.",
      }),
      Type.Null(),
    ]),
  },
  { ref: 'FusionSearchStatusGaps' },
)

export type FusionSearchStatusGaps = Static<typeof FusionSearchStatusGapsSchema>

export const FusionSearchStatusPublicationHoldSchema = Type.Object(
  {
    since: Type.String({
      format: 'date-time',
      description:
        'When search started serving an older version while a newer one waits for optimization.',
    }),
    reason: Type.Union([
      Type.String({
        description: 'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'FusionSearchStatusPublicationHold' },
)

export type FusionSearchStatusPublicationHold = Static<
  typeof FusionSearchStatusPublicationHoldSchema
>

export const FusionSearchStatusIndexSchema = Type.Object(
  {
    index_id: Type.Optional(Type.String({ format: 'uuid' })),
    segment_versions: Type.Optional(Type.Array(FusionSearchSegmentVersionSchema)),
    type: Type.Union([Type.Literal('keyword'), Type.Literal('semantic')]),
    name: Type.Union([Type.String(), Type.Null()]),
    indexed_records: Type.Integer(),
    physical_rows: Type.Integer(),
    optimized_physical_rows: Type.Integer(),
    updated_at: Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    status: Type.Union([
      Type.Literal('backfilling'),
      Type.Literal('updating'),
      Type.Literal('optimizing'),
      Type.Literal('truncating'),
      Type.Literal('idle'),
    ]),
    storage_size_mb: Type.Number(),
    stats_error: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
        }),
        Type.Null(),
      ]),
    ),
    gaps: Type.Optional(FusionSearchStatusGapsSchema),
    publication_held: Type.Optional(
      Type.Union([FusionSearchStatusPublicationHoldSchema, Type.Null()]),
    ),
    held_records: Type.Optional(
      Type.Integer({
        description:
          'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
      }),
    ),
    segments: Type.Optional(
      Type.Integer({
        description: "The index's active hash segments; each is a dataset the totals above add up.",
      }),
    ),
  },
  { ref: 'FusionSearchStatusIndex' },
)

export type FusionSearchStatusIndex = Static<typeof FusionSearchStatusIndexSchema>

export const FusionSearchStatusStreamSchema = Type.Object(
  {
    namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.String(),
    needs_backfill: Type.Optional(
      Type.Boolean({
        description:
          "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
      }),
    ),
    backfill: Type.Union([FusionSearchStatusBackfillSchema, Type.Null()]),
    indexes: Type.Array(FusionSearchStatusIndexSchema),
    gaps: Type.Optional(FusionSearchStatusGapsSchema),
  },
  { ref: 'FusionSearchStatusStream' },
)

export type FusionSearchStatusStream = Static<typeof FusionSearchStatusStreamSchema>

export const FusionSearchStatusSourceSchema = Type.Object(
  {
    source_id: Type.String({ format: 'uuid' }),
    destination_id: Type.String({ format: 'uuid' }),
    connection_id: Type.String({ format: 'uuid' }),
    needs_backfill: Type.Optional(
      Type.Boolean({
        description:
          "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
      }),
    ),
    streams: Type.Array(FusionSearchStatusStreamSchema),
    gaps: Type.Optional(FusionSearchStatusGapsSchema),
  },
  { ref: 'FusionSearchStatusSource' },
)

export type FusionSearchStatusSource = Static<typeof FusionSearchStatusSourceSchema>

export const FusionSearchStatusDestinationSchema = Type.Object(
  {
    destination_id: Type.String({ format: 'uuid' }),
    needs_backfill: Type.Boolean({
      description:
        'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
    }),
  },
  { ref: 'FusionSearchStatusDestination' },
)

export type FusionSearchStatusDestination = Static<typeof FusionSearchStatusDestinationSchema>

export const FusionSearchStatusResponseSchema = Type.Object(
  {
    sources: Type.Array(FusionSearchStatusSourceSchema),
    destinations: Type.Optional(
      Type.Array(FusionSearchStatusDestinationSchema, {
        description:
          "The destinations of the listed connections and of the status's actor's enabled connections.",
      }),
    ),
  },
  { ref: 'FusionSearchStatusResponse' },
)

export type FusionSearchStatusResponse = Static<typeof FusionSearchStatusResponseSchema>

export const FusionConnectionBackfillRequestSchema = Type.Object(
  {
    streams: Type.Optional(
      Type.Array(Type.String({ minLength: 1 }), {
        minItems: 1,
        description:
          "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
      }),
    ),
    start_time: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'FusionConnectionBackfillRequest', additionalProperties: false },
)

export type FusionConnectionBackfillRequest = Static<typeof FusionConnectionBackfillRequestSchema>

export const FusionConnectionBackfillRunSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    stream_name: Type.String(),
    connection_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    source_id: Type.String({ format: 'uuid' }),
    destination_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    workspace_id: Type.String({ format: 'uuid' }),
    requested_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    started_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    completed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    failed_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    cancel_requested_at: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    cancelled_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    expected_total_rows: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'FusionConnectionBackfillRun',
    description:
      'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  },
)

export type FusionConnectionBackfillRun = Static<typeof FusionConnectionBackfillRunSchema>

export const FusionConnectionBackfillStreamOutcomeSchema = Type.Object(
  {
    stream_name: Type.String(),
    outcome: Type.Union([
      Type.Literal('requested'),
      Type.Literal('running'),
      Type.Literal('failed'),
    ]),
    run_id: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    backfill: FusionConnectionBackfillRunSchema,
  },
  { ref: 'FusionConnectionBackfillStreamOutcome' },
)

export type FusionConnectionBackfillStreamOutcome = Static<
  typeof FusionConnectionBackfillStreamOutcomeSchema
>

export const FusionConnectionBackfillResponseSchema = Type.Object(
  {
    streams: Type.Array(FusionConnectionBackfillStreamOutcomeSchema, {
      description: 'Per-stream outcome.',
    }),
  },
  { ref: 'FusionConnectionBackfillResponse' },
)

export type FusionConnectionBackfillResponse = Static<typeof FusionConnectionBackfillResponseSchema>

export const SourceExecuteParamsSchema = Type.Object(
  {},
  {
    ref: 'SourceExecuteParams',
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  },
)

export type SourceExecuteParams = Static<typeof SourceExecuteParamsSchema>

export const SourceExecuteRequestSchema = Type.Object(
  {
    entity: Type.String({ minLength: 1 }),
    action: Type.String({
      minLength: 1,
      description:
        'Direct read action, such as get, list or api_search, when supported by the connector.',
    }),
    params: Type.Optional(SourceExecuteParamsSchema),
    select_fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
        }),
        Type.Null(),
      ]),
    ),
    exclude_fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Dot-path fields to omit when select_fields is not provided.',
        }),
        Type.Null(),
      ]),
    ),
    skip_truncation: Type.Optional(
      Type.Boolean({
        description: 'Disable truncation of long text fields in list and api_search responses.',
        default: true,
      }),
    ),
    intent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 512,
          description: 'Caller-provided purpose recorded with execution auditing.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SourceExecuteRequest', additionalProperties: false },
)

export type SourceExecuteRequest = Static<typeof SourceExecuteRequestSchema>

export const SourceExecuteDataSchema = Type.Union([
  Type.Any({
    ref: 'SourceExecuteData',
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  }),
  Type.Null(),
])

export type SourceExecuteData = Static<typeof SourceExecuteDataSchema>

export const SourceExecuteMetaSchema = Type.Object(
  {},
  {
    ref: 'SourceExecuteMeta',
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  },
)

export type SourceExecuteMeta = Static<typeof SourceExecuteMetaSchema>

export const SourceExecuteResponseSchema = Type.Object(
  { data: SourceExecuteDataSchema, meta: Type.Optional(SourceExecuteMetaSchema) },
  { ref: 'SourceExecuteResponse' },
)

export type SourceExecuteResponse = Static<typeof SourceExecuteResponseSchema>

export const DestinationExecuteParamsSchema = Type.Object(
  {},
  {
    ref: 'DestinationExecuteParams',
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  },
)

export type DestinationExecuteParams = Static<typeof DestinationExecuteParamsSchema>

export const DestinationExecuteRequestSchema = Type.Object(
  {
    entity: Type.String({ minLength: 1 }),
    action: Type.String({
      minLength: 1,
      description: 'Read-only destination action, such as sql_select.',
    }),
    params: Type.Optional(DestinationExecuteParamsSchema),
    select_fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Dot-path field allowlist. Takes precedence over exclude_fields.',
        }),
        Type.Null(),
      ]),
    ),
    exclude_fields: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Dot-path fields to omit when select_fields is not provided.',
        }),
        Type.Null(),
      ]),
    ),
    skip_truncation: Type.Optional(
      Type.Boolean({
        description: 'Disable truncation of long text fields in query results.',
        default: true,
      }),
    ),
    intent: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 512,
          description: 'Caller-provided purpose recorded with execution auditing.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'DestinationExecuteRequest', additionalProperties: false },
)

export type DestinationExecuteRequest = Static<typeof DestinationExecuteRequestSchema>

export const DestinationExecuteDataSchema = Type.Union([
  Type.Any({
    ref: 'DestinationExecuteData',
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  }),
  Type.Null(),
])

export type DestinationExecuteData = Static<typeof DestinationExecuteDataSchema>

export const DestinationExecuteMetaSchema = Type.Object(
  {},
  {
    ref: 'DestinationExecuteMeta',
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  },
)

export type DestinationExecuteMeta = Static<typeof DestinationExecuteMetaSchema>

export const DestinationExecuteResponseSchema = Type.Object(
  { data: DestinationExecuteDataSchema, meta: Type.Optional(DestinationExecuteMetaSchema) },
  { ref: 'DestinationExecuteResponse' },
)

export type DestinationExecuteResponse = Static<typeof DestinationExecuteResponseSchema>

export const SkillDocsResponseSchema = Type.Any({ ref: 'SkillDocsResponse' })

export type SkillDocsResponse = Static<typeof SkillDocsResponseSchema>

export const SourceExecuteProblemSchema = Type.Object(
  {
    status: Type.Integer(),
    type: Type.String(),
    title: Type.String(),
    detail: Type.String(),
    documentationUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    data: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
  },
  { ref: 'SourceExecuteProblem' },
)

export type SourceExecuteProblem = Static<typeof SourceExecuteProblemSchema>

export const SourceCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the source e.g. dev-mysql-instance.' }),
    definitionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
      }),
    ),
    workspaceId: Type.String({ format: 'uuid' }),
    configuration: SourceConfigurationSchema,
    secretId: Type.Optional(
      Type.String({ description: 'Optional secretID obtained through the  OAuth redirect flow.' }),
    ),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'SourceCreateRequest' },
)

export type SourceCreateRequest = Static<typeof SourceCreateRequestSchema>

export const SourcePutRequestSchema = Type.Object(
  {
    name: Type.String(),
    configuration: SourceConfigurationSchema,
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'SourcePutRequest' },
)

export type SourcePutRequest = Static<typeof SourcePutRequestSchema>

export const SourcePatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ examples: ['My source'] })),
    workspaceId: Type.Optional(Type.String({ format: 'uuid' })),
    configuration: Type.Optional(SourceConfigurationSchema),
    secretId: Type.Optional(
      Type.String({ description: 'Optional secretID obtained through the  OAuth redirect flow.' }),
    ),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'SourcePatchRequest' },
)

export type SourcePatchRequest = Static<typeof SourcePatchRequestSchema>

export const TagCreateRequestSchema = Type.Object(
  { name: Type.String(), color: Type.String(), workspaceId: WorkspaceIdSchema },
  { ref: 'TagCreateRequest' },
)

export type TagCreateRequest = Static<typeof TagCreateRequestSchema>

export const TagPatchRequestSchema = Type.Object(
  { name: Type.String(), color: Type.String() },
  { ref: 'TagPatchRequest' },
)

export type TagPatchRequest = Static<typeof TagPatchRequestSchema>

export const InitiateOauthRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The name of the source to authenticate to. Deprecated - use sourceType instead.',
      }),
    ),
    sourceType: Type.Optional(
      Type.String({ description: 'The name of the source to authenticate to' }),
    ),
    redirectUrl: Type.String({
      description:
        'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
    }),
    clientType: Type.Optional(
      Type.Union([Type.Literal('api'), Type.Literal('webapp')], {
        description:
          'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
      }),
    ),
    workspaceId: Type.String({
      format: 'uuid',
      description: 'The workspace to create the secret and eventually the full source.',
    }),
    oAuthInputConfiguration: Type.Optional(OAuthInputConfigurationSchema),
    requestedScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      }),
    ),
    requestedOptionalScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      }),
    ),
  },
  {
    ref: 'InitiateOauthRequest',
    examples: [
      {
        redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
      },
    ],
  },
)

export type InitiateOauthRequest = Static<typeof InitiateOauthRequestSchema>

export const ActorTypeEnumSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('destination')],
  {
    ref: 'ActorTypeEnum',
    description: "Whether you're setting this override for a source or destination",
  },
)

export type ActorTypeEnum = Static<typeof ActorTypeEnumSchema>

export const OAuthCredentialsConfigurationSchema = Type.Object(
  {},
  {
    ref: 'OAuthCredentialsConfiguration',
    description:
      'The configuration for this source/destination based on the OAuth section of the relevant specification.',
    examples: [
      {
        credentials: {
          client_id: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
          client_secret: 'shhhhhh',
        },
      },
    ],
  },
)

export type OAuthCredentialsConfiguration = Static<typeof OAuthCredentialsConfigurationSchema>

export const WorkspaceOAuthCredentialsRequestSchema = Type.Object(
  {
    actorType: ActorTypeEnumSchema,
    name: Type.String({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  },
  {
    ref: 'WorkspaceOAuthCredentialsRequest',
    description: 'POST body for creating/updating workspace level OAuth credentials',
  },
)

export type WorkspaceOAuthCredentialsRequest = Static<typeof WorkspaceOAuthCredentialsRequestSchema>

export const OrganizationOAuthCredentialsRequestSchema = Type.Object(
  {
    actorType: ActorTypeEnumSchema,
    name: Type.String({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  },
  {
    ref: 'OrganizationOAuthCredentialsRequest',
    description: 'POST body for creating/updating organization level OAuth credentials',
  },
)

export type OrganizationOAuthCredentialsRequest = Static<
  typeof OrganizationOAuthCredentialsRequestSchema
>

export const ScheduleTypeWithBasicEnumSchema = Type.Union(
  [Type.Literal('manual'), Type.Literal('cron'), Type.Literal('basic')],
  { ref: 'ScheduleTypeWithBasicEnum' },
)

export type ScheduleTypeWithBasicEnum = Static<typeof ScheduleTypeWithBasicEnumSchema>

export const ConnectionScheduleResponseSchema = Type.Object(
  {
    scheduleType: ScheduleTypeWithBasicEnumSchema,
    cronExpression: Type.Optional(Type.String()),
    basicTiming: Type.Optional(Type.String()),
  },
  {
    ref: 'ConnectionScheduleResponse',
    description: 'schedule for when the the connection should run, per the schedule type',
  },
)

export type ConnectionScheduleResponse = Static<typeof ConnectionScheduleResponseSchema>

export const ConnectionResponseSchema = Type.Object(
  {
    connectionId: Type.String(),
    name: Type.String(),
    sourceId: Type.String(),
    destinationId: Type.String(),
    workspaceId: Type.String(),
    status: ConnectionStatusEnumSchema,
    schedule: ConnectionScheduleResponseSchema,
    nonBreakingSchemaUpdatesBehavior: Type.Optional(NonBreakingSchemaUpdatesBehaviorEnumSchema),
    notifySchemaChanges: Type.Optional(
      Type.Boolean({
        description:
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      }),
    ),
    namespaceDefinition: Type.Optional(NamespaceDefinitionEnumSchema),
    namespaceFormat: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
    configurations: StreamConfigurationsSchema,
    createdAt: Type.Integer(),
    tags: Type.Array(TagSchema),
    statusReason: Type.Optional(Type.String()),
  },
  { ref: 'ConnectionResponse', description: 'Provides details of a single connection.' },
)

export type ConnectionResponse = Static<typeof ConnectionResponseSchema>

export const DestinationResponseSchema = Type.Object(
  {
    destinationId: Type.String(),
    name: Type.String(),
    destinationType: Type.String(),
    definitionId: Type.String(),
    workspaceId: Type.String(),
    configuration: DestinationConfigurationSchema,
    createdAt: Type.Integer(),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  {
    ref: 'DestinationResponse',
    description: 'Provides details of a single destination.',
    examples: [
      {
        destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        destinationType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  },
)

export type DestinationResponse = Static<typeof DestinationResponseSchema>

export const SourceResponseSchema = Type.Object(
  {
    sourceId: Type.String(),
    name: Type.String(),
    sourceType: Type.String(),
    definitionId: Type.String(),
    workspaceId: Type.String(),
    configuration: SourceConfigurationSchema,
    createdAt: Type.Integer(),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  {
    ref: 'SourceResponse',
    description: 'Provides details of a single source.',
    examples: [
      {
        sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team Postgres',
        sourceType: 'postgres',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        definitionId: '321d9b60-11d1-44cb-8c92-c246d53bf98e',
      },
    ],
  },
)

export type SourceResponse = Static<typeof SourceResponseSchema>

export const ConnectorTypeSchema = Type.Union(
  [Type.Literal('source'), Type.Literal('destination')],
  { ref: 'ConnectorType' },
)

export type ConnectorType = Static<typeof ConnectorTypeSchema>

export const ConnectorDefinitionResponseSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    connectorDefinitionType: ConnectorTypeSchema,
    version: Type.String(),
  },
  {
    ref: 'ConnectorDefinitionResponse',
    description: 'Provides details of a single connector definition.',
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Postgres',
        connectorDefinnitionType: 'source',
        version: '0.2.0',
      },
    ],
  },
)

export type ConnectorDefinitionResponse = Static<typeof ConnectorDefinitionResponseSchema>

export const TagResponseSchema = Type.Object(
  {
    tagId: TagIdSchema,
    name: Type.String(),
    color: Type.String({ description: 'A hexadecimal color value' }),
    workspaceId: WorkspaceIdSchema,
  },
  {
    ref: 'TagResponse',
    description: 'Provides details of a single tag.',
    examples: [
      {
        tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team',
        color: 'FF5733',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    ],
  },
)

export type TagResponse = Static<typeof TagResponseSchema>

export const DestinationCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the destination e.g. dev-mysql-instance.' }),
    definitionId: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
      }),
    ),
    workspaceId: Type.String({ format: 'uuid' }),
    configuration: DestinationConfigurationSchema,
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'DestinationCreateRequest' },
)

export type DestinationCreateRequest = Static<typeof DestinationCreateRequestSchema>

export const DestinationPatchRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    configuration: Type.Optional(DestinationConfigurationSchema),
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'DestinationPatchRequest' },
)

export type DestinationPatchRequest = Static<typeof DestinationPatchRequestSchema>

export const DestinationPutRequestSchema = Type.Object(
  {
    name: Type.String(),
    configuration: DestinationConfigurationSchema,
    resourceAllocation: Type.Optional(ScopedResourceRequirementsSchema),
  },
  { ref: 'DestinationPutRequest' },
)

export type DestinationPutRequest = Static<typeof DestinationPutRequestSchema>

export const WorkspaceCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the workspace' }),
    organizationId: Type.Optional(
      Type.String({ format: 'uuid', description: 'ID of organization to add workspace to.' }),
    ),
    notifications: Type.Optional(NotificationsConfigSchema),
    regionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'WorkspaceCreateRequest' },
)

export type WorkspaceCreateRequest = Static<typeof WorkspaceCreateRequestSchema>

export const WorkspaceUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the workspace' })),
    notifications: Type.Optional(NotificationsConfigSchema),
    regionId: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'WorkspaceUpdateRequest' },
)

export type WorkspaceUpdateRequest = Static<typeof WorkspaceUpdateRequestSchema>

export const WorkspaceResponseSchema = Type.Object(
  {
    workspaceId: Type.String(),
    name: Type.String(),
    dataResidency: Type.String(),
    notifications: NotificationsConfigSchema,
  },
  { ref: 'WorkspaceResponse', description: 'Provides details of a single workspace.' },
)

export type WorkspaceResponse = Static<typeof WorkspaceResponseSchema>

export const UserResponseSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the user' }),
    id: UserIdSchema,
    email: Type.String({ format: 'email' }),
  },
  { ref: 'UserResponse', description: 'Provides details of a single user in an organization.' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UsersResponseSchema = Type.Object(
  { data: Type.Array(UserResponseSchema) },
  { ref: 'UsersResponse', description: 'List/Array of multiple users in an organization' },
)

export type UsersResponse = Static<typeof UsersResponseSchema>

export const PermissionCreateRequestSchema = Type.Object(
  {
    permissionType: PublicPermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: Type.Optional(WorkspaceIdSchema),
    organizationId: Type.Optional(OrganizationIdSchema),
  },
  { ref: 'PermissionCreateRequest' },
)

export type PermissionCreateRequest = Static<typeof PermissionCreateRequestSchema>

export const PermissionUpdateRequestSchema = Type.Object(
  { permissionType: PermissionTypeSchema },
  { ref: 'PermissionUpdateRequest' },
)

export type PermissionUpdateRequest = Static<typeof PermissionUpdateRequestSchema>

export const PermissionResponseSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: Type.Optional(WorkspaceIdSchema),
    organizationId: Type.Optional(OrganizationIdSchema),
  },
  { ref: 'PermissionResponse', description: 'Provides details of a single permission.' },
)

export type PermissionResponse = Static<typeof PermissionResponseSchema>

export const PermissionScopeSchema = Type.Union(
  [Type.Literal('workspace'), Type.Literal('organization'), Type.Literal('none')],
  {
    ref: 'PermissionScope',
    description: 'Scope of a single permission, e.g. workspace, organization',
  },
)

export type PermissionScope = Static<typeof PermissionScopeSchema>

export const PermissionResponseReadSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    scopeId: Type.String({ format: 'uuid' }),
    scope: PermissionScopeSchema,
  },
  {
    ref: 'PermissionResponseRead',
    description: 'Reformat PermissionResponse with permission scope',
  },
)

export type PermissionResponseRead = Static<typeof PermissionResponseReadSchema>

export const PermissionsResponseSchema = Type.Object(
  { data: Type.Array(PermissionResponseReadSchema) },
  { ref: 'PermissionsResponse', description: 'List/Array of multiple permissions' },
)

export type PermissionsResponse = Static<typeof PermissionsResponseSchema>

export const GroupReadSchema = Type.Object(
  {
    groupId: Type.String({ format: 'uuid' }),
    name: Type.String(),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    organizationId: Type.String({ format: 'uuid' }),
    memberCount: Type.Integer(),
  },
  { ref: 'GroupRead' },
)

export type GroupRead = Static<typeof GroupReadSchema>

export const GroupReadListSchema = Type.Object(
  { groups: Type.Array(GroupReadSchema) },
  { ref: 'GroupReadList' },
)

export type GroupReadList = Static<typeof GroupReadListSchema>

export const GroupCreateSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    name: Type.String({ minLength: 1, maxLength: 256 }),
    description: Type.Optional(Type.String({ maxLength: 1024 })),
  },
  { ref: 'GroupCreate' },
)

export type GroupCreate = Static<typeof GroupCreateSchema>

export const GroupUpdateSchema = Type.Object(
  {
    groupId: Type.String({ format: 'uuid' }),
    name: Type.String({ minLength: 1, maxLength: 256 }),
    description: Type.Optional(Type.Union([Type.String({ maxLength: 1024 }), Type.Null()])),
  },
  { ref: 'GroupUpdate' },
)

export type GroupUpdate = Static<typeof GroupUpdateSchema>

export const GroupIdRequestBodySchema = Type.Object(
  { groupId: Type.String({ format: 'uuid' }) },
  { ref: 'GroupIdRequestBody' },
)

export type GroupIdRequestBody = Static<typeof GroupIdRequestBodySchema>

export const GroupMemberReadSchema = Type.Object(
  {
    memberId: Type.String({ format: 'uuid' }),
    groupId: Type.String({ format: 'uuid' }),
    userId: Type.String({ format: 'uuid' }),
    userEmail: Type.String({ format: 'email' }),
    userName: Type.String(),
  },
  { ref: 'GroupMemberRead' },
)

export type GroupMemberRead = Static<typeof GroupMemberReadSchema>

export const GroupMemberReadListSchema = Type.Object(
  { members: Type.Array(GroupMemberReadSchema) },
  { ref: 'GroupMemberReadList' },
)

export type GroupMemberReadList = Static<typeof GroupMemberReadListSchema>

export const GroupMemberRequestBodySchema = Type.Object(
  { groupId: Type.String({ format: 'uuid' }), userId: Type.String({ format: 'uuid' }) },
  { ref: 'GroupMemberRequestBody' },
)

export type GroupMemberRequestBody = Static<typeof GroupMemberRequestBodySchema>

export const GroupResponseSchema = Type.Object(
  {
    groupId: Type.String({ format: 'uuid', description: 'The ID of the group' }),
    name: Type.String({ description: 'The name of the group' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Optional description of the group' }), Type.Null()]),
    ),
    organizationId: Type.String({
      format: 'uuid',
      description: 'The ID of the organization the group belongs to',
    }),
    memberCount: Type.Integer({ description: 'The number of members in the group' }),
  },
  { ref: 'GroupResponse', description: 'Provides details of a single group' },
)

export type GroupResponse = Static<typeof GroupResponseSchema>

export const GroupsResponseSchema = Type.Object(
  {
    data: Type.Array(GroupResponseSchema),
    next: Type.Optional(
      Type.Union([Type.String({ description: 'Link to the next page of results' }), Type.Null()]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ description: 'Link to the previous page of results' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GroupsResponse', description: 'List/Array of multiple groups' },
)

export type GroupsResponse = Static<typeof GroupsResponseSchema>

export const GroupCreateRequestSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the group' }),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Optional description of the group' }), Type.Null()]),
    ),
    organizationId: Type.String({
      format: 'uuid',
      description: 'The ID of the organization the group belongs to',
    }),
  },
  { ref: 'GroupCreateRequest', description: 'Request body for creating a group' },
)

export type GroupCreateRequest = Static<typeof GroupCreateRequestSchema>

export const GroupUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The updated name of the group' })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The updated description of the group' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GroupUpdateRequest', description: 'Request body for updating a group' },
)

export type GroupUpdateRequest = Static<typeof GroupUpdateRequestSchema>

export const GroupMemberResponseSchema = Type.Object(
  {
    memberId: Type.String({ format: 'uuid', description: 'The ID of the group membership' }),
    groupId: Type.String({ format: 'uuid', description: 'The ID of the group' }),
    userId: Type.String({ format: 'uuid', description: 'The ID of the user' }),
    userEmail: Type.String({ format: 'email', description: 'The email of the user' }),
    userName: Type.String({ description: 'The name of the user' }),
  },
  { ref: 'GroupMemberResponse', description: 'Provides details of a single group member' },
)

export type GroupMemberResponse = Static<typeof GroupMemberResponseSchema>

export const GroupMembersResponseSchema = Type.Object(
  {
    data: Type.Array(GroupMemberResponseSchema),
    next: Type.Optional(
      Type.Union([Type.String({ description: 'Link to the next page of results' }), Type.Null()]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({ description: 'Link to the previous page of results' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GroupMembersResponse', description: 'List/Array of group members' },
)

export type GroupMembersResponse = Static<typeof GroupMembersResponseSchema>

export const GroupMemberAddRequestSchema = Type.Object(
  {
    userId: Type.String({ format: 'uuid', description: 'The ID of the user to add to the group' }),
  },
  { ref: 'GroupMemberAddRequest', description: 'Request body for adding a member to a group' },
)

export type GroupMemberAddRequest = Static<typeof GroupMemberAddRequestSchema>

export const GroupPermissionResponseSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid', description: 'The ID of the permission' }),
    groupId: Type.String({ format: 'uuid', description: 'The ID of the group' }),
    permissionType: PermissionTypeSchema,
    workspaceId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The workspace ID for workspace-scoped permissions',
        }),
        Type.Null(),
      ]),
    ),
    organizationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'The organization ID for organization-scoped permissions',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'GroupPermissionResponse', description: 'Provides details of a single group permission' },
)

export type GroupPermissionResponse = Static<typeof GroupPermissionResponseSchema>

export const GroupPermissionsResponseSchema = Type.Object(
  { data: Type.Array(GroupPermissionResponseSchema) },
  { ref: 'GroupPermissionsResponse', description: 'List/Array of group permissions' },
)

export type GroupPermissionsResponse = Static<typeof GroupPermissionsResponseSchema>

export const GroupPermissionCreateRequestSchema = Type.Object(
  {
    permissionType: PermissionTypeSchema,
    workspaceId: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Required for workspace-scoped permissions' }),
        Type.Null(),
      ]),
    ),
    organizationId: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Required for organization-scoped permissions',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'GroupPermissionCreateRequest',
    description:
      'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  },
)

export type GroupPermissionCreateRequest = Static<typeof GroupPermissionCreateRequestSchema>

export const GroupPermissionReadSchema = Type.Object(
  {
    permissionId: Type.String({ format: 'uuid' }),
    groupId: Type.String({ format: 'uuid' }),
    permissionType: PermissionTypeSchema,
    workspaceId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    organizationId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  { ref: 'GroupPermissionRead' },
)

export type GroupPermissionRead = Static<typeof GroupPermissionReadSchema>

export const GroupPermissionReadListSchema = Type.Object(
  { permissions: Type.Array(GroupPermissionReadSchema) },
  { ref: 'GroupPermissionReadList' },
)

export type GroupPermissionReadList = Static<typeof GroupPermissionReadListSchema>

export const GroupPermissionCreateSchema = Type.Object(
  {
    groupId: Type.String({ format: 'uuid' }),
    permissionType: PublicPermissionTypeSchema,
    workspaceId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    organizationId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
  },
  {
    ref: 'GroupPermissionCreate',
    description:
      'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  },
)

export type GroupPermissionCreate = Static<typeof GroupPermissionCreateSchema>

export const GroupPermissionIdRequestBodySchema = Type.Object(
  { groupId: Type.String({ format: 'uuid' }), permissionId: Type.String({ format: 'uuid' }) },
  { ref: 'GroupPermissionIdRequestBody' },
)

export type GroupPermissionIdRequestBody = Static<typeof GroupPermissionIdRequestBodySchema>

export const OrganizationResponseSchema = Type.Object(
  {
    organizationId: OrganizationIdSchema,
    organizationName: Type.String(),
    email: Type.String({ format: 'email' }),
  },
  {
    ref: 'OrganizationResponse',
    description: 'Provides details of a single organization for a user.',
  },
)

export type OrganizationResponse = Static<typeof OrganizationResponseSchema>

export const OrganizationsResponseSchema = Type.Object(
  { data: Type.Array(OrganizationResponseSchema) },
  { ref: 'OrganizationsResponse', description: 'List/Array of multiple organizations.' },
)

export type OrganizationsResponse = Static<typeof OrganizationsResponseSchema>

export const ConnectionsResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Optional(Type.Array(ConnectionResponseSchema, { default: [] })),
  },
  {
    ref: 'ConnectionsResponse',
    description: '',
    examples: [
      {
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
    ],
  },
)

export type ConnectionsResponse = Static<typeof ConnectionsResponseSchema>

export const SourcesResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(SourceResponseSchema),
  },
  {
    ref: 'SourcesResponse',
    description: '',
    examples: [
      {
        next: 'https://api.airbyte.com/v1/sources?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/sources?limit=5&offset=0',
        data: {
          sourceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          sourceType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  },
)

export type SourcesResponse = Static<typeof SourcesResponseSchema>

export const DestinationsResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(DestinationResponseSchema),
  },
  {
    ref: 'DestinationsResponse',
    description: '',
    examples: [
      {
        next: 'https://api.airbyte.com/v1/destinations?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/destinations?limit=5&offset=0',
        data: {
          destinationId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Analytics Team Postgres',
          destinationType: 'postgres',
          workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        },
      },
    ],
  },
)

export type DestinationsResponse = Static<typeof DestinationsResponseSchema>

export const ConnectorDefinitionsResponseSchema = Type.Object(
  { data: Type.Array(ConnectorDefinitionResponseSchema) },
  { ref: 'ConnectorDefinitionsResponse', description: '' },
)

export type ConnectorDefinitionsResponse = Static<typeof ConnectorDefinitionsResponseSchema>

export const CreateDeclarativeSourceDefinitionRequestSchema = Type.Object(
  { name: Type.String(), manifest: DeclarativeManifestSchema, workspaceId: Type.Unknown() },
  { ref: 'CreateDeclarativeSourceDefinitionRequest' },
)

export type CreateDeclarativeSourceDefinitionRequest = Static<
  typeof CreateDeclarativeSourceDefinitionRequestSchema
>

export const UpdateDeclarativeSourceDefinitionRequestSchema = Type.Object(
  { manifest: DeclarativeManifestSchema },
  { ref: 'UpdateDeclarativeSourceDefinitionRequest' },
)

export type UpdateDeclarativeSourceDefinitionRequest = Static<
  typeof UpdateDeclarativeSourceDefinitionRequestSchema
>

export const DeclarativeSourceDefinitionResponseSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    manifest: DeclarativeManifestSchema,
    version: ManifestVersionSchema,
  },
  { ref: 'DeclarativeSourceDefinitionResponse' },
)

export type DeclarativeSourceDefinitionResponse = Static<
  typeof DeclarativeSourceDefinitionResponseSchema
>

export const DeclarativeSourceDefinitionsResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(DeclarativeSourceDefinitionResponseSchema),
  },
  { ref: 'DeclarativeSourceDefinitionsResponse', description: '' },
)

export type DeclarativeSourceDefinitionsResponse = Static<
  typeof DeclarativeSourceDefinitionsResponseSchema
>

export const CreateDefinitionRequestSchema = Type.Object(
  {
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'CreateDefinitionRequest' },
)

export type CreateDefinitionRequest = Static<typeof CreateDefinitionRequestSchema>

export const UpdateDefinitionRequestSchema = Type.Object(
  { name: Type.String(), dockerImageTag: Type.String() },
  { ref: 'UpdateDefinitionRequest' },
)

export type UpdateDefinitionRequest = Static<typeof UpdateDefinitionRequestSchema>

export const DefinitionResponseSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    dockerRepository: Type.String(),
    dockerImageTag: Type.String(),
    documentationUrl: Type.Optional(Type.String()),
  },
  { ref: 'DefinitionResponse', description: 'Provides details of a single connector definition.' },
)

export type DefinitionResponse = Static<typeof DefinitionResponseSchema>

export const DefinitionsResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(DefinitionResponseSchema),
  },
  { ref: 'DefinitionsResponse', description: '' },
)

export type DefinitionsResponse = Static<typeof DefinitionsResponseSchema>

export const WorkspacesResponseSchema = Type.Object(
  {
    previous: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    data: Type.Array(WorkspaceResponseSchema),
  },
  {
    ref: 'WorkspacesResponse',
    description: '',
    examples: [
      {
        next: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=10',
        previous: 'https://api.airbyte.com/v1/workspaces?limit=5&offset=0',
        data: {
          workspaceId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
          name: 'Acme Company',
          dataResidency: 'auto',
        },
      },
    ],
  },
)

export type WorkspacesResponse = Static<typeof WorkspacesResponseSchema>

export const TagsResponseSchema = Type.Object(
  { data: Type.Array(TagResponseSchema) },
  { ref: 'TagsResponse', description: '' },
)

export type TagsResponse = Static<typeof TagsResponseSchema>

export const StreamPropertiesSchema = Type.Object(
  {
    streamName: Type.Optional(Type.String()),
    syncModes: Type.Optional(Type.Array(ConnectionSyncModeEnumSchema)),
    streamnamespace: Type.Optional(Type.String()),
    defaultCursorField: Type.Optional(Type.Array(Type.String())),
    sourceDefinedCursorField: Type.Optional(Type.Boolean()),
    sourceDefinedPrimaryKey: Type.Optional(Type.Array(Type.Array(Type.String()))),
    propertyFields: Type.Optional(Type.Array(Type.Array(Type.String()))),
  },
  { ref: 'StreamProperties', description: 'The stream properties associated with a connection.' },
)

export type StreamProperties = Static<typeof StreamPropertiesSchema>

export const StreamPropertiesResponseSchema = Type.Array(StreamPropertiesSchema, {
  ref: 'StreamPropertiesResponse',
  description: 'A list of stream properties.',
})

export type StreamPropertiesResponse = Static<typeof StreamPropertiesResponseSchema>

export const DiagnosticReportRequestBodySchema = Type.Object(
  { organizationId: OrganizationIdSchema },
  { ref: 'DiagnosticReportRequestBody' },
)

export type DiagnosticReportRequestBody = Static<typeof DiagnosticReportRequestBodySchema>

export const SignalInputSchema = Type.Object(
  { workflowType: Type.String(), workflowId: Type.String() },
  { ref: 'SignalInput' },
)

export type SignalInput = Static<typeof SignalInputSchema>

export const DataplaneGroupCreateRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    enabled: Type.Boolean(),
  },
  { ref: 'DataplaneGroupCreateRequestBody' },
)

export type DataplaneGroupCreateRequestBody = Static<typeof DataplaneGroupCreateRequestBodySchema>

export const DataplaneGroupUpdateRequestBodySchema = Type.Object(
  {
    dataplane_group_id: Type.String({ format: 'uuid' }),
    name: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'DataplaneGroupUpdateRequestBody' },
)

export type DataplaneGroupUpdateRequestBody = Static<typeof DataplaneGroupUpdateRequestBodySchema>

export const DataplaneGroupDeleteRequestBodySchema = Type.Object(
  { dataplane_group_id: Type.String({ format: 'uuid' }) },
  { ref: 'DataplaneGroupDeleteRequestBody' },
)

export type DataplaneGroupDeleteRequestBody = Static<typeof DataplaneGroupDeleteRequestBodySchema>

export const DataplaneGroupListRequestBodySchema = Type.Object(
  { organization_id: Type.String({ format: 'uuid' }) },
  { ref: 'DataplaneGroupListRequestBody' },
)

export type DataplaneGroupListRequestBody = Static<typeof DataplaneGroupListRequestBodySchema>

export const DataplaneReadSchema = Type.Object(
  {
    name: Type.String(),
    dataplane_id: Type.String({ format: 'uuid' }),
    dataplane_group_id: Type.String({ format: 'uuid' }),
    enabled: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
  },
  { ref: 'DataplaneRead' },
)

export type DataplaneRead = Static<typeof DataplaneReadSchema>

export const DataplaneGroupReadSchema = Type.Object(
  {
    name: Type.String(),
    dataplane_group_id: Type.String({ format: 'uuid' }),
    organization_id: Type.String({ format: 'uuid' }),
    enabled: Type.Boolean(),
    created_at: Type.String({ format: 'date-time' }),
    updated_at: Type.String({ format: 'date-time' }),
    dataplanes: Type.Array(DataplaneReadSchema),
  },
  { ref: 'DataplaneGroupRead' },
)

export type DataplaneGroupRead = Static<typeof DataplaneGroupReadSchema>

export const DataplaneGroupListResponseSchema = Type.Object(
  { dataplaneGroups: Type.Optional(Type.Array(DataplaneGroupReadSchema)) },
  { ref: 'DataplaneGroupListResponse' },
)

export type DataplaneGroupListResponse = Static<typeof DataplaneGroupListResponseSchema>

export const DataWorkerAllocationListRequestBodySchema = Type.Object(
  { organization_id: Type.String({ format: 'uuid' }) },
  { ref: 'DataWorkerAllocationListRequestBody' },
)

export type DataWorkerAllocationListRequestBody = Static<
  typeof DataWorkerAllocationListRequestBodySchema
>

export const DataWorkerAllocationGetRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    dataplane_group_id: Type.String({ format: 'uuid' }),
  },
  { ref: 'DataWorkerAllocationGetRequestBody' },
)

export type DataWorkerAllocationGetRequestBody = Static<
  typeof DataWorkerAllocationGetRequestBodySchema
>

export const DataWorkerReallocateRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    from_dataplane_group_id: Type.String({ format: 'uuid' }),
    to_dataplane_group_id: Type.String({ format: 'uuid' }),
    amount: Type.Number({
      description:
        "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
    }),
  },
  { ref: 'DataWorkerReallocateRequestBody' },
)

export type DataWorkerReallocateRequestBody = Static<typeof DataWorkerReallocateRequestBodySchema>

export const DataWorkerAddCapacityRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    dataplane_group_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
      }),
    ),
    amount: Type.Number({
      description:
        "Capacity to add to the region, raising the organization's total. Must be positive.",
    }),
  },
  { ref: 'DataWorkerAddCapacityRequestBody' },
)

export type DataWorkerAddCapacityRequestBody = Static<typeof DataWorkerAddCapacityRequestBodySchema>

export const DataWorkerRemoveCapacityRequestBodySchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    dataplane_group_id: Type.String({
      format: 'uuid',
      description:
        'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
    }),
    amount: Type.Number({
      description:
        "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
    }),
  },
  { ref: 'DataWorkerRemoveCapacityRequestBody' },
)

export type DataWorkerRemoveCapacityRequestBody = Static<
  typeof DataWorkerRemoveCapacityRequestBodySchema
>

export const DataWorkerAllocationReadSchema = Type.Object(
  {
    dataplane_group_id: Type.String({ format: 'uuid' }),
    allocated_capacity: Type.Number({
      description:
        'Capacity recorded against this region. Zero when the organization holds no capacity here.',
    }),
  },
  { ref: 'DataWorkerAllocationRead' },
)

export type DataWorkerAllocationRead = Static<typeof DataWorkerAllocationReadSchema>

export const DataWorkerAllocationListResponseSchema = Type.Object(
  {
    organization_id: Type.String({ format: 'uuid' }),
    total_allocated_capacity: Type.Number({
      description:
        'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
    }),
    allocations: Type.Array(DataWorkerAllocationReadSchema),
  },
  { ref: 'DataWorkerAllocationListResponse' },
)

export type DataWorkerAllocationListResponse = Static<typeof DataWorkerAllocationListResponseSchema>

export const DataplaneCreateRequestBodySchema = Type.Object(
  {
    dataplane_group_id: Type.String({ format: 'uuid' }),
    name: Type.String(),
    enabled: Type.Boolean(),
    instanceScope: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'DataplaneCreateRequestBody' },
)

export type DataplaneCreateRequestBody = Static<typeof DataplaneCreateRequestBodySchema>

export const DataplaneCreateResponseSchema = Type.Object(
  {
    dataplane_id: Type.String({ format: 'uuid' }),
    region_id: Type.String({ format: 'uuid' }),
    client_id: Type.String(),
    client_secret: Type.String(),
  },
  { ref: 'DataplaneCreateResponse' },
)

export type DataplaneCreateResponse = Static<typeof DataplaneCreateResponseSchema>

export const DataplaneUpdateRequestBodySchema = Type.Object(
  {
    dataplane_id: Type.String({ format: 'uuid' }),
    name: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'DataplaneUpdateRequestBody' },
)

export type DataplaneUpdateRequestBody = Static<typeof DataplaneUpdateRequestBodySchema>

export const DataplaneDeleteRequestBodySchema = Type.Object(
  { dataplane_id: Type.String({ format: 'uuid' }) },
  { ref: 'DataplaneDeleteRequestBody' },
)

export type DataplaneDeleteRequestBody = Static<typeof DataplaneDeleteRequestBodySchema>

export const DataplaneListRequestBodySchema = Type.Object(
  { dataplane_group_id: Type.String({ format: 'uuid' }) },
  { ref: 'DataplaneListRequestBody' },
)

export type DataplaneListRequestBody = Static<typeof DataplaneListRequestBodySchema>

export const DataplaneListResponseSchema = Type.Object(
  { dataplanes: Type.Optional(Type.Array(DataplaneReadSchema)) },
  { ref: 'DataplaneListResponse' },
)

export type DataplaneListResponse = Static<typeof DataplaneListResponseSchema>

export const DataplaneTokenRequestBodySchema = Type.Object(
  { client_id: Type.String(), client_secret: Type.String() },
  { ref: 'DataplaneTokenRequestBody' },
)

export type DataplaneTokenRequestBody = Static<typeof DataplaneTokenRequestBodySchema>

export const DataplaneSecretStoragesRequestBodySchema = Type.Object(
  { client_id: Type.String() },
  { ref: 'DataplaneSecretStoragesRequestBody' },
)

export type DataplaneSecretStoragesRequestBody = Static<
  typeof DataplaneSecretStoragesRequestBodySchema
>

export const DataplaneSecretStorageSchema = Type.Object(
  {
    secret_storage_id: Type.String({ format: 'uuid' }),
    scope_type: ScopeTypeSchema,
    scope_id: Type.String({ format: 'uuid' }),
  },
  {
    ref: 'DataplaneSecretStorage',
    description: 'A secret storage, and the workspace or organization it is configured for.',
  },
)

export type DataplaneSecretStorage = Static<typeof DataplaneSecretStorageSchema>

export const DataplaneSecretStoragesResponseSchema = Type.Object(
  { secret_storages: Type.Array(DataplaneSecretStorageSchema) },
  { ref: 'DataplaneSecretStoragesResponse' },
)

export type DataplaneSecretStoragesResponse = Static<typeof DataplaneSecretStoragesResponseSchema>

export const DataplaneDiagnosticStatusSchema = Type.Union(
  [
    Type.Literal('PASSED'),
    Type.Literal('FAILED'),
    Type.Literal('UNABLE_TO_COMPLETE'),
    Type.Literal('NOT_CONFIGURED'),
  ],
  {
    ref: 'DataplaneDiagnosticStatus',
    description:
      'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  },
)

export type DataplaneDiagnosticStatus = Static<typeof DataplaneDiagnosticStatusSchema>

export const DataplaneDiagnosticResultSchema = Type.Object(
  {
    kind: Type.String({
      description:
        'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
    }),
    target_id: Type.String({
      format: 'uuid',
      description:
        'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
    }),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: Type.Integer({ description: 'When the check finished, in epoch milliseconds.' }),
    error_code: Type.Optional(
      Type.String({ description: 'Short failure code. Required unless status is PASSED.' }),
    ),
    error_message: Type.Optional(
      Type.String({
        description:
          'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
      }),
    ),
    observation: Type.Optional(
      Type.Any({
        description:
          'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
      }),
    ),
  },
  {
    ref: 'DataplaneDiagnosticResult',
    description: 'One completed check, as reported by the data plane.',
  },
)

export type DataplaneDiagnosticResult = Static<typeof DataplaneDiagnosticResultSchema>

export const DataplaneHeartbeatRequestBodySchema = Type.Object(
  {
    client_id: Type.String(),
    diagnostics: Type.Optional(
      Type.Array(DataplaneDiagnosticResultSchema, {
        description:
          'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
      }),
    ),
  },
  { ref: 'DataplaneHeartbeatRequestBody' },
)

export type DataplaneHeartbeatRequestBody = Static<typeof DataplaneHeartbeatRequestBodySchema>

export const DataplaneHeartbeatResponseSchema = Type.Object(
  {
    dataplane_name: Type.String(),
    dataplane_id: Type.String({ format: 'uuid' }),
    dataplane_enabled: Type.Boolean(),
    dataplane_group_name: Type.String(),
    dataplane_group_id: Type.String({ format: 'uuid' }),
    organization_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DataplaneHeartbeatResponse' },
)

export type DataplaneHeartbeatResponse = Static<typeof DataplaneHeartbeatResponseSchema>

export const HeartbeatRecordSchema = Type.Object(
  { timestamp: Type.Integer() },
  { ref: 'HeartbeatRecord' },
)

export type HeartbeatRecord = Static<typeof HeartbeatRecordSchema>

export const DataplaneVersionSupportSchema = Type.Object(
  {
    status: Type.Union(
      [Type.Literal('SUPPORTED'), Type.Literal('SUPPORT_ENDED'), Type.Literal('UNKNOWN')],
      {
        description:
          'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
      },
    ),
    published_at: Type.Optional(
      Type.Integer({
        description:
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
    ),
    supported_until: Type.Optional(
      Type.Integer({
        description:
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
      }),
    ),
  },
  {
    ref: 'DataplaneVersionSupport',
    description:
      'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  },
)

export type DataplaneVersionSupport = Static<typeof DataplaneVersionSupportSchema>

export const DataplaneHealthHistoryBucketSchema = Type.Object(
  {
    bucket_start: Type.Integer({ description: 'Start of the period in epoch milliseconds.' }),
    status: Type.Union(
      [
        Type.Literal('HEALTHY'),
        Type.Literal('DEGRADED'),
        Type.Literal('UNHEALTHY'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
      },
    ),
  },
  { ref: 'DataplaneHealthHistoryBucket' },
)

export type DataplaneHealthHistoryBucket = Static<typeof DataplaneHealthHistoryBucketSchema>

export const DataplaneDiagnosticKindSchema = Type.Union(
  [
    Type.Literal('SECRET_STORAGE'),
    Type.Literal('STORAGE_REACHABILITY'),
    Type.Literal('WORKLOAD_SCHEDULING'),
    Type.Literal('AUTHENTICATION'),
  ],
  { ref: 'DataplaneDiagnosticKind', description: 'Which diagnostic check produced the result.' },
)

export type DataplaneDiagnosticKind = Static<typeof DataplaneDiagnosticKindSchema>

export const DataplaneDiagnosticReadSchema = Type.Object(
  {
    kind: DataplaneDiagnosticKindSchema,
    target_id: Type.String({ format: 'uuid' }),
    target_name: Type.Optional(
      Type.String({
        description: "Name of the target when Airbyte knows it, such as a secret store's name.",
      }),
    ),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: Type.Integer({ description: 'When the check finished, in epoch milliseconds.' }),
    updated_at: Type.Integer({
      description: 'When Airbyte last received this result, in epoch milliseconds.',
    }),
    error_code: Type.Optional(Type.String()),
    error_message: Type.Optional(Type.String()),
    observation: Type.Optional(
      Type.Any({
        description:
          'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
      }),
    ),
  },
  { ref: 'DataplaneDiagnosticRead', description: 'The saved result of one check.' },
)

export type DataplaneDiagnosticRead = Static<typeof DataplaneDiagnosticReadSchema>

export const DataplaneHealthReadSchema = Type.Object(
  {
    dataplane_id: Type.String({ format: 'uuid' }),
    dataplane_name: Type.String(),
    dataplane_group_id: Type.String({ format: 'uuid' }),
    organization_id: Type.String({ format: 'uuid' }),
    status: Type.Union([
      Type.Literal('HEALTHY'),
      Type.Literal('DEGRADED'),
      Type.Literal('UNHEALTHY'),
      Type.Literal('UNKNOWN'),
    ]),
    last_heartbeat_timestamp: Type.Optional(Type.Integer()),
    recent_heartbeats: Type.Optional(Type.Array(HeartbeatRecordSchema)),
    control_plane_version: Type.Optional(Type.String()),
    dataplane_version: Type.Optional(Type.String()),
    dataplane_version_support: Type.Optional(DataplaneVersionSupportSchema),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'True when both the dataplane and its dataplane group are enabled.',
      }),
    ),
    health_history: Type.Optional(
      Type.Array(DataplaneHealthHistoryBucketSchema, {
        description:
          '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
      }),
    ),
    diagnostics: Type.Optional(
      Type.Array(DataplaneDiagnosticReadSchema, {
        description: 'Saved result of each diagnostic check the data plane has reported.',
      }),
    ),
    unsupported_diagnostic_kinds: Type.Optional(
      Type.Array(DataplaneDiagnosticKindSchema, {
        description:
          "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
      }),
    ),
  },
  { ref: 'DataplaneHealthRead' },
)

export type DataplaneHealthRead = Static<typeof DataplaneHealthReadSchema>

export const DataplaneHealthListResponseSchema = Type.Object(
  { dataplanes: Type.Array(DataplaneHealthReadSchema) },
  { ref: 'DataplaneHealthListResponse' },
)

export type DataplaneHealthListResponse = Static<typeof DataplaneHealthListResponseSchema>

export const DataplaneInitRequestBodySchema = Type.Object(
  { client_id: Type.String() },
  { ref: 'DataplaneInitRequestBody' },
)

export type DataplaneInitRequestBody = Static<typeof DataplaneInitRequestBodySchema>

export const DataplaneInitResponseSchema = Type.Object(
  {
    dataplane_name: Type.String(),
    dataplane_id: Type.String({ format: 'uuid' }),
    dataplane_enabled: Type.Boolean(),
    dataplane_group_name: Type.String(),
    dataplane_group_id: Type.String({ format: 'uuid' }),
    organization_id: Type.Optional(Type.String({ format: 'uuid' })),
  },
  { ref: 'DataplaneInitResponse' },
)

export type DataplaneInitResponse = Static<typeof DataplaneInitResponseSchema>

export const RegionCreateRequestSchema = Type.Object(
  {
    name: Type.String(),
    organizationId: Type.String({ format: 'uuid' }),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'RegionCreateRequest' },
)

export type RegionCreateRequest = Static<typeof RegionCreateRequestSchema>

export const RegionPatchRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'RegionPatchRequest' },
)

export type RegionPatchRequest = Static<typeof RegionPatchRequestSchema>

export const RegionResponseSchema = Type.Object(
  {
    regionId: Type.String({ format: 'uuid' }),
    name: Type.String(),
    organizationId: Type.String({ format: 'uuid' }),
    enabled: Type.Boolean(),
    createdAt: Type.String(),
    updatedAt: Type.String(),
  },
  { ref: 'RegionResponse' },
)

export type RegionResponse = Static<typeof RegionResponseSchema>

export const RegionsResponseSchema = Type.Object(
  { data: Type.Array(RegionResponseSchema) },
  { ref: 'RegionsResponse' },
)

export type RegionsResponse = Static<typeof RegionsResponseSchema>

export const DataplaneCreateRequestSchema = Type.Object(
  {
    regionId: Type.String({ format: 'uuid' }),
    name: Type.String(),
    enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'DataplaneCreateRequest' },
)

export type DataplaneCreateRequest = Static<typeof DataplaneCreateRequestSchema>

export const DataplaneCreateResponseBodySchema = Type.Object(
  {
    dataplaneId: Type.String({ format: 'uuid' }),
    regionId: Type.String({ format: 'uuid' }),
    clientId: Type.String(),
    clientSecret: Type.String(),
  },
  { ref: 'DataplaneCreateResponseBody' },
)

export type DataplaneCreateResponseBody = Static<typeof DataplaneCreateResponseBodySchema>

export const DataplanePatchRequestSchema = Type.Object(
  { name: Type.Optional(Type.String()), enabled: Type.Optional(Type.Boolean()) },
  { ref: 'DataplanePatchRequest' },
)

export type DataplanePatchRequest = Static<typeof DataplanePatchRequestSchema>

export const DataplaneResponseSchema = Type.Object(
  {
    dataplaneId: Type.String({ format: 'uuid' }),
    name: Type.String(),
    regionId: Type.String({ format: 'uuid' }),
    enabled: Type.Boolean(),
    createdAt: Type.String(),
    updatedAt: Type.String(),
  },
  { ref: 'DataplaneResponse' },
)

export type DataplaneResponse = Static<typeof DataplaneResponseSchema>

export const DataplanesResponseSchema = Type.Object(
  { data: Type.Array(DataplaneResponseSchema) },
  { ref: 'DataplanesResponse' },
)

export type DataplanesResponse = Static<typeof DataplanesResponseSchema>

export const EmbeddedWidgetRequestSchema = Type.Object(
  {
    allowedOrigin: Type.String(),
    externalUserId: Type.String(),
    organizationId: Type.String({ format: 'uuid' }),
  },
  { ref: 'EmbeddedWidgetRequest' },
)

export type EmbeddedWidgetRequest = Static<typeof EmbeddedWidgetRequestSchema>

export const EmbeddedWidgetResponseSchema = Type.Object(
  { token: Type.String() },
  { ref: 'EmbeddedWidgetResponse' },
)

export type EmbeddedWidgetResponse = Static<typeof EmbeddedWidgetResponseSchema>

export const EmbeddedScopedTokenRequestSchema = Type.Object(
  { workspaceId: Type.String({ format: 'uuid' }) },
  { ref: 'EmbeddedScopedTokenRequest' },
)

export type EmbeddedScopedTokenRequest = Static<typeof EmbeddedScopedTokenRequestSchema>

export const EmbeddedScopedTokenResponseSchema = Type.Object(
  { token: Type.String() },
  { ref: 'EmbeddedScopedTokenResponse' },
)

export type EmbeddedScopedTokenResponse = Static<typeof EmbeddedScopedTokenResponseSchema>

export const ServiceAccountTokenRequestBodySchema = Type.Object(
  { service_account_id: Type.String({ format: 'uuid' }), secret: Type.String() },
  { ref: 'ServiceAccountTokenRequestBody' },
)

export type ServiceAccountTokenRequestBody = Static<typeof ServiceAccountTokenRequestBodySchema>

export const EmbeddedOrganizationListItemSchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    organizationName: Type.String(),
    permission: PermissionTypeSchema,
  },
  { ref: 'EmbeddedOrganizationListItem' },
)

export type EmbeddedOrganizationListItem = Static<typeof EmbeddedOrganizationListItemSchema>

export const EmbeddedOrganizationsListSchema = Type.Object(
  { organizations: Type.Array(EmbeddedOrganizationListItemSchema) },
  { ref: 'EmbeddedOrganizationsList' },
)

export type EmbeddedOrganizationsList = Static<typeof EmbeddedOrganizationsListSchema>

export const GetSSOConfigRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }) },
  { ref: 'GetSSOConfigRequestBody' },
)

export type GetSSOConfigRequestBody = Static<typeof GetSSOConfigRequestBodySchema>

export const SSOConfigStatusSchema = Type.Union([Type.Literal('draft'), Type.Literal('active')], {
  ref: 'SSOConfigStatus',
})

export type SSOConfigStatus = Static<typeof SSOConfigStatusSchema>

export const SSOConfigReadSchema = Type.Object(
  {
    organizationId: Type.Optional(Type.String({ format: 'uuid' })),
    companyIdentifier: Type.Optional(Type.String()),
    clientId: Type.Optional(Type.String()),
    clientSecret: Type.Optional(Type.String()),
    emailDomains: Type.Optional(Type.Array(Type.String())),
    status: Type.Optional(SSOConfigStatusSchema),
    defaultRole: Type.Optional(SSOConfigDefaultRoleSchema),
  },
  { ref: 'SSOConfigRead' },
)

export type SSOConfigRead = Static<typeof SSOConfigReadSchema>

export const CreateSSOConfigRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    companyIdentifier: Type.String({ description: 'Used to name the keycloak realm' }),
    clientId: Type.String(),
    clientSecret: Type.String(),
    discoveryUrl: Type.String(),
    emailDomain: Type.Optional(Type.String()),
    status: SSOConfigStatusSchema,
    defaultRole: Type.Optional(SSOConfigDefaultRoleSchema),
  },
  { ref: 'CreateSSOConfigRequestBody' },
)

export type CreateSSOConfigRequestBody = Static<typeof CreateSSOConfigRequestBodySchema>

export const DeleteSSOConfigRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    companyIdentifier: Type.String({ description: 'Matches the keycloak realm to be removed' }),
  },
  { ref: 'DeleteSSOConfigRequestBody' },
)

export type DeleteSSOConfigRequestBody = Static<typeof DeleteSSOConfigRequestBodySchema>

export const UpdateSSOCredentialsRequestBodySchema = Type.Object(
  {
    organizationId: Type.String({ format: 'uuid' }),
    clientId: Type.String(),
    clientSecret: Type.String(),
  },
  { ref: 'UpdateSSOCredentialsRequestBody' },
)

export type UpdateSSOCredentialsRequestBody = Static<typeof UpdateSSOCredentialsRequestBodySchema>

export const ValidateSSOTokenRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), accessToken: Type.String() },
  { ref: 'ValidateSSOTokenRequestBody' },
)

export type ValidateSSOTokenRequestBody = Static<typeof ValidateSSOTokenRequestBodySchema>

export const ActivateSSOConfigRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), emailDomain: Type.Optional(Type.String()) },
  { ref: 'ActivateSSOConfigRequestBody' },
)

export type ActivateSSOConfigRequestBody = Static<typeof ActivateSSOConfigRequestBodySchema>

export const ScimIdpProviderSchema = Type.Union(
  [Type.Literal('okta'), Type.Literal('microsoft_entra_id')],
  { ref: 'ScimIdpProvider' },
)

export type ScimIdpProvider = Static<typeof ScimIdpProviderSchema>

export const ScimConfigStatusSchema = Type.Union(
  [Type.Literal('not_configured'), Type.Literal('enabled'), Type.Literal('disabled')],
  { ref: 'ScimConfigStatus' },
)

export type ScimConfigStatus = Static<typeof ScimConfigStatusSchema>

export const EnableScimRequestBodySchema = Type.Object(
  { organizationId: Type.String({ format: 'uuid' }), idpProvider: ScimIdpProviderSchema },
  { ref: 'EnableScimRequestBody' },
)

export type EnableScimRequestBody = Static<typeof EnableScimRequestBodySchema>

export const ScimConfigResponseSchema = Type.Object(
  {
    status: ScimConfigStatusSchema,
    idpProvider: Type.Optional(ScimIdpProviderSchema),
    scimBaseUrl: Type.String({
      description: 'Absolute Airbyte SCIM endpoint configured in the identity provider.',
    }),
    available: Type.Boolean({
      description:
        'Whether SCIM is available to this organization (entitlements and rollout gating).',
    }),
    createdAt: Type.Optional(Type.Integer()),
    updatedAt: Type.Optional(Type.Integer()),
    token: Type.Optional(
      Type.String({
        description: 'One-time bearer token returned only after initial enable or rotation.',
      }),
    ),
  },
  { ref: 'ScimConfigResponse' },
)

export type ScimConfigResponse = Static<typeof ScimConfigResponseSchema>

export const AirbyteVersionHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DiagnosticsDataplaneIdHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const CloudExecutionProblemResponseResponse = {
  description: 'Cloud request failed. Error details are sanitized.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SourceExecuteProblemSchema)) },
  },
}
export const NotFoundResponseResponse = {
  description: 'Object with given id was not found.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(NotFoundKnownExceptionInfoSchema)) },
  },
}
export const InvalidInputResponseResponse = {
  description: 'Input failed validation',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionInfoSchema)) },
  },
}
export const ForbiddenResponseResponse = {
  description: 'Operation forbidden',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(KnownExceptionInfoSchema)) },
  },
}
export const ExceptionResponseResponse = {
  description: 'Exception occurred; see message for details.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(KnownExceptionInfoSchema)) },
  },
}
export const InitiateOauthResponseResponse = {
  content: { 'application/json': {} },
  description:
    "Response from the initiate OAuth call should be an object with a single property which will be the `redirect_url`. If a user is redirected to this URL, they'll be prompted by the identity provider to authenticate.",
  'x-sdk-component': true,
}
