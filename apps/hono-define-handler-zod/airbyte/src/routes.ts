import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FusionUsageWindowSchema = z.object({
  limit: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .nullable()
    .meta({ description: 'Resolved allowance; null means unlimited.' }),
  used: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(0n))
    .nullable()
    .meta({
      description:
        'Best-effort enforcement counter; null means unavailable. Unlimited windows do not accumulate counts.',
    }),
  windowStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Start of the UTC calendar window.' }),
  resetsAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Exclusive end of the UTC calendar window.' }),
})

export type FusionUsageWindow = z.infer<typeof FusionUsageWindowSchema>

export const FusionUsageReadSchema = z.object({
  organizationId: z.uuid(),
  freeCapsApplicable: z
    .boolean()
    .meta({ description: 'Whether free tool-call allowances apply to this organization.' }),
  day: FusionUsageWindowSchema,
  month: FusionUsageWindowSchema,
})

export type FusionUsageRead = z.infer<typeof FusionUsageReadSchema>

export const FusionSourceEnablementStateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
})

export type FusionSourceEnablementState = z.infer<typeof FusionSourceEnablementStateSchema>

export const FusionSourceEnablementCreateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
})

export type FusionSourceEnablementCreate = z.infer<typeof FusionSourceEnablementCreateSchema>

export const FusionSourceEnablementUpdateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
  expectedState: FusionSourceEnablementStateSchema,
})

export type FusionSourceEnablementUpdate = z.infer<typeof FusionSourceEnablementUpdateSchema>

export const ActorTypeSchema = z.enum(['source', 'destination'])

export type ActorType = z.infer<typeof ActorTypeSchema>

export const FusionSourceEnablementReadSchema = z.strictObject({
  organizationId: z.uuid(),
  workspaceId: z.uuid(),
  actorId: z.uuid(),
  actorType: ActorTypeSchema,
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
})

export type FusionSourceEnablementRead = z.infer<typeof FusionSourceEnablementReadSchema>

export const FusionDestinationEnablementStateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
  enable_backfill: z.boolean(),
  backfill_start_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    })
    .exactOptional(),
})

export type FusionDestinationEnablementState = z.infer<
  typeof FusionDestinationEnablementStateSchema
>

export const FusionDestinationEnablementCreateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
  enable_backfill: z.boolean(),
  backfill_start_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    })
    .exactOptional(),
})

export type FusionDestinationEnablementCreate = z.infer<
  typeof FusionDestinationEnablementCreateSchema
>

export const FusionDestinationEnablementUpdateSchema = z.strictObject({
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
  enable_backfill: z.boolean(),
  backfill_start_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    })
    .exactOptional(),
  expectedState: FusionDestinationEnablementStateSchema,
})

export type FusionDestinationEnablementUpdate = z.infer<
  typeof FusionDestinationEnablementUpdateSchema
>

export const FusionDestinationEnablementReadSchema = z.strictObject({
  organizationId: z.uuid(),
  workspaceId: z.uuid(),
  actorId: z.uuid(),
  actorType: ActorTypeSchema,
  enable_agent_access: z.boolean(),
  enable_indexing: z.boolean(),
  enable_backfill: z.boolean(),
  backfill_start_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Optional backfill start timestamp with timezone and at most six fractional-second digits. Local and normalized UTC years must be 0001-9999 for PostgreSQL and RFC3339 roundtrip. Retained while agent access or backfill is disabled. Null or omission clears the saved timestamp.',
    })
    .exactOptional(),
})

export type FusionDestinationEnablementRead = z.infer<typeof FusionDestinationEnablementReadSchema>

export const FusionConnectionEnablementStateSchema = z.strictObject({
  enable_indexing: z.boolean(),
})

export type FusionConnectionEnablementState = z.infer<typeof FusionConnectionEnablementStateSchema>

export const FusionConnectionEnablementCreateSchema = z.strictObject({
  enable_indexing: z.boolean(),
})

export type FusionConnectionEnablementCreate = z.infer<
  typeof FusionConnectionEnablementCreateSchema
>

export const FusionConnectionEnablementUpdateSchema = z.strictObject({
  enable_indexing: z.boolean(),
  expectedState: FusionConnectionEnablementStateSchema,
})

export type FusionConnectionEnablementUpdate = z.infer<
  typeof FusionConnectionEnablementUpdateSchema
>

export const FusionConnectionEnablementReadSchema = z.strictObject({
  organizationId: z.uuid(),
  workspaceId: z.uuid(),
  connectionId: z.uuid(),
  enable_indexing: z.boolean(),
})

export type FusionConnectionEnablementRead = z.infer<typeof FusionConnectionEnablementReadSchema>

export const FusionEnablementResolveRequestSchema = z.strictObject({
  organizationId: z.uuid(),
  workspaceId: z.uuid(),
  connectionId: z.uuid(),
  sourceId: z.uuid(),
  destinationId: z.uuid(),
  dataplaneGroupId: z.uuid(),
  workloadId: z.string().min(1),
})

export type FusionEnablementResolveRequest = z.infer<typeof FusionEnablementResolveRequestSchema>

export const FusionEnablementResolveResponseSchema = z.object({
  destinationEnvironment: z.record(z.string(), z.string()),
  injectAwsBootstrapCredentials: z.boolean(),
  reason: z.enum(['rollout_disabled', 'not_enabled', 'enabled']),
})

export type FusionEnablementResolveResponse = z.infer<typeof FusionEnablementResolveResponseSchema>

export const PrivateLinkStatusSchema = z.enum([
  'creating',
  'pending_acceptance',
  'configuring',
  'available',
  'create_failed',
  'deleting',
  'delete_failed',
  'deleted',
])

export type PrivateLinkStatus = z.infer<typeof PrivateLinkStatusSchema>

export const PrivateLinkServiceTypeSchema = z.enum(['endpoint', 'storage'])

export type PrivateLinkServiceType = z.infer<typeof PrivateLinkServiceTypeSchema>

export const WorkspaceIdSchema = z.uuid()

export type WorkspaceId = z.infer<typeof WorkspaceIdSchema>

export const EndpointPrivateLinkServiceConfigSchema = z.object({
  type: z.literal('endpoint'),
  name: z
    .string()
    .regex(/^com\.amazonaws\.vpce\.[a-z0-9-]+\.vpce-svc-[a-z0-9]+$/)
    .max(255),
  region: z
    .string()
    .regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .max(30),
})

export type EndpointPrivateLinkServiceConfig = z.infer<
  typeof EndpointPrivateLinkServiceConfigSchema
>

export const StoragePrivateLinkServiceConfigSchema = z.object({
  type: z.literal('storage'),
  region: z
    .string()
    .regex(/^[a-z]{2,3}-[a-z]+(-[a-z]+)?-\d+$/)
    .max(30),
  bucket: z
    .string()
    .regex(/^(?!.*\.\.)(?!\d+\.\d+\.\d+\.\d+$)[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/)
    .min(3)
    .max(63),
})

export type StoragePrivateLinkServiceConfig = z.infer<typeof StoragePrivateLinkServiceConfigSchema>

export const PrivateLinkServiceConfigSchema = z
  .xor([EndpointPrivateLinkServiceConfigSchema, StoragePrivateLinkServiceConfigSchema])
  .meta({ description: 'Variant config selected by the `type` field (endpoint or storage).' })

export type PrivateLinkServiceConfig = z.infer<typeof PrivateLinkServiceConfigSchema>

export const PrivateLinkCreateRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  name: z
    .string()
    .regex(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/)
    .max(63),
  serviceConfig: PrivateLinkServiceConfigSchema,
})

export type PrivateLinkCreateRequestBody = z.infer<typeof PrivateLinkCreateRequestBodySchema>

export const PrivateLinkListRequestBodySchema = z.object({ workspaceId: WorkspaceIdSchema })

export type PrivateLinkListRequestBody = z.infer<typeof PrivateLinkListRequestBodySchema>

export const PrivateLinkListByStatusRequestBodySchema = z.object({
  status: PrivateLinkStatusSchema,
})

export type PrivateLinkListByStatusRequestBody = z.infer<
  typeof PrivateLinkListByStatusRequestBodySchema
>

export const PrivateLinkIdRequestBodySchema = z.object({
  privateLinkId: z.uuid(),
  workspaceId: WorkspaceIdSchema,
})

export type PrivateLinkIdRequestBody = z.infer<typeof PrivateLinkIdRequestBodySchema>

export const PrivateLinkInternalIdRequestBodySchema = z
  .object({ privateLinkId: z.uuid() })
  .meta({
    description:
      'Internal-only — admin-authenticated lookups by private link id (e.g. infra-worker).',
  })

export type PrivateLinkInternalIdRequestBody = z.infer<
  typeof PrivateLinkInternalIdRequestBodySchema
>

export const PrivateLinkUpdateRequestBodySchema = z
  .object({
    privateLinkId: z.uuid(),
    status: PrivateLinkStatusSchema.exactOptional(),
    endpointId: z.string().exactOptional(),
    dnsName: z.string().exactOptional(),
    scopedConfigurationId: z.uuid().exactOptional(),
    clearScopedConfigurationId: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Internal-only — partial update used by infra-worker activities. Only the supplied fields are written.\nSet `clearScopedConfigurationId: true` to null out the existing scoped configuration reference\n(mutually exclusive with `scopedConfigurationId`).\n',
  })

export type PrivateLinkUpdateRequestBody = z.infer<typeof PrivateLinkUpdateRequestBodySchema>

export const PrivateLinkReadSchema = z.object({
  id: z.uuid(),
  workspaceId: WorkspaceIdSchema,
  dataplaneGroupId: z.uuid(),
  dataplaneRegion: z
    .string()
    .meta({ description: "Region where the private link's VPC endpoint is deployed." })
    .exactOptional(),
  name: z.string(),
  status: PrivateLinkStatusSchema,
  serviceConfig: PrivateLinkServiceConfigSchema,
  endpointId: z.string().exactOptional(),
  dnsName: z.string().exactOptional(),
  scopedConfigurationId: z.uuid().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
})

export type PrivateLinkRead = z.infer<typeof PrivateLinkReadSchema>

export const PrivateLinkReadListSchema = z.object({ privateLinks: z.array(PrivateLinkReadSchema) })

export type PrivateLinkReadList = z.infer<typeof PrivateLinkReadListSchema>

export const ScopedConfigurationReadSchema = z.object({
  id: z.string().exactOptional(),
  value: z.string().exactOptional(),
  value_name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  reference_url: z.string().exactOptional(),
  config_key: z.string().exactOptional(),
  resource_id: z.string().exactOptional(),
  resource_name: z.string().exactOptional(),
  resource_type: z.string().exactOptional(),
  scope_id: z.string().exactOptional(),
  scope_type: z.string().exactOptional(),
  scope_name: z.string().exactOptional(),
  origin: z.string().exactOptional(),
  origin_type: z.string().exactOptional(),
  origin_name: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  expires_at: z.iso.date().exactOptional(),
})

export type ScopedConfigurationRead = z.infer<typeof ScopedConfigurationReadSchema>

export const ScopedConfigurationListRequestBodySchema = z
  .looseObject({
    config_key: z
      .string()
      .meta({ description: 'Key of the configuration to filter by' })
      .exactOptional(),
    origin_type: z.string().meta({ description: 'Type of origin to filter by' }).exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .refine((val) => Object.keys(val).length <= 1)

export type ScopedConfigurationListRequestBody = z.infer<
  typeof ScopedConfigurationListRequestBodySchema
>

export const ScopedConfigurationListResponseSchema = z.object({
  scopedConfigurations: z.array(ScopedConfigurationReadSchema).exactOptional(),
})

export type ScopedConfigurationListResponse = z.infer<typeof ScopedConfigurationListResponseSchema>

export const ScopedConfigurationCreateRequestBodySchema = z.object({
  value: z.string(),
  description: z.string().exactOptional(),
  reference_url: z.string().exactOptional(),
  config_key: z.string(),
  resource_id: z.string().exactOptional(),
  resource_type: z.string().exactOptional(),
  scope_id: z.string(),
  scope_type: z.string(),
  origin: z.string(),
  origin_type: z.string(),
  expires_at: z.iso.date().exactOptional(),
})

export type ScopedConfigurationCreateRequestBody = z.infer<
  typeof ScopedConfigurationCreateRequestBodySchema
>

export const ScopedConfigurationCreateResponseSchema = z.object({
  data: ScopedConfigurationReadSchema.exactOptional(),
})

export type ScopedConfigurationCreateResponse = z.infer<
  typeof ScopedConfigurationCreateResponseSchema
>

export const ScopedConfigurationContextRequestBodySchema = z.object({
  config_key: z.string(),
  resource_id: z.uuid(),
  resource_type: z.string(),
  scope_id: z.uuid(),
  scope_type: z.string(),
})

export type ScopedConfigurationContextRequestBody = z.infer<
  typeof ScopedConfigurationContextRequestBodySchema
>

export const ScopedConfigurationContextResponseSchema = z.object({
  activeConfiguration: ScopedConfigurationReadSchema.exactOptional(),
  ancestorConfigurations: z
    .array(ScopedConfigurationReadSchema)
    .meta({
      description:
        'List of configurations that have been created that will get overridden by the scope currently being configured.',
    })
    .exactOptional(),
  descendantConfigurations: z
    .array(ScopedConfigurationReadSchema)
    .meta({
      description:
        'List of configurations that have been created that will override the scope currently being configured.',
    })
    .exactOptional(),
})

export type ScopedConfigurationContextResponse = z.infer<
  typeof ScopedConfigurationContextResponseSchema
>

export const ScopedConfigurationReadRequestBodySchema = z.object({
  scopedConfigurationId: z.uuid(),
})

export type ScopedConfigurationReadRequestBody = z.infer<
  typeof ScopedConfigurationReadRequestBodySchema
>

export const ScopedConfigurationReadResponseSchema = z.object({
  data: ScopedConfigurationReadSchema.exactOptional(),
})

export type ScopedConfigurationReadResponse = z.infer<typeof ScopedConfigurationReadResponseSchema>

export const ScopedConfigurationUpdateRequestBodySchema = z.object({
  scopedConfigurationId: z.uuid(),
  data: ScopedConfigurationCreateRequestBodySchema,
})

export type ScopedConfigurationUpdateRequestBody = z.infer<
  typeof ScopedConfigurationUpdateRequestBodySchema
>

export const ScopedConfigurationUpdateResponseSchema = z.object({
  data: ScopedConfigurationReadSchema.exactOptional(),
})

export type ScopedConfigurationUpdateResponse = z.infer<
  typeof ScopedConfigurationUpdateResponseSchema
>

export const ScopedConfigurationDeleteRequestBodySchema = z.object({
  scopedConfigurationId: z.uuid(),
})

export type ScopedConfigurationDeleteRequestBody = z.infer<
  typeof ScopedConfigurationDeleteRequestBodySchema
>

export const ScopedConfigurationDeleteResponseSchema = z.object({
  scopedConfigurationId: z.uuid().exactOptional(),
})

export type ScopedConfigurationDeleteResponse = z.infer<
  typeof ScopedConfigurationDeleteResponseSchema
>

export const ConnectorRolloutStateSchema = z.enum([
  'initialized',
  'workflow_started',
  'in_progress',
  'paused',
  'finalizing',
  'succeeded',
  'errored',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutState = z.infer<typeof ConnectorRolloutStateSchema>

export const ConnectorRolloutStrategySchema = z.enum(['manual', 'automated', 'overridden'])

export type ConnectorRolloutStrategy = z.infer<typeof ConnectorRolloutStrategySchema>

export const ConnectorRolloutActorSelectionInfoSchema = z.object({
  num_actors: z.int(),
  num_actors_eligible_or_already_pinned: z.int(),
  num_pinned_to_connector_rollout: z.int(),
})

export type ConnectorRolloutActorSelectionInfo = z.infer<
  typeof ConnectorRolloutActorSelectionInfoSchema
>

export const ConnectorRolloutActorSyncInfoSchema = z.object({
  actor_id: z.uuid(),
  num_succeeded: z.int(),
  num_failed: z.int(),
  num_connections: z.int(),
})

export type ConnectorRolloutActorSyncInfo = z.infer<typeof ConnectorRolloutActorSyncInfoSchema>

export const CustomerTierSchema = z.enum(['TIER_0', 'TIER_1', 'TIER_2', 'ALL'])

export type CustomerTier = z.infer<typeof CustomerTierSchema>

export const ConnectorRolloutReadSchema = z.object({
  docker_repository: z.string().exactOptional(),
  docker_image_tag: z.string().exactOptional(),
  id: z.uuid(),
  workflow_run_id: z.string().exactOptional(),
  actor_definition_id: z.uuid(),
  release_candidate_version_id: z.uuid(),
  initial_version_id: z.uuid().exactOptional(),
  state: ConnectorRolloutStateSchema,
  initial_rollout_pct: z.int32().min(0).max(100).exactOptional(),
  current_target_rollout_pct: z.int32().min(0).max(100).exactOptional(),
  final_target_rollout_pct: z.int32().min(0).max(100).exactOptional(),
  has_breaking_changes: z.boolean().exactOptional(),
  max_step_wait_time_mins: z.int32().min(0).exactOptional(),
  updated_by: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
  completed_at: z.iso.datetime({ offset: true }).exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
  error_msg: z.string().exactOptional(),
  failed_reason: z.string().exactOptional(),
  paused_reason: z.string().exactOptional(),
  rollout_strategy: ConnectorRolloutStrategySchema.exactOptional(),
  actor_selection_info: ConnectorRolloutActorSelectionInfoSchema.exactOptional(),
  actor_syncs: z.record(z.string(), ConnectorRolloutActorSyncInfoSchema).exactOptional(),
  tier: CustomerTierSchema.exactOptional(),
  tag: z.string().exactOptional(),
})

export type ConnectorRolloutRead = z.infer<typeof ConnectorRolloutReadSchema>

export const ConnectorRolloutStateTerminalSchema = z.enum([
  'succeeded',
  'failed_rolled_back',
  'canceled',
])

export type ConnectorRolloutStateTerminal = z.infer<typeof ConnectorRolloutStateTerminalSchema>

export const ConnectorRolloutTierFilterSchema = z.object({
  tier: CustomerTierSchema.exactOptional(),
})

export type ConnectorRolloutTierFilter = z.infer<typeof ConnectorRolloutTierFilterSchema>

export const ConnectorRolloutJobBypassFilterSchema = z.object({
  shouldIgnoreJobs: z.boolean().exactOptional(),
})

export type ConnectorRolloutJobBypassFilter = z.infer<typeof ConnectorRolloutJobBypassFilterSchema>

export const ConnectorRolloutFiltersSchema = z.object({
  tierFilter: ConnectorRolloutTierFilterSchema.exactOptional(),
  jobBypassFilter: ConnectorRolloutJobBypassFilterSchema.exactOptional(),
})

export type ConnectorRolloutFilters = z.infer<typeof ConnectorRolloutFiltersSchema>

export const ConnectorRolloutListRequestBodySchema = z.object({
  docker_repository: z.string().exactOptional(),
  docker_image_tag: z.string(),
  actor_definition_id: z.uuid(),
})

export type ConnectorRolloutListRequestBody = z.infer<typeof ConnectorRolloutListRequestBodySchema>

export const ConnectorRolloutListByActorDefinitionIdRequestBodySchema = z.object({
  actor_definition_id: z.uuid(),
})

export type ConnectorRolloutListByActorDefinitionIdRequestBody = z.infer<
  typeof ConnectorRolloutListByActorDefinitionIdRequestBodySchema
>

export const ConnectorRolloutListResponseSchema = z.object({
  connectorRollouts: z.array(ConnectorRolloutReadSchema).exactOptional(),
})

export type ConnectorRolloutListResponse = z.infer<typeof ConnectorRolloutListResponseSchema>

export const ConnectorRolloutReadRequestBodySchema = z.object({ id: z.uuid() })

export type ConnectorRolloutReadRequestBody = z.infer<typeof ConnectorRolloutReadRequestBodySchema>

export const ConnectorRolloutReadResponseSchema = z.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutReadResponse = z.infer<typeof ConnectorRolloutReadResponseSchema>

export const ConnectorRolloutStartRequestBodySchema = z.object({
  id: z.uuid(),
  workflow_run_id: z.string(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: z.uuid().exactOptional(),
  migrate_pins: z.boolean().default(true).exactOptional(),
})

export type ConnectorRolloutStartRequestBody = z.infer<
  typeof ConnectorRolloutStartRequestBodySchema
>

export const ConnectorRolloutStartResponseSchema = z.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutStartResponse = z.infer<typeof ConnectorRolloutStartResponseSchema>

export const ActorIdSchema = z.uuid().meta({ description: 'A unique identifier for an actor.' })

export type ActorId = z.infer<typeof ActorIdSchema>

export const ConnectorRolloutRequestBodySchema = z.object({
  id: z.uuid(),
  actor_ids: z.array(ActorIdSchema).exactOptional(),
  target_percentage: z.int32().min(1).max(100).exactOptional(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: z.uuid().exactOptional(),
})

export type ConnectorRolloutRequestBody = z.infer<typeof ConnectorRolloutRequestBodySchema>

export const ConnectorRolloutResponseSchema = z.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutResponse = z.infer<typeof ConnectorRolloutResponseSchema>

export const ConnectorRolloutUpdateStateRequestBodySchema = z.object({
  id: z.uuid().exactOptional(),
  docker_repository: z.string().exactOptional(),
  docker_image_tag: z.string().exactOptional(),
  actor_definition_id: z.uuid().exactOptional(),
  state: ConnectorRolloutStateSchema,
  error_msg: z.string().exactOptional(),
  failed_reason: z.string().exactOptional(),
  paused_reason: z.string().exactOptional(),
  updated_by: z.uuid().exactOptional(),
})

export type ConnectorRolloutUpdateStateRequestBody = z.infer<
  typeof ConnectorRolloutUpdateStateRequestBodySchema
>

export const ConnectorRolloutFinalizeRequestBodySchema = z.object({
  id: z.uuid(),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: z.string().exactOptional(),
  failed_reason: z.string().exactOptional(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  updated_by: z.uuid().exactOptional(),
  retain_pins_on_cancellation: z.boolean().default(true).exactOptional(),
})

export type ConnectorRolloutFinalizeRequestBody = z.infer<
  typeof ConnectorRolloutFinalizeRequestBodySchema
>

export const ConnectorRolloutGetActorSyncInfoRequestBodySchema = z.object({ id: z.uuid() })

export type ConnectorRolloutGetActorSyncInfoRequestBody = z.infer<
  typeof ConnectorRolloutGetActorSyncInfoRequestBodySchema
>

export const ConnectorRolloutActorSyncInfoResponseSchema = z.object({
  data: z.object({
    actor_selection_info: ConnectorRolloutActorSelectionInfoSchema.exactOptional(),
    syncs: z.record(z.string(), ConnectorRolloutActorSyncInfoSchema).exactOptional(),
  }),
})

export type ConnectorRolloutActorSyncInfoResponse = z.infer<
  typeof ConnectorRolloutActorSyncInfoResponseSchema
>

export const ConnectorRolloutManualRolloutResponseSchema = z
  .looseObject({ status: z.string().exactOptional() })
  .refine((val) => ['data'].every((key) => key in val))

export type ConnectorRolloutManualRolloutResponse = z.infer<
  typeof ConnectorRolloutManualRolloutResponseSchema
>

export const ConnectorRolloutManualFinalizeResponseSchema = z
  .looseObject({ status: z.string().exactOptional() })
  .refine((val) => ['data'].every((key) => key in val))

export type ConnectorRolloutManualFinalizeResponse = z.infer<
  typeof ConnectorRolloutManualFinalizeResponseSchema
>

export const ConnectorRolloutFinalizeResponseSchema = z.object({ data: ConnectorRolloutReadSchema })

export type ConnectorRolloutFinalizeResponse = z.infer<
  typeof ConnectorRolloutFinalizeResponseSchema
>

export const ConnectorRolloutManualStartRequestBodySchema = z.object({
  docker_repository: z.string(),
  docker_image_tag: z.string(),
  actor_definition_id: z.uuid(),
  updated_by: z.uuid(),
  rollout_strategy: ConnectorRolloutStrategySchema,
  initial_rollout_pct: z.int32().min(0).max(100).exactOptional(),
  final_target_rollout_pct: z.int32().min(0).max(100).exactOptional(),
  migrate_pins: z.boolean().default(true).exactOptional(),
  filters: ConnectorRolloutFiltersSchema.exactOptional(),
})

export type ConnectorRolloutManualStartRequestBody = z.infer<
  typeof ConnectorRolloutManualStartRequestBodySchema
>

export const ConnectorRolloutManualRolloutRequestBodySchema = z.object({
  docker_repository: z.string(),
  docker_image_tag: z.string(),
  actor_definition_id: z.uuid(),
  id: z.uuid(),
  updated_by: z.uuid(),
  actor_ids: z.array(ActorIdSchema).exactOptional(),
  target_percentage: z.int32().min(1).max(100).exactOptional(),
  migrate_pins: z.boolean().default(true).exactOptional(),
  filters: ConnectorRolloutFiltersSchema.exactOptional(),
})

export type ConnectorRolloutManualRolloutRequestBody = z.infer<
  typeof ConnectorRolloutManualRolloutRequestBodySchema
>

export const ConnectorRolloutManualFinalizeRequestBodySchema = z.object({
  docker_repository: z.string(),
  docker_image_tag: z.string(),
  actor_definition_id: z.uuid(),
  id: z.uuid(),
  updated_by: z.uuid(),
  state: ConnectorRolloutStateTerminalSchema,
  error_msg: z.string().exactOptional(),
  failed_reason: z.string().exactOptional(),
  retain_pins_on_cancellation: z.boolean().default(true).exactOptional(),
})

export type ConnectorRolloutManualFinalizeRequestBody = z.infer<
  typeof ConnectorRolloutManualFinalizeRequestBodySchema
>

export const OrganizationIsEntitledRequestBodySchema = z.object({
  organization_id: z.uuid(),
  feature_id: z.string(),
})

export type OrganizationIsEntitledRequestBody = z.infer<
  typeof OrganizationIsEntitledRequestBodySchema
>

export const OrganizationIsEntitledResponseSchema = z.object({
  feature_id: z.string(),
  is_entitled: z.boolean(),
  access_denied_reason: z.string().exactOptional(),
  feature_name: z.string().exactOptional(),
  value: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The numeric value of a numeric entitlement with a finite value. Null for boolean entitlements, unlimited numeric entitlements, and entitlements that are not granted.',
    })
    .exactOptional(),
  is_unlimited: z
    .boolean()
    .meta({
      description: 'True when the entitlement is a granted numeric entitlement that is unlimited.',
    })
    .exactOptional(),
})

export type OrganizationIsEntitledResponse = z.infer<typeof OrganizationIsEntitledResponseSchema>

export const GetEntitlementsByOrganizationIdRequestBodySchema = z.object({
  organization_id: z.uuid(),
})

export type GetEntitlementsByOrganizationIdRequestBody = z.infer<
  typeof GetEntitlementsByOrganizationIdRequestBodySchema
>

export const GetEntitlementsByOrganizationIdResponseSchema = z.object({
  entitlements: z.array(OrganizationIsEntitledResponseSchema),
})

export type GetEntitlementsByOrganizationIdResponse = z.infer<
  typeof GetEntitlementsByOrganizationIdResponseSchema
>

export const EntitlementPlanInfoSchema = z.object({ plan_id: z.string(), plan_name: z.string() })

export type EntitlementPlanInfo = z.infer<typeof EntitlementPlanInfoSchema>

export const ListAllEntitlementPlansResponseSchema = z.object({
  plans: z.array(EntitlementPlanInfoSchema),
})

export type ListAllEntitlementPlansResponse = z.infer<typeof ListAllEntitlementPlansResponseSchema>

export const UpdateOrganizationEntitlementPlanRequestBodySchema = z.object({
  organization_id: z.uuid(),
  plan_name: z.enum([
    'CORE',
    'STANDARD',
    'STANDARD_TRIAL',
    'PRO',
    'PARTNER',
    'POV',
    'FLEX',
    'EMBEDDED_PAYG',
    'EMBEDDED_ANNUAL_COMMITMENT',
  ]),
})

export type UpdateOrganizationEntitlementPlanRequestBody = z.infer<
  typeof UpdateOrganizationEntitlementPlanRequestBodySchema
>

export const UpdateOrganizationEntitlementPlanResponseSchema = z.object({
  organization_id: z.uuid(),
  plan_name: z.string(),
})

export type UpdateOrganizationEntitlementPlanResponse = z.infer<
  typeof UpdateOrganizationEntitlementPlanResponseSchema
>

export const DomainVerificationCreateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  domain: z.string(),
})

export type DomainVerificationCreateRequestBody = z.infer<
  typeof DomainVerificationCreateRequestBodySchema
>

export const DomainVerificationResponseSchema = z.object({
  id: z.uuid(),
  organizationId: z.uuid(),
  domain: z.string(),
  verificationMethod: z.enum(['DNS_TXT', 'LEGACY']),
  status: z.enum(['PENDING', 'VERIFIED', 'FAILED', 'EXPIRED']),
  dnsRecordName: z.string().nullable().exactOptional(),
  dnsRecordValue: z.string().nullable().exactOptional(),
  attempts: z.int(),
  expiresAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  verifiedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  lastCheckedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type DomainVerificationResponse = z.infer<typeof DomainVerificationResponseSchema>

export const DomainVerificationListResponseSchema = z.object({
  domainVerifications: z.array(DomainVerificationResponseSchema),
})

export type DomainVerificationListResponse = z.infer<typeof DomainVerificationListResponseSchema>

export const AirbyteReleaseCreateRequestBodySchema = z.object({
  version: z.string().meta({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: z.string().meta({ description: 'Full commit SHA the release was built from.' }),
  publishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When chart publication completed.' }),
})

export type AirbyteReleaseCreateRequestBody = z.infer<typeof AirbyteReleaseCreateRequestBodySchema>

export const AirbyteReleaseReadSchema = z.object({
  version: z.string().meta({ description: 'Published application version, such as 2.1.0.' }),
  sourceCommit: z.string().meta({ description: 'Full commit SHA the release was built from.' }),
  publishedAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When chart publication completed.' }),
})

export type AirbyteReleaseRead = z.infer<typeof AirbyteReleaseReadSchema>

export const CustomerIdSchema = z.uuid()

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const NotificationTypeSchema = z.enum(['slack', 'customerio'])

export type NotificationType = z.infer<typeof NotificationTypeSchema>

export const SlackNotificationConfigurationSchema = z.object({ webhook: z.string() })

export type SlackNotificationConfiguration = z.infer<typeof SlackNotificationConfigurationSchema>

export const CustomerioNotificationConfigurationSchema = z.object({})

export type CustomerioNotificationConfiguration = z.infer<
  typeof CustomerioNotificationConfigurationSchema
>

export const NotificationSchema = z.object({
  notificationType: NotificationTypeSchema,
  sendOnSuccess: z.boolean().default(false),
  sendOnFailure: z.boolean().default(true),
  slackConfiguration: SlackNotificationConfigurationSchema.exactOptional(),
  customerioConfiguration: CustomerioNotificationConfigurationSchema.exactOptional(),
})

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationItemSchema = z.object({
  notificationType: z.array(NotificationTypeSchema).exactOptional(),
  slackConfiguration: SlackNotificationConfigurationSchema.exactOptional(),
  customerioConfiguration: CustomerioNotificationConfigurationSchema.exactOptional(),
})

export type NotificationItem = z.infer<typeof NotificationItemSchema>

export const NotificationSettingsSchema = z.object({
  sendOnSuccess: NotificationItemSchema.exactOptional(),
  sendOnFailure: NotificationItemSchema.exactOptional(),
  sendOnSyncDisabled: NotificationItemSchema.exactOptional(),
  sendOnSyncDisabledWarning: NotificationItemSchema.exactOptional(),
  sendOnConnectionUpdate: NotificationItemSchema.exactOptional(),
  sendOnConnectionUpdateActionRequired: NotificationItemSchema.exactOptional(),
  sendOnBreakingChangeWarning: NotificationItemSchema.exactOptional(),
  sendOnBreakingChangeSyncsDisabled: NotificationItemSchema.exactOptional(),
  sendOnConnectionSyncQueued: NotificationItemSchema.exactOptional(),
})

export type NotificationSettings = z.infer<typeof NotificationSettingsSchema>

export const WebhookConfigWriteSchema = z.object({
  id: z
    .uuid()
    .meta({
      description:
        'ID of an existing webhook configuration in this workspace. Omit when creating a configuration.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'human readable name for this webhook e.g. for UI display.' })
    .exactOptional(),
  authToken: z
    .string()
    .meta({
      description:
        'an auth token, to be passed as the value for an HTTP Authorization header. Omit when updating to preserve the existing token.',
    })
    .exactOptional(),
  validationUrl: z
    .string()
    .meta({
      description:
        'if supplied, the webhook config will be validated by checking that this URL returns a 2xx response.',
    })
    .exactOptional(),
  customDbtHost: z
    .string()
    .meta({
      description:
        'if the webhook is of type DBT_CLOUD, this value will be used to construct the execution URL',
    })
    .exactOptional(),
})

export type WebhookConfigWrite = z.infer<typeof WebhookConfigWriteSchema>

export const OrganizationIdSchema = z.uuid()

export type OrganizationId = z.infer<typeof OrganizationIdSchema>

export const WorkspaceCreateSchema = z.object({
  email: z.email().exactOptional(),
  anonymousDataCollection: z.boolean().exactOptional(),
  name: z.string(),
  news: z.boolean().exactOptional(),
  securityUpdates: z.boolean().exactOptional(),
  notifications: z.array(NotificationSchema).exactOptional(),
  notificationSettings: NotificationSettingsSchema.exactOptional(),
  displaySetupWizard: z.boolean().exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  webhookConfigs: z.array(WebhookConfigWriteSchema).exactOptional(),
  organizationId: OrganizationIdSchema,
})

export type WorkspaceCreate = z.infer<typeof WorkspaceCreateSchema>

export const WorkspaceCreateWithIdSchema = z.object({
  id: z.uuid(),
  email: z.email().exactOptional(),
  anonymousDataCollection: z.boolean().exactOptional(),
  name: z.string(),
  news: z.boolean().exactOptional(),
  securityUpdates: z.boolean().exactOptional(),
  notifications: z.array(NotificationSchema).exactOptional(),
  notificationSettings: NotificationSettingsSchema.exactOptional(),
  displaySetupWizard: z.boolean().exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  webhookConfigs: z.array(WebhookConfigWriteSchema).exactOptional(),
  organizationId: OrganizationIdSchema.meta({
    description:
      "Required by create_if_not_exist. Absent when bootstrapping a new user's first workspace, which finds or creates the user's organization.",
  }).exactOptional(),
})

export type WorkspaceCreateWithId = z.infer<typeof WorkspaceCreateWithIdSchema>

export const NotificationTriggerSchema = z.enum([
  'sync_success',
  'sync_failure',
  'sync_disabled',
  'sync_disabled_warning',
  'connection_update',
  'connection_update_action_required',
  'breaking_change_warning',
  'breaking_change_syncs_disabled',
  'connection_sync_queued',
])

export type NotificationTrigger = z.infer<typeof NotificationTriggerSchema>

export const NotificationReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']),
  message: z.string().exactOptional(),
})

export type NotificationRead = z.infer<typeof NotificationReadSchema>

export const WorkspaceIdRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: z.boolean().exactOptional(),
})

export type WorkspaceIdRequestBody = z.infer<typeof WorkspaceIdRequestBodySchema>

export const WorkspaceIdActorDefinitionRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  includeTombstone: z.boolean().exactOptional(),
  filterByUsed: z.boolean().default(false).exactOptional(),
})

export type WorkspaceIdActorDefinitionRequestBody = z.infer<
  typeof WorkspaceIdActorDefinitionRequestBodySchema
>

export const PaginationSchema = z.object({
  pageSize: z.int().exactOptional(),
  rowOffset: z.int().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const TagIdSchema = z.uuid()

export type TagId = z.infer<typeof TagIdSchema>

export const ListConnectionsForWorkspacesRequestBodySchema = z.object({
  workspaceIds: z.array(WorkspaceIdSchema),
  userId: z.uuid(),
  pagination: PaginationSchema.exactOptional(),
  includeDeleted: z.boolean().default(false).exactOptional(),
  tagIds: z.array(TagIdSchema).exactOptional(),
})

export type ListConnectionsForWorkspacesRequestBody = z.infer<
  typeof ListConnectionsForWorkspacesRequestBodySchema
>

export const ListResourcesForWorkspacesRequestBodySchema = z.object({
  workspaceIds: z.array(WorkspaceIdSchema),
  includeDeleted: z.boolean().default(false).exactOptional(),
  pagination: PaginationSchema,
  nameContains: z.string().exactOptional(),
})

export type ListResourcesForWorkspacesRequestBody = z.infer<
  typeof ListResourcesForWorkspacesRequestBodySchema
>

export const WebhookConfigReadSchema = z
  .object({
    id: z.uuid(),
    name: z
      .string()
      .meta({ description: 'human-readable name e.g. for display in UI' })
      .exactOptional(),
    customDbtHost: z
      .string()
      .meta({ description: 'If this is a dbt Cloud webhook, this is the custom host' })
      .exactOptional(),
  })
  .meta({
    description: 'the readable info for a webhook config; omits sensitive info e.g. auth token',
  })

export type WebhookConfigRead = z.infer<typeof WebhookConfigReadSchema>

export const LimitSchema = z.object({
  current: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  max: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Absent when the dimension has no limit.' })
    .exactOptional(),
})

export type Limit = z.infer<typeof LimitSchema>

export const WorkspaceLimitsSchema = z.object({
  sources: LimitSchema,
  destinations: LimitSchema,
  activeConnections: LimitSchema,
})

export type WorkspaceLimits = z.infer<typeof WorkspaceLimitsSchema>

export const WorkspaceReadSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  customerId: CustomerIdSchema,
  email: z.email().exactOptional(),
  name: z.string(),
  slug: z.string(),
  initialSetupComplete: z.boolean(),
  displaySetupWizard: z.boolean().exactOptional(),
  anonymousDataCollection: z.boolean().exactOptional(),
  news: z.boolean().exactOptional(),
  securityUpdates: z.boolean().exactOptional(),
  notifications: z.array(NotificationSchema).exactOptional(),
  notificationSettings: NotificationSettingsSchema.exactOptional(),
  firstCompletedSync: z.boolean().exactOptional(),
  feedbackDone: z.boolean().exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  webhookConfigs: z.array(WebhookConfigReadSchema).exactOptional(),
  organizationId: OrganizationIdSchema,
  tombstone: z.boolean().exactOptional(),
  workspaceLimits: WorkspaceLimitsSchema.exactOptional(),
})

export type WorkspaceRead = z.infer<typeof WorkspaceReadSchema>

export const WorkspaceReadListSchema = z.object({
  workspaces: z.array(WorkspaceReadSchema),
  total_workspace_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The total number of non-deleted workspaces in the organization, ignoring pagination and keyword filtering. Only populated by organization-scoped list operations.',
    })
    .exactOptional(),
})

export type WorkspaceReadList = z.infer<typeof WorkspaceReadListSchema>

export const TimeWindowRequestBodySchema = z
  .object({
    timeWindowInHours: z.int32().meta({ description: 'Time window value (in hours), e.g. 48' }),
  })
  .meta({
    description:
      'Input to filter workspaces with most recently running jobs within the given time window',
  })

export type TimeWindowRequestBody = z.infer<typeof TimeWindowRequestBodySchema>

export const WorkspaceIdListSchema = z
  .object({ workspaceIds: z.array(WorkspaceIdSchema) })
  .meta({ description: 'List of workspace IDs' })

export type WorkspaceIdList = z.infer<typeof WorkspaceIdListSchema>

export const WorkspaceUpdateNameSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
})

export type WorkspaceUpdateName = z.infer<typeof WorkspaceUpdateNameSchema>

export const WorkspaceUpdateOrganizationSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceUpdateOrganization = z.infer<typeof WorkspaceUpdateOrganizationSchema>

export const EmailNotificationConfigSchema = z
  .object({ enabled: z.boolean().exactOptional() })
  .meta({ description: 'Configures an email notification.' })

export type EmailNotificationConfig = z.infer<typeof EmailNotificationConfigSchema>

export const WebhookNotificationConfigSchema = z
  .object({ enabled: z.boolean().exactOptional(), url: z.string().exactOptional() })
  .meta({ description: 'Configures a webhook notification.' })

export type WebhookNotificationConfig = z.infer<typeof WebhookNotificationConfigSchema>

export const NotificationConfigSchema = z
  .object({
    email: EmailNotificationConfigSchema.exactOptional(),
    webhook: WebhookNotificationConfigSchema.exactOptional(),
  })
  .meta({ description: 'Configures a notification.' })

export type NotificationConfig = z.infer<typeof NotificationConfigSchema>

export const NotificationsConfigSchema = z
  .object({
    failure: NotificationConfigSchema.exactOptional(),
    success: NotificationConfigSchema.exactOptional(),
    connectionUpdate: NotificationConfigSchema.exactOptional(),
    connectionUpdateActionRequired: NotificationConfigSchema.exactOptional(),
    syncDisabled: NotificationConfigSchema.exactOptional(),
    syncDisabledWarning: NotificationConfigSchema.exactOptional(),
  })
  .meta({ description: 'Configures workspace notifications.' })

export type NotificationsConfig = z.infer<typeof NotificationsConfigSchema>

export const WorkspaceUpdateSchema = z
  .object({
    workspaceId: WorkspaceIdSchema,
    name: z.string().exactOptional(),
    email: z.email().exactOptional(),
    initialSetupComplete: z.boolean().exactOptional(),
    displaySetupWizard: z.boolean().exactOptional(),
    anonymousDataCollection: z.boolean().exactOptional(),
    news: z.boolean().exactOptional(),
    securityUpdates: z.boolean().exactOptional(),
    notifications: z.array(NotificationSchema).exactOptional(),
    notificationSettings: NotificationSettingsSchema.exactOptional(),
    notificationsConfig: NotificationsConfigSchema.exactOptional(),
    dataplaneGroupId: z.uuid().exactOptional(),
    webhookConfigs: z
      .array(WebhookConfigWriteSchema)
      .nullable()
      .meta({
        description:
          'Omit or set to null to preserve current webhook configurations. An empty list removes all configurations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to apply a patch-style update to a workspace, which means that null properties remain unchanged',
  })

export type WorkspaceUpdate = z.infer<typeof WorkspaceUpdateSchema>

export const WorkspaceGetDbtJobsRequestSchema = z
  .object({
    workspaceId: WorkspaceIdSchema,
    dbtConfigId: z
      .uuid()
      .meta({
        description:
          'The config id associated with the dbt Cloud config, references the webhookConfigId in the core API.',
      }),
  })
  .meta({
    description: 'Get the available dbt Cloud jobs associated with the given workspace config.',
  })

export type WorkspaceGetDbtJobsRequest = z.infer<typeof WorkspaceGetDbtJobsRequestSchema>

export const DbtCloudJobInfoSchema = z
  .object({
    accountId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The account id associated with the job' }),
    jobId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The the specific job id returned by the dbt Cloud API' }),
    jobName: z
      .string()
      .meta({ description: 'The human-readable name of the job returned by the dbt Cloud API' }),
  })
  .meta({ description: 'A dbt Cloud job' })

export type DbtCloudJobInfo = z.infer<typeof DbtCloudJobInfoSchema>

export const WorkspaceGetDbtJobsResponseSchema = z
  .object({ availableDbtJobs: z.array(DbtCloudJobInfoSchema) })
  .meta({ description: 'The available dbt Cloud jobs for the requested workspace config' })

export type WorkspaceGetDbtJobsResponse = z.infer<typeof WorkspaceGetDbtJobsResponseSchema>

export const ConsumptionTimeWindowSchema = z
  .enum(['lastMonth', 'lastSixMonths', 'lastYear'])
  .default('lastMonth')

export type ConsumptionTimeWindow = z.infer<typeof ConsumptionTimeWindowSchema>

export const WorkspaceUsageRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type WorkspaceUsageRequestBody = z.infer<typeof WorkspaceUsageRequestBodySchema>

export const ConnectionIdSchema = z.uuid()

export type ConnectionId = z.infer<typeof ConnectionIdSchema>

export const NamespaceDefinitionTypeSchema = z
  .enum(['source', 'destination', 'customformat'])
  .meta({ description: 'Method used for computing final namespace in destination' })

export type NamespaceDefinitionType = z.infer<typeof NamespaceDefinitionTypeSchema>

export const SourceIdSchema = z.uuid()

export type SourceId = z.infer<typeof SourceIdSchema>

export const DestinationIdSchema = z.uuid()

export type DestinationId = z.infer<typeof DestinationIdSchema>

export const OperationIdSchema = z.uuid()

export type OperationId = z.infer<typeof OperationIdSchema>

export const StreamJsonSchemaSchema = z
  .object({})
  .meta({ description: 'Stream schema using Json Schema specs.' })

export type StreamJsonSchema = z.infer<typeof StreamJsonSchemaSchema>

export const SyncModeSchema = z.enum(['full_refresh', 'incremental'])

export type SyncMode = z.infer<typeof SyncModeSchema>

export const AirbyteStreamSchema = z
  .strictObject({
    name: z.string().meta({ description: "Stream's name." }),
    jsonSchema: StreamJsonSchemaSchema.exactOptional(),
    supportedSyncModes: z.array(SyncModeSchema).exactOptional(),
    sourceDefinedCursor: z
      .boolean()
      .meta({
        description:
          'If the source defines the cursor field, then any other cursor field inputs will be ignored. If it does not, either the user_provided one is used, or the default one is used as a backup.',
      })
      .exactOptional(),
    defaultCursorField: z
      .array(z.string())
      .meta({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. If not provided by the source, the end user will have to specify the comparable themselves.',
      })
      .exactOptional(),
    sourceDefinedPrimaryKey: z
      .array(z.array(z.string()))
      .meta({
        description:
          'If the source defines the primary key, paths to the fields that will be used as a primary key. If not provided by the source, the end user will have to specify the primary key themselves.',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'Optional Source-defined namespace. Airbyte streams from the same sources should have the same namespace. Currently only used by JDBC destinations to determine what schema to write to.',
      })
      .exactOptional(),
    isResumable: z.boolean().exactOptional(),
    isFileBased: z
      .boolean()
      .meta({ description: 'If the stream supports FileReference.' })
      .exactOptional(),
  })
  .refine((val) => ['json_schema'].every((key) => key in val))
  .meta({ description: 'the immutable schema defined by the source' })

export type AirbyteStream = z.infer<typeof AirbyteStreamSchema>

export const DestinationSyncModeSchema = z.enum([
  'append',
  'overwrite',
  'append_dedup',
  'overwrite_dedup',
  'update',
  'soft_delete',
])

export type DestinationSyncMode = z.infer<typeof DestinationSyncModeSchema>

export const SelectedFieldInfoSchema = z
  .object({ fieldPath: z.array(z.string()).exactOptional() })
  .meta({
    description:
      'Path to a field/column/property in a stream to be selected. For example, if the field to be selected is a database column called "foo", this will be ["foo"]. Use multiple path elements for nested schemas.',
  })

export type SelectedFieldInfo = z.infer<typeof SelectedFieldInfoSchema>

export const SelectedFieldsSchema = z
  .array(SelectedFieldInfoSchema)
  .meta({ description: 'Paths to the fields that will be included in the configured catalog.' })

export type SelectedFields = z.infer<typeof SelectedFieldsSchema>

export const StreamMapperTypeSchema = z.enum([
  'hashing',
  'field-renaming',
  'row-filtering',
  'encryption',
  'field-filtering',
])

export type StreamMapperType = z.infer<typeof StreamMapperTypeSchema>

export const HashingMapperConfigurationSchema = z.object({
  fieldNameSuffix: z
    .string()
    .meta({ description: 'The suffix to append to the field name after hashing.' }),
  method: z
    .enum(['MD2', 'MD5', 'SHA-1', 'SHA-224', 'SHA-256', 'SHA-384', 'SHA-512'])
    .meta({ description: 'The hashing algorithm to use.' }),
  targetField: z.string().meta({ description: 'The name of the field to be hashed.' }),
})

export type HashingMapperConfiguration = z.infer<typeof HashingMapperConfigurationSchema>

export const FieldFilteringMapperConfigurationSchema = z.object({
  targetField: z.string().meta({ description: 'The name of the field to filter.' }),
})

export type FieldFilteringMapperConfiguration = z.infer<
  typeof FieldFilteringMapperConfigurationSchema
>

export const FieldRenamingMapperConfigurationSchema = z.object({
  newFieldName: z.string().meta({ description: 'The new name for the field after renaming.' }),
  originalFieldName: z.string().meta({ description: 'The current name of the field to rename.' }),
})

export type FieldRenamingMapperConfiguration = z.infer<
  typeof FieldRenamingMapperConfigurationSchema
>

export const RowFilteringOperationTypeSchema = z.enum(['EQUAL', 'NOT'])

export type RowFilteringOperationType = z.infer<typeof RowFilteringOperationTypeSchema>

export const RowFilteringOperationEqualSchema = z.object({
  comparisonValue: z.string().meta({ description: 'The value to compare the field against.' }),
  fieldName: z.string().meta({ description: 'The name of the field to apply the operation on.' }),
  type: RowFilteringOperationTypeSchema,
})

export type RowFilteringOperationEqual = z.infer<typeof RowFilteringOperationEqualSchema>

type RowFilteringOperationType2 =
  | z.infer<typeof RowFilteringOperationEqualSchema>
  | z.infer<typeof RowFilteringOperationNotSchema>

export const RowFilteringOperationSchema: z.ZodType<RowFilteringOperationType2> = z.xor([
  z.intersection(RowFilteringOperationEqualSchema, z.object({ type: z.literal('EQUAL') })),
  z.intersection(
    z.lazy(() => RowFilteringOperationNotSchema),
    z.object({ type: z.literal('NOT') }),
  ),
])

export type RowFilteringOperation = z.infer<typeof RowFilteringOperationSchema>

type RowFilteringOperationNotType = {
  conditions: z.infer<typeof RowFilteringOperationSchema>[]
  type: z.infer<typeof RowFilteringOperationTypeSchema>
}

export const RowFilteringOperationNotSchema: z.ZodType<RowFilteringOperationNotType> = z.object({
  conditions: z
    .array(z.lazy(() => RowFilteringOperationSchema))
    .min(1)
    .meta({ description: 'Conditions to evaluate with the NOT operator.' }),
  type: RowFilteringOperationTypeSchema,
})

export type RowFilteringOperationNot = z.infer<typeof RowFilteringOperationNotSchema>

export const RowFilteringMapperConfigurationSchema = z.object({
  conditions: RowFilteringOperationSchema,
})

export type RowFilteringMapperConfiguration = z.infer<typeof RowFilteringMapperConfigurationSchema>

export const EncryptionMapperAlgorithmSchema = z.enum(['RSA', 'AES'])

export type EncryptionMapperAlgorithm = z.infer<typeof EncryptionMapperAlgorithmSchema>

export const EncryptionMapperRSAConfigurationSchema = z.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: z.string(),
  publicKey: z.string(),
  targetField: z.string(),
})

export type EncryptionMapperRSAConfiguration = z.infer<
  typeof EncryptionMapperRSAConfigurationSchema
>

export const EncryptionMapperAESConfigurationSchema = z.object({
  algorithm: EncryptionMapperAlgorithmSchema,
  fieldNameSuffix: z.string(),
  key: z.string(),
  mode: z.enum(['CBC', 'CFB', 'OFB', 'CTR', 'GCM', 'ECB']),
  padding: z.enum(['NoPadding', 'PKCS5Padding']),
  targetField: z.string(),
})

export type EncryptionMapperAESConfiguration = z.infer<
  typeof EncryptionMapperAESConfigurationSchema
>

export const EncryptionMapperConfigurationSchema = z.xor([
  z.intersection(EncryptionMapperRSAConfigurationSchema, z.object({ algorithm: z.literal('RSA') })),
  z.intersection(EncryptionMapperAESConfigurationSchema, z.object({ algorithm: z.literal('AES') })),
])

export type EncryptionMapperConfiguration = z.infer<typeof EncryptionMapperConfigurationSchema>

export const MapperConfigurationSchema = z
  .xor([
    HashingMapperConfigurationSchema,
    FieldFilteringMapperConfigurationSchema,
    FieldRenamingMapperConfigurationSchema,
    RowFilteringMapperConfigurationSchema,
    EncryptionMapperConfigurationSchema,
  ])
  .meta({ description: 'The values required to configure the mapper.' })

export type MapperConfiguration = z.infer<typeof MapperConfigurationSchema>

export const ConfiguredStreamMapperSchema = z.object({
  id: z.uuid().exactOptional(),
  type: StreamMapperTypeSchema,
  mapperConfiguration: MapperConfigurationSchema,
})

export type ConfiguredStreamMapper = z.infer<typeof ConfiguredStreamMapperSchema>

export const AirbyteStreamConfigurationSchema = z
  .strictObject({
    syncMode: SyncModeSchema,
    cursorField: z
      .array(z.string())
      .meta({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental`. Otherwise it is ignored.',
      })
      .exactOptional(),
    destinationSyncMode: DestinationSyncModeSchema,
    namespace: z.string().meta({ description: 'Namespace of the stream.' }).exactOptional(),
    primaryKey: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup`. Otherwise it is ignored.',
      })
      .exactOptional(),
    aliasName: z
      .string()
      .meta({ description: 'Alias name to the stream to be used in the destination' })
      .exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'If this is true, the stream is selected with all of its properties. For new connections, this considers if the stream is suggested or not',
      })
      .exactOptional(),
    suggested: z
      .boolean()
      .meta({ description: 'Does the connector suggest that this stream be enabled by default?' })
      .exactOptional(),
    destinationObjectName: z
      .string()
      .meta({
        description:
          'The name of the destination object that this stream will be written to. This is used for data activation destinations.',
      })
      .exactOptional(),
    includeFiles: z
      .boolean()
      .meta({ description: 'Should the sync move raw files from the source to the destination?' })
      .exactOptional(),
    fieldSelectionEnabled: z
      .boolean()
      .meta({
        description:
          'Whether field selection should be enabled. If this is true, only the properties in `selectedFields` will be included.',
      })
      .exactOptional(),
    selectedFields: SelectedFieldsSchema.meta({
      description:
        'This must be set if `fieldSelectedEnabled` is set. An empty list indicates that no properties will be included.',
    }).exactOptional(),
    hashedFields: SelectedFieldsSchema.meta({
      description:
        'Fields that should be hashed before being written to the destination. Deprecated, use `mappers` instead.',
    }).exactOptional(),
    mappers: z
      .array(ConfiguredStreamMapperSchema)
      .meta({
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      })
      .exactOptional(),
    minimumGenerationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The minimum generation Id of the stream' })
      .exactOptional(),
    generationId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Generation Id of the stream' })
      .exactOptional(),
    syncId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Sync id of the stream.' })
      .exactOptional(),
  })
  .meta({ description: 'the mutable part of the stream to configure the destination' })

export type AirbyteStreamConfiguration = z.infer<typeof AirbyteStreamConfigurationSchema>

export const AirbyteStreamAndConfigurationSchema = z
  .strictObject({
    stream: AirbyteStreamSchema.exactOptional(),
    config: AirbyteStreamConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'each stream is split in two parts; the immutable schema from source and mutable configuration for destination',
  })

export type AirbyteStreamAndConfiguration = z.infer<typeof AirbyteStreamAndConfigurationSchema>

export const AirbyteCatalogSchema = z
  .object({ streams: z.array(AirbyteStreamAndConfigurationSchema) })
  .meta({ description: 'describes the available schema (catalog).' })

export type AirbyteCatalog = z.infer<typeof AirbyteCatalogSchema>

export const ConnectionScheduleSchema = z
  .object({
    units: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    timeUnit: z.enum(['minutes', 'hours', 'days', 'weeks', 'months']),
  })
  .meta({ description: 'if null, then no schedule is set.' })

export type ConnectionSchedule = z.infer<typeof ConnectionScheduleSchema>

export const ConnectionScheduleTypeSchema = z
  .enum(['manual', 'basic', 'cron'])
  .meta({ description: 'determine how the schedule data should be interpreted' })

export type ConnectionScheduleType = z.infer<typeof ConnectionScheduleTypeSchema>

export const ConnectionScheduleDataSchema = z
  .object({
    basicSchedule: z
      .object({
        timeUnit: z.enum(['minutes', 'hours', 'days', 'weeks', 'months']),
        units: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      })
      .exactOptional(),
    cron: z.object({ cronExpression: z.string(), cronTimeZone: z.string() }).exactOptional(),
  })
  .meta({ description: 'schedule for when the the connection should run, per the schedule type' })

export type ConnectionScheduleData = z.infer<typeof ConnectionScheduleDataSchema>

export const ConnectionStatusSchema = z
  .enum(['active', 'inactive', 'deprecated', 'locked'])
  .meta({
    description:
      'Active means that data is flowing through the connection. Inactive means it is not. Deprecated means the connection is off and cannot be re-activated. Locked means the connection is temporarily disabled due to external factors (e.g., payment issues). The schema field describes the elements of the schema that will be synced.',
  })

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const ResourceRequirementsSchema = z
  .object({
    cpu_request: z.string().exactOptional(),
    cpu_limit: z.string().exactOptional(),
    memory_request: z.string().exactOptional(),
    memory_limit: z.string().exactOptional(),
    ephemeral_storage_request: z.string().exactOptional(),
    ephemeral_storage_limit: z.string().exactOptional(),
  })
  .meta({
    description: 'optional resource requirements to run workers (blank for unbounded allocations)',
  })

export type ResourceRequirements = z.infer<typeof ResourceRequirementsSchema>

export const NonBreakingChangesPreferenceSchema = z.enum([
  'ignore',
  'disable',
  'propagate_columns',
  'propagate_fully',
])

export type NonBreakingChangesPreference = z.infer<typeof NonBreakingChangesPreferenceSchema>

export const SchemaChangeBackfillPreferenceSchema = z.enum(['enabled', 'disabled'])

export type SchemaChangeBackfillPreference = z.infer<typeof SchemaChangeBackfillPreferenceSchema>

export const TagSchema = z
  .object({
    tagId: TagIdSchema,
    workspaceId: WorkspaceIdSchema,
    name: z.string(),
    color: z.string(),
  })
  .meta({
    description:
      'A tag that can be associated with a connection. Useful for grouping and organizing connections in a workspace.',
  })

export type Tag = z.infer<typeof TagSchema>

export const ConnectionReadSchema = z.object({
  connectionId: ConnectionIdSchema,
  name: z.string(),
  namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: z.array(OperationIdSchema).exactOptional(),
  syncCatalog: AirbyteCatalogSchema,
  schedule: ConnectionScheduleSchema.exactOptional(),
  scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  status: ConnectionStatusSchema,
  statusReason: z
    .string()
    .nullable()
    .meta({ description: 'Optional reason explaining the current status of the connection' })
    .exactOptional(),
  resourceRequirements: ResourceRequirementsSchema.exactOptional(),
  sourceCatalogId: z.uuid().exactOptional(),
  destinationCatalogId: z.uuid().exactOptional(),
  breakingChange: z.boolean(),
  notifySchemaChanges: z.boolean().exactOptional(),
  notifySchemaChangesByEmail: z.boolean().exactOptional(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
  onDemandEnabled: z
    .boolean()
    .meta({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    })
    .exactOptional(),
  enableIndexing: z
    .boolean()
    .meta({ description: 'Whether Fusion indexing is enabled for this connection.' })
    .exactOptional(),
})

export type ConnectionRead = z.infer<typeof ConnectionReadSchema>

export const SourceDefinitionIdSchema = z.uuid()

export type SourceDefinitionId = z.infer<typeof SourceDefinitionIdSchema>

export const SourceConfigurationSchema = z
  .object({})
  .meta({
    description:
      'The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source.',
    examples: [{ user: 'charles' }],
  })

export type SourceConfiguration = z.infer<typeof SourceConfigurationSchema>

export const DeadlineActionSchema = z.enum(['auto_upgrade', 'disable'])

export type DeadlineAction = z.infer<typeof DeadlineActionSchema>

export const ActorDefinitionBreakingChangeSchema = z.object({
  version: z.string(),
  message: z.string(),
  upgradeDeadline: z.iso.date(),
  migrationDocumentationUrl: z.string(),
  deadlineAction: DeadlineActionSchema.exactOptional(),
})

export type ActorDefinitionBreakingChange = z.infer<typeof ActorDefinitionBreakingChangeSchema>

export const ActorDefinitionVersionBreakingChangesSchema = z.object({
  upcomingBreakingChanges: z.array(ActorDefinitionBreakingChangeSchema),
  minUpgradeDeadline: z.iso.date(),
  deadlineAction: DeadlineActionSchema.exactOptional(),
})

export type ActorDefinitionVersionBreakingChanges = z.infer<
  typeof ActorDefinitionVersionBreakingChangesSchema
>

export const SupportStateSchema = z.enum(['supported', 'unsupported', 'deprecated'])

export type SupportState = z.infer<typeof SupportStateSchema>

export const ActorStatusSchema = z
  .enum(['active', 'inactive'])
  .meta({
    description:
      'An actor(source/destination) is active if it has at least one active or manual connection.',
  })

export type ActorStatus = z.infer<typeof ActorStatusSchema>

export const JobTypeSchema = z
  .enum([
    'get_spec',
    'check_connection',
    'discover_schema',
    'sync',
    'reset_connection',
    'connection_updater',
    'replicate',
  ])
  .meta({ description: 'enum that describes the different types of jobs that the platform runs.' })

export type JobType = z.infer<typeof JobTypeSchema>

export const JobTypeResourceLimitSchema = z
  .strictObject({ jobType: JobTypeSchema, resourceRequirements: ResourceRequirementsSchema })
  .meta({
    description:
      'sets resource requirements for a specific job type for an actor or actor definition. these values override the default, if both are set.',
  })

export type JobTypeResourceLimit = z.infer<typeof JobTypeResourceLimitSchema>

export const ScopedResourceRequirementsSchema = z
  .strictObject({
    default: ResourceRequirementsSchema.exactOptional(),
    jobSpecific: z.array(JobTypeResourceLimitSchema).exactOptional(),
  })
  .meta({
    description:
      'actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.',
  })

export type ScopedResourceRequirements = z.infer<typeof ScopedResourceRequirementsSchema>

export const SourceReadSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceId: SourceIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: z.string(),
  sourceName: z.string(),
  icon: z.string().exactOptional(),
  isVersionOverrideApplied: z.boolean().exactOptional(),
  isEntitled: z.boolean().exactOptional(),
  breakingChanges: ActorDefinitionVersionBreakingChangesSchema.exactOptional(),
  supportState: SupportStateSchema.exactOptional(),
  status: ActorStatusSchema.exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  isDraft: z.boolean().exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  numConnections: z.int().exactOptional(),
  lastSync: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  connectionJobStatuses: z
    .record(z.string(), z.int())
    .meta({
      description: 'Map of job status to count of connections whose latest job has that status',
    })
    .exactOptional(),
})

export type SourceRead = z.infer<typeof SourceReadSchema>

export const SupportLevelSchema = z.enum(['community', 'certified', 'archived', 'none'])

export type SupportLevel = z.infer<typeof SupportLevelSchema>

export const ReleaseStageSchema = z.enum(['alpha', 'beta', 'generally_available', 'custom'])

export type ReleaseStage = z.infer<typeof ReleaseStageSchema>

export const ISO8601DateTimeSchema = z.iso.datetime({ offset: true })

export type ISO8601DateTime = z.infer<typeof ISO8601DateTimeSchema>

export const SourceDefinitionReadSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url().exactOptional(),
  icon: z.string().exactOptional(),
  protocolVersion: z
    .string()
    .meta({ description: 'The Airbyte Protocol version supported by the connector' })
    .exactOptional(),
  custom: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the connector is custom or not' })
    .exactOptional(),
  enterprise: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the connector is an enterprise connector' })
    .exactOptional(),
  supportLevel: SupportLevelSchema.exactOptional(),
  releaseStage: ReleaseStageSchema.exactOptional(),
  releaseDate: z.iso
    .date()
    .meta({ description: 'The date when this connector was first released, in yyyy-mm-dd format.' })
    .exactOptional(),
  sourceType: z.enum(['api', 'file', 'database', 'custom']).exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
  maxSecondsBetweenMessages: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Number of seconds allowed between 2 airbyte protocol messages. The source will timeout if this delay is reach',
    })
    .exactOptional(),
  lastPublished: ISO8601DateTimeSchema.meta({
    description: 'The time the connector was modified in the codebase.',
  }).exactOptional(),
  cdkVersion: z
    .string()
    .meta({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    })
    .exactOptional(),
  metrics: z.object({}).meta({ description: 'Public metrics for the connector' }).exactOptional(),
  language: z
    .string()
    .meta({ description: 'The language the connector is written in' })
    .exactOptional(),
})

export type SourceDefinitionRead = z.infer<typeof SourceDefinitionReadSchema>

export const DestinationDefinitionIdSchema = z.uuid()

export type DestinationDefinitionId = z.infer<typeof DestinationDefinitionIdSchema>

export const DestinationConfigurationSchema = z
  .object({})
  .meta({
    description:
      'The values required to configure the destination. The schema for this must match the schema return by destination_definition_specifications/get for the destinationDefinition.',
    examples: [{ user: 'charles' }],
  })

export type DestinationConfiguration = z.infer<typeof DestinationConfigurationSchema>

export const DestinationReadSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationId: DestinationIdSchema,
  workspaceId: WorkspaceIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: z.string(),
  destinationName: z.string(),
  icon: z.string().exactOptional(),
  isVersionOverrideApplied: z.boolean().exactOptional(),
  isEntitled: z.boolean().exactOptional(),
  breakingChanges: ActorDefinitionVersionBreakingChangesSchema.exactOptional(),
  supportState: SupportStateSchema.exactOptional(),
  status: ActorStatusSchema.exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  isDraft: z.boolean().exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  numConnections: z.int().exactOptional(),
  lastSync: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  connectionJobStatuses: z
    .record(z.string(), z.int())
    .meta({
      description: 'Map of job status to count of connections whose latest job has that status',
    })
    .exactOptional(),
})

export type DestinationRead = z.infer<typeof DestinationReadSchema>

export const DestinationDefinitionReadSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  protocolVersion: z
    .string()
    .meta({ description: 'The Airbyte Protocol version supported by the connector' })
    .exactOptional(),
  custom: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the connector is custom or not' })
    .exactOptional(),
  enterprise: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether the connector is an enterprise connector' })
    .exactOptional(),
  supportLevel: SupportLevelSchema.exactOptional(),
  releaseStage: ReleaseStageSchema.exactOptional(),
  releaseDate: z.iso
    .date()
    .meta({ description: 'The date when this connector was first released, in yyyy-mm-dd format.' })
    .exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
  lastPublished: ISO8601DateTimeSchema.meta({
    description: 'The time the connector was modified in the codebase.',
  }).exactOptional(),
  cdkVersion: z
    .string()
    .meta({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    })
    .exactOptional(),
  metrics: z.object({}).meta({ description: 'Public metrics for the connector' }).exactOptional(),
  language: z
    .string()
    .meta({ description: 'The language the connector is written in' })
    .exactOptional(),
  supportsDataActivation: z
    .boolean()
    .meta({ description: 'Whether the connector supports data activation' })
    .exactOptional(),
})

export type DestinationDefinitionRead = z.infer<typeof DestinationDefinitionReadSchema>

export const TimeframeUsageSchema = z.object({
  timeframeStart: z.string(),
  timeframeEnd: z.string(),
  quantity: z.number(),
})

export type TimeframeUsage = z.infer<typeof TimeframeUsageSchema>

export const UsageBucketSchema = z.object({
  free: z.array(TimeframeUsageSchema),
  regular: z.array(TimeframeUsageSchema),
  internal: z.array(TimeframeUsageSchema),
})

export type UsageBucket = z.infer<typeof UsageBucketSchema>

export const ConnectionUsageReadSchema = z.object({
  connection: ConnectionReadSchema,
  source: SourceReadSchema,
  sourceDefinition: SourceDefinitionReadSchema,
  destination: DestinationReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
  usage: UsageBucketSchema,
})

export type ConnectionUsageRead = z.infer<typeof ConnectionUsageReadSchema>

export const WorkspaceUsageReadSchema = z.object({ data: z.array(ConnectionUsageReadSchema) })

export type WorkspaceUsageRead = z.infer<typeof WorkspaceUsageReadSchema>

export const WorkspaceDataWorkerAvailabilityRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
})

export type WorkspaceDataWorkerAvailabilityRequestBody = z.infer<
  typeof WorkspaceDataWorkerAvailabilityRequestBodySchema
>

export const WorkspaceDataWorkerAvailabilityReadSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  organizationId: OrganizationIdSchema,
  outOfDataWorkers: z
    .boolean()
    .meta({
      description: 'Whether the Data Worker capacity available to this workspace is exhausted.',
    }),
  enforcementEnabled: z
    .boolean()
    .meta({
      description:
        "Whether Data Worker capacity enforcement is enabled for the workspace's organization.",
    }),
  currentDataWorkers: z
    .number()
    .meta({ description: 'Data Worker usage counted against the committed capacity below.' }),
  committedDataWorkers: z
    .number()
    .meta({ description: 'Committed Data Worker capacity available to this workspace.' }),
})

export type WorkspaceDataWorkerAvailabilityRead = z.infer<
  typeof WorkspaceDataWorkerAvailabilityReadSchema
>

export const WorkspaceGiveFeedbackSchema = z.object({ workspaceId: WorkspaceIdSchema })

export type WorkspaceGiveFeedback = z.infer<typeof WorkspaceGiveFeedbackSchema>

export const WebBackendWorkspaceStateSchema = z.object({ workspaceId: WorkspaceIdSchema })

export type WebBackendWorkspaceState = z.infer<typeof WebBackendWorkspaceStateSchema>

export const WebBackendWorkspaceStateResultSchema = z.object({
  hasConnections: z.boolean(),
  hasSources: z.boolean(),
  hasDestinations: z.boolean(),
})

export type WebBackendWorkspaceStateResult = z.infer<typeof WebBackendWorkspaceStateResultSchema>

export const WebBackendConnectionStatusCountsSchema = z.object({
  running: z.int().meta({ description: 'Number of connections currently running/syncing' }),
  queued: z
    .int()
    .meta({ description: 'Number of connections currently queued and waiting to start' }),
  healthy: z.int().meta({ description: 'Number of connections with last sync succeeded' }),
  failed: z
    .int()
    .meta({ description: 'Number of connections with last sync failed/cancelled/incomplete' }),
  paused: z.int().meta({ description: 'Number of connections that are inactive' }),
  notSynced: z.int().meta({ description: 'Number of connections that have not yet synced' }),
})

export type WebBackendConnectionStatusCounts = z.infer<
  typeof WebBackendConnectionStatusCountsSchema
>

export const SlugRequestBodySchema = z.object({ slug: z.string() })

export type SlugRequestBody = z.infer<typeof SlugRequestBodySchema>

export const ConnectorBuilderProjectIdSchema = z.uuid()

export type ConnectorBuilderProjectId = z.infer<typeof ConnectorBuilderProjectIdSchema>

export const DeclarativeManifestSchema = z
  .object({})
  .meta({ description: 'Low code CDK manifest JSON object' })

export type DeclarativeManifest = z.infer<typeof DeclarativeManifestSchema>

export const DeclarativeManifestBaseImageReadSchema = z
  .object({ baseImage: z.string().exactOptional() })
  .meta({ description: 'Base image associated with a declarative manifest' })

export type DeclarativeManifestBaseImageRead = z.infer<
  typeof DeclarativeManifestBaseImageReadSchema
>

export const ManifestVersionSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type ManifestVersion = z.infer<typeof ManifestVersionSchema>

export const DeclarativeManifestReadSchema = z.object({
  manifest: DeclarativeManifestSchema.exactOptional(),
  isDraft: z.boolean().exactOptional(),
  version: ManifestVersionSchema.exactOptional(),
  description: z.string().exactOptional(),
})

export type DeclarativeManifestRead = z.infer<typeof DeclarativeManifestReadSchema>

export const DeclarativeManifestRequestBodySchema = z.object({
  manifest: DeclarativeManifestSchema,
})

export type DeclarativeManifestRequestBody = z.infer<typeof DeclarativeManifestRequestBodySchema>

export const NullableActorDefinitionVersionIdSchema = z.uuid().nullable()

export type NullableActorDefinitionVersionId = z.infer<
  typeof NullableActorDefinitionVersionIdSchema
>

export const ConnectorBuilderProjectDetailsSchema = z.object({
  name: z.string(),
  draftManifest: DeclarativeManifestSchema.exactOptional(),
  yamlManifest: z.string().exactOptional(),
  componentsFileContent: z.string().exactOptional(),
  baseActorDefinitionVersionId: NullableActorDefinitionVersionIdSchema.exactOptional(),
  contributionPullRequestUrl: z.string().nullable().exactOptional(),
  contributionActorDefinitionId: z.uuid().nullable().exactOptional(),
})

export type ConnectorBuilderProjectDetails = z.infer<typeof ConnectorBuilderProjectDetailsSchema>

export const ActorDefinitionIdSchema = z
  .uuid()
  .meta({ description: 'A unique identifier for an actor definition.' })

export type ActorDefinitionId = z.infer<typeof ActorDefinitionIdSchema>

export const BaseActorDefinitionVersionInfoSchema = z.object({
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
  icon: z.string().exactOptional(),
  documentationUrl: z.string().exactOptional(),
})

export type BaseActorDefinitionVersionInfo = z.infer<typeof BaseActorDefinitionVersionInfoSchema>

export const ContributionInfoSchema = z.object({
  pullRequestUrl: z.string(),
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type ContributionInfo = z.infer<typeof ContributionInfoSchema>

export const ConnectorBuilderProjectDetailsReadSchema = z.object({
  name: z.string(),
  builderProjectId: ConnectorBuilderProjectIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema.exactOptional(),
  activeDeclarativeManifestVersion: ManifestVersionSchema.exactOptional(),
  hasDraft: z.boolean(),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Absent when reading a specific manifest version of the project.' })
    .exactOptional(),
  baseActorDefinitionVersionInfo: BaseActorDefinitionVersionInfoSchema.exactOptional(),
  contributionInfo: ContributionInfoSchema.exactOptional(),
  componentsFileContent: z.string().exactOptional(),
})

export type ConnectorBuilderProjectDetailsRead = z.infer<
  typeof ConnectorBuilderProjectDetailsReadSchema
>

export const ConnectorBuilderProjectIdWithWorkspaceIdSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  version: ManifestVersionSchema.exactOptional(),
})

export type ConnectorBuilderProjectIdWithWorkspaceId = z.infer<
  typeof ConnectorBuilderProjectIdWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectForkRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  baseActorDefinitionId: SourceDefinitionIdSchema,
})

export type ConnectorBuilderProjectForkRequestBody = z.infer<
  typeof ConnectorBuilderProjectForkRequestBodySchema
>

export const ExistingConnectorBuilderProjectWithWorkspaceIdSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ExistingConnectorBuilderProjectWithWorkspaceId = z.infer<
  typeof ExistingConnectorBuilderProjectWithWorkspaceIdSchema
>

export const ConnectorBuilderProjectWithWorkspaceIdSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProject: ConnectorBuilderProjectDetailsSchema,
})

export type ConnectorBuilderProjectWithWorkspaceId = z.infer<
  typeof ConnectorBuilderProjectWithWorkspaceIdSchema
>

export const BuilderProjectForDefinitionRequestBodySchema = z.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type BuilderProjectForDefinitionRequestBody = z.infer<
  typeof BuilderProjectForDefinitionRequestBodySchema
>

export const BuilderProjectForDefinitionResponseSchema = z.object({
  builderProjectId: z.uuid().nullable().exactOptional(),
  workspaceId: z.uuid().nullable().exactOptional(),
})

export type BuilderProjectForDefinitionResponse = z.infer<
  typeof BuilderProjectForDefinitionResponseSchema
>

export const ConnectorBuilderProjectTestingValuesSchema = z
  .object({})
  .meta({ description: 'The config blob containing the user inputs for testing' })

export type ConnectorBuilderProjectTestingValues = z.infer<
  typeof ConnectorBuilderProjectTestingValuesSchema
>

export const ConnectorBuilderProjectReadSchema = z.object({
  builderProject: ConnectorBuilderProjectDetailsReadSchema,
  declarativeManifest: DeclarativeManifestReadSchema.exactOptional(),
  testingValues: ConnectorBuilderProjectTestingValuesSchema.exactOptional(),
})

export type ConnectorBuilderProjectRead = z.infer<typeof ConnectorBuilderProjectReadSchema>

export const ConnectorBuilderProjectReadListSchema = z.object({
  projects: z.array(ConnectorBuilderProjectDetailsReadSchema),
})

export type ConnectorBuilderProjectReadList = z.infer<typeof ConnectorBuilderProjectReadListSchema>

export const SourceDefinitionSpecificationSchema = z
  .object({})
  .meta({
    description:
      'The specification for what values are required to configure the sourceDefinition.',
    examples: [{ user: { type: 'string' } }],
  })

export type SourceDefinitionSpecification = z.infer<typeof SourceDefinitionSpecificationSchema>

export const DeclarativeSourceManifestSchema = z.object({
  description: z.string(),
  manifest: DeclarativeManifestSchema,
  spec: SourceDefinitionSpecificationSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceManifest = z.infer<typeof DeclarativeSourceManifestSchema>

export const ConnectorBuilderPublishRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  name: z.string(),
  initialDeclarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: z.string().exactOptional(),
})

export type ConnectorBuilderPublishRequestBody = z.infer<
  typeof ConnectorBuilderPublishRequestBodySchema
>

export const ConnectorBuilderProjectTestingValuesUpdateSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  spec: SourceDefinitionSpecificationSchema,
  testingValues: ConnectorBuilderProjectTestingValuesSchema,
})

export type ConnectorBuilderProjectTestingValuesUpdate = z.infer<
  typeof ConnectorBuilderProjectTestingValuesUpdateSchema
>

export const ConnectorBuilderProjectStreamReadRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  builderProjectId: ConnectorBuilderProjectIdSchema,
  manifest: DeclarativeManifestSchema,
  streamName: z.string().meta({ description: 'Name of the stream to read' }),
  customComponentsCode: z
    .string()
    .meta({ description: 'Custom components python code to use during source execution' })
    .exactOptional(),
  formGeneratedManifest: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Indicates if the manifest was auto-generated from the form-based Connector Builder UI',
    })
    .exactOptional(),
  recordLimit: z
    .int()
    .min(1)
    .max(10000)
    .default(1000)
    .meta({
      description:
        'Maximum number of records that will be returned to the client from connector builder test reads',
    })
    .exactOptional(),
  pageLimit: z
    .int()
    .min(1)
    .max(20)
    .default(5)
    .meta({
      description:
        'Maximum number of pages that will be returned to the client from connector builder test reads',
    })
    .exactOptional(),
  sliceLimit: z
    .int()
    .min(1)
    .max(20)
    .default(5)
    .meta({
      description:
        'Maximum number of slices that will be returned to the client from connector builder test reads',
    })
    .exactOptional(),
  state: z
    .array(
      z
        .object({})
        .meta({
          description: 'The AirbyteStateMessage object to use as the starting state for this read',
        }),
    )
    .exactOptional(),
})

export type ConnectorBuilderProjectStreamReadRequestBody = z.infer<
  typeof ConnectorBuilderProjectStreamReadRequestBodySchema
>

export const ConnectorBuilderHttpRequestSchema = z.object({
  url: z.string().meta({ description: 'URL that the request was sent to' }),
  parameters: z
    .object({})
    .meta({ description: 'The request parameters that were set on the HTTP request, if any' })
    .exactOptional(),
  body: z
    .string()
    .meta({ description: 'The body of the HTTP request, if present' })
    .exactOptional(),
  headers: z
    .object({})
    .meta({ description: 'The headers of the HTTP request, if any' })
    .exactOptional(),
  http_method: z
    .enum(['GET', 'POST', 'PUT', 'PATCH'])
    .meta({ description: 'The http method of the request ("GET", "POST", "PUT", or "PATCH")' }),
})

export type ConnectorBuilderHttpRequest = z.infer<typeof ConnectorBuilderHttpRequestSchema>

export const ConnectorBuilderHttpResponseSchema = z.object({
  status: z.int().meta({ description: 'The status of the response' }),
  body: z
    .string()
    .meta({ description: 'The body of the HTTP response, if present' })
    .exactOptional(),
  headers: z
    .object({})
    .meta({ description: 'The headers of the HTTP response, if any' })
    .exactOptional(),
})

export type ConnectorBuilderHttpResponse = z.infer<typeof ConnectorBuilderHttpResponseSchema>

export const ConnectorBuilderAuxiliaryRequestSchema = z.object({
  description: z.string(),
  request: ConnectorBuilderHttpRequestSchema,
  response: ConnectorBuilderHttpResponseSchema,
  title: z.string(),
  type: z.enum([
    'HTTP',
    'AUTH',
    'PARENT_STREAM',
    'ASYNC_CREATE',
    'ASYNC_POLL',
    'ASYNC_ABORT',
    'ASYNC_DELETE',
  ]),
})

export type ConnectorBuilderAuxiliaryRequest = z.infer<
  typeof ConnectorBuilderAuxiliaryRequestSchema
>

export const ConnectorBuilderProjectStreamReadSchema = z.object({
  logs: z
    .array(
      z.object({
        message: z.string(),
        level: z.enum(['INFO', 'WARN', 'ERROR', 'FATAL']),
        internal_message: z.string().exactOptional(),
        stacktrace: z.string().exactOptional(),
      }),
    )
    .meta({
      description: 'The LOG AirbyteMessages that were emitted during the read of this slice',
    }),
  slices: z
    .array(
      z.object({
        pages: z
          .array(
            z.object({
              records: z
                .array(z.object({}))
                .meta({
                  description:
                    'The RECORD AirbyteMessages coming from the read operation for this page',
                }),
              request: ConnectorBuilderHttpRequestSchema.exactOptional(),
              response: ConnectorBuilderHttpResponseSchema.exactOptional(),
            }),
          )
          .meta({
            description:
              'The pages returned from the read command. If no pagination is configured, this should contain a single item containing all of the results.',
          }),
        slice_descriptor: z
          .object({})
          .meta({
            description:
              'An object describing the current slice. This can be omitted if a stream slicer is not configured.',
          })
          .exactOptional(),
        state: z
          .array(
            z
              .object({})
              .meta({
                description:
                  'The STATE AirbyteMessage emitted at the end of this slice. This can be omitted if a stream slicer is not configured.',
              }),
          )
          .exactOptional(),
        auxiliary_requests: z
          .array(ConnectorBuilderAuxiliaryRequestSchema)
          .meta({
            description:
              'Non-data requests made at the slice level, e.g. creation / polling requests for async stream slices',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'The stream slices returned from the read command. If no stream slicer is configured, this should contain a single item containing all of the results.',
    }),
  test_read_limit_reached: z
    .boolean()
    .meta({
      description:
        'Whether the maximum number of request per slice or the maximum number of slices queried has been reached',
    }),
  auxiliary_requests: z.array(ConnectorBuilderAuxiliaryRequestSchema).exactOptional(),
  inferred_schema: z
    .object({})
    .meta({
      description:
        'The narrowest JSON Schema against which every AirbyteRecord in the slices can validate successfully. This is inferred from reading every record in the output slices.',
    })
    .exactOptional(),
  inferred_datetime_formats: z
    .object({})
    .meta({
      description:
        'Fields that match the given datetime format in every encountered record. The property names are the fields, the property values are the datetime formats.',
    })
    .exactOptional(),
  latest_config_update: ConnectorBuilderProjectTestingValuesSchema.meta({
    description:
      'The latest configuration emitted by the platform. The connector builder uses this to update its state when a new configuration is generated, to ensure that the user always work with the latest configuration.',
  }).exactOptional(),
})

export type ConnectorBuilderProjectStreamRead = z.infer<
  typeof ConnectorBuilderProjectStreamReadSchema
>

export const ConnectorBuilderProjectFullResolveRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema.exactOptional(),
  builderProjectId: ConnectorBuilderProjectIdSchema.exactOptional(),
  streamLimit: z
    .int()
    .min(1)
    .max(100)
    .default(5)
    .meta({
      description:
        'Maximum number of generated streams that will be returned to the client from connector builder test reads',
    })
    .exactOptional(),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectFullResolveRequestBody = z.infer<
  typeof ConnectorBuilderProjectFullResolveRequestBodySchema
>

export const ConnectorBuilderResolvedManifestSchema = z.object({
  manifest: z
    .object({})
    .meta({
      description:
        'The config-based connector manifest contents with $refs and $parameters resolved',
    }),
})

export type ConnectorBuilderResolvedManifest = z.infer<
  typeof ConnectorBuilderResolvedManifestSchema
>

export const ConnectorBuilderProjectResolveRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema.exactOptional(),
  builderProjectId: ConnectorBuilderProjectIdSchema.exactOptional(),
  manifest: DeclarativeManifestSchema,
})

export type ConnectorBuilderProjectResolveRequestBody = z.infer<
  typeof ConnectorBuilderProjectResolveRequestBodySchema
>

export const ConnectorBuilderCapabilitiesSchema = z.object({
  customCodeExecution: z
    .boolean()
    .meta({ description: 'Whether custom code execution is supported' }),
})

export type ConnectorBuilderCapabilities = z.infer<typeof ConnectorBuilderCapabilitiesSchema>

export const CheckContributionRequestBodySchema = z.object({
  connector_image_name: z
    .string()
    .meta({ description: 'The id of the connector being submitted for contribution' }),
})

export type CheckContributionRequestBody = z.infer<typeof CheckContributionRequestBodySchema>

export const CheckContributionReadSchema = z.object({
  connector_name: z
    .string()
    .meta({ description: 'The name of the connector in Github, if it exists' })
    .exactOptional(),
  connector_description: z
    .string()
    .meta({ description: 'The text description of the connector in Github, if it exists' })
    .exactOptional(),
  github_url: z
    .string()
    .meta({
      description: 'The Github URL of the connector in the airbyte repository, if it exists',
    })
    .exactOptional(),
  connector_exists: z
    .boolean()
    .meta({
      description: 'Indicates whether a connector already exists with the provided image name',
    }),
})

export type CheckContributionRead = z.infer<typeof CheckContributionReadSchema>

export const GenerateContributionRequestBodySchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the connector being contributed, e.g. Google Sheets' }),
  connector_image_name: z
    .string()
    .meta({ description: 'The name of the connector module, e.g. source-google-sheets' }),
  connector_description: z
    .string()
    .meta({ description: 'Brief description of the connector and the API it integrates' }),
  github_token: z
    .string()
    .meta({ description: 'Github Personal Access Token that should be used to create the PR' }),
  manifest_yaml: z.string().meta({ description: 'The connector manifest in YAML form' }),
  custom_components: z
    .string()
    .meta({ description: '(Optional) The file contents for any custom python CDK components' })
    .exactOptional(),
  base_image: z.string().meta({ description: 'The base image to use for the connector' }),
  contribution_description: z
    .string()
    .meta({
      description:
        'Message describing the content of the contribution, including any changes to the connector',
    }),
})

export type GenerateContributionRequestBody = z.infer<typeof GenerateContributionRequestBodySchema>

export const GenerateContributionResponseSchema = z.object({
  pull_request_url: z.string().meta({ description: 'URL of the PR that was created or updated' }),
  actor_definition_id: z
    .uuid()
    .meta({ description: 'The definition ID of the connector that was contributed to' }),
})

export type GenerateContributionResponse = z.infer<typeof GenerateContributionResponseSchema>

export const AssistV1ProcessRequestBodySchema = z.any()

export type AssistV1ProcessRequestBody = z.infer<typeof AssistV1ProcessRequestBodySchema>

export const AssistV1ProcessSchema = z.any()

export type AssistV1Process = z.infer<typeof AssistV1ProcessSchema>

export const SourceDefinitionIdBodySchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdBody = z.infer<typeof SourceDefinitionIdBodySchema>

export const ConnectorDocumentationRequestBodySchema = z.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: ActorDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  actorId: ActorIdSchema.exactOptional(),
})

export type ConnectorDocumentationRequestBody = z.infer<
  typeof ConnectorDocumentationRequestBodySchema
>

export const ConnectorDocumentationReadSchema = z.object({ doc: z.string() })

export type ConnectorDocumentationRead = z.infer<typeof ConnectorDocumentationReadSchema>

export const SourceDefinitionIdRequestBodySchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type SourceDefinitionIdRequestBody = z.infer<typeof SourceDefinitionIdRequestBodySchema>

export const SourceDefinitionCreateSchema = z.object({
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
  connectorSpecification: SourceDefinitionSpecificationSchema.meta({
    description:
      'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  }).exactOptional(),
})

export type SourceDefinitionCreate = z.infer<typeof SourceDefinitionCreateSchema>

export const SourceDefinitionUpdateSchema = z
  .object({
    name: z.string().exactOptional(),
    sourceDefinitionId: SourceDefinitionIdSchema,
    dockerImageTag: z.string(),
    resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({
    description:
      'Update the SourceDefinition. Currently, the only allowed attribute to update is the default docker image version.',
  })

export type SourceDefinitionUpdate = z.infer<typeof SourceDefinitionUpdateSchema>

export const SourceDefinitionReadListSchema = z.object({
  sourceDefinitions: z.array(SourceDefinitionReadSchema),
})

export type SourceDefinitionReadList = z.infer<typeof SourceDefinitionReadListSchema>

export const EnterpriseConnectorStubSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The id of the enterprise source connector stub. We use "source-<name>-enterprise" as the ID since these connectors do not necessarily exist yet, and do not have a guaranteed definitionId',
    }),
  definitionId: z
    .string()
    .meta({
      description:
        'The id of the source definition associated with the enterprise connector, if one exists',
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the enterprise connector' }),
  url: z
    .string()
    .meta({
      description:
        'A url associated with the Enterprise connector. Currently represents a link to the documentation.',
    }),
  icon: z.string().meta({ description: "The url of the connector's icon" }),
  label: z
    .string()
    .meta({ description: 'The connector\'s label (ie, "enterprise")' })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: 'The connector\'s type (ie, "enterprise_source")' })
    .exactOptional(),
})

export type EnterpriseConnectorStub = z.infer<typeof EnterpriseConnectorStubSchema>

export const EnterpriseConnectorStubsReadListSchema = z.object({
  enterpriseConnectorStubs: z
    .array(EnterpriseConnectorStubSchema)
    .meta({ description: 'A list of source stubs fetched from a JSON file.' }),
})

export type EnterpriseConnectorStubsReadList = z.infer<
  typeof EnterpriseConnectorStubsReadListSchema
>

export const ScopeIdSchema = z.uuid()

export type ScopeId = z.infer<typeof ScopeIdSchema>

export const ScopeTypeSchema = z.enum(['workspace', 'organization'])

export type ScopeType = z.infer<typeof ScopeTypeSchema>

export const CustomSourceDefinitionCreateSchema = z.object({
  workspaceId: WorkspaceIdSchema.exactOptional(),
  scopeId: ScopeIdSchema.exactOptional(),
  scopeType: ScopeTypeSchema.exactOptional(),
  sourceDefinition: SourceDefinitionCreateSchema,
})

export type CustomSourceDefinitionCreate = z.infer<typeof CustomSourceDefinitionCreateSchema>

export const SourceDefinitionIdWithWorkspaceIdSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceDefinitionIdWithWorkspaceId = z.infer<
  typeof SourceDefinitionIdWithWorkspaceIdSchema
>

export const ActorDefinitionIdWithScopeSchema = z.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  scopeId: ScopeIdSchema,
  scopeType: ScopeTypeSchema,
})

export type ActorDefinitionIdWithScope = z.infer<typeof ActorDefinitionIdWithScopeSchema>

export const ActorDefinitionSpecSchema = z.object({
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
})

export type ActorDefinitionSpec = z.infer<typeof ActorDefinitionSpecSchema>

export const ActorUpdateRequestSchema = z.object({
  actorType: ActorTypeSchema,
  actorDefinitionId: z
    .uuid()
    .meta({
      description: 'The actor definition ID (null for create operations, required for updates)',
    })
    .exactOptional(),
  imageName: z.string().meta({ description: 'The Docker image name/repository' }),
  imageTag: z.string().meta({ description: 'The Docker image tag' }),
})

export type ActorUpdateRequest = z.infer<typeof ActorUpdateRequestSchema>

export const ActorDefinitionMetadataSchema = z.object({
  name: z.string().meta({ description: 'The name of the actor definition' }).exactOptional(),
  icon: z.string().meta({ description: 'URL or path to the icon' }).exactOptional(),
  documentationUrl: z
    .string()
    .meta({ description: 'URL to the connector documentation' })
    .exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
})

export type ActorDefinitionMetadata = z.infer<typeof ActorDefinitionMetadataSchema>

export const ActorDefinitionFinishRequestSchema = z.object({
  actorUpdateRequest: ActorUpdateRequestSchema,
  metadata: ActorDefinitionMetadataSchema,
  commandId: z
    .string()
    .meta({ description: 'The command ID from the spec command that was executed' })
    .exactOptional(),
  workspaceId: z.uuid().meta({ description: 'The workspace ID' }),
})

export type ActorDefinitionFinishRequest = z.infer<typeof ActorDefinitionFinishRequestSchema>

export const ResolveActorDefinitionVersionRequestBodySchema = z.object({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
  dockerImageTag: z.string(),
})

export type ResolveActorDefinitionVersionRequestBody = z.infer<
  typeof ResolveActorDefinitionVersionRequestBodySchema
>

export const GetActorDefinitionVersionDefaultRequestBodySchema = z.object({
  actorDefinitionId: ActorDefinitionIdSchema,
})

export type GetActorDefinitionVersionDefaultRequestBody = z.infer<
  typeof GetActorDefinitionVersionDefaultRequestBodySchema
>

export const ListDeclarativeManifestsRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type ListDeclarativeManifestsRequestBody = z.infer<
  typeof ListDeclarativeManifestsRequestBodySchema
>

export const DeclarativeManifestVersionReadSchema = z.object({
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  isActive: z.boolean(),
  description: z.string(),
})

export type DeclarativeManifestVersionRead = z.infer<typeof DeclarativeManifestVersionReadSchema>

export const DeclarativeManifestsReadListSchema = z.object({
  manifestVersions: z.array(DeclarativeManifestVersionReadSchema),
})

export type DeclarativeManifestsReadList = z.infer<typeof DeclarativeManifestsReadListSchema>

export const DeclarativeSourceDefinitionCreateManifestRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  setAsActiveManifest: z.boolean(),
  declarativeManifest: DeclarativeSourceManifestSchema,
  componentsFileContent: z.string().exactOptional(),
})

export type DeclarativeSourceDefinitionCreateManifestRequestBody = z.infer<
  typeof DeclarativeSourceDefinitionCreateManifestRequestBodySchema
>

export const UpdateActiveManifestRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
  version: ManifestVersionSchema,
})

export type UpdateActiveManifestRequestBody = z.infer<typeof UpdateActiveManifestRequestBodySchema>

export const PrivateSourceDefinitionReadSchema = z.object({
  sourceDefinition: SourceDefinitionReadSchema,
  granted: z.boolean(),
})

export type PrivateSourceDefinitionRead = z.infer<typeof PrivateSourceDefinitionReadSchema>

export const PrivateSourceDefinitionReadListSchema = z.object({
  sourceDefinitions: z.array(PrivateSourceDefinitionReadSchema),
})

export type PrivateSourceDefinitionReadList = z.infer<typeof PrivateSourceDefinitionReadListSchema>

export const OAuthConfigurationSchema = z
  .any()
  .meta({
    description:
      'The values required to configure OAuth flows. The schema for this must match the `OAuthConfigSpecification.oauthUserInputFromConnectorConfigSpecification` schema.',
  })

export type OAuthConfiguration = z.infer<typeof OAuthConfigurationSchema>

export const OAuthConfigSpecificationSchema = z.object({
  oauthUserInputFromConnectorConfigSpecification: OAuthConfigurationSchema.meta({
    description:
      "OAuth specific blob. This is a Json Schema used to validate Json configurations used as input to OAuth.\nMust be a valid non-nested JSON that refers to properties from ConnectorSpecification.connectionSpecification\nusing special annotation 'path_in_connector_config'.\nThese are input values the user is entering through the UI to authenticate to the connector, that might also shared\nas inputs for syncing data via the connector.\n\nExamples:\n\nif no connector values is shared during oauth flow, oauth_user_input_from_connector_config_specification=[]\nif connector values such as 'app_id' inside the top level are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['app_id']\n    }\n  }\nif connector values such as 'info.app_id' nested inside another object are used to generate the API url for the oauth flow,\n  oauth_user_input_from_connector_config_specification={\n    app_id: {\n      type: string\n      path_in_connector_config: ['info', 'app_id']\n    }\n  }",
  }).exactOptional(),
  completeOAuthOutputSpecification: OAuthConfigurationSchema.meta({
    description:
      "OAuth specific blob. This is a Json Schema used to validate Json configurations produced by the OAuth flows as they are\nreturned by the distant OAuth APIs.\nMust be a valid JSON describing the fields to merge back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n    complete_oauth_output_specification={\n      refresh_token: {\n        type: string,\n        path_in_connector_config: ['credentials', 'refresh_token']\n      }\n    }",
  }).exactOptional(),
  completeOAuthServerInputSpecification: OAuthConfigurationSchema.meta({
    description:
      'OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations.\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nserver when completing an OAuth flow (typically exchanging an auth code for refresh token).\n\nExamples:\n\n    complete_oauth_server_input_specification={\n      client_id: {\n        type: string\n      },\n      client_secret: {\n        type: string\n      }\n    }',
  }).exactOptional(),
  completeOAuthServerOutputSpecification: OAuthConfigurationSchema.meta({
    description:
      "OAuth specific blob. This is a Json Schema used to validate Json configurations persisted as Airbyte Server configurations that\nalso need to be merged back into the connector configuration at runtime.\nThis is a subset configuration of `complete_oauth_server_input_specification` that filters fields out to retain only the ones that\nare necessary for the connector to function with OAuth. (some fields could be used during oauth flows but not needed afterwards, therefore\nthey would be listed in the `complete_oauth_server_input_specification` but not `complete_oauth_server_output_specification`)\nMust be a valid non-nested JSON describing additional fields configured by the Airbyte Instance or Workspace Admins to be used by the\nconnector when using OAuth flow APIs.\nThese fields are to be merged back to `ConnectorSpecification.connectionSpecification`.\nFor each field, a special annotation `path_in_connector_config` can be specified to determine where to merge it,\n\nExamples:\n\n      complete_oauth_server_output_specification={\n        client_id: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_id']\n        },\n        client_secret: {\n          type: string,\n          path_in_connector_config: ['credentials', 'client_secret']\n        }\n      }",
  }).exactOptional(),
})

export type OAuthConfigSpecification = z.infer<typeof OAuthConfigSpecificationSchema>

export const AdvancedAuthSchema = z.object({
  authFlowType: z.enum(['oauth2.0', 'oauth1.0']).exactOptional(),
  predicateKey: z
    .array(z.string())
    .meta({
      description:
        'Json Path to a field in the connectorSpecification that should exist for the advanced auth to be applicable.',
    })
    .exactOptional(),
  predicateValue: z
    .string()
    .meta({
      description: 'Value of the predicate_key fields for the advanced auth to be applicable.',
    })
    .exactOptional(),
  oauthConfigSpecification: OAuthConfigSpecificationSchema.exactOptional(),
})

export type AdvancedAuth = z.infer<typeof AdvancedAuthSchema>

export const JobConfigTypeSchema = z.enum([
  'check_connection_source',
  'check_connection_destination',
  'discover_schema',
  'get_spec',
  'sync',
  'reset_connection',
  'refresh',
  'clear',
])

export type JobConfigType = z.infer<typeof JobConfigTypeSchema>

export const LogFormatTypeSchema = z.enum(['formatted', 'structured'])

export type LogFormatType = z.infer<typeof LogFormatTypeSchema>

export const LogLevelSchema = z.enum(['debug', 'error', 'info', 'trace', 'warn'])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const LogSourceSchema = z.enum([
  'destination',
  'source',
  'platform',
  'replication-orchestrator',
])

export type LogSource = z.infer<typeof LogSourceSchema>

export const LogCallerSchema = z.object({
  className: z.string().exactOptional(),
  methodName: z.string().exactOptional(),
  lineNumber: z.int().exactOptional(),
  threadName: z.string().exactOptional(),
})

export type LogCaller = z.infer<typeof LogCallerSchema>

export const LogEventSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  message: z.string(),
  level: LogLevelSchema,
  logSource: LogSourceSchema,
  caller: LogCallerSchema.exactOptional(),
  stackTrace: z.string().exactOptional(),
})

export type LogEvent = z.infer<typeof LogEventSchema>

export const LogEventsSchema = z.object({
  events: z.array(LogEventSchema),
  version: z.string().exactOptional(),
})

export type LogEvents = z.infer<typeof LogEventsSchema>

export const LogReadSchema = z.object({ logLines: z.array(z.string()) })

export type LogRead = z.infer<typeof LogReadSchema>

export const FailureOriginSchema = z
  .enum([
    'source',
    'destination',
    'replication',
    'persistence',
    'airbyte_platform',
    'normalization',
    'dbt',
    'unknown',
  ])
  .meta({
    description:
      'Indicates where the error originated. If not set, the origin of error is not well known.',
  })

export type FailureOrigin = z.infer<typeof FailureOriginSchema>

export const FailureTypeSchema = z
  .enum([
    'config_error',
    'system_error',
    'manual_cancellation',
    'refresh_schema',
    'heartbeat_timeout',
    'destination_timeout',
    'transient_error',
  ])
  .meta({
    description:
      'Categorizes well known errors into types for programmatic handling. If not set, the type of error is not well known.',
  })

export type FailureType = z.infer<typeof FailureTypeSchema>

export const StreamDescriptorSchema = z.object({
  name: z.string(),
  namespace: z.string().exactOptional(),
})

export type StreamDescriptor = z.infer<typeof StreamDescriptorSchema>

export const FailureReasonSchema = z.object({
  failureOrigin: FailureOriginSchema.exactOptional(),
  failureType: FailureTypeSchema.exactOptional(),
  externalMessage: z.string().exactOptional(),
  internalMessage: z.string().exactOptional(),
  stacktrace: z.string().exactOptional(),
  retryable: z
    .boolean()
    .meta({
      description:
        'True if it is known that retrying may succeed, e.g. for a transient failure. False if it is known that a retry will not succeed, e.g. for a configuration issue. If not set, retryable status is not well known.',
    })
    .exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  fromTraceMessage: z.boolean().exactOptional(),
  streamDescriptor: StreamDescriptorSchema.exactOptional(),
})

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const SynchronousJobReadSchema = z.object({
  id: z.uuid(),
  configType: JobConfigTypeSchema,
  configId: z
    .string()
    .meta({ description: 'only present if a config id was provided.' })
    .exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  endedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  succeeded: z.boolean(),
  connectorConfigurationUpdated: z.boolean().default(false).exactOptional(),
  logType: LogFormatTypeSchema.exactOptional(),
  logs: z.xor([LogEventsSchema, LogReadSchema]).exactOptional(),
  failureReason: FailureReasonSchema.exactOptional(),
})

export type SynchronousJobRead = z.infer<typeof SynchronousJobReadSchema>

export const SourceDefinitionSpecificationReadSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  documentationUrl: z.string().exactOptional(),
  connectionSpecification: SourceDefinitionSpecificationSchema.exactOptional(),
  advancedAuth: AdvancedAuthSchema.exactOptional(),
  advancedAuthGlobalCredentialsAvailable: z.boolean().exactOptional(),
  jobInfo: SynchronousJobReadSchema,
})

export type SourceDefinitionSpecificationRead = z.infer<
  typeof SourceDefinitionSpecificationReadSchema
>

export const SourceIdRequestBodySchema = z.object({ sourceId: SourceIdSchema })

export type SourceIdRequestBody = z.infer<typeof SourceIdRequestBodySchema>

export const SourceIdWithSecretCoordinatesRequestBodySchema = z.object({
  sourceId: SourceIdSchema,
  includeSecretCoordinates: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Rather than return *** for secret properties include the secret coordinate information. Coordinates are opaque pointers, not secret values, and resolving one requires access to the secret storage that holds it. They are not stable: a coordinate changes when the secret is rewritten.',
    })
    .exactOptional(),
})

export type SourceIdWithSecretCoordinatesRequestBody = z.infer<
  typeof SourceIdWithSecretCoordinatesRequestBodySchema
>

export const SourceCloneConfigurationSchema = z.object({
  connectionConfiguration: SourceConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type SourceCloneConfiguration = z.infer<typeof SourceCloneConfigurationSchema>

export const SourceCloneRequestBodySchema = z
  .object({
    sourceCloneId: SourceIdSchema,
    sourceConfiguration: SourceCloneConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The values required to configure the source. The schema for this should have an id of the existing source along with the configuration you want to change in case.',
  })

export type SourceCloneRequestBody = z.infer<typeof SourceCloneRequestBodySchema>

export const SourceCoreConfigSchema = z.object({
  sourceId: SourceIdSchema.exactOptional(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceCoreConfig = z.infer<typeof SourceCoreConfigSchema>

export const SourceCreateSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  secretId: z
    .string()
    .meta({
      examples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    })
    .exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  createAsDraft: z.boolean().default(false).exactOptional(),
})

export type SourceCreate = z.infer<typeof SourceCreateSchema>

export const WorkloadPrioritySchema = z.enum(['high', 'default'])

export type WorkloadPriority = z.infer<typeof WorkloadPrioritySchema>

export const SourceDiscoverSchemaRequestBodySchema = z.object({
  sourceId: SourceIdSchema,
  connectionId: z.uuid().exactOptional(),
  disable_cache: z.boolean().exactOptional(),
  priority: WorkloadPrioritySchema.exactOptional(),
})

export type SourceDiscoverSchemaRequestBody = z.infer<typeof SourceDiscoverSchemaRequestBodySchema>

export const DestinationDiscoverSchemaRequestBodySchema = z.object({
  destinationId: DestinationIdSchema,
  disableCache: z.boolean().exactOptional(),
})

export type DestinationDiscoverSchemaRequestBody = z.infer<
  typeof DestinationDiscoverSchemaRequestBodySchema
>

export const PostprocessDiscoveredCatalogRequestBodySchema = z.object({
  catalogId: z.uuid(),
  connectionId: z.uuid(),
})

export type PostprocessDiscoveredCatalogRequestBody = z.infer<
  typeof PostprocessDiscoveredCatalogRequestBodySchema
>

export const FieldNameSchema = z
  .array(z.string())
  .meta({ description: 'A field name is a list of strings that form the path to the field.' })

export type FieldName = z.infer<typeof FieldNameSchema>

export const FieldSchemaSchema = z
  .object({})
  .meta({ description: 'JSONSchema representation of the field' })

export type FieldSchema = z.infer<typeof FieldSchemaSchema>

export const FieldAddSchema = z.object({ schema: FieldSchemaSchema.exactOptional() })

export type FieldAdd = z.infer<typeof FieldAddSchema>

export const FieldRemoveSchema = z.object({ schema: FieldSchemaSchema.exactOptional() })

export type FieldRemove = z.infer<typeof FieldRemoveSchema>

export const FieldSchemaUpdateSchema = z.object({
  oldSchema: FieldSchemaSchema,
  newSchema: FieldSchemaSchema,
})

export type FieldSchemaUpdate = z.infer<typeof FieldSchemaUpdateSchema>

export const FieldTransformSchema = z
  .object({
    transformType: z.enum(['add_field', 'remove_field', 'update_field_schema']),
    fieldName: FieldNameSchema,
    breaking: z.boolean(),
    addField: FieldAddSchema.exactOptional(),
    removeField: FieldRemoveSchema.exactOptional(),
    updateFieldSchema: FieldSchemaUpdateSchema.exactOptional(),
  })
  .meta({ description: 'Describes the difference in a field between two Streams.' })

export type FieldTransform = z.infer<typeof FieldTransformSchema>

export const StreamAttributePrimaryKeyUpdateSchema = z.object({
  oldPrimaryKey: z.array(FieldNameSchema).exactOptional(),
  newPrimaryKey: z.array(FieldNameSchema).exactOptional(),
})

export type StreamAttributePrimaryKeyUpdate = z.infer<typeof StreamAttributePrimaryKeyUpdateSchema>

export const StreamAttributeTransformSchema = z
  .object({
    transformType: z.literal('update_primary_key'),
    breaking: z.boolean(),
    updatePrimaryKey: StreamAttributePrimaryKeyUpdateSchema.exactOptional(),
  })
  .meta({ description: 'Describes the difference in an attribute between two Streams.' })

export type StreamAttributeTransform = z.infer<typeof StreamAttributeTransformSchema>

export const StreamTransformSchema = z.object({
  transformType: z.enum(['add_stream', 'remove_stream', 'update_stream']),
  streamDescriptor: StreamDescriptorSchema,
  updateStream: z
    .object({
      fieldTransforms: z
        .array(FieldTransformSchema)
        .meta({ description: 'list of field transformations. order does not matter.' }),
      streamAttributeTransforms: z
        .array(StreamAttributeTransformSchema)
        .meta({ description: 'list of stream attribute transformations. order does not matter.' }),
    })
    .exactOptional(),
})

export type StreamTransform = z.infer<typeof StreamTransformSchema>

export const CatalogDiffSchema = z
  .object({
    transforms: z
      .array(StreamTransformSchema)
      .meta({ description: 'list of stream transformations. order does not matter.' }),
  })
  .meta({ description: 'Describes the difference between two Airbyte catalogs.' })

export type CatalogDiff = z.infer<typeof CatalogDiffSchema>

export const PostprocessDiscoveredCatalogResultSchema = z.object({
  appliedDiff: CatalogDiffSchema.exactOptional(),
})

export type PostprocessDiscoveredCatalogResult = z.infer<
  typeof PostprocessDiscoveredCatalogResultSchema
>

export const PartialSourceUpdateSchema = z.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
  secretId: z
    .string()
    .meta({
      examples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    })
    .exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type PartialSourceUpdate = z.infer<typeof PartialSourceUpdateSchema>

export const SourceUpdateSchema = z.object({
  sourceId: SourceIdSchema,
  connectionConfiguration: SourceConfigurationSchema,
  name: z.string(),
  secretId: z
    .string()
    .meta({
      examples: [
        'airbyte_oauth_workspace_0509f049-d671-48cb-8105-0a23d47e6db6_secret_e0d38206-034e-4d75-9d21-da5a99b02826_v1',
      ],
    })
    .exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type SourceUpdate = z.infer<typeof SourceUpdateSchema>

export const SourceMetadataSchema = z.object({ workspaceName: z.string() })

export type SourceMetadata = z.infer<typeof SourceMetadataSchema>

export const SourceReadWithMetadataSchema = z.intersection(
  SourceReadSchema,
  z.object({ metadata: SourceMetadataSchema }),
)

export type SourceReadWithMetadata = z.infer<typeof SourceReadWithMetadataSchema>

export const ActorListSortKeySchema = z
  .enum([
    'actorName_asc',
    'actorName_desc',
    'actorDefinitionName_asc',
    'actorDefinitionName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ])
  .meta({ description: 'Available sort keys for actor list pagination' })

export type ActorListSortKey = z.infer<typeof ActorListSortKeySchema>

export const ActorListFiltersSchema = z.object({
  states: z
    .array(ActorStatusSchema)
    .meta({ description: 'Filter connections by their active/inactive state' })
    .exactOptional(),
  searchTerm: z
    .string()
    .meta({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    })
    .exactOptional(),
})

export type ActorListFilters = z.infer<typeof ActorListFiltersSchema>

export const ActorListCursorPaginatedRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  cursor: ConnectionIdSchema.exactOptional(),
  sortKey: ActorListSortKeySchema.meta({
    description: 'Sort key that determines the order of results',
  }).exactOptional(),
  filters: ActorListFiltersSchema.meta({
    description: 'Filters for list of of results',
  }).exactOptional(),
  pageSize: z.int().meta({ description: 'Number of actors to return in the list' }).exactOptional(),
})

export type ActorListCursorPaginatedRequestBody = z.infer<
  typeof ActorListCursorPaginatedRequestBodySchema
>

export const SourceSnippetReadSchema = z.object({
  sourceId: SourceIdSchema,
  name: z.string(),
  sourceDefinitionId: SourceDefinitionIdSchema,
  sourceName: z.string(),
  icon: z.string().exactOptional(),
})

export type SourceSnippetRead = z.infer<typeof SourceSnippetReadSchema>

export const SourceReadListSchema = z.object({
  sources: z.array(SourceReadSchema),
  page_size: z.int().exactOptional(),
  num_connections: z.int().exactOptional(),
})

export type SourceReadList = z.infer<typeof SourceReadListSchema>

export const SourceDiscoverSchemaWriteRequestBodySchema = z
  .object({
    catalog: AirbyteCatalogSchema,
    sourceId: SourceIdSchema.exactOptional(),
    connectorVersion: z.string().exactOptional(),
    configurationHash: z.string().exactOptional(),
  })
  .meta({ description: 'to write this requested object to database.' })

export type SourceDiscoverSchemaWriteRequestBody = z.infer<
  typeof SourceDiscoverSchemaWriteRequestBodySchema
>

export const DestinationOperationSchema = z.object({
  objectName: z.string(),
  syncMode: DestinationSyncModeSchema,
  schema: StreamJsonSchemaSchema,
  matchingKeys: z.array(FieldNameSchema).exactOptional(),
})

export type DestinationOperation = z.infer<typeof DestinationOperationSchema>

export const DestinationCatalogSchema = z.object({
  operations: z.array(DestinationOperationSchema),
})

export type DestinationCatalog = z.infer<typeof DestinationCatalogSchema>

export const DestinationDiscoverSchemaWriteRequestBodySchema = z
  .object({
    catalog: DestinationCatalogSchema,
    destinationId: DestinationIdSchema.exactOptional(),
    connectorVersion: z.string().exactOptional(),
    configurationHash: z.string().exactOptional(),
  })
  .meta({ description: 'write this requested object to the database' })

export type DestinationDiscoverSchemaWriteRequestBody = z.infer<
  typeof DestinationDiscoverSchemaWriteRequestBodySchema
>

export const SourceDiscoverSchemaReadSchema = z
  .object({
    catalog: AirbyteCatalogSchema.exactOptional(),
    jobInfo: SynchronousJobReadSchema.exactOptional(),
    catalogId: z.uuid().exactOptional(),
    catalogDiff: CatalogDiffSchema.exactOptional(),
    breakingChange: z.boolean().exactOptional(),
    connectionStatus: ConnectionStatusSchema.exactOptional(),
  })
  .meta({
    description:
      'Returns the results of a discover catalog job. If the job was not successful, the catalog field will not be present. jobInfo is present when a discover job ran, and its status can be used to determine if the job was successful or not. It is absent when the catalog was diffed against a connection.',
  })

export type SourceDiscoverSchemaRead = z.infer<typeof SourceDiscoverSchemaReadSchema>

export const DestinationDiscoverReadSchema = z.object({
  catalog: DestinationCatalogSchema,
  catalogId: z.uuid(),
})

export type DestinationDiscoverRead = z.infer<typeof DestinationDiscoverReadSchema>

export const SourceAutoPropagateChangeSchema = z
  .object({
    catalog: AirbyteCatalogSchema,
    catalogId: z.uuid(),
    sourceId: z.uuid(),
    workspaceId: z.uuid(),
  })
  .meta({
    description:
      'Input of the source propagation, it contains the discovered catalog and a list of diff that need to be applied to the existing catalog.',
  })

export type SourceAutoPropagateChange = z.infer<typeof SourceAutoPropagateChangeSchema>

export const SourceSearchSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema.exactOptional(),
  sourceId: SourceIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
  connectionConfiguration: SourceConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
  sourceName: z.string().exactOptional(),
})

export type SourceSearch = z.infer<typeof SourceSearchSchema>

export const DestinationDefinitionIdRequestBodySchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
})

export type DestinationDefinitionIdRequestBody = z.infer<
  typeof DestinationDefinitionIdRequestBodySchema
>

export const DestinationDefinitionSpecificationSchema = z
  .object({})
  .meta({
    description:
      'The specification for what values are required to configure the destinationDefinition.',
    examples: [{ user: { type: 'string' } }],
  })

export type DestinationDefinitionSpecification = z.infer<
  typeof DestinationDefinitionSpecificationSchema
>

export const DestinationDefinitionCreateSchema = z.object({
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url(),
  icon: z.string().exactOptional(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
  connectorSpecification: DestinationDefinitionSpecificationSchema.meta({
    description:
      'Optional pre-fetched connector specification. If provided, the backend will skip fetching the spec.',
  }).exactOptional(),
})

export type DestinationDefinitionCreate = z.infer<typeof DestinationDefinitionCreateSchema>

export const DestinationDefinitionUpdateSchema = z.object({
  name: z.string().exactOptional(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  dockerImageTag: z.string(),
  resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionUpdate = z.infer<typeof DestinationDefinitionUpdateSchema>

export const DestinationDefinitionReadListSchema = z.object({
  destinationDefinitions: z.array(DestinationDefinitionReadSchema),
})

export type DestinationDefinitionReadList = z.infer<typeof DestinationDefinitionReadListSchema>

export const CustomDestinationDefinitionCreateSchema = z.object({
  workspaceId: WorkspaceIdSchema.exactOptional(),
  destinationDefinition: DestinationDefinitionCreateSchema,
  scopeId: ScopeIdSchema.exactOptional(),
  scopeType: ScopeTypeSchema.exactOptional(),
})

export type CustomDestinationDefinitionCreate = z.infer<
  typeof CustomDestinationDefinitionCreateSchema
>

export const DestinationDefinitionIdWithWorkspaceIdSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationDefinitionIdWithWorkspaceId = z.infer<
  typeof DestinationDefinitionIdWithWorkspaceIdSchema
>

export const PrivateDestinationDefinitionReadSchema = z.object({
  destinationDefinition: DestinationDefinitionReadSchema,
  granted: z.boolean(),
})

export type PrivateDestinationDefinitionRead = z.infer<
  typeof PrivateDestinationDefinitionReadSchema
>

export const PrivateDestinationDefinitionReadListSchema = z.object({
  destinationDefinitions: z.array(PrivateDestinationDefinitionReadSchema),
})

export type PrivateDestinationDefinitionReadList = z.infer<
  typeof PrivateDestinationDefinitionReadListSchema
>

export const DestinationDefinitionSpecificationReadSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  documentationUrl: z.string().exactOptional(),
  connectionSpecification: DestinationDefinitionSpecificationSchema.exactOptional(),
  advancedAuth: AdvancedAuthSchema.exactOptional(),
  advancedAuthGlobalCredentialsAvailable: z.boolean().exactOptional(),
  jobInfo: SynchronousJobReadSchema,
  supportedDestinationSyncModes: z.array(DestinationSyncModeSchema).exactOptional(),
})

export type DestinationDefinitionSpecificationRead = z.infer<
  typeof DestinationDefinitionSpecificationReadSchema
>

export const DestinationIdRequestBodySchema = z.object({ destinationId: DestinationIdSchema })

export type DestinationIdRequestBody = z.infer<typeof DestinationIdRequestBodySchema>

export const DestinationCoreConfigSchema = z.object({
  destinationId: DestinationIdSchema.exactOptional(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  workspaceId: WorkspaceIdSchema,
})

export type DestinationCoreConfig = z.infer<typeof DestinationCoreConfigSchema>

export const DestinationCreateSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  createAsDraft: z.boolean().default(false).exactOptional(),
})

export type DestinationCreate = z.infer<typeof DestinationCreateSchema>

export const DestinationUpdateSchema = z.object({
  destinationId: DestinationIdSchema,
  connectionConfiguration: DestinationConfigurationSchema,
  name: z.string(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type DestinationUpdate = z.infer<typeof DestinationUpdateSchema>

export const PartialDestinationUpdateSchema = z.object({
  destinationId: DestinationIdSchema.exactOptional(),
  connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type PartialDestinationUpdate = z.infer<typeof PartialDestinationUpdateSchema>

export const DestinationCloneConfigurationSchema = z.object({
  connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
})

export type DestinationCloneConfiguration = z.infer<typeof DestinationCloneConfigurationSchema>

export const DestinationCloneRequestBodySchema = z
  .object({
    destinationCloneId: DestinationIdSchema,
    destinationConfiguration: DestinationCloneConfigurationSchema.exactOptional(),
  })
  .meta({
    description:
      'The values required to configure the destination. The schema for this should have an id of the existing destination along with the configuration you want to change in case.',
  })

export type DestinationCloneRequestBody = z.infer<typeof DestinationCloneRequestBodySchema>

export const DestinationSnippetReadSchema = z.object({
  destinationId: DestinationIdSchema,
  name: z.string(),
  destinationDefinitionId: DestinationDefinitionIdSchema,
  destinationName: z.string(),
  icon: z.string().exactOptional(),
})

export type DestinationSnippetRead = z.infer<typeof DestinationSnippetReadSchema>

export const DestinationReadListSchema = z.object({
  destinations: z.array(DestinationReadSchema),
  page_size: z.int().exactOptional(),
  num_connections: z.int().exactOptional(),
})

export type DestinationReadList = z.infer<typeof DestinationReadListSchema>

export const DestinationSearchSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema.exactOptional(),
  destinationId: DestinationIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
  connectionConfiguration: DestinationConfigurationSchema.exactOptional(),
  name: z.string().exactOptional(),
  destinationName: z.string().exactOptional(),
})

export type DestinationSearch = z.infer<typeof DestinationSearchSchema>

export const ActorDefinitionVersionIdSchema = z.uuid()

export type ActorDefinitionVersionId = z.infer<typeof ActorDefinitionVersionIdSchema>

export const ConnectorIPCOptionsSchema = z
  .object({})
  .meta({ description: 'Connector IPC Options.' })

export type ConnectorIPCOptions = z.infer<typeof ConnectorIPCOptionsSchema>

export const ActorDefinitionVersionReadSchema = z.object({
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  supportsRefreshes: z.boolean(),
  isVersionOverrideApplied: z.boolean(),
  supportLevel: SupportLevelSchema.exactOptional(),
  supportState: SupportStateSchema,
  breakingChanges: ActorDefinitionVersionBreakingChangesSchema.exactOptional(),
  lastPublished: ISO8601DateTimeSchema.meta({
    description: 'The time the connector was modified in the codebase.',
  }).exactOptional(),
  cdkVersion: z
    .string()
    .meta({
      description:
        'The version of the CDK that the connector was built with. e.g. python:0.1.0, java:0.1.0',
    })
    .exactOptional(),
  supportsFileTransfer: z.boolean(),
  supportsDataActivation: z.boolean(),
  connectorIPCOptions: ConnectorIPCOptionsSchema.exactOptional(),
})

export type ActorDefinitionVersionRead = z.infer<typeof ActorDefinitionVersionReadSchema>

export const ResolveActorDefinitionVersionResponseSchema = z.object({
  versionId: ActorDefinitionVersionIdSchema,
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  supportRefreshes: z.boolean(),
  supportFileTransfer: z.boolean(),
  supportDataActivation: z.boolean(),
  connectorIPCOptions: ConnectorIPCOptionsSchema.exactOptional(),
})

export type ResolveActorDefinitionVersionResponse = z.infer<
  typeof ResolveActorDefinitionVersionResponseSchema
>

export const ConnectionIdRequestBodySchema = z.object({ connectionId: ConnectionIdSchema })

export type ConnectionIdRequestBody = z.infer<typeof ConnectionIdRequestBodySchema>

export const JobIdSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type JobId = z.infer<typeof JobIdSchema>

export const ConnectionAndJobIdRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionAndJobIdRequestBody = z.infer<typeof ConnectionAndJobIdRequestBodySchema>

export const ConnectionUptimeHistoryRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: z.int().exactOptional(),
})

export type ConnectionUptimeHistoryRequestBody = z.infer<
  typeof ConnectionUptimeHistoryRequestBodySchema
>

export const ConnectionDataHistoryRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  numberOfJobs: z.int(),
})

export type ConnectionDataHistoryRequestBody = z.infer<
  typeof ConnectionDataHistoryRequestBodySchema
>

export const ConnectionStreamHistoryRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  timezone: z.string(),
})

export type ConnectionStreamHistoryRequestBody = z.infer<
  typeof ConnectionStreamHistoryRequestBodySchema
>

export const ConnectionLastJobPerStreamRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
})

export type ConnectionLastJobPerStreamRequestBody = z.infer<
  typeof ConnectionLastJobPerStreamRequestBodySchema
>

export const ConnectionStreamSchema = z.object({
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
})

export type ConnectionStream = z.infer<typeof ConnectionStreamSchema>

export const ConnectionStreamRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  streams: z.array(ConnectionStreamSchema),
})

export type ConnectionStreamRequestBody = z.infer<typeof ConnectionStreamRequestBodySchema>

export const RefreshModeSchema = z.enum(['Truncate', 'Merge'])

export type RefreshMode = z.infer<typeof RefreshModeSchema>

export const ConnectionStreamRefreshRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  refreshMode: RefreshModeSchema,
  streams: z.array(ConnectionStreamSchema).exactOptional(),
})

export type ConnectionStreamRefreshRequestBody = z.infer<
  typeof ConnectionStreamRefreshRequestBodySchema
>

export const DbMigrationRequestBodySchema = z.object({ database: z.string() })

export type DbMigrationRequestBody = z.infer<typeof DbMigrationRequestBodySchema>

export const WebBackendConnectionRequestBodySchema = z.object({
  withRefreshedCatalog: z.boolean().exactOptional(),
  connectionId: ConnectionIdSchema,
})

export type WebBackendConnectionRequestBody = z.infer<typeof WebBackendConnectionRequestBodySchema>

export const ConnectionCreateSchema = z.object({
  name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
  namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: z.array(OperationIdSchema).exactOptional(),
  syncCatalog: AirbyteCatalogSchema.exactOptional(),
  schedule: ConnectionScheduleSchema.exactOptional(),
  scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  status: ConnectionStatusSchema,
  resourceRequirements: ResourceRequirementsSchema.exactOptional(),
  sourceCatalogId: z.uuid().exactOptional(),
  destinationCatalogId: z.uuid().exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  notifySchemaChanges: z.boolean().exactOptional(),
  notifySchemaChangesByEmail: z.boolean().exactOptional(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
  backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
  onDemandEnabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    })
    .exactOptional(),
  enableIndexing: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Enables Fusion indexing for this connection. Defaults to false. Setting this to true is validated the same way as POST /v1/connections/{connectionId}/enablement: an ineligible organization is rejected before anything is created. If eligible, the connection is created and indexing is then synced to Sonar/Agents; if that sync fails, the create still succeeds and the error is returned, but the connection is left with indexing disabled.',
    })
    .exactOptional(),
})

export type ConnectionCreate = z.infer<typeof ConnectionCreateSchema>

export const OperatorTypeSchema = z.enum(['normalization', 'dbt', 'webhook'])

export type OperatorType = z.infer<typeof OperatorTypeSchema>

export const OperatorWebhookSchema = z.object({
  webhookConfigId: z
    .uuid()
    .meta({ description: 'The id of the webhook configs to use from the workspace.' })
    .exactOptional(),
  webhookType: z.literal('dbtCloud').exactOptional(),
  dbtCloud: z
    .object({
      accountId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The account id associated with the job' }),
      jobId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'The job id associated with the job' }),
    })
    .exactOptional(),
  executionUrl: z
    .string()
    .meta({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true })
    .exactOptional(),
  executionBody: z
    .string()
    .meta({ description: 'DEPRECATED. Populate dbtCloud instead.', deprecated: true })
    .exactOptional(),
})

export type OperatorWebhook = z.infer<typeof OperatorWebhookSchema>

export const OperatorConfigurationSchema = z.object({
  operatorType: OperatorTypeSchema,
  webhook: OperatorWebhookSchema.exactOptional(),
})

export type OperatorConfiguration = z.infer<typeof OperatorConfigurationSchema>

export const OperationCreateSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationCreate = z.infer<typeof OperationCreateSchema>

export const WebBackendConnectionCreateSchema = z.object({
  name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
  namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  operationIds: z.array(OperationIdSchema).exactOptional(),
  syncCatalog: AirbyteCatalogSchema.exactOptional(),
  schedule: ConnectionScheduleSchema.exactOptional(),
  scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  status: ConnectionStatusSchema,
  resourceRequirements: ResourceRequirementsSchema.exactOptional(),
  operations: z.array(OperationCreateSchema).exactOptional(),
  sourceCatalogId: z.uuid().exactOptional(),
  destinationCatalogId: z.uuid().exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  notifySchemaChanges: z.boolean().exactOptional(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
  backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
  onDemandEnabled: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
    })
    .exactOptional(),
})

export type WebBackendConnectionCreate = z.infer<typeof WebBackendConnectionCreateSchema>

export const ConnectionStateTypeSchema = z.enum(['global', 'stream', 'legacy', 'not_set'])

export type ConnectionStateType = z.infer<typeof ConnectionStateTypeSchema>

export const StateBlobSchema = z.object({})

export type StateBlob = z.infer<typeof StateBlobSchema>

export const StreamStateSchema = z.object({
  streamDescriptor: StreamDescriptorSchema,
  streamState: StateBlobSchema.exactOptional(),
})

export type StreamState = z.infer<typeof StreamStateSchema>

export const GlobalStateSchema = z.object({
  shared_state: StateBlobSchema.exactOptional(),
  streamStates: z.array(StreamStateSchema),
})

export type GlobalState = z.infer<typeof GlobalStateSchema>

export const ConnectionStateSchema = z
  .object({
    stateType: ConnectionStateTypeSchema,
    connectionId: ConnectionIdSchema,
    state: StateBlobSchema.exactOptional(),
    streamState: z.array(StreamStateSchema).exactOptional(),
    globalState: GlobalStateSchema.exactOptional(),
  })
  .meta({
    description:
      'Contains the state for a connection. The stateType field identifies what type of state it is. Only the field corresponding to that type will be set, the rest will be null. If stateType=not_set, then none of the fields will be set.',
  })

export type ConnectionState = z.infer<typeof ConnectionStateSchema>

export const ConnectionStateCreateOrUpdateSchema = z.object({
  connectionId: ConnectionIdSchema,
  connectionState: ConnectionStateSchema,
})

export type ConnectionStateCreateOrUpdate = z.infer<typeof ConnectionStateCreateOrUpdateSchema>

export const ConnectionUpdateSchema = z
  .object({
    connectionId: ConnectionIdSchema,
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name that will be set to this connection' })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    operationIds: z.array(OperationIdSchema).nullable().exactOptional(),
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    status: ConnectionStatusSchema.exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    destinationCatalogId: z.uuid().exactOptional(),
    dataplaneGroupId: z.uuid().exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    notifySchemaChangesByEmail: z.boolean().exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
    breakingChange: z.boolean().exactOptional(),
    tags: z.array(TagSchema).nullable().exactOptional(),
    onDemandEnabled: z
      .boolean()
      .meta({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      })
      .exactOptional(),
    enableIndexing: z
      .boolean()
      .meta({
        description:
          "Enables or disables Fusion indexing for this connection. Omitted or null leaves the current value unchanged. A value that differs from the current one is validated and applied the same way as PUT /v1/connections/{connectionId}/enablement (organization eligibility, synced to Sonar/Agents); the rest of the update is applied first and stays applied even if this validation or sync then fails, in which case this field's error is returned instead of the update's.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })

export type ConnectionUpdate = z.infer<typeof ConnectionUpdateSchema>

export const ConnectionUpdateWithReasonSchema = z.object({
  connectionUpdate: ConnectionUpdateSchema,
  updateReason: z.string().exactOptional(),
  autoUpdate: z.boolean().default(false).exactOptional(),
})

export type ConnectionUpdateWithReason = z.infer<typeof ConnectionUpdateWithReasonSchema>

export const WebBackendOperationCreateOrUpdateSchema = z.object({
  operationId: OperationIdSchema.exactOptional(),
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type WebBackendOperationCreateOrUpdate = z.infer<
  typeof WebBackendOperationCreateOrUpdateSchema
>

export const WebBackendConnectionUpdateSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name that will be set to the connection' })
      .exactOptional(),
    connectionId: ConnectionIdSchema,
    namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
    namespaceFormat: z
      .string()
      .meta({
        description:
          "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
        examples: ['${SOURCE_NAMESPACE}'],
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'Prefix that will be prepended to the name of each stream when it is written to the destination.',
      })
      .exactOptional(),
    syncCatalog: AirbyteCatalogSchema.exactOptional(),
    schedule: ConnectionScheduleSchema.exactOptional(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    status: ConnectionStatusSchema.exactOptional(),
    resourceRequirements: ResourceRequirementsSchema.exactOptional(),
    skipReset: z.boolean().exactOptional(),
    operations: z.array(WebBackendOperationCreateOrUpdateSchema).nullable().exactOptional(),
    sourceCatalogId: z.uuid().exactOptional(),
    destinationCatalogId: z.uuid().exactOptional(),
    dataplaneGroupId: z.uuid().exactOptional(),
    notifySchemaChanges: z.boolean().exactOptional(),
    notifySchemaChangesByEmail: z.boolean().exactOptional(),
    nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema.exactOptional(),
    backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
    tags: z.array(TagSchema).nullable().exactOptional(),
    onDemandEnabled: z
      .boolean()
      .meta({
        description:
          'When enabled, this connection will use on-demand capacity if committed capacity is exhausted',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to apply a patch-style update to a connection, which means that null properties remain unchanged',
  })

export type WebBackendConnectionUpdate = z.infer<typeof WebBackendConnectionUpdateSchema>

export const ConnectionStatusesRequestBodySchema = z.object({
  connectionIds: z.array(ConnectionIdSchema),
})

export type ConnectionStatusesRequestBody = z.infer<typeof ConnectionStatusesRequestBodySchema>

export const ConnectionSyncStatusSchema = z
  .enum(['running', 'queued', 'failed', 'paused', 'pending', 'incomplete', 'synced'])
  .meta({
    description:
      "The first of the following that matches for a given connection:\n  * `RUNNING` - a job is currently running\n  * `QUEUED` - a job is currently queued and waiting to start\n  * `FAILED` - user action is required due to a breaking change or config error\n  * `PAUSED` - connection is not active (inactive or deprecated)\n  * `PENDING` - there is no previous sync job or the last completed job was a reset\n  * `INCOMPLETE` - the last sync job's status is `failed`, user is not expected to be able to fix the issue\n  * `SYNCED` - connection did not meet any of the above conditions, it has synced and is currently at rest\n",
  })

export type ConnectionSyncStatus = z.infer<typeof ConnectionSyncStatusSchema>

export const JobStatusSchema = z.enum([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatus = z.infer<typeof JobStatusSchema>

export const ResetConfigSchema = z
  .object({ streamsToReset: z.array(StreamDescriptorSchema).exactOptional() })
  .meta({
    description:
      'contains information about how a reset was configured. only populated if the job was a reset.',
  })

export type ResetConfig = z.infer<typeof ResetConfigSchema>

export const JobRefreshConfigSchema = z
  .object({ streamsToRefresh: z.array(StreamDescriptorSchema).exactOptional() })
  .meta({
    description:
      'contains information about how a refresh was configured. only populated if the job was a refresh.',
  })

export type JobRefreshConfig = z.infer<typeof JobRefreshConfigSchema>

export const JobAggregatedStatsSchema = z.object({
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type JobAggregatedStats = z.infer<typeof JobAggregatedStatsSchema>

export const StreamStatsSchema = z.object({
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  wasBackfilled: z.boolean().exactOptional(),
  wasResumed: z.boolean().exactOptional(),
})

export type StreamStats = z.infer<typeof StreamStatsSchema>

export const StreamAggregatedStatsSchema = z.array(StreamStatsSchema)

export type StreamAggregatedStats = z.infer<typeof StreamAggregatedStatsSchema>

export const JobReadSchema = z.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: z.string(),
  enabledStreams: z.array(StreamDescriptorSchema).exactOptional(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  startedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: JobStatusSchema,
  resetConfig: ResetConfigSchema.exactOptional(),
  refreshConfig: JobRefreshConfigSchema.exactOptional(),
  aggregatedStats: JobAggregatedStatsSchema.exactOptional(),
  streamAggregatedStats: StreamAggregatedStatsSchema.exactOptional(),
})

export type JobRead = z.infer<typeof JobReadSchema>

export const AttemptNumberSchema = z.int32()

export type AttemptNumber = z.infer<typeof AttemptNumberSchema>

export const ConnectionStatusReadSchema = z.object({
  connectionId: ConnectionIdSchema,
  connectionSyncStatus: ConnectionSyncStatusSchema,
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  lastSuccessfulSync: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  activeJob: JobReadSchema.exactOptional(),
  lastSyncJobId: JobIdSchema.exactOptional(),
  lastSyncAttemptNumber: AttemptNumberSchema.exactOptional(),
  lastSyncJobCreatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  failureReason: FailureReasonSchema.exactOptional(),
})

export type ConnectionStatusRead = z.infer<typeof ConnectionStatusReadSchema>

export const ConnectionStatusesReadSchema = z.array(ConnectionStatusReadSchema)

export type ConnectionStatusesRead = z.infer<typeof ConnectionStatusesReadSchema>

export const StreamSyncProgressReadItemSchema = z.object({
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  configType: JobConfigTypeSchema,
})

export type StreamSyncProgressReadItem = z.infer<typeof StreamSyncProgressReadItemSchema>

export const ConnectionSyncProgressReadSchema = z.object({
  connectionId: z.uuid(),
  jobId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  streams: z.array(StreamSyncProgressReadItemSchema),
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  syncStartedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  configType: JobConfigTypeSchema.exactOptional(),
})

export type ConnectionSyncProgressRead = z.infer<typeof ConnectionSyncProgressReadSchema>

export const ConnectionContextReadSchema = z
  .object({
    connectionId: z
      .uuid()
      .meta({ description: 'The ID of the relevant connection.' })
      .exactOptional(),
    sourceId: z.uuid().meta({ description: 'The ID of the relevant source.' }).exactOptional(),
    destinationId: z
      .uuid()
      .meta({ description: 'The ID of the relevant destination.' })
      .exactOptional(),
    sourceDefinitionId: z
      .uuid()
      .meta({ description: 'The ID of the relevant source definition.' })
      .exactOptional(),
    destinationDefinitionId: z
      .uuid()
      .meta({ description: 'The ID of the relevant destination definition.' })
      .exactOptional(),
    workspaceId: z
      .uuid()
      .meta({ description: 'The ID of the workspace related to this workflow' })
      .exactOptional(),
    organizationId: z
      .uuid()
      .meta({ description: 'The ID of the organization related to this workflow' })
      .exactOptional(),
  })
  .meta({
    description: 'Ids of related contextual domain models for a connection given connection.',
  })

export type ConnectionContextRead = z.infer<typeof ConnectionContextReadSchema>

export const ConnectionSyncResultReadSchema = z.object({
  status: JobStatusSchema,
  streamName: z.string(),
  streamNamespace: z
    .string()
    .meta({ description: 'Absent for streams without a namespace.' })
    .exactOptional(),
})

export type ConnectionSyncResultRead = z.infer<typeof ConnectionSyncResultReadSchema>

export const JobSyncResultReadSchema = z.object({
  jobId: JobIdSchema,
  jobCreatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  jobUpdatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  streamStatuses: z.array(ConnectionSyncResultReadSchema),
  configType: JobConfigTypeSchema,
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type JobSyncResultRead = z.infer<typeof JobSyncResultReadSchema>

export const ConnectionUptimeHistoryReadSchema = z.array(JobSyncResultReadSchema)

export type ConnectionUptimeHistoryRead = z.infer<typeof ConnectionUptimeHistoryReadSchema>

export const ConnectionDataHistoryReadItemSchema = z.object({
  timestamp: z.int(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  jobId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type ConnectionDataHistoryReadItem = z.infer<typeof ConnectionDataHistoryReadItemSchema>

export const ConnectionDataHistoryReadSchema = z.array(ConnectionDataHistoryReadItemSchema)

export type ConnectionDataHistoryRead = z.infer<typeof ConnectionDataHistoryReadSchema>

export const ConnectionStreamHistoryReadItemSchema = z.object({
  timestamp: z.int(),
  streamName: z.string(),
  streamNamespace: z.string(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ConnectionStreamHistoryReadItem = z.infer<typeof ConnectionStreamHistoryReadItemSchema>

export const ConnectionStreamHistoryReadSchema = z.array(ConnectionStreamHistoryReadItemSchema)

export type ConnectionStreamHistoryRead = z.infer<typeof ConnectionStreamHistoryReadSchema>

export const ConnectionEventIdSchema = z.uuid()

export type ConnectionEventId = z.infer<typeof ConnectionEventIdSchema>

export const ConnectionEventIdRequestBodySchema = z.object({
  connectionEventId: ConnectionEventIdSchema,
  connectionId: ConnectionIdSchema,
})

export type ConnectionEventIdRequestBody = z.infer<typeof ConnectionEventIdRequestBodySchema>

export const ConnectionEventTypeSchema = z.enum([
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
])

export type ConnectionEventType = z.infer<typeof ConnectionEventTypeSchema>

export const UserReadInConnectionEventSchema = z.object({
  id: z.uuid().exactOptional(),
  email: z.email().exactOptional(),
  name: z.string().exactOptional(),
  isDeleted: z.boolean().default(false),
})

export type UserReadInConnectionEvent = z.infer<typeof UserReadInConnectionEventSchema>

export const ConnectionEventSchema = z
  .looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: z.object({}).meta({ description: 'JSON object without event details' }),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    user: UserReadInConnectionEventSchema.exactOptional(),
  })
  .refine((val) => ['created_at'].every((key) => key in val))

export type ConnectionEvent = z.infer<typeof ConnectionEventSchema>

export const ConnectionEventMinimalSchema = z.object({
  eventId: ConnectionEventIdSchema,
  connectionName: z.string(),
  connectionId: ConnectionIdSchema,
  createdAt: ISO8601DateTimeSchema,
  eventType: ConnectionEventTypeSchema,
})

export type ConnectionEventMinimal = z.infer<typeof ConnectionEventMinimalSchema>

export const ConnectionEventWithDetailsSchema = z
  .looseObject({
    id: ConnectionEventIdSchema,
    connectionId: ConnectionIdSchema,
    eventType: ConnectionEventTypeSchema,
    summary: z.object({}).meta({ description: 'JSON object without event details' }),
    details: z
      .object({})
      .meta({ description: 'JSON object with event details. Not populated yet.' })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    user: UserReadInConnectionEventSchema.exactOptional(),
  })
  .refine((val) => ['created_at'].every((key) => key in val))

export type ConnectionEventWithDetails = z.infer<typeof ConnectionEventWithDetailsSchema>

export const ConnectionEventListSchema = z.object({ events: z.array(ConnectionEventSchema) })

export type ConnectionEventList = z.infer<typeof ConnectionEventListSchema>

export const ConnectionEventListMinimalSchema = z.object({
  events: z.array(ConnectionEventMinimalSchema),
})

export type ConnectionEventListMinimal = z.infer<typeof ConnectionEventListMinimalSchema>

export const ConnectionEventsRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  eventTypes: z
    .array(ConnectionEventTypeSchema)
    .meta({ description: 'filter events by event types (optional)' })
    .exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  createdAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime of a time range to filter by' })
    .exactOptional(),
  createdAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime of a time range to filter by' })
    .exactOptional(),
})

export type ConnectionEventsRequestBody = z.infer<typeof ConnectionEventsRequestBodySchema>

export const ConnectionEventsListMinimalRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  eventTypes: z
    .array(ConnectionEventTypeSchema)
    .meta({ description: 'filter events by event types' }),
  createdAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime of a time range to filter by' }),
  createdAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime of a time range to filter by' }),
})

export type ConnectionEventsListMinimalRequestBody = z.infer<
  typeof ConnectionEventsListMinimalRequestBodySchema
>

export const ConnectionEventsBackfillRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  createdAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime of a time range to backfill events' }),
  createdAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime of a time range to backfill events' }),
})

export type ConnectionEventsBackfillRequestBody = z.infer<
  typeof ConnectionEventsBackfillRequestBodySchema
>

export const ConnectionLastJobPerStreamReadItemSchema = z.object({
  streamName: z.string(),
  streamNamespace: z
    .string()
    .meta({ description: 'Absent for streams without a namespace.' })
    .exactOptional(),
  jobId: JobIdSchema,
  configType: JobConfigTypeSchema,
  jobStatus: JobStatusSchema,
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Absent when the job has no stats for the stream.' })
    .exactOptional(),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Absent when the job has no stats for the stream.' })
    .exactOptional(),
  startedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Absent when the job has no recorded start time.' })
    .exactOptional(),
  endedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ConnectionLastJobPerStreamReadItem = z.infer<
  typeof ConnectionLastJobPerStreamReadItemSchema
>

export const ConnectionLastJobPerStreamReadSchema = z.array(
  ConnectionLastJobPerStreamReadItemSchema,
)

export type ConnectionLastJobPerStreamRead = z.infer<typeof ConnectionLastJobPerStreamReadSchema>

export const SchemaChangeSchema = z.enum(['no_change', 'non_breaking', 'breaking'])

export type SchemaChange = z.infer<typeof SchemaChangeSchema>

export const ConnectionSearchSchema = z.object({
  connectionId: ConnectionIdSchema.exactOptional(),
  name: z.string().exactOptional(),
  namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema.exactOptional(),
  destinationId: DestinationIdSchema.exactOptional(),
  schedule: ConnectionScheduleSchema.exactOptional(),
  scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  status: ConnectionStatusSchema.exactOptional(),
  source: SourceSearchSchema.exactOptional(),
  destination: DestinationSearchSchema.exactOptional(),
})

export type ConnectionSearch = z.infer<typeof ConnectionSearchSchema>

export const ConnectionReadListSchema = z.object({ connections: z.array(ConnectionReadSchema) })

export type ConnectionReadList = z.infer<typeof ConnectionReadListSchema>

export const ConnectionAutoPropagateSchemaChangeSchema = z
  .object({
    catalog: AirbyteCatalogSchema,
    catalogId: z.uuid(),
    connectionId: z.uuid(),
    workspaceId: z.uuid(),
  })
  .meta({
    description:
      'Input of the schema propagation, with the catalog to be propagated and the connection to propagate to',
  })

export type ConnectionAutoPropagateSchemaChange = z.infer<
  typeof ConnectionAutoPropagateSchemaChangeSchema
>

export const ConnectionAutoPropagateResultSchema = z
  .object({ propagatedDiff: CatalogDiffSchema.exactOptional() })
  .meta({
    description:
      'The result of schema propagation for a given connection, with the diff that was applied via auto-propagation.',
  })

export type ConnectionAutoPropagateResult = z.infer<typeof ConnectionAutoPropagateResultSchema>

export const OperationIdRequestBodySchema = z.object({ operationId: OperationIdSchema })

export type OperationIdRequestBody = z.infer<typeof OperationIdRequestBodySchema>

export const OperationUpdateSchema = z.object({
  operationId: OperationIdSchema,
  name: z.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationUpdate = z.infer<typeof OperationUpdateSchema>

export const OperationReadSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  operationId: OperationIdSchema,
  name: z.string(),
  operatorConfiguration: OperatorConfigurationSchema,
})

export type OperationRead = z.infer<typeof OperationReadSchema>

export const OperationReadListSchema = z.object({ operations: z.array(OperationReadSchema) })

export type OperationReadList = z.infer<typeof OperationReadListSchema>

export const CheckOperationReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']),
  message: z.string().exactOptional(),
})

export type CheckOperationRead = z.infer<typeof CheckOperationReadSchema>

export const BillingBackfillUsageRequestSchema = z.object({
  jobIds: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  backfillId: z.string(),
})

export type BillingBackfillUsageRequest = z.infer<typeof BillingBackfillUsageRequestSchema>

export const CustomerPortalRequestBodySchema = z.object({
  organizationId: z.uuid(),
  returnUrl: z.string(),
  flow: z.enum(['portal', 'payment_method', 'setup']).default('portal').exactOptional(),
  plan: z
    .enum([
      'standard',
      'plus',
      'plus_40',
      'plus_100',
      'plus_250',
      'plus_500',
      'plus_1000',
      'plus_2000',
    ])
    .default('standard')
    .meta({
      description:
        'Requested self-serve plan when initiating setup checkout or switching plans. Plus tiers differ only in\nincluded credits and price. `plus` is a legacy alias for `plus_100`. Defaults to standard for backwards\ncompatibility.\n',
    })
    .exactOptional(),
})

export type CustomerPortalRequestBody = z.infer<typeof CustomerPortalRequestBodySchema>

export const CustomerPortalReadSchema = z.object({ url: z.string() })

export type CustomerPortalRead = z.infer<typeof CustomerPortalReadSchema>

export const BillingEventSchema = z
  .any()
  .meta({ description: 'Generic event for billing, mapped to a JsonNode' })

export type BillingEvent = z.infer<typeof BillingEventSchema>

export const InvoiceReadSchema = z.object({
  id: z.string(),
  number: z.string().exactOptional(),
  total: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  currency: z.string(),
  invoiceDate: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: z.enum(['draft', 'open', 'paid', 'void', 'uncollectible']),
  pdfUrl: z.string(),
  invoiceUrl: z.string(),
})

export type InvoiceRead = z.infer<typeof InvoiceReadSchema>

export const ListInvoicesReadSchema = z.object({
  invoices: z.array(InvoiceReadSchema),
  hasMore: z.boolean(),
})

export type ListInvoicesRead = z.infer<typeof ListInvoicesReadSchema>

export const AddressReadSchema = z.object({
  country: z.string().exactOptional(),
  state: z.string().exactOptional(),
  city: z.string().exactOptional(),
  postalCode: z.string().exactOptional(),
  line1: z.string().exactOptional(),
  line2: z.string().exactOptional(),
})

export type AddressRead = z.infer<typeof AddressReadSchema>

export const PaymentMethodReadSchema = z.object({
  type: z.string(),
  cardBrand: z.string().exactOptional(),
  cardLastDigits: z.string().exactOptional(),
  cardExpireMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  cardExpireYear: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PaymentMethodRead = z.infer<typeof PaymentMethodReadSchema>

export const PaymentInformationReadSchema = z.object({
  customer: z
    .object({
      email: z.string().exactOptional(),
      customerAddress: AddressReadSchema.exactOptional(),
      shippingAddress: AddressReadSchema.exactOptional(),
      defaultPaymentMethod: PaymentMethodReadSchema.exactOptional(),
    })
    .exactOptional(),
})

export type PaymentInformationRead = z.infer<typeof PaymentInformationReadSchema>

export const LocalDateSchema = z.iso.date()

export type LocalDate = z.infer<typeof LocalDateSchema>

export const CreditBlockReadSchema = z.object({
  amount: z.number(),
  expiryDate: ISO8601DateTimeSchema.exactOptional(),
})

export type CreditBlockRead = z.infer<typeof CreditBlockReadSchema>

export const EntitlementPlanResponseSchema = z.object({
  planEnum: z.string(),
  planId: z.string(),
  planName: z.string(),
})

export type EntitlementPlanResponse = z.infer<typeof EntitlementPlanResponseSchema>

export const OrganizationSubscriptionInfoReadSchema = z.object({
  name: z.string(),
  selfServeSubscription: z.boolean(),
  cancellationDate: ISO8601DateTimeSchema.exactOptional(),
  balanceHidden: z
    .boolean()
    .meta({
      description:
        'Whether the organization balance is hidden and should not be shown to the user.',
    }),
  upcomingInvoice: z
    .object({
      currency: z.string(),
      amount: z
        .string()
        .meta({
          description:
            'The amount of the next upcoming invoice formatted as a decimal number wrapped inside a string.',
        }),
      invoiceDate: LocalDateSchema.meta({
        description: 'The calendar date of the next scheduled invoice.',
      }),
    })
    .meta({
      description:
        'Describe the current state of the upcoming invoice. If `hidden` is `true`, this will be `null`, since no balance should be shown.',
    })
    .exactOptional(),
  credits: z
    .object({ balance: z.number(), blocks: z.array(CreditBlockReadSchema) })
    .exactOptional(),
  entitlementPlan: EntitlementPlanResponseSchema.exactOptional(),
  selfServePlan: z
    .enum(['standard', 'plus_40', 'plus_100', 'plus_250', 'plus_500', 'plus_1000', 'plus_2000'])
    .meta({
      description:
        "The self-serve plan the organization's active self-serve subscription is on. Absent when the organization has no subscription on a configured self-serve plan.",
    })
    .exactOptional(),
  pendingPlanChange: z
    .object({
      effectiveDate: ISO8601DateTimeSchema,
      planName: z.string(),
      selfServePlan: z
        .enum(['standard', 'plus_40', 'plus_100', 'plus_250', 'plus_500', 'plus_1000', 'plus_2000'])
        .meta({
          description:
            'The self-serve plan the subscription will move to. Absent when the target plan is not a configured self-serve plan.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "A plan change scheduled on the organization's active self-serve subscription. Absent when no plan change is scheduled.",
    })
    .exactOptional(),
})

export type OrganizationSubscriptionInfoRead = z.infer<
  typeof OrganizationSubscriptionInfoReadSchema
>

export const OrganizationTrialStatusReadSchema = z.object({
  trialStatus: z
    .enum(['pre_trial', 'in_trial', 'post_trial'])
    .meta({ description: 'Indicates the status of the trial for an organization' }),
  trialEndsAt: ISO8601DateTimeSchema.exactOptional(),
})

export type OrganizationTrialStatusRead = z.infer<typeof OrganizationTrialStatusReadSchema>

export const CancelSubscriptionReadSchema = z.object({ subscriptionEndsAt: ISO8601DateTimeSchema })

export type CancelSubscriptionRead = z.infer<typeof CancelSubscriptionReadSchema>

export const OrganizationPaymentConfigReadSchema = z.object({
  organizationId: z.uuid(),
  paymentStatus: z.enum(['uninitialized', 'okay', 'grace_period', 'disabled', 'locked', 'manual']),
  subscriptionStatus: z.enum(['pre_subscription', 'subscribed', 'unsubscribed']),
  paymentProviderId: z.string().exactOptional(),
  gracePeriodEndAt: ISO8601DateTimeSchema.exactOptional(),
  usageCategoryOverwrite: z.enum(['free', 'internal']).exactOptional(),
})

export type OrganizationPaymentConfigRead = z.infer<typeof OrganizationPaymentConfigReadSchema>

export const OrganizationPaymentConfigUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  paymentStatus: z.enum(['uninitialized', 'okay', 'grace_period', 'disabled', 'locked', 'manual']),
  paymentProviderId: z.string().exactOptional(),
  usageCategoryOverwrite: z.enum(['free', 'internal']).exactOptional(),
  gracePeriodEndAt: ISO8601DateTimeSchema.exactOptional(),
  newGracePeriodReason: z.string().exactOptional(),
})

export type OrganizationPaymentConfigUpdateRequestBody = z.infer<
  typeof OrganizationPaymentConfigUpdateRequestBodySchema
>

export const BillingNotificationSettingsReadSchema = z.object({
  organizationId: z.uuid(),
  configured: z
    .boolean()
    .meta({
      description:
        'True when the organization has saved settings. False means the thresholds are the defaults and every alert is off.',
    }),
  recipientEmail: z
    .email()
    .nullable()
    .meta({
      description:
        'Address that receives billing alerts. Null means the payment provider email is used.',
    })
    .exactOptional(),
  syncCreditThreshold: z
    .number()
    .meta({ description: 'Estimated credits consumed by a single sync. 0 disables the alert.' }),
  invoiceAmountThreshold: z
    .number()
    .meta({ description: 'Billing period amount in USD. 0 disables the alert.' }),
})

export type BillingNotificationSettingsRead = z.infer<typeof BillingNotificationSettingsReadSchema>

export const BillingNotificationSettingsUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  recipientEmail: z
    .email()
    .max(256)
    .nullable()
    .meta({
      description:
        'Address that receives billing alerts. Null or empty means the payment provider email is used. The update replaces every field, so omit it or send null to clear a stored address.',
    })
    .exactOptional(),
  syncCreditThreshold: z
    .number()
    .min(0)
    .meta({ description: 'Estimated credits consumed by a single sync. 0 disables the alert.' }),
  invoiceAmountThreshold: z
    .number()
    .min(0)
    .meta({ description: 'Billing period amount in USD. 0 disables the alert.' }),
})

export type BillingNotificationSettingsUpdateRequestBody = z.infer<
  typeof BillingNotificationSettingsUpdateRequestBodySchema
>

export const AuditLogListRequestBodySchema = z.object({
  organizationId: z.uuid(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Inclusive start of the time range. Defaults to 30 days before endTime.',
      examples: ['2026-08-01T00:00:00Z'],
    })
    .exactOptional(),
  endTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Inclusive end of the time range. Defaults to now. The range between startTime and endTime must not exceed 90 days.',
      examples: ['2026-08-14T00:00:00Z'],
    })
    .exactOptional(),
  workspaceId: z
    .uuid()
    .meta({
      description:
        'Convenience filter on the workspace the audited action belongs to. Not an authorization boundary.',
    })
    .exactOptional(),
  actorId: z
    .string()
    .meta({
      description:
        'Case-insensitive substring match over the actor id and the actor email of an entry.',
    })
    .exactOptional(),
  operation: z
    .string()
    .meta({ description: 'Case-insensitive substring match over the operation of an entry.' })
    .exactOptional(),
  success: z.boolean().exactOptional(),
  searchText: z
    .string()
    .meta({
      description:
        'Case-insensitive substring match over the operation, actor, and error message of an entry.',
    })
    .exactOptional(),
  pageSize: z.int32().min(1).max(200).default(50).exactOptional(),
  pageToken: z
    .string()
    .meta({
      description:
        "Opaque resume token from a previous response's nextPageToken. Must be combined with otherwise-identical query parameters.",
    })
    .exactOptional(),
})

export type AuditLogListRequestBody = z.infer<typeof AuditLogListRequestBodySchema>

export const AuditLogActorSchema = z.object({
  actorId: z.string(),
  email: z.string().exactOptional(),
  ipAddress: z.string().exactOptional(),
  userAgent: z.string().exactOptional(),
})

export type AuditLogActor = z.infer<typeof AuditLogActorSchema>

export const AuditLogDetailsSchema = z
  .object({})
  .meta({
    description:
      "Free-form JSON summary of an audit log entry's request or response, as produced by the audited operation's provider with sensitive fields redacted.",
  })

export type AuditLogDetails = z.infer<typeof AuditLogDetailsSchema>

export const AuditLogReadSchema = z.object({
  id: z.uuid(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Epoch milliseconds at which the audited action occurred.' }),
  actor: AuditLogActorSchema.exactOptional(),
  operation: z.string(),
  request: AuditLogDetailsSchema.exactOptional(),
  response: AuditLogDetailsSchema.exactOptional(),
  success: z.boolean(),
  errorMessage: z.string().exactOptional(),
  organizationId: z.uuid().exactOptional(),
  workspaceId: z.uuid().exactOptional(),
})

export type AuditLogRead = z.infer<typeof AuditLogReadSchema>

export const AuditLogReadListSchema = z.object({
  auditLogs: z.array(AuditLogReadSchema),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Present when more entries are available; pass as pageToken in a follow-up request.',
    })
    .exactOptional(),
})

export type AuditLogReadList = z.infer<typeof AuditLogReadListSchema>

export const OrganizationIdRequestBodySchema = z.object({ organizationId: z.uuid() })

export type OrganizationIdRequestBody = z.infer<typeof OrganizationIdRequestBodySchema>

export const OrganizationSemanticSearchEnablementUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  semanticSearchEnabled: z.boolean(),
})

export type OrganizationSemanticSearchEnablementUpdateRequestBody = z.infer<
  typeof OrganizationSemanticSearchEnablementUpdateRequestBodySchema
>

export const OrganizationSemanticSearchEnablementReadSchema = z.object({
  organizationId: z.uuid(),
  semanticSearchEnabled: z.boolean(),
})

export type OrganizationSemanticSearchEnablementRead = z.infer<
  typeof OrganizationSemanticSearchEnablementReadSchema
>

export const OrganizationOnboardingStatusSchema = z
  .enum([
    'survey',
    'choose_method',
    'create_source',
    'create_destination',
    'create_connection',
    'run_first_sync',
    'completed',
    'skipped',
  ])
  .meta({
    description:
      'The step of the Cloud onboarding flow that the organization is on, or how the organization left the flow.',
  })

export type OrganizationOnboardingStatus = z.infer<typeof OrganizationOnboardingStatusSchema>

export const OrganizationOnboardingStatusReadSchema = z.object({
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusRead = z.infer<
  typeof OrganizationOnboardingStatusReadSchema
>

export const OrganizationOnboardingStatusUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  status: OrganizationOnboardingStatusSchema,
})

export type OrganizationOnboardingStatusUpdateRequestBody = z.infer<
  typeof OrganizationOnboardingStatusUpdateRequestBodySchema
>

export const OrganizationOnboardingMobileHandoffEmailRequestBodySchema = z.object({
  organizationId: z.uuid(),
  workspaceId: z.uuid().meta({ description: 'The workspace that the email link opens.' }),
})

export type OrganizationOnboardingMobileHandoffEmailRequestBody = z.infer<
  typeof OrganizationOnboardingMobileHandoffEmailRequestBodySchema
>

export const OrganizationUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  organizationName: z.string().exactOptional(),
  email: z.string().exactOptional(),
})

export type OrganizationUpdateRequestBody = z.infer<typeof OrganizationUpdateRequestBodySchema>

export const OrganizationAgenticStatusUpdateRequestBodySchema = z.object({
  organizationId: z.uuid(),
  isAgentic: z.boolean(),
})

export type OrganizationAgenticStatusUpdateRequestBody = z.infer<
  typeof OrganizationAgenticStatusUpdateRequestBodySchema
>

export const OrganizationCreateRequestBodySchema = z.object({
  userId: z.uuid(),
  organizationName: z.string(),
  email: z.string(),
  isAgentic: z.boolean().default(false).exactOptional(),
})

export type OrganizationCreateRequestBody = z.infer<typeof OrganizationCreateRequestBodySchema>

export const OrganizationLimitsSchema = z.object({
  users: LimitSchema.exactOptional(),
  workspaces: LimitSchema.exactOptional(),
})

export type OrganizationLimits = z.infer<typeof OrganizationLimitsSchema>

export const OrganizationReadSchema = z.object({
  organizationId: z.uuid(),
  organizationName: z.string(),
  email: z.string(),
  ssoRealm: z.string().exactOptional(),
  isAgentic: z.boolean().exactOptional(),
  organizationLimits: OrganizationLimitsSchema.exactOptional(),
})

export type OrganizationRead = z.infer<typeof OrganizationReadSchema>

export const OrganizationInfoReadSchema = z
  .object({
    organizationId: z.uuid(),
    organizationName: z.string(),
    sso: z.boolean(),
    scim: z
      .boolean()
      .meta({
        description: 'True when SCIM provisioning is currently enabled for the organization.',
      }),
    billing: z
      .object({
        subscriptionStatus: z
          .enum(['pre_subscription', 'unsubscribed', 'subscribed'])
          .exactOptional(),
        paymentStatus: z.enum([
          'uninitialized',
          'okay',
          'grace_period',
          'disabled',
          'locked',
          'manual',
        ]),
        accountType: z.enum(['free', 'internal']).exactOptional(),
        gracePeriodEndsAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      })
      .exactOptional(),
    organizationPlanId: z.string().exactOptional(),
    onboardingStatus: OrganizationOnboardingStatusSchema.exactOptional(),
  })
  .meta({
    description:
      'Limited info about an organization that is safe to expose to organization members. /v1/organizations/get_organization_info sets onboardingStatus, and /v1/workspaces/get_organization_info does not. onboardingStatus is absent when the organization is not enrolled in the onboarding flow.',
  })

export type OrganizationInfoRead = z.infer<typeof OrganizationInfoReadSchema>

export const OrganizationReadListSchema = z.object({
  organizations: z.array(OrganizationReadSchema),
})

export type OrganizationReadList = z.infer<typeof OrganizationReadListSchema>

export const ListOrganizationsByUserRequestBodySchema = z.object({
  userId: z.uuid(),
  pagination: PaginationSchema.exactOptional(),
  nameContains: z.string().exactOptional(),
})

export type ListOrganizationsByUserRequestBody = z.infer<
  typeof ListOrganizationsByUserRequestBodySchema
>

export const UserIdSchema = z.uuid().meta({ description: 'Internal Airbyte user ID' })

export type UserId = z.infer<typeof UserIdSchema>

export const PermissionTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Describes what actions/endpoints the permission entitles to' })

export type PermissionType = z.infer<typeof PermissionTypeSchema>

export const OrganizationUserReadSchema = z.object({
  name: z.string().meta({ description: 'Caption name for the user' }).exactOptional(),
  userId: UserIdSchema,
  email: z.email(),
  permissionId: z.uuid(),
  permissionType: PermissionTypeSchema,
  organizationId: OrganizationIdSchema,
})

export type OrganizationUserRead = z.infer<typeof OrganizationUserReadSchema>

export const OrganizationUserReadListSchema = z.object({
  users: z.array(OrganizationUserReadSchema),
})

export type OrganizationUserReadList = z.infer<typeof OrganizationUserReadListSchema>

export const OrganizationUsageRequestBodySchema = z.object({
  organizationId: OrganizationIdSchema,
  timeWindow: ConsumptionTimeWindowSchema,
})

export type OrganizationUsageRequestBody = z.infer<typeof OrganizationUsageRequestBodySchema>

export const IndividualWorkspaceUsageReadSchema = z.object({
  workspace: z.object({ id: WorkspaceIdSchema, name: z.string(), tombstoned: z.boolean() }),
  usage: UsageBucketSchema,
})

export type IndividualWorkspaceUsageRead = z.infer<typeof IndividualWorkspaceUsageReadSchema>

export const OrganizationUsageReadSchema = z.object({
  data: z.array(IndividualWorkspaceUsageReadSchema),
})

export type OrganizationUsageRead = z.infer<typeof OrganizationUsageReadSchema>

export const OrganizationDataWorkerUsageRequestBodySchema = z.object({
  organizationId: OrganizationIdSchema,
  startDate: z.iso.date(),
  endDate: z.iso.date(),
})

export type OrganizationDataWorkerUsageRequestBody = z.infer<
  typeof OrganizationDataWorkerUsageRequestBodySchema
>

export const DataWorkerUsageSchema = z.object({
  date: z.iso.datetime({ offset: true }),
  used: z.number(),
})

export type DataWorkerUsage = z.infer<typeof DataWorkerUsageSchema>

export const WorkspaceDataWorkerUsageSchema = z.object({
  id: WorkspaceIdSchema,
  name: z.string(),
  dataWorkers: z.array(DataWorkerUsageSchema),
})

export type WorkspaceDataWorkerUsage = z.infer<typeof WorkspaceDataWorkerUsageSchema>

export const RegionDataWorkerUsageSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  workspaces: z.array(WorkspaceDataWorkerUsageSchema),
})

export type RegionDataWorkerUsage = z.infer<typeof RegionDataWorkerUsageSchema>

export const OrganizationDataWorkerUsageReadSchema = z.object({
  organizationId: OrganizationIdSchema,
  committedDataWorkers: z
    .number()
    .meta({
      description:
        'The number of contracted/committed data workers for the organization, summed across regions. Null if not set or unlimited.',
    })
    .exactOptional(),
  regions: z.array(RegionDataWorkerUsageSchema),
})

export type OrganizationDataWorkerUsageRead = z.infer<typeof OrganizationDataWorkerUsageReadSchema>

export const ListOrganizationSummariesRequestBodySchema = z.object({
  userId: UserIdSchema,
  nameContains: z.string(),
  pagination: PaginationSchema,
})

export type ListOrganizationSummariesRequestBody = z.infer<
  typeof ListOrganizationSummariesRequestBodySchema
>

export const OrganizationSummarySchema = z.object({
  organization: OrganizationReadSchema,
  workspaces: z.array(WorkspaceReadSchema),
  memberCount: z.int(),
})

export type OrganizationSummary = z.infer<typeof OrganizationSummarySchema>

export const ListOrganizationSummariesResponseSchema = z.object({
  organizationSummaries: z.array(OrganizationSummarySchema).exactOptional(),
})

export type ListOrganizationSummariesResponse = z.infer<
  typeof ListOrganizationSummariesResponseSchema
>

export const DomainVerificationIdRequestBodySchema = z.object({ domainVerificationId: z.uuid() })

export type DomainVerificationIdRequestBody = z.infer<typeof DomainVerificationIdRequestBodySchema>

export const PermissionIdRequestBodySchema = z.object({ permissionId: z.uuid() })

export type PermissionIdRequestBody = z.infer<typeof PermissionIdRequestBodySchema>

export const PermissionCreateSchema = z.object({
  permissionId: z
    .uuid()
    .meta({
      description:
        'This is a temporary and optional field just for dual write purpose during the data migration.',
    })
    .exactOptional(),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema.exactOptional(),
  organizationId: OrganizationIdSchema.exactOptional(),
})

export type PermissionCreate = z.infer<typeof PermissionCreateSchema>

export const PermissionDeleteUserFromWorkspaceRequestBodySchema = z.object({
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type PermissionDeleteUserFromWorkspaceRequestBody = z.infer<
  typeof PermissionDeleteUserFromWorkspaceRequestBodySchema
>

export const PermissionReadSchema = z.object({
  permissionId: z.uuid(),
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema.meta({
    description: 'Absent for permissions that belong to a service account rather than a user.',
  }).exactOptional(),
  workspaceId: WorkspaceIdSchema.exactOptional(),
  organizationId: OrganizationIdSchema.exactOptional(),
  groupId: z
    .uuid()
    .meta({
      description:
        'Set when the permission is inherited through a group membership. Such rows are read-only projections: their permissionId cannot be passed to the get, update or delete user-permission endpoints.',
    })
    .exactOptional(),
})

export type PermissionRead = z.infer<typeof PermissionReadSchema>

export const PermissionReadListSchema = z.object({ permissions: z.array(PermissionReadSchema) })

export type PermissionReadList = z.infer<typeof PermissionReadListSchema>

export const PermissionUpdateSchema = z.object({
  permissionId: z.uuid(),
  permissionType: PermissionTypeSchema.exactOptional(),
})

export type PermissionUpdate = z.infer<typeof PermissionUpdateSchema>

export const SSOConfigDefaultRoleSchema = z
  .enum(['organization_admin', 'organization_editor', 'organization_member'])
  .meta({
    description:
      'Default organization role granted to users provisioned by an SSO configuration. If omitted, defaults to organization_member.',
  })

export type SSOConfigDefaultRole = z.infer<typeof SSOConfigDefaultRoleSchema>

export const PublicPermissionTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Subset of `PermissionType` (removing `instance_admin`), could be used in public-api.',
  })

export type PublicPermissionType = z.infer<typeof PublicPermissionTypeSchema>

export const PermissionCheckRequestSchema = z.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema.exactOptional(),
  organizationId: OrganizationIdSchema.exactOptional(),
})

export type PermissionCheckRequest = z.infer<typeof PermissionCheckRequestSchema>

export const PermissionsCheckMultipleWorkspacesRequestSchema = z.object({
  permissionType: PermissionTypeSchema,
  userId: UserIdSchema,
  workspaceIds: z.array(WorkspaceIdSchema).exactOptional(),
})

export type PermissionsCheckMultipleWorkspacesRequest = z.infer<
  typeof PermissionsCheckMultipleWorkspacesRequestSchema
>

export const PermissionCheckReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']),
  message: z.string().exactOptional(),
})

export type PermissionCheckRead = z.infer<typeof PermissionCheckReadSchema>

export const UserIdRequestBodySchema = z.object({ userId: UserIdSchema })

export type UserIdRequestBody = z.infer<typeof UserIdRequestBodySchema>

export const AuthProviderSchema = z
  .enum(['airbyte', 'google_identity_platform', 'keycloak'])
  .default('airbyte')
  .meta({ description: 'Auth Provider' })

export type AuthProvider = z.infer<typeof AuthProviderSchema>

export const UserStatusSchema = z
  .enum(['invited', 'registered', 'disabled'])
  .meta({ description: 'user status' })

export type UserStatus = z.infer<typeof UserStatusSchema>

export const UserReadSchema = z.object({
  name: z.string().meta({ description: 'Caption name for the user' }).exactOptional(),
  userId: UserIdSchema,
  defaultWorkspaceId: WorkspaceIdSchema.exactOptional(),
  status: UserStatusSchema.exactOptional(),
  companyName: z.string().exactOptional(),
  email: z.email(),
  news: z.boolean().exactOptional(),
  metadata: z.object({}).meta({ description: 'UI metadata required by frontend' }),
  agenticEnabledAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp when the user was enabled for agentic features. Null if user is data-replication-only.',
    })
    .exactOptional(),
})

export type UserRead = z.infer<typeof UserReadSchema>

export const UserUpdateSchema = z.object({
  name: z.string().meta({ description: 'Caption name for the user' }).exactOptional(),
  userId: UserIdSchema,
  defaultWorkspaceId: WorkspaceIdSchema.exactOptional(),
  status: UserStatusSchema.exactOptional(),
  companyName: z.string().exactOptional(),
  news: z.boolean().exactOptional(),
  metadata: z.object({}).meta({ description: 'UI metadata used in frontend' }).exactOptional(),
})

export type UserUpdate = z.infer<typeof UserUpdateSchema>

export const UserAuthIdRequestBodySchema = z.object({
  authUserId: z.string(),
  isAgenticUser: z
    .boolean()
    .meta({
      description:
        'Indicates whether this user should have agentic features enabled.\n\nBehavior:\n- New user + true: User created with agenticEnabledAt timestamp\n- New user + false/omitted: User created as non-agentic (agenticEnabledAt = null)\n- Existing agentic user + any value: Timestamp preserved (immutable, cannot downgrade)\n- Existing non-agentic user + true: User upgraded, agenticEnabledAt set to current time\n- Existing non-agentic user + false/omitted: Remains non-agentic\n\nNote: agenticEnabledAt is one-way - once set, it cannot be unset. Users can be upgraded\nfrom non-agentic to agentic, but not downgraded.\n',
    })
    .exactOptional(),
})

export type UserAuthIdRequestBody = z.infer<typeof UserAuthIdRequestBodySchema>

export const UserEmailRequestBodySchema = z.object({ email: z.string() })

export type UserEmailRequestBody = z.infer<typeof UserEmailRequestBodySchema>

export const UserGetOrCreateByAuthIdResponseSchema = z.object({
  userRead: UserReadSchema,
  authUserId: z.string().meta({ description: 'The userId from the Auth provider' }),
  authProvider: AuthProviderSchema,
  newUserCreated: z.boolean().default(false).exactOptional(),
})

export type UserGetOrCreateByAuthIdResponse = z.infer<typeof UserGetOrCreateByAuthIdResponseSchema>

export const LogTypeSchema = z
  .enum(['server', 'scheduler'])
  .meta({ description: 'type/source of logs produced' })

export type LogType = z.infer<typeof LogTypeSchema>

export const LogsRequestBodySchema = z.object({ logType: LogTypeSchema })

export type LogsRequestBody = z.infer<typeof LogsRequestBodySchema>

export const ActorCatalogWithUpdatedAtSchema = z
  .object({
    updatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    catalog: z.object({}).exactOptional(),
  })
  .meta({ description: 'A source actor catalog with the timestamp it was mostly recently updated' })

export type ActorCatalogWithUpdatedAt = z.infer<typeof ActorCatalogWithUpdatedAtSchema>

export const DataTypeSchema = z.enum(['string', 'number', 'boolean', 'object', 'array'])

export type DataType = z.infer<typeof DataTypeSchema>

export const JobCreateSchema = z.object({
  connectionId: ConnectionIdSchema,
  isScheduled: z.boolean(),
})

export type JobCreate = z.infer<typeof JobCreateSchema>

export const JobListRequestBodySchema = z.object({
  configTypes: z.array(JobConfigTypeSchema),
  configId: z.string().exactOptional(),
  includingJobId: JobIdSchema.meta({
    description:
      'If the job with this ID exists for the specified connection, returns the number of pages of jobs necessary to include this job. Returns an empty list if this job is specified and cannot be found in this connection.',
  }).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  statuses: z
    .array(JobStatusSchema)
    .meta({ description: 'The Job statuses you want to filter by' })
    .exactOptional(),
  createdAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime to filter by' })
    .exactOptional(),
  createdAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime to filter by' })
    .exactOptional(),
  updatedAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime to filter by' })
    .exactOptional(),
  updatedAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime to filter by' })
    .exactOptional(),
  orderByField: z
    .enum(['createdAt', 'updatedAt'])
    .meta({ description: 'The field to order by' })
    .exactOptional(),
  orderByMethod: z
    .enum(['ASC', 'DESC'])
    .meta({ description: 'The order by method' })
    .exactOptional(),
})

export type JobListRequestBody = z.infer<typeof JobListRequestBodySchema>

export const JobListForWorkspacesRequestBodySchema = z.object({
  configTypes: z.array(JobConfigTypeSchema),
  configId: z.string().exactOptional(),
  workspaceIds: z.array(WorkspaceIdSchema).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  statuses: z
    .array(JobStatusSchema)
    .meta({ description: 'The Job statuses you want to filter by' })
    .exactOptional(),
  createdAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime to filter by' })
    .exactOptional(),
  createdAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime to filter by' })
    .exactOptional(),
  updatedAtStart: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The start datetime to filter by' })
    .exactOptional(),
  updatedAtEnd: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The end datetime to filter by' })
    .exactOptional(),
  orderByField: z
    .enum(['createdAt', 'updatedAt'])
    .meta({ description: 'The field to order by' })
    .exactOptional(),
  orderByMethod: z
    .enum(['ASC', 'DESC'])
    .meta({ description: 'The order by method' })
    .exactOptional(),
})

export type JobListForWorkspacesRequestBody = z.infer<typeof JobListForWorkspacesRequestBodySchema>

export const JobIdRequestBodySchema = z.object({ id: JobIdSchema })

export type JobIdRequestBody = z.infer<typeof JobIdRequestBodySchema>

export const JobReadResponseSchema = z.object({ job: JobReadSchema.exactOptional() })

export type JobReadResponse = z.infer<typeof JobReadResponseSchema>

export const SyncInputSchema = z.object({ jobId: JobIdSchema, attemptNumber: AttemptNumberSchema })

export type SyncInput = z.infer<typeof SyncInputSchema>

export const SyncJobInputReadSchema = z
  .any()
  .meta({
    description:
      'This return a json blob aimed to be used as a JobInput. It is serialized by the JobInput java class and should be deserialized into it.',
  })

export type SyncJobInputRead = z.infer<typeof SyncJobInputReadSchema>

export const JobDebugReadSchema = z.object({
  id: JobIdSchema,
  configType: JobConfigTypeSchema,
  configId: z.string(),
  status: JobStatusSchema,
  airbyteVersion: z.string(),
  sourceDefinition: SourceDefinitionReadSchema,
  destinationDefinition: DestinationDefinitionReadSchema,
})

export type JobDebugRead = z.infer<typeof JobDebugReadSchema>

export const WorkflowStateReadSchema = z.object({ running: z.boolean() })

export type WorkflowStateRead = z.infer<typeof WorkflowStateReadSchema>

export const AttemptStatusSchema = z.enum(['running', 'failed', 'succeeded'])

export type AttemptStatus = z.infer<typeof AttemptStatusSchema>

export const AttemptStatsSchema = z.object({
  recordsEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  stateMessagesEmitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsCommitted: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsRejected: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  estimatedRecords: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  estimatedBytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  additionalStats: z.record(z.string(), z.number()).exactOptional(),
})

export type AttemptStats = z.infer<typeof AttemptStatsSchema>

export const AttemptStreamStatsSchema = z.object({
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  stats: AttemptStatsSchema,
})

export type AttemptStreamStats = z.infer<typeof AttemptStreamStatsSchema>

export const AttemptFailureSummarySchema = z.object({
  failures: z.array(FailureReasonSchema),
  partialSuccess: z
    .boolean()
    .meta({
      description:
        'True if the number of committed records for this attempt was greater than 0. False if 0 records were committed. If not set, the number of committed records is unknown.',
    })
    .exactOptional(),
})

export type AttemptFailureSummary = z.infer<typeof AttemptFailureSummarySchema>

export const AttemptReadSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: AttemptStatusSchema,
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  endedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  bytesSynced: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recordsSynced: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  totalStats: AttemptStatsSchema.exactOptional(),
  streamStats: z.array(AttemptStreamStatsSchema).exactOptional(),
  failureSummary: AttemptFailureSummarySchema.exactOptional(),
})

export type AttemptRead = z.infer<typeof AttemptReadSchema>

export const JobWithAttemptsReadSchema = z.object({
  job: JobReadSchema.exactOptional(),
  attempts: z.array(AttemptReadSchema).exactOptional(),
})

export type JobWithAttemptsRead = z.infer<typeof JobWithAttemptsReadSchema>

export const JobCreatedAtSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({ description: 'epoch time of the latest sync job. null if no sync job has taken place.' })

export type JobCreatedAt = z.infer<typeof JobCreatedAtSchema>

export const JobReadListSchema = z.object({
  jobs: z.array(JobWithAttemptsReadSchema),
  totalJobCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'the total count of jobs for the specified connection' }),
})

export type JobReadList = z.infer<typeof JobReadListSchema>

export const AttemptInfoReadSchema = z.object({
  attempt: AttemptReadSchema,
  logType: LogFormatTypeSchema.exactOptional(),
  logs: z.xor([LogEventsSchema, LogReadSchema]).exactOptional(),
})

export type AttemptInfoRead = z.infer<typeof AttemptInfoReadSchema>

export const JobInfoReadSchema = z.object({
  job: JobReadSchema,
  attempts: z.array(AttemptInfoReadSchema),
})

export type JobInfoRead = z.infer<typeof JobInfoReadSchema>

export const JobInfoLightReadSchema = z.object({ job: JobReadSchema })

export type JobInfoLightRead = z.infer<typeof JobInfoLightReadSchema>

export const CheckDataWorkerCapacityReadSchema = z.object({
  capacityAvailable: z.boolean(),
  useOnDemandCapacity: z.boolean(),
})

export type CheckDataWorkerCapacityRead = z.infer<typeof CheckDataWorkerCapacityReadSchema>

export const JobOptionalReadSchema = z.object({ job: JobReadSchema.exactOptional() })

export type JobOptionalRead = z.infer<typeof JobOptionalReadSchema>

export const JobDebugInfoReadSchema = z.object({
  job: JobDebugReadSchema,
  attempts: z.array(AttemptInfoReadSchema),
  workflowState: WorkflowStateReadSchema.exactOptional(),
})

export type JobDebugInfoRead = z.infer<typeof JobDebugInfoReadSchema>

export const JobExplainReadSchema = z.object({ jobId: JobIdSchema, explanation: z.string() })

export type JobExplainRead = z.infer<typeof JobExplainReadSchema>

export const JobLogsSchema = z.object({
  logType: LogFormatTypeSchema,
  logEvents: LogEventsSchema.exactOptional(),
  logLines: z.array(z.string()).exactOptional(),
})

export type JobLogs = z.infer<typeof JobLogsSchema>

export const HealthCheckReadSchema = z.object({ available: z.boolean() })

export type HealthCheckRead = z.infer<typeof HealthCheckReadSchema>

export const CheckConnectionReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']).exactOptional(),
  message: z.string().exactOptional(),
  jobInfo: SynchronousJobReadSchema,
})

export type CheckConnectionRead = z.infer<typeof CheckConnectionReadSchema>

export const StreamFieldStatusChangedSchema = z
  .object({
    streamName: z.string().exactOptional(),
    streamNamespace: z.string().exactOptional(),
    status: z.enum(['enabled', 'disabled']).exactOptional(),
    fields: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Describes the fields newly enabled or disabled in a stream.' })

export type StreamFieldStatusChanged = z.infer<typeof StreamFieldStatusChangedSchema>

export const StreamPrimaryKeyDiffSchema = z
  .object({
    streamName: z.string().exactOptional(),
    streamNamespace: z.string().exactOptional(),
    prev: z.array(FieldNameSchema).exactOptional(),
    current: z.array(FieldNameSchema).exactOptional(),
  })
  .meta({ description: 'Primary key changed' })

export type StreamPrimaryKeyDiff = z.infer<typeof StreamPrimaryKeyDiffSchema>

export const StreamCursorFieldDiffSchema = z
  .object({
    streamName: z.string().exactOptional(),
    streamNamespace: z.string().exactOptional(),
    prev: z.array(z.string()).exactOptional(),
    current: z.array(z.string()).exactOptional(),
  })
  .meta({ description: 'Cursor field changed' })

export type StreamCursorFieldDiff = z.infer<typeof StreamCursorFieldDiffSchema>

export const StreamSyncModeDiffSchema = z
  .object({
    streamName: z.string().exactOptional(),
    streamNamespace: z.string().exactOptional(),
    prevSourceSyncMode: SyncModeSchema.exactOptional(),
    prevDestinationSyncMode: DestinationSyncModeSchema.exactOptional(),
    currentSourceSyncMode: SyncModeSchema.exactOptional(),
    currentDestinationSyncMode: DestinationSyncModeSchema.exactOptional(),
  })
  .meta({ description: 'Sync mode changed' })

export type StreamSyncModeDiff = z.infer<typeof StreamSyncModeDiffSchema>

export const CatalogConfigDiffSchema = z
  .object({
    streamsEnabled: z
      .array(StreamFieldStatusChangedSchema)
      .meta({ description: 'list of new streams enabled. Order does not matter.' })
      .exactOptional(),
    streamsDisabled: z
      .array(StreamFieldStatusChangedSchema)
      .meta({ description: 'list of streams disabled. Order does not matter.' })
      .exactOptional(),
    fieldsEnabled: z
      .array(StreamFieldStatusChangedSchema)
      .meta({ description: 'list of new fields enabled. Order does not matter.' })
      .exactOptional(),
    fieldsDisabled: z
      .array(StreamFieldStatusChangedSchema)
      .meta({ description: 'list of fields disabled. Order does not matter.' })
      .exactOptional(),
    primaryKeysChanged: z
      .array(StreamPrimaryKeyDiffSchema)
      .meta({ description: 'list of changes for primary keys. Order does not matter.' })
      .exactOptional(),
    cursorFieldsChanged: z
      .array(StreamCursorFieldDiffSchema)
      .meta({ description: 'list of changes for cursor fields. Order does not matter.' })
      .exactOptional(),
    syncModesChanged: z
      .array(StreamSyncModeDiffSchema)
      .meta({ description: 'list of changes for sync mode. Order does not matter.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes the difference between two configured catalogs.' })

export type CatalogConfigDiff = z.infer<typeof CatalogConfigDiffSchema>

export const AirbyteCatalogDiffSchema = z
  .object({
    catalogDiff: CatalogDiffSchema.exactOptional(),
    catalogConfigDiff: CatalogConfigDiffSchema.exactOptional(),
  })
  .meta({
    description:
      'Describes the difference between two Airbyte catalogs. Include both source schema diff and schema config diff.',
  })

export type AirbyteCatalogDiff = z.infer<typeof AirbyteCatalogDiffSchema>

export const FieldDataTypeDiffSchema = z
  .object({
    streamName: z.string().exactOptional(),
    streamNamespace: z.string().exactOptional(),
    fieldName: z.string().exactOptional(),
    prev: z.string().exactOptional(),
    current: z.string().exactOptional(),
  })
  .meta({ description: 'Field data type changed' })

export type FieldDataTypeDiff = z.infer<typeof FieldDataTypeDiffSchema>

export const ActorDefinitionRequestBodySchema = z.strictObject({
  actorDefinitionId: ActorDefinitionIdSchema,
  actorType: ActorTypeSchema,
})

export type ActorDefinitionRequestBody = z.infer<typeof ActorDefinitionRequestBodySchema>

export const DbMigrationStateSchema = z.enum([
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
])

export type DbMigrationState = z.infer<typeof DbMigrationStateSchema>

export const DbMigrationReadSchema = z.object({
  migrationType: z.string(),
  migrationVersion: z.string(),
  migrationDescription: z.string(),
  migrationState: DbMigrationStateSchema.exactOptional(),
  migratedBy: z.string().exactOptional(),
  migratedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  migrationScript: z.string().exactOptional(),
})

export type DbMigrationRead = z.infer<typeof DbMigrationReadSchema>

export const DbMigrationReadListSchema = z.object({
  migrations: z.array(DbMigrationReadSchema).exactOptional(),
})

export type DbMigrationReadList = z.infer<typeof DbMigrationReadListSchema>

export const DbMigrationExecutionReadSchema = z.object({
  initialVersion: z.string().exactOptional(),
  targetVersion: z.string().exactOptional(),
  executedMigrations: z.array(DbMigrationReadSchema).exactOptional(),
})

export type DbMigrationExecutionRead = z.infer<typeof DbMigrationExecutionReadSchema>

export const OAuthInputConfigurationSchema = OAuthConfigurationSchema

export type OAuthInputConfiguration = z.infer<typeof OAuthInputConfigurationSchema>

export const EmbeddedSourceOauthConsentRequestSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  sourceId: SourceIdSchema.exactOptional(),
})

export type EmbeddedSourceOauthConsentRequest = z.infer<
  typeof EmbeddedSourceOauthConsentRequestSchema
>

export const SourceOauthConsentRequestSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: OAuthInputConfigurationSchema.exactOptional(),
  sourceId: SourceIdSchema.exactOptional(),
  requestedScopes: z
    .array(z.string())
    .meta({
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    })
    .exactOptional(),
  requestedOptionalScopes: z
    .array(z.string())
    .meta({
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    })
    .exactOptional(),
})

export type SourceOauthConsentRequest = z.infer<typeof SourceOauthConsentRequestSchema>

export const BuilderProjectOauthConsentRequestSchema = z.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: OAuthInputConfigurationSchema.exactOptional(),
})

export type BuilderProjectOauthConsentRequest = z.infer<
  typeof BuilderProjectOauthConsentRequestSchema
>

export const DestinationOauthConsentRequestSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({ description: 'The url to redirect to after getting the user consent' }),
  oAuthInputConfiguration: OAuthInputConfigurationSchema.exactOptional(),
  destinationId: DestinationIdSchema.exactOptional(),
})

export type DestinationOauthConsentRequest = z.infer<typeof DestinationOauthConsentRequestSchema>

export const OAuthConsentReadSchema = z.object({ consentUrl: z.string() })

export type OAuthConsentRead = z.infer<typeof OAuthConsentReadSchema>

export const CompleteConnectorBuilderProjectOauthRequestSchema = z.object({
  builderProjectId: ConnectorBuilderProjectIdSchema,
  workspaceId: WorkspaceIdSchema,
  queryParams: z
    .any()
    .meta({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    })
    .exactOptional(),
  redirectUrl: z
    .string()
    .meta({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    })
    .exactOptional(),
})

export type CompleteConnectorBuilderProjectOauthRequest = z.infer<
  typeof CompleteConnectorBuilderProjectOauthRequestSchema
>

export const CompleteSourceOauthRequestSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    })
    .exactOptional(),
  queryParams: z
    .any()
    .meta({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    })
    .exactOptional(),
  oAuthInputConfiguration: OAuthInputConfigurationSchema.exactOptional(),
  returnSecretCoordinate: z
    .boolean()
    .default(false)
    .meta({
      description:
        'If set to true, returns a secret coordinate which references the stored tokens. By default, returns raw tokens.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema.exactOptional(),
  requestedScopes: z
    .array(z.string())
    .meta({
      description:
        "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
    })
    .exactOptional(),
  requestedOptionalScopes: z
    .array(z.string())
    .meta({
      description:
        "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
    })
    .exactOptional(),
})

export type CompleteSourceOauthRequest = z.infer<typeof CompleteSourceOauthRequestSchema>

export const RevokeSourceOauthTokensRequestSchema = z.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: SourceIdSchema,
  sourceDefinitionId: SourceDefinitionIdSchema,
})

export type RevokeSourceOauthTokensRequest = z.infer<typeof RevokeSourceOauthTokensRequestSchema>

export const SourceOAuthScopesRequestSchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type SourceOAuthScopesRequest = z.infer<typeof SourceOAuthScopesRequestSchema>

export const OAuthScopeItemSchema = z.object({ scope: z.string() })

export type OAuthScopeItem = z.infer<typeof OAuthScopeItemSchema>

export const SourceOAuthScopesReadSchema = z.object({
  scopes: z.array(OAuthScopeItemSchema),
  optionalScopes: z.array(OAuthScopeItemSchema),
  scopeJoinStrategy: z.enum(['space', 'comma', 'plus']).default('space'),
})

export type SourceOAuthScopesRead = z.infer<typeof SourceOAuthScopesReadSchema>

export const CompleteDestinationOAuthRequestSchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  workspaceId: WorkspaceIdSchema,
  redirectUrl: z
    .string()
    .meta({
      description:
        'When completing OAuth flow to gain an access token, some API sometimes requires to verify that the app re-send the redirectUrl that was used when consent was given.',
    })
    .exactOptional(),
  queryParams: z
    .any()
    .meta({
      description:
        'The query parameters present in the redirect URL after a user granted consent e.g auth code',
    })
    .exactOptional(),
  oAuthInputConfiguration: OAuthInputConfigurationSchema.exactOptional(),
  destinationId: DestinationIdSchema.exactOptional(),
})

export type CompleteDestinationOAuthRequest = z.infer<typeof CompleteDestinationOAuthRequestSchema>

export const CompleteOAuthResponseSchema = z.object({
  request_succeeded: z.boolean(),
  request_error: z.string().exactOptional(),
  auth_payload: z.any(),
})

export type CompleteOAuthResponse = z.infer<typeof CompleteOAuthResponseSchema>

export const SetInstancewideSourceOauthParamsRequestBodySchema = z.object({
  sourceDefinitionId: SourceDefinitionIdSchema,
  params: z.any(),
})

export type SetInstancewideSourceOauthParamsRequestBody = z.infer<
  typeof SetInstancewideSourceOauthParamsRequestBodySchema
>

export const SetInstancewideDestinationOauthParamsRequestBodySchema = z.object({
  destinationDefinitionId: DestinationDefinitionIdSchema,
  params: z.any(),
})

export type SetInstancewideDestinationOauthParamsRequestBody = z.infer<
  typeof SetInstancewideDestinationOauthParamsRequestBodySchema
>

export const WorkspaceOverrideOauthParamsRequestBodySchema = z.object({
  definitionId: z.uuid(),
  params: z.any(),
  workspaceId: WorkspaceIdSchema,
  actorType: ActorTypeSchema,
})

export type WorkspaceOverrideOauthParamsRequestBody = z.infer<
  typeof WorkspaceOverrideOauthParamsRequestBodySchema
>

export const WebBackendCheckUpdatesReadSchema = z
  .object({ destinationDefinitions: z.int(), sourceDefinitions: z.int() })
  .meta({ description: 'Summary of source and destination definitions that could be updated' })

export type WebBackendCheckUpdatesRead = z.infer<typeof WebBackendCheckUpdatesReadSchema>

export const WebBackendValidateMappersRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  streamDescriptor: StreamDescriptorSchema,
  mappers: z
    .array(ConfiguredStreamMapperSchema)
    .meta({
      description:
        'Mappers that should be applied to the stream before writing to the destination.',
    }),
})

export type WebBackendValidateMappersRequestBody = z.infer<
  typeof WebBackendValidateMappersRequestBodySchema
>

export const FieldSpecSchema = z.object({
  name: z.string(),
  isSelectedPrimaryKey: z.boolean(),
  isSelectedCursor: z.boolean(),
  type: z.enum([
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
  ]),
})

export type FieldSpec = z.infer<typeof FieldSpecSchema>

export const MapperValidationErrorTypeSchema = z.enum([
  'MISSING_MAPPER',
  'INVALID_MAPPER_CONFIG',
  'FIELD_NOT_FOUND',
  'FIELD_ALREADY_EXISTS',
])

export type MapperValidationErrorType = z.infer<typeof MapperValidationErrorTypeSchema>

export const MapperValidationErrorSchema = z.object({
  type: MapperValidationErrorTypeSchema,
  message: z.string(),
})

export type MapperValidationError = z.infer<typeof MapperValidationErrorSchema>

export const MapperValidationResultSchema = z.object({
  id: z.uuid().exactOptional(),
  outputFields: z.array(FieldSpecSchema),
  inputFields: z.array(FieldSpecSchema),
  validationError: MapperValidationErrorSchema.exactOptional(),
})

export type MapperValidationResult = z.infer<typeof MapperValidationResultSchema>

export const WebBackendValidateMappersResponseSchema = z.object({
  initialFields: z.array(FieldSpecSchema),
  outputFields: z.array(FieldSpecSchema),
  mappers: z.array(MapperValidationResultSchema),
})

export type WebBackendValidateMappersResponse = z.infer<
  typeof WebBackendValidateMappersResponseSchema
>

export const WebBackendConnectionListSortKeySchema = z
  .enum([
    'connectionName_asc',
    'connectionName_desc',
    'sourceName_asc',
    'sourceName_desc',
    'destinationName_asc',
    'destinationName_desc',
    'lastSync_asc',
    'lastSync_desc',
  ])
  .meta({ description: 'Available sort keys for connection list pagination' })

export type WebBackendConnectionListSortKey = z.infer<typeof WebBackendConnectionListSortKeySchema>

export const WebBackendConnectionListFiltersSchema = z.object({
  sourceDefinitionIds: z
    .array(SourceDefinitionIdSchema)
    .meta({ description: 'Filter connections by source connector definition types' })
    .exactOptional(),
  destinationDefinitionIds: z
    .array(DestinationDefinitionIdSchema)
    .meta({ description: 'Filter connections by destination connector definition types' })
    .exactOptional(),
  statuses: z
    .array(z.enum(['healthy', 'failed', 'running', 'paused']))
    .meta({ description: 'Filter connections by their current sync status' })
    .exactOptional(),
  states: z
    .array(ActorStatusSchema)
    .meta({ description: 'Filter connections by their active/inactive state' })
    .exactOptional(),
  tagIds: z.array(TagIdSchema).meta({ description: 'Filter connections by tags' }).exactOptional(),
  searchTerm: z
    .string()
    .meta({
      description: 'Search term to filter connections by name, source name, destination name, etc.',
    })
    .exactOptional(),
  onDemandEnabled: z
    .boolean()
    .meta({ description: 'Filter connections by whether on-demand capacity fallback is enabled' })
    .exactOptional(),
})

export type WebBackendConnectionListFilters = z.infer<typeof WebBackendConnectionListFiltersSchema>

export const WebBackendConnectionListRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  sourceId: z.array(SourceIdSchema).exactOptional(),
  destinationId: z.array(DestinationIdSchema).exactOptional(),
  cursor: ConnectionIdSchema.exactOptional(),
  sortKey: WebBackendConnectionListSortKeySchema.meta({
    description: 'Sort key that determines the order of results',
  }).exactOptional(),
  filters: WebBackendConnectionListFiltersSchema.meta({
    description: 'Filters for list of of results',
  }).exactOptional(),
  pageSize: z
    .int()
    .meta({ description: 'Number of connections to return in the list' })
    .exactOptional(),
})

export type WebBackendConnectionListRequestBody = z.infer<
  typeof WebBackendConnectionListRequestBodySchema
>

export const WebBackendConnectionListItemSchema = z
  .object({
    connectionId: ConnectionIdSchema,
    name: z.string(),
    scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
    scheduleData: ConnectionScheduleDataSchema.exactOptional(),
    status: ConnectionStatusSchema,
    source: SourceSnippetReadSchema,
    destination: DestinationSnippetReadSchema,
    latestSyncJobCreatedAt: JobCreatedAtSchema.exactOptional(),
    latestSyncJobStatus: JobStatusSchema.exactOptional(),
    isSyncing: z.boolean(),
    schemaChange: SchemaChangeSchema,
    sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
    tags: z.array(TagSchema),
    onDemandEnabled: z
      .boolean()
      .meta({
        description:
          'Whether this connection will use on-demand capacity if committed capacity is exhausted',
      }),
  })
  .meta({
    description: 'Information about a connection that shows up in the connection list view.',
  })

export type WebBackendConnectionListItem = z.infer<typeof WebBackendConnectionListItemSchema>

export const WebBackendConnectionReadSchema = z.object({
  connectionId: ConnectionIdSchema,
  name: z.string(),
  namespaceDefinition: NamespaceDefinitionTypeSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'customformat'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination.',
    })
    .exactOptional(),
  sourceId: SourceIdSchema,
  destinationId: DestinationIdSchema,
  syncCatalog: AirbyteCatalogSchema,
  schedule: ConnectionScheduleSchema.exactOptional(),
  scheduleType: ConnectionScheduleTypeSchema.exactOptional(),
  scheduleData: ConnectionScheduleDataSchema.exactOptional(),
  status: ConnectionStatusSchema,
  statusReason: z
    .string()
    .nullable()
    .meta({ description: 'Optional reason explaining the current state of the connection' })
    .exactOptional(),
  operationIds: z.array(OperationIdSchema).exactOptional(),
  source: SourceReadSchema,
  destination: DestinationReadSchema,
  operations: z.array(OperationReadSchema).exactOptional(),
  latestSyncJobCreatedAt: JobCreatedAtSchema.exactOptional(),
  latestSyncJobStatus: JobStatusSchema.exactOptional(),
  isSyncing: z.boolean(),
  resourceRequirements: ResourceRequirementsSchema.exactOptional(),
  catalogId: z.uuid().exactOptional(),
  destinationCatalogId: z.uuid().exactOptional(),
  catalogDiff: CatalogDiffSchema.exactOptional(),
  dataplaneGroupId: z.uuid().exactOptional(),
  schemaChange: SchemaChangeSchema,
  notifySchemaChanges: z.boolean(),
  notifySchemaChangesByEmail: z.boolean(),
  nonBreakingChangesPreference: NonBreakingChangesPreferenceSchema,
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  backfillPreference: SchemaChangeBackfillPreferenceSchema.exactOptional(),
  sourceActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  destinationActorDefinitionVersion: ActorDefinitionVersionReadSchema,
  tags: z.array(TagSchema),
  onDemandEnabled: z
    .boolean()
    .meta({
      description:
        'Whether this connection will use on-demand capacity if committed capacity is exhausted',
    }),
})

export type WebBackendConnectionRead = z.infer<typeof WebBackendConnectionReadSchema>

export const WebBackendDescribeCronExpressionRequestBodySchema = z.object({
  cronExpression: z.string(),
})

export type WebBackendDescribeCronExpressionRequestBody = z.infer<
  typeof WebBackendDescribeCronExpressionRequestBodySchema
>

export const WebBackendCronExpressionDescriptionSchema = z.object({
  cronExpression: z.string(),
  description: z.string(),
  nextExecutions: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp of a scheduled execution' }),
    )
    .meta({ description: 'Array of Unix timestamps for the next execution times' }),
})

export type WebBackendCronExpressionDescription = z.infer<
  typeof WebBackendCronExpressionDescriptionSchema
>

export const WebBackendConnectionReadListSchema = z.object({
  connections: z.array(WebBackendConnectionListItemSchema),
  page_size: z.int().exactOptional(),
  num_connections: z.int().exactOptional(),
})

export type WebBackendConnectionReadList = z.infer<typeof WebBackendConnectionReadListSchema>

export const AirbyteArchiveSchema = z
  .file()
  .meta({ description: 'Tarball Archive (.tar.gz) of Airbyte Configuration and Database' })

export type AirbyteArchive = z.infer<typeof AirbyteArchiveSchema>

export const ImportReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']),
  reason: z.string().exactOptional(),
})

export type ImportRead = z.infer<typeof ImportReadSchema>

export const ResourceIdSchema = z.uuid()

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const UploadReadSchema = z.object({
  status: z.enum(['succeeded', 'failed']),
  resourceId: ResourceIdSchema.exactOptional(),
})

export type UploadRead = z.infer<typeof UploadReadSchema>

export const ImportRequestBodySchema = z.object({
  resourceId: ResourceIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type ImportRequestBody = z.infer<typeof ImportRequestBodySchema>

export const WorkflowIdSchema = z.string()

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const SaveStatsRequestBodySchema = z.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  stats: AttemptStatsSchema,
  streamStats: z.array(AttemptStreamStatsSchema).exactOptional(),
  connectionId: ConnectionIdSchema.exactOptional(),
})

export type SaveStatsRequestBody = z.infer<typeof SaveStatsRequestBodySchema>

export const StreamAttemptMetadataSchema = z.object({
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  wasBackfilled: z.boolean(),
  wasResumed: z.boolean(),
})

export type StreamAttemptMetadata = z.infer<typeof StreamAttemptMetadataSchema>

export const SaveStreamAttemptMetadataRequestBodySchema = z
  .looseObject({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    streamMetadata: z.array(StreamAttemptMetadataSchema).exactOptional(),
  })
  .refine((val) => ['stats'].every((key) => key in val))

export type SaveStreamAttemptMetadataRequestBody = z.infer<
  typeof SaveStreamAttemptMetadataRequestBodySchema
>

export const AttemptSyncConfigSchema = z.object({
  sourceConfiguration: SourceConfigurationSchema,
  destinationConfiguration: DestinationConfigurationSchema,
  state: ConnectionStateSchema.exactOptional(),
})

export type AttemptSyncConfig = z.infer<typeof AttemptSyncConfigSchema>

export const SaveAttemptSyncConfigRequestBodySchema = z.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
  syncConfig: AttemptSyncConfigSchema,
})

export type SaveAttemptSyncConfigRequestBody = z.infer<
  typeof SaveAttemptSyncConfigRequestBodySchema
>

export const GetAttemptStatsRequestBodySchema = z.object({
  jobId: JobIdSchema,
  attemptNumber: AttemptNumberSchema,
})

export type GetAttemptStatsRequestBody = z.infer<typeof GetAttemptStatsRequestBodySchema>

export const InternalOperationResultSchema = z.object({ succeeded: z.boolean() })

export type InternalOperationResult = z.infer<typeof InternalOperationResultSchema>

export const DiscoverCatalogResultSchema = z.object({ catalogId: z.uuid() })

export type DiscoverCatalogResult = z.infer<typeof DiscoverCatalogResultSchema>

export const StreamStatusIdSchema = z.uuid()

export type StreamStatusId = z.infer<typeof StreamStatusIdSchema>

export const StreamStatusRunStateSchema = z
  .enum(['PENDING', 'RUNNING', 'COMPLETE', 'INCOMPLETE', 'RATE_LIMITED'])
  .meta({
    description:
      'Values:\n  * `PENDING` - The stream operation has been selected to run\n  * `RUNNING` - The stream operation is running\n  * `COMPLETE` - The stream operation ran successfully to completion\n  * `INCOMPLETE` - The stream operation has terminated in an incomplete state.\n  See StreamStatusIncompleteRunCause for more details.\n  * `RATE_LIMITED` - The stream is rate limited because the source has run out of API quota.\n',
  })

export type StreamStatusRunState = z.infer<typeof StreamStatusRunStateSchema>

export const StreamStatusIncompleteRunCauseSchema = z
  .enum(['FAILED', 'CANCELED'])
  .meta({
    description:
      'Values:\n  * `FAILED` - A failure has occurred\n  * `CANCELED` - The run has been canceled\n',
  })

export type StreamStatusIncompleteRunCause = z.infer<typeof StreamStatusIncompleteRunCauseSchema>

export const StreamStatusJobTypeSchema = z.enum(['SYNC', 'RESET'])

export type StreamStatusJobType = z.infer<typeof StreamStatusJobTypeSchema>

export const StreamStatusRateLimitedMetadataSchema = z.object({
  quotaReset: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type StreamStatusRateLimitedMetadata = z.infer<typeof StreamStatusRateLimitedMetadataSchema>

export const StreamStatusListRequestBodySchema = z.object({
  attemptNumber: AttemptNumberSchema.exactOptional(),
  connectionId: ConnectionIdSchema.exactOptional(),
  jobId: JobIdSchema.exactOptional(),
  jobType: StreamStatusJobTypeSchema.exactOptional(),
  pagination: PaginationSchema,
  streamName: z.string().exactOptional(),
  streamNamespace: z.string().exactOptional(),
  workspaceId: WorkspaceIdSchema,
})

export type StreamStatusListRequestBody = z.infer<typeof StreamStatusListRequestBodySchema>

export const StreamStatusCreateRequestBodySchema = z.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: StreamStatusIncompleteRunCauseSchema.exactOptional(),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  transitionedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  workspaceId: WorkspaceIdSchema,
  metadata: StreamStatusRateLimitedMetadataSchema.exactOptional(),
})

export type StreamStatusCreateRequestBody = z.infer<typeof StreamStatusCreateRequestBodySchema>

export const StreamStatusUpdateRequestBodySchema = z.intersection(
  StreamStatusCreateRequestBodySchema,
  z.object({ id: StreamStatusIdSchema }),
)

export type StreamStatusUpdateRequestBody = z.infer<typeof StreamStatusUpdateRequestBodySchema>

export const AuthConfigurationSchema = z.object({
  mode: z.enum(['none', 'simple', 'oidc']),
  clientId: z.string().default('airbyte-webapp').exactOptional(),
  defaultRealm: z.string().default('airbyte').exactOptional(),
  authorizationServerUrl: z.string().exactOptional(),
  audience: z.string().exactOptional(),
  extraScopes: z.string().exactOptional(),
})

export type AuthConfiguration = z.infer<typeof AuthConfigurationSchema>

export const InstanceConfigurationResponseSchema = z.object({
  edition: z.enum(['community', 'pro', 'trial']),
  version: z.string().meta({ description: 'release version for the corresponding edition' }),
  auth: AuthConfigurationSchema,
  airbyteUrl: z.string(),
  initialSetupComplete: z.boolean(),
  defaultUserId: z.uuid(),
  defaultOrganizationId: z.uuid(),
  defaultOrganizationEmail: z.email(),
  defaultWorkspaceId: z.uuid().exactOptional(),
  trackingStrategy: z.enum(['logging', 'segment']),
})

export type InstanceConfigurationResponse = z.infer<typeof InstanceConfigurationResponseSchema>

export const InstanceConfigurationSetupRequestBodySchema = z.object({
  email: z.string(),
  anonymousDataCollection: z.boolean(),
  initialSetupComplete: z.boolean(),
  displaySetupWizard: z.boolean(),
  userName: z
    .string()
    .meta({
      description:
        "Optional name of the user to create. Defaults to 'Default User' if not specified.",
    })
    .exactOptional(),
  organizationName: z
    .string()
    .meta({
      description:
        "Optional name of the organization to create. Defaults to 'Default Organization' if not specified.",
    })
    .exactOptional(),
})

export type InstanceConfigurationSetupRequestBody = z.infer<
  typeof InstanceConfigurationSetupRequestBodySchema
>

export const StreamStatusReadSchema = z.object({
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  id: StreamStatusIdSchema,
  jobId: JobIdSchema,
  incompleteRunCause: StreamStatusIncompleteRunCauseSchema.exactOptional(),
  jobType: StreamStatusJobTypeSchema,
  runState: StreamStatusRunStateSchema,
  streamName: z.string(),
  streamNamespace: z.string().exactOptional(),
  transitionedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  workspaceId: WorkspaceIdSchema,
  metadata: StreamStatusRateLimitedMetadataSchema.exactOptional(),
})

export type StreamStatusRead = z.infer<typeof StreamStatusReadSchema>

export const WebappConfigResponseSchema = z.object({
  version: z.string(),
  edition: z.string(),
  datadogApplicationId: z.string().exactOptional(),
  datadogClientToken: z.string().exactOptional(),
  datadogSite: z.string().exactOptional(),
  datadogService: z.string().exactOptional(),
  datadogEnv: z.string().exactOptional(),
  hockeystackApiKey: z.string().exactOptional(),
  keycloakBaseUrl: z.string().exactOptional(),
  launchdarklyKey: z.string().exactOptional(),
  osanoKey: z.string().exactOptional(),
  segmentToken: z.string().exactOptional(),
  sonarApiUrl: z.string().exactOptional(),
  coralAgentsApiUrl: z.string().exactOptional(),
  zendeskKey: z.string().exactOptional(),
  fullstoryGuidesOrgId: z.string().exactOptional(),
})

export type WebappConfigResponse = z.infer<typeof WebappConfigResponseSchema>

export const StreamStatusReadListSchema = z.object({
  streamStatuses: z.array(StreamStatusReadSchema).exactOptional(),
})

export type StreamStatusReadList = z.infer<typeof StreamStatusReadListSchema>

export const NotificationWebhookConfigValidationRequestBodySchema = z
  .looseObject({
    slackConfiguration: SlackNotificationConfigurationSchema,
    notificationTrigger: NotificationTriggerSchema.exactOptional(),
  })
  .refine((val) => ['NotificationTrigger'].every((key) => key in val))

export type NotificationWebhookConfigValidationRequestBody = z.infer<
  typeof NotificationWebhookConfigValidationRequestBodySchema
>

export const RetryStateReadSchema = z.object({
  id: z.uuid(),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: z.int(),
  totalCompleteFailures: z.int(),
  successivePartialFailures: z.int(),
  totalPartialFailures: z.int(),
})

export type RetryStateRead = z.infer<typeof RetryStateReadSchema>

export const JobRetryStateRequestBodySchema = z.object({
  id: z.uuid().exactOptional(),
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
  successiveCompleteFailures: z.int(),
  totalCompleteFailures: z.int(),
  successivePartialFailures: z.int(),
  totalPartialFailures: z.int(),
})

export type JobRetryStateRequestBody = z.infer<typeof JobRetryStateRequestBodySchema>

export const ListWorkspacesInOrganizationRequestBodySchema = z.object({
  organizationId: z.uuid(),
  pagination: PaginationSchema.exactOptional(),
  nameContains: z.string().exactOptional(),
})

export type ListWorkspacesInOrganizationRequestBody = z.infer<
  typeof ListWorkspacesInOrganizationRequestBodySchema
>

export const ListWorkspacesByUserRequestBodySchema = z.object({
  userId: z.uuid(),
  pagination: PaginationSchema.exactOptional(),
  nameContains: z.string().exactOptional(),
})

export type ListWorkspacesByUserRequestBody = z.infer<typeof ListWorkspacesByUserRequestBodySchema>

export const WorkspaceUserReadSchema = z.object({
  name: z.string().meta({ description: 'Caption name for the user' }).exactOptional(),
  userId: UserIdSchema,
  isDefaultWorkspace: z.boolean().exactOptional(),
  email: z.email(),
  permissionId: z.uuid(),
  permissionType: PermissionTypeSchema,
  workspaceId: WorkspaceIdSchema,
})

export type WorkspaceUserRead = z.infer<typeof WorkspaceUserReadSchema>

export const WorkspaceUserReadListSchema = z.object({ users: z.array(WorkspaceUserReadSchema) })

export type WorkspaceUserReadList = z.infer<typeof WorkspaceUserReadListSchema>

export const UserWithPermissionInfoReadSchema = z.object({
  name: z.string().meta({ description: 'Caption name for the user' }).exactOptional(),
  userId: UserIdSchema.exactOptional(),
  email: z.email().exactOptional(),
  permissionId: z.uuid().exactOptional(),
})

export type UserWithPermissionInfoRead = z.infer<typeof UserWithPermissionInfoReadSchema>

export const UserWithPermissionInfoReadListSchema = z.object({
  users: z.array(UserWithPermissionInfoReadSchema),
})

export type UserWithPermissionInfoReadList = z.infer<typeof UserWithPermissionInfoReadListSchema>

export const WorkspaceUserAccessInfoReadSchema = z
  .object({
    userId: UserIdSchema,
    userEmail: z.email(),
    userName: z.string(),
    workspaceId: WorkspaceIdSchema,
    workspacePermission: PermissionReadSchema.exactOptional(),
    organizationPermission: PermissionReadSchema.exactOptional(),
  })
  .meta({
    description:
      "Information summarizing a user's access to a workspace. Includes the workspace-level and/or organization-level permission\nobject that grants the user access to the workspace in question, as well as basic user information to facilitate access\nmanagement of users in the workspace.\n",
  })

export type WorkspaceUserAccessInfoRead = z.infer<typeof WorkspaceUserAccessInfoReadSchema>

export const WorkspaceUserAccessInfoReadListSchema = z.object({
  usersWithAccess: z.array(WorkspaceUserAccessInfoReadSchema),
})

export type WorkspaceUserAccessInfoReadList = z.infer<typeof WorkspaceUserAccessInfoReadListSchema>

export const InvalidInputPropertySchema = z.object({
  propertyPath: z.string(),
  invalidValue: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type InvalidInputProperty = z.infer<typeof InvalidInputPropertySchema>

export const DeploymentMetadataReadSchema = z.object({
  id: z.uuid(),
  mode: z.string(),
  version: z.string(),
})

export type DeploymentMetadataRead = z.infer<typeof DeploymentMetadataReadSchema>

export const TagListRequestBodySchema = z.object({ workspaceId: WorkspaceIdSchema })

export type TagListRequestBody = z.infer<typeof TagListRequestBodySchema>

export const TagUpdateRequestBodySchema = z.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  color: z.string(),
})

export type TagUpdateRequestBody = z.infer<typeof TagUpdateRequestBodySchema>

export const TagDeleteRequestBodySchema = z.object({
  tagId: TagIdSchema,
  workspaceId: WorkspaceIdSchema,
})

export type TagDeleteRequestBody = z.infer<typeof TagDeleteRequestBodySchema>

export const TagCreateRequestBodySchema = z.object({
  workspaceId: WorkspaceIdSchema,
  name: z.string(),
  color: z.string(),
})

export type TagCreateRequestBody = z.infer<typeof TagCreateRequestBodySchema>

export const NotFoundKnownExceptionInfoSchema = z.object({
  id: z.string().exactOptional(),
  message: z.string().exactOptional(),
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  rootCauseExceptionClassName: z.string().exactOptional(),
  rootCauseExceptionStack: z.array(z.string()).exactOptional(),
  errorId: z.uuid().exactOptional(),
})

export type NotFoundKnownExceptionInfo = z.infer<typeof NotFoundKnownExceptionInfoSchema>

export const KnownExceptionInfoSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Absent when the underlying exception has no message.' })
    .exactOptional(),
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  rootCauseExceptionClassName: z.string().exactOptional(),
  rootCauseExceptionStack: z.array(z.string()).exactOptional(),
  details: z.object({}).exactOptional(),
  errorId: z.uuid().exactOptional(),
})

export type KnownExceptionInfo = z.infer<typeof KnownExceptionInfoSchema>

export const InvalidInputExceptionInfoSchema = z.object({
  message: z.string(),
  exceptionClassName: z.string().exactOptional(),
  exceptionStack: z.array(z.string()).exactOptional(),
  validationErrors: z.array(InvalidInputPropertySchema),
})

export type InvalidInputExceptionInfo = z.infer<typeof InvalidInputExceptionInfoSchema>

export const ConnectionJobRequestBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type ConnectionJobRequestBody = z.infer<typeof ConnectionJobRequestBodySchema>

export const PersistCancelJobRequestBodySchema = z.object({
  attemptFailureSummary: z
    .object({})
    .meta({ description: 'Attempt failure summary serialized as a raw object' }),
  attemptNumber: AttemptNumberSchema,
  connectionId: ConnectionIdSchema,
  jobId: JobIdSchema,
})

export type PersistCancelJobRequestBody = z.infer<typeof PersistCancelJobRequestBodySchema>

export const BooleanReadSchema = z.object({ value: z.boolean() })

export type BooleanRead = z.infer<typeof BooleanReadSchema>

export const SecretStorageTypeSchema = z.enum([
  'local_testing',
  'google_secret_manager',
  'vault',
  'aws_secrets_manager',
  'azure_key_vault',
])

export type SecretStorageType = z.infer<typeof SecretStorageTypeSchema>

export const SecretPersistenceConfigurationJsonSchema = z.object({})

export type SecretPersistenceConfigurationJson = z.infer<
  typeof SecretPersistenceConfigurationJsonSchema
>

export const SecretStorageCreateRequestBodySchema = z
  .object({
    descriptor: z.string(),
    secretStorageType: SecretStorageTypeSchema,
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: SecretPersistenceConfigurationJsonSchema.exactOptional(),
    isConfiguredFromEnvironment: z.boolean().exactOptional(),
  })
  .meta({ description: 'Object representing a secret storage create request' })

export type SecretStorageCreateRequestBody = z.infer<typeof SecretStorageCreateRequestBodySchema>

export const SecretStorageListRequestBodySchema = z
  .object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema })
  .meta({ description: 'Request body for listing secret storage' })

export type SecretStorageListRequestBody = z.infer<typeof SecretStorageListRequestBodySchema>

export const SecretPersistenceTypeSchema = z.enum(['testing', 'google', 'vault', 'aws', 'azure'])

export type SecretPersistenceType = z.infer<typeof SecretPersistenceTypeSchema>

export const CreateOrUpdateSecretsPersistenceConfigRequestBodySchema = z
  .object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: z.object({}),
    scope: ScopeTypeSchema,
    scopeId: z.uuid(),
  })
  .meta({
    description: 'Object representing a secret persistence configuration create/update request',
  })

export type CreateOrUpdateSecretsPersistenceConfigRequestBody = z.infer<
  typeof CreateOrUpdateSecretsPersistenceConfigRequestBodySchema
>

export const SecretPersistenceConfigSchema = z
  .object({
    secretPersistenceType: SecretPersistenceTypeSchema,
    configuration: SecretPersistenceConfigurationJsonSchema,
    scopeType: ScopeTypeSchema,
    scopeId: z.uuid(),
  })
  .meta({ description: 'Object representing a secret persistence configuration' })

export type SecretPersistenceConfig = z.infer<typeof SecretPersistenceConfigSchema>

export const SecretPersistenceConfigGetRequestBodySchema = z
  .object({ scopeType: ScopeTypeSchema, scopeId: ScopeIdSchema })
  .meta({ description: 'Request body for getting secret persistence config' })

export type SecretPersistenceConfigGetRequestBody = z.infer<
  typeof SecretPersistenceConfigGetRequestBodySchema
>

export const SecretStorageIdSchema = z.uuid()

export type SecretStorageId = z.infer<typeof SecretStorageIdSchema>

export const SecretStorageIdRequestBodySchema = z
  .object({ secretStorageId: SecretStorageIdSchema })
  .meta({ description: 'Request body containing a secret storage ID' })

export type SecretStorageIdRequestBody = z.infer<typeof SecretStorageIdRequestBodySchema>

export const MigrateSecretStorageRequestBodySchema = z
  .object({
    fromSecretStorageId: SecretStorageIdSchema,
    toSecretStorageId: SecretStorageIdSchema,
    scopeType: ScopeTypeSchema,
    scopeId: z.uuid(),
  })
  .meta({ description: 'Request body for migrating secret storage' })

export type MigrateSecretStorageRequestBody = z.infer<typeof MigrateSecretStorageRequestBodySchema>

export const SecretStorageReadSchema = z
  .object({
    id: SecretStorageIdSchema,
    descriptor: z.string().exactOptional(),
    secretStorageType: SecretStorageTypeSchema,
    isConfiguredFromEnvironment: z.boolean(),
    scopeType: ScopeTypeSchema,
    scopeId: ScopeIdSchema,
    config: SecretPersistenceConfigurationJsonSchema.exactOptional(),
  })
  .meta({ description: 'Object representing a secret storage' })

export type SecretStorageRead = z.infer<typeof SecretStorageReadSchema>

export const SecretStorageReadListSchema = z
  .object({ secretStorages: z.array(SecretStorageReadSchema) })
  .meta({ description: 'Object representing a list of secret storages' })

export type SecretStorageReadList = z.infer<typeof SecretStorageReadListSchema>

export const ApplicationCreateSchema = z.object({ name: z.string() })

export type ApplicationCreate = z.infer<typeof ApplicationCreateSchema>

export const ApplicationIdSchema = z.uuid()

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const ApplicationIdRequestBodySchema = z.object({
  applicationId: ApplicationIdSchema,
  includeTombstone: z.boolean().exactOptional(),
})

export type ApplicationIdRequestBody = z.infer<typeof ApplicationIdRequestBodySchema>

export const ApplicationReadSchema = z.object({
  id: z.string(),
  name: z.string(),
  clientId: z.string(),
  clientSecret: z.string(),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type ApplicationRead = z.infer<typeof ApplicationReadSchema>

export const ApplicationReadListSchema = z.object({ applications: z.array(ApplicationReadSchema) })

export type ApplicationReadList = z.infer<typeof ApplicationReadListSchema>

export const ApplicationTokenRequestSchema = z.object({
  client_id: z.string(),
  client_secret: z.string(),
})

export type ApplicationTokenRequest = z.infer<typeof ApplicationTokenRequestSchema>

export const ApplicationTokenRequestWithGrantSchema = z
  .looseObject({
    client_id: z.string(),
    client_secret: z.string(),
    'grant-type': z.literal('client_credentials').exactOptional(),
  })
  .refine((val) => ['grant_type'].every((key) => key in val))

export type ApplicationTokenRequestWithGrant = z.infer<
  typeof ApplicationTokenRequestWithGrantSchema
>

export const AccessTokenSchema = z.object({ access_token: z.string() })

export type AccessToken = z.infer<typeof AccessTokenSchema>

export const PublicAccessTokenResponseSchema = z.object({
  access_token: z.string(),
  token_type: z.literal('Bearer'),
  expires_in: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type PublicAccessTokenResponse = z.infer<typeof PublicAccessTokenResponseSchema>

export const UserInvitationCreateRequestBodySchema = z.object({
  invitedEmail: z.email(),
  permissionType: PermissionTypeSchema,
  scopeType: ScopeTypeSchema,
  scopeId: z.uuid(),
})

export type UserInvitationCreateRequestBody = z.infer<typeof UserInvitationCreateRequestBodySchema>

export const UserInvitationCreateResponseSchema = z.object({
  directlyAdded: z
    .boolean()
    .meta({
      description:
        'True if the request resulted in the user being directly added, without a created invitation.',
    })
    .exactOptional(),
})

export type UserInvitationCreateResponse = z.infer<typeof UserInvitationCreateResponseSchema>

export const UserInvitationStatusSchema = z.enum(['pending', 'accepted', 'cancelled', 'declined'])

export type UserInvitationStatus = z.infer<typeof UserInvitationStatusSchema>

export const UserInvitationAdminReadSchema = z.object({
  id: z.uuid(),
  inviterUserId: z.uuid(),
  invitedEmail: z.email(),
  scopeId: z.uuid(),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type UserInvitationAdminRead = z.infer<typeof UserInvitationAdminReadSchema>

export const UserInvitationListRequestBodySchema = z.object({
  scopeType: ScopeTypeSchema,
  scopeId: z.uuid(),
})

export type UserInvitationListRequestBody = z.infer<typeof UserInvitationListRequestBodySchema>

export const UserInvitationReadSchema = z.object({
  id: z.uuid(),
  inviteCode: z.string(),
  inviterUserId: z.uuid(),
  invitedEmail: z.email(),
  scopeId: z.uuid(),
  scopeType: ScopeTypeSchema,
  permissionType: PermissionTypeSchema,
  status: UserInvitationStatusSchema,
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type UserInvitationRead = z.infer<typeof UserInvitationReadSchema>

export const InviteCodeRequestBodySchema = z.object({ inviteCode: z.string() })

export type InviteCodeRequestBody = z.infer<typeof InviteCodeRequestBodySchema>

export const UserInvitationCancelRequestBodySchema = z
  .looseObject({ id: z.uuid().exactOptional(), inviteCode: z.string().exactOptional() })
  .refine((val) => Object.keys(val).length >= 1)

export type UserInvitationCancelRequestBody = z.infer<typeof UserInvitationCancelRequestBodySchema>

export const RedirectUrlResponseSchema = z
  .object({ redirectUrl: z.url().exactOptional() })
  .meta({ description: '', examples: [{ redirectUrl: 'https://example.com' }] })

export type RedirectUrlResponse = z.infer<typeof RedirectUrlResponseSchema>

export const JobStatusEnumSchema = z.enum([
  'pending',
  'queued',
  'running',
  'incomplete',
  'failed',
  'succeeded',
  'cancelled',
])

export type JobStatusEnum = z.infer<typeof JobStatusEnumSchema>

export const JobTypeEnumSchema = z
  .enum(['sync', 'reset', 'refresh', 'clear'])
  .meta({
    description:
      'Enum that describes the different types of jobs that the platform runs. When not specified, all job types are returned.',
  })

export type JobTypeEnum = z.infer<typeof JobTypeEnumSchema>

export const JobResponseSchema = z
  .object({
    jobId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    status: JobStatusEnumSchema,
    jobType: JobTypeEnumSchema,
    startTime: z.string(),
    connectionId: z.uuid(),
    lastUpdatedAt: z.string().exactOptional(),
    duration: z
      .string()
      .meta({ description: 'Duration of a sync in ISO_8601 format' })
      .exactOptional(),
    bytesSynced: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    rowsSynced: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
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
  })

export type JobResponse = z.infer<typeof JobResponseSchema>

export const JobsResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(JobResponseSchema),
  })
  .meta({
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
  })

export type JobsResponse = z.infer<typeof JobsResponseSchema>

export const ConnectionSyncModeEnumSchema = z.enum([
  'full_refresh_overwrite',
  'full_refresh_overwrite_deduped',
  'full_refresh_append',
  'full_refresh_update',
  'full_refresh_soft_delete',
  'incremental_append',
  'incremental_deduped_history',
  'incremental_update',
  'incremental_soft_delete',
])

export type ConnectionSyncModeEnum = z.infer<typeof ConnectionSyncModeEnumSchema>

export const StreamConfigurationSchema = z
  .object({
    name: z.string(),
    namespace: z.string().meta({ description: 'Namespace of the stream.' }).exactOptional(),
    syncMode: ConnectionSyncModeEnumSchema.exactOptional(),
    cursorField: z
      .array(z.string())
      .meta({
        description:
          'Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if `sync_mode` is `incremental` unless there is a default.',
      })
      .exactOptional(),
    primaryKey: z
      .array(z.array(z.string()))
      .meta({
        description:
          'Paths to the fields that will be used as primary key. This field is REQUIRED if `destination_sync_mode` is `*_dedup` unless it is already supplied by the source schema.',
      })
      .exactOptional(),
    includeFiles: z
      .boolean()
      .meta({
        description:
          'Whether to move raw files from the source to the destination during the sync.',
      })
      .exactOptional(),
    destinationObjectName: z
      .string()
      .meta({
        description:
          'The name of the destination object that this stream will be written to, used for data activation destinations.',
      })
      .exactOptional(),
    selectedFields: SelectedFieldsSchema.meta({
      description:
        'By default (if not provided in the request) all fields will be synced. Otherwise, only the fields in this list will be synced.',
    }).exactOptional(),
    mappers: z
      .array(ConfiguredStreamMapperSchema)
      .meta({
        description:
          'Mappers that should be applied to the stream before writing to the destination.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configurations for a single stream.' })

export type StreamConfiguration = z.infer<typeof StreamConfigurationSchema>

export const StreamConfigurationsSchema = z
  .object({ streams: z.array(StreamConfigurationSchema).exactOptional() })
  .meta({ description: 'A list of configured stream options for a connection.' })

export type StreamConfigurations = z.infer<typeof StreamConfigurationsSchema>

export const ScheduleTypeEnumSchema = z.enum(['manual', 'cron'])

export type ScheduleTypeEnum = z.infer<typeof ScheduleTypeEnumSchema>

export const AirbyteApiConnectionScheduleSchema = z
  .object({
    scheduleType: ScheduleTypeEnumSchema,
    cronExpression: z.string().exactOptional(),
    cronTimeZone: z
      .string()
      .meta({
        description:
          'Supported timezone ID or fixed offset for the cron schedule; defaults to UTC and cannot start with Etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'schedule for when the the connection should run, per the schedule type' })

export type AirbyteApiConnectionSchedule = z.infer<typeof AirbyteApiConnectionScheduleSchema>

export const NamespaceDefinitionEnumSchema = z
  .enum(['source', 'destination', 'custom_format'])
  .default('destination')
  .meta({ description: 'Define the location where the data will be stored in the destination' })

export type NamespaceDefinitionEnum = z.infer<typeof NamespaceDefinitionEnumSchema>

export const NonBreakingSchemaUpdatesBehaviorEnumSchema = z
  .enum(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully'])
  .default('ignore')
  .meta({
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  })

export type NonBreakingSchemaUpdatesBehaviorEnum = z.infer<
  typeof NonBreakingSchemaUpdatesBehaviorEnumSchema
>

export const ConnectionStatusEnumSchema = z.enum(['active', 'inactive', 'deprecated', 'locked'])

export type ConnectionStatusEnum = z.infer<typeof ConnectionStatusEnumSchema>

export const ConnectionCreateRequestSchema = z.object({
  name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
  sourceId: z.uuid(),
  destinationId: z.uuid(),
  configurations: StreamConfigurationsSchema.exactOptional(),
  schedule: AirbyteApiConnectionScheduleSchema.exactOptional(),
  dataResidency: z.string().meta({ deprecated: true }).exactOptional(),
  namespaceDefinition: NamespaceDefinitionEnumSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .default('')
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    })
    .exactOptional(),
  nonBreakingSchemaUpdatesBehavior: NonBreakingSchemaUpdatesBehaviorEnumSchema.exactOptional(),
  notifySchemaChanges: z
    .boolean()
    .meta({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`. If omitted, it is true when the workspace's `connectionUpdate` settings have email or webhook enabled. Otherwise it is false.",
    })
    .exactOptional(),
  status: ConnectionStatusEnumSchema.exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
})

export type ConnectionCreateRequest = z.infer<typeof ConnectionCreateRequestSchema>

export const NamespaceDefinitionEnumNoDefaultSchema = z
  .enum(['source', 'destination', 'custom_format'])
  .meta({ description: 'Define the location where the data will be stored in the destination' })

export type NamespaceDefinitionEnumNoDefault = z.infer<
  typeof NamespaceDefinitionEnumNoDefaultSchema
>

export const NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema = z
  .enum(['ignore', 'disable_connection', 'propagate_columns', 'propagate_fully'])
  .meta({
    description:
      'Set how Airbyte handles syncs when it detects a non-breaking schema change in the source',
  })

export type NonBreakingSchemaUpdatesBehaviorEnumNoDefault = z.infer<
  typeof NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema
>

export const ConnectionPatchRequestSchema = z.object({
  name: z.string().meta({ description: 'Optional name of the connection' }).exactOptional(),
  configurations: StreamConfigurationsSchema.exactOptional(),
  schedule: AirbyteApiConnectionScheduleSchema.exactOptional(),
  dataResidency: z.string().meta({ deprecated: true }).exactOptional(),
  namespaceDefinition: NamespaceDefinitionEnumNoDefaultSchema.exactOptional(),
  namespaceFormat: z
    .string()
    .meta({
      description:
        "Used when namespaceDefinition is 'custom_format'. If blank then behaves like namespaceDefinition = 'destination'. If \"${SOURCE_NAMESPACE}\" then behaves like namespaceDefinition = 'source'.",
      examples: ['${SOURCE_NAMESPACE}'],
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix that will be prepended to the name of each stream when it is written to the destination (ex. “airbyte_” causes “projects” => “airbyte_projects”).',
    })
    .exactOptional(),
  nonBreakingSchemaUpdatesBehavior:
    NonBreakingSchemaUpdatesBehaviorEnumNoDefaultSchema.exactOptional(),
  notifySchemaChanges: z
    .boolean()
    .meta({
      description:
        "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
    })
    .exactOptional(),
  status: ConnectionStatusEnumSchema.exactOptional(),
  tags: z.array(TagSchema).exactOptional(),
})

export type ConnectionPatchRequest = z.infer<typeof ConnectionPatchRequestSchema>

export const JobCreateRequestSchema = z
  .object({ connectionId: z.uuid(), jobType: JobTypeEnumSchema })
  .meta({
    description: 'Creates a new Job from the configuration provided in the request body.',
    examples: [{ connectionId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826', jobType: 'sync' }],
  })

export type JobCreateRequest = z.infer<typeof JobCreateRequestSchema>

export const FusionSearchStreamSelectorSchema = z.strictObject({
  source_id: z
    .uuid()
    .nullable()
    .meta({
      description: 'Required for destination search; must match the route for source search.',
    })
    .exactOptional(),
  namespace: z
    .string()
    .nullable()
    .meta({
      description:
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
    })
    .exactOptional(),
  stream_name: z.string().min(1).max(1024),
  fields: z
    .array(z.string().min(1).max(1024))
    .nullable()
    .meta({
      description:
        'Projects entity_data only. Null returns all fields; empty returns an empty object. Context may include other indexed fields.',
    })
    .exactOptional(),
})

export type FusionSearchStreamSelector = z.infer<typeof FusionSearchStreamSelectorSchema>

export const FusionSearchRequestSchema = z.strictObject({
  type: z.enum(['keyword', 'semantic', 'hybrid']),
  prompt: z.string().regex(/\S/).min(1).max(2048),
  limit: z.int().min(1).max(100).default(10).exactOptional(),
  max_context_chars: z.int().min(0).max(32768).nullable().exactOptional(),
  min_similarity: z.number().min(-1).max(1).nullable().default(0.25).exactOptional(),
  max_similarity_diff: z.number().min(0).max(2).nullable().default(0.15).exactOptional(),
  lookback_s: z.int().min(0).max(316224000).nullable().exactOptional(),
  streams: z
    .array(FusionSearchStreamSelectorSchema)
    .max(64)
    .nullable()
    .meta({ description: 'Null or omission searches all eligible streams; empty searches none.' })
    .exactOptional(),
  destination_id: z.uuid().nullable().exactOptional(),
})

export type FusionSearchRequest = z.infer<typeof FusionSearchRequestSchema>

export const FusionSearchHitSchema = z.object({
  source_id: z.uuid(),
  stream_name: z.string(),
  entity_id: z.string(),
  entity_data: z.any(),
  score: z.number(),
  context: z.string().nullable(),
})

export type FusionSearchHit = z.infer<typeof FusionSearchHitSchema>

export const FusionSearchSegmentVersionSchema = z.object({
  segment_id: z.uuid(),
  serving_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .meta({ description: 'Published version of this active segment, or null before publication.' }),
})

export type FusionSearchSegmentVersion = z.infer<typeof FusionSearchSegmentVersionSchema>

export const FusionSearchIndexMetadataSchema = z.object({
  index_id: z.uuid().exactOptional(),
  segment_versions: z.array(FusionSearchSegmentVersionSchema).exactOptional(),
  source_id: z.uuid(),
  destination_id: z.uuid(),
  namespace: z
    .string()
    .nullable()
    .meta({
      description:
        'Stream namespace, preserved as supplied without normalizing null or empty values.',
    })
    .exactOptional(),
  stream_name: z.string(),
  index_name: z.string(),
  error: z.string().nullable(),
  search_time_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type FusionSearchIndexMetadata = z.infer<typeof FusionSearchIndexMetadataSchema>

export const FusionSearchResponseSchema = z.object({
  hits: z.array(FusionSearchHitSchema),
  metadata: z.array(FusionSearchIndexMetadataSchema),
  response_time_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type FusionSearchResponse = z.infer<typeof FusionSearchResponseSchema>

export const FusionSearchStatusBackfillSchema = z.object({
  backfill_start_time: z.iso.datetime({ offset: true }).nullable(),
  expected_total_records: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  collected_records: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  indexed_records: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  started_at: z.iso.datetime({ offset: true }).nullable(),
  completed_at: z.iso.datetime({ offset: true }).nullable(),
  failed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  cancelled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  status: z.enum(['starting', 'running', 'finalizing', 'complete', 'failed', 'cancelled']),
  error_code: z
    .string()
    .nullable()
    .meta({
      description:
        'Why a failed run failed: a destination cause such as `nothing_to_backfill`, otherwise `system_error`; null unless failed.',
    })
    .exactOptional(),
  error: z
    .string()
    .nullable()
    .meta({
      description:
        "The failure's code with a fixed explanation. Warehouse error text is never included; null unless failed.",
    })
    .exactOptional(),
})

export type FusionSearchStatusBackfill = z.infer<typeof FusionSearchStatusBackfillSchema>

export const FusionSearchStatusGapsSchema = z.object({
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Minibatches of synced input whose records have not reached the searchable index version.',
    }),
  stuck: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Gaps the backend no longer retries on its own; they need an operator replay or a backfill.',
    }),
  oldest_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: "When the oldest gap's input first arrived for indexing; null without gaps.",
    }),
})

export type FusionSearchStatusGaps = z.infer<typeof FusionSearchStatusGapsSchema>

export const FusionSearchStatusPublicationHoldSchema = z.object({
  since: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'When search started serving an older version while a newer one waits for optimization.',
    }),
  reason: z
    .string()
    .nullable()
    .meta({
      description: 'Why the newer version waits, e.g. `fts_unindexed` or `vector_unindexed`.',
    }),
})

export type FusionSearchStatusPublicationHold = z.infer<
  typeof FusionSearchStatusPublicationHoldSchema
>

export const FusionSearchStatusIndexSchema = z.object({
  index_id: z.uuid().exactOptional(),
  segment_versions: z.array(FusionSearchSegmentVersionSchema).exactOptional(),
  type: z.enum(['keyword', 'semantic']),
  name: z.string().nullable(),
  indexed_records: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  physical_rows: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  optimized_physical_rows: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updated_at: z.iso.datetime({ offset: true }).nullable(),
  status: z.enum(['backfilling', 'updating', 'optimizing', 'truncating', 'idle']),
  storage_size_mb: z.number(),
  stats_error: z
    .string()
    .nullable()
    .meta({
      description:
        "Set when the counts are approximate: `stored_totals_missing` when the index has no complete stored totals (counts are zeros), or, with live stats, the executor's error for the index (counts fall back to the stored totals, or zeros).",
    })
    .exactOptional(),
  gaps: FusionSearchStatusGapsSchema.exactOptional(),
  publication_held: FusionSearchStatusPublicationHoldSchema.nullable()
    .meta({
      description:
        'Set while newly synced records are indexed but not yet searchable, until optimization finishes or a time cap passes. With several segments, the earliest of their holds.',
    })
    .exactOptional(),
  held_records: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Records written to a held (not yet searchable) version beyond the published one, summed over segments; 0 when nothing is held. A segment whose held or published count is not measured yet adds 0.',
    })
    .exactOptional(),
  segments: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: "The index's active hash segments; each is a dataset the totals above add up.",
    })
    .exactOptional(),
})

export type FusionSearchStatusIndex = z.infer<typeof FusionSearchStatusIndexSchema>

export const FusionSearchStatusStreamSchema = z.object({
  namespace: z.string().nullable().exactOptional(),
  name: z.string(),
  needs_backfill: z
    .boolean()
    .meta({
      description:
        "The destination warehouse already held this stream's table when indexing was enabled on its connection, and that history is not indexed yet: set until a backfill run of the stream completes. Turning indexing on does not start one; `backfill` tells a requested or running backfill from none. A flagged stream is listed even before it has an index.",
    })
    .exactOptional(),
  backfill: FusionSearchStatusBackfillSchema.nullable().meta({
    description: 'Null when backfill is disabled.',
  }),
  indexes: z.array(FusionSearchStatusIndexSchema),
  gaps: FusionSearchStatusGapsSchema.meta({
    description: 'The gaps of every index of the stream.',
  }).exactOptional(),
})

export type FusionSearchStatusStream = z.infer<typeof FusionSearchStatusStreamSchema>

export const FusionSearchStatusSourceSchema = z.object({
  source_id: z.uuid(),
  destination_id: z.uuid(),
  connection_id: z.uuid(),
  needs_backfill: z
    .boolean()
    .meta({
      description:
        "At least one of the connection's streams needs a backfill (see each stream's needs_backfill): history found when indexing was enabled on the connection that no completed backfill run has indexed yet.",
    })
    .exactOptional(),
  streams: z.array(FusionSearchStatusStreamSchema),
  gaps: FusionSearchStatusGapsSchema.meta({
    description: "The gaps of every index of the connection's streams.",
  }).exactOptional(),
})

export type FusionSearchStatusSource = z.infer<typeof FusionSearchStatusSourceSchema>

export const FusionSearchStatusDestinationSchema = z.object({
  destination_id: z.uuid(),
  needs_backfill: z
    .boolean()
    .meta({
      description:
        'Existing destination tables were found when indexing was enabled; request a backfill to index that history. Turning indexing on does not start one. Set while any indexing-enabled connection to the destination has a stream that needs a backfill.',
    }),
})

export type FusionSearchStatusDestination = z.infer<typeof FusionSearchStatusDestinationSchema>

export const FusionSearchStatusResponseSchema = z.object({
  sources: z.array(FusionSearchStatusSourceSchema),
  destinations: z
    .array(FusionSearchStatusDestinationSchema)
    .meta({
      description:
        "The destinations of the listed connections and of the status's actor's enabled connections.",
    })
    .exactOptional(),
})

export type FusionSearchStatusResponse = z.infer<typeof FusionSearchStatusResponseSchema>

export const FusionConnectionBackfillRequestSchema = z.strictObject({
  streams: z
    .array(z.string().min(1))
    .min(1)
    .meta({
      description:
        "Distinct stream names to backfill, one run each. Omitted means every stream the connection's catalog selects.",
    })
    .exactOptional(),
  start_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'Backfill only rows whose cursor field (a top-level timestamp or date) is at or after this time; streams without such a cursor are backfilled in full. Omitted or null, the whole history. Regular syncs index all data regardless.',
    })
    .exactOptional(),
})

export type FusionConnectionBackfillRequest = z.infer<typeof FusionConnectionBackfillRequestSchema>

export const FusionConnectionBackfillRunSchema = z
  .object({
    id: z.uuid(),
    stream_name: z.string(),
    connection_id: z.uuid().nullable().exactOptional(),
    source_id: z.uuid(),
    destination_id: z.uuid().nullable().exactOptional(),
    workspace_id: z.uuid(),
    requested_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    started_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    failed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    cancel_requested_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    cancelled_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    expected_total_rows: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .exactOptional(),
    error: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      'Allowlisted fields from Agents\' backfill coordinator record. job_id, async_job_id, and the previous_run_* coordinator internals are never exposed, and error is reduced to its code (the text before ": ", or null), so free-form worker error text never reaches the caller.',
  })

export type FusionConnectionBackfillRun = z.infer<typeof FusionConnectionBackfillRunSchema>

export const FusionConnectionBackfillStreamOutcomeSchema = z.object({
  stream_name: z.string(),
  outcome: z.enum(['requested', 'running', 'failed']),
  run_id: z.uuid().nullable().exactOptional(),
  backfill: FusionConnectionBackfillRunSchema,
})

export type FusionConnectionBackfillStreamOutcome = z.infer<
  typeof FusionConnectionBackfillStreamOutcomeSchema
>

export const FusionConnectionBackfillResponseSchema = z.object({
  streams: z
    .array(FusionConnectionBackfillStreamOutcomeSchema)
    .meta({ description: 'Per-stream outcome.' }),
})

export type FusionConnectionBackfillResponse = z.infer<
  typeof FusionConnectionBackfillResponseSchema
>

export const SourceExecuteParamsSchema = z
  .object({})
  .meta({
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  })

export type SourceExecuteParams = z.infer<typeof SourceExecuteParamsSchema>

export const SourceExecuteRequestSchema = z.strictObject({
  entity: z.string().min(1),
  action: z
    .string()
    .min(1)
    .meta({
      description:
        'Direct read action, such as get, list or api_search, when supported by the connector.',
    }),
  params: SourceExecuteParamsSchema.exactOptional(),
  select_fields: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Dot-path field allowlist. Takes precedence over exclude_fields.' })
    .exactOptional(),
  exclude_fields: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Dot-path fields to omit when select_fields is not provided.' })
    .exactOptional(),
  skip_truncation: z
    .boolean()
    .default(true)
    .meta({
      description: 'Disable truncation of long text fields in list and api_search responses.',
    })
    .exactOptional(),
  intent: z
    .string()
    .max(512)
    .nullable()
    .meta({ description: 'Caller-provided purpose recorded with execution auditing.' })
    .exactOptional(),
})

export type SourceExecuteRequest = z.infer<typeof SourceExecuteRequestSchema>

export const SourceExecuteDataSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  })

export type SourceExecuteData = z.infer<typeof SourceExecuteDataSchema>

export const SourceExecuteMetaSchema = z
  .object({})
  .meta({
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  })

export type SourceExecuteMeta = z.infer<typeof SourceExecuteMetaSchema>

export const SourceExecuteResponseSchema = z.object({
  data: SourceExecuteDataSchema,
  meta: SourceExecuteMetaSchema.exactOptional(),
})

export type SourceExecuteResponse = z.infer<typeof SourceExecuteResponseSchema>

export const DestinationExecuteParamsSchema = z
  .object({})
  .meta({
    description:
      'Connector-specific JSON parameters, preserving nested nulls. Defaults to an empty object when omitted.',
  })

export type DestinationExecuteParams = z.infer<typeof DestinationExecuteParamsSchema>

export const DestinationExecuteRequestSchema = z.strictObject({
  entity: z.string().min(1),
  action: z
    .string()
    .min(1)
    .meta({ description: 'Read-only destination action, such as sql_select.' }),
  params: DestinationExecuteParamsSchema.exactOptional(),
  select_fields: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Dot-path field allowlist. Takes precedence over exclude_fields.' })
    .exactOptional(),
  exclude_fields: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Dot-path fields to omit when select_fields is not provided.' })
    .exactOptional(),
  skip_truncation: z
    .boolean()
    .default(true)
    .meta({ description: 'Disable truncation of long text fields in query results.' })
    .exactOptional(),
  intent: z
    .string()
    .max(512)
    .nullable()
    .meta({ description: 'Caller-provided purpose recorded with execution auditing.' })
    .exactOptional(),
})

export type DestinationExecuteRequest = z.infer<typeof DestinationExecuteRequestSchema>

export const DestinationExecuteDataSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'Opaque JSON result, including objects, arrays, scalars or null. Nested values and null-valued properties are preserved.',
  })

export type DestinationExecuteData = z.infer<typeof DestinationExecuteDataSchema>

export const DestinationExecuteMetaSchema = z
  .object({})
  .meta({
    description:
      'Opaque connector metadata, including pagination cursors when supplied by the connector. Nested values and null-valued properties are preserved.',
  })

export type DestinationExecuteMeta = z.infer<typeof DestinationExecuteMetaSchema>

export const DestinationExecuteResponseSchema = z.object({
  data: DestinationExecuteDataSchema,
  meta: DestinationExecuteMetaSchema.exactOptional(),
})

export type DestinationExecuteResponse = z.infer<typeof DestinationExecuteResponseSchema>

export const SkillDocsResponseSchema = z.any()

export type SkillDocsResponse = z.infer<typeof SkillDocsResponseSchema>

export const SourceExecuteProblemSchema = z.object({
  status: z.int(),
  type: z.string(),
  title: z.string(),
  detail: z.string(),
  documentationUrl: z.string().nullable().exactOptional(),
  data: z.any().nullable().exactOptional(),
})

export type SourceExecuteProblem = z.infer<typeof SourceExecuteProblemSchema>

export const SourceCreateRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the source e.g. dev-mysql-instance.' }),
  definitionId: z
    .uuid()
    .meta({
      description:
        'The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided.',
    })
    .exactOptional(),
  workspaceId: z.uuid(),
  configuration: SourceConfigurationSchema,
  secretId: z
    .string()
    .meta({ description: 'Optional secretID obtained through the  OAuth redirect flow.' })
    .exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type SourceCreateRequest = z.infer<typeof SourceCreateRequestSchema>

export const SourcePutRequestSchema = z.object({
  name: z.string(),
  configuration: SourceConfigurationSchema,
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type SourcePutRequest = z.infer<typeof SourcePutRequestSchema>

export const SourcePatchRequestSchema = z.object({
  name: z
    .string()
    .meta({ examples: ['My source'] })
    .exactOptional(),
  workspaceId: z.uuid().exactOptional(),
  configuration: SourceConfigurationSchema.exactOptional(),
  secretId: z
    .string()
    .meta({ description: 'Optional secretID obtained through the  OAuth redirect flow.' })
    .exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type SourcePatchRequest = z.infer<typeof SourcePatchRequestSchema>

export const TagCreateRequestSchema = z.object({
  name: z.string(),
  color: z.string(),
  workspaceId: WorkspaceIdSchema,
})

export type TagCreateRequest = z.infer<typeof TagCreateRequestSchema>

export const TagPatchRequestSchema = z.object({ name: z.string(), color: z.string() })

export type TagPatchRequest = z.infer<typeof TagPatchRequestSchema>

export const InitiateOauthRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The name of the source to authenticate to. Deprecated - use sourceType instead.',
      })
      .exactOptional(),
    sourceType: z
      .string()
      .meta({ description: 'The name of the source to authenticate to' })
      .exactOptional(),
    redirectUrl: z
      .string()
      .meta({
        description:
          'Redirect target after OAuth callback. In `api` mode, callback includes `secret_id`, `state`, `workspace_id`, and `definition_id`. In `webapp` mode, callback forwards all provider callback query params.',
      }),
    clientType: z
      .enum(['api', 'webapp'])
      .meta({
        description:
          'OAuth callback mode. `api` is default when omitted. `webapp` forwards provider callback query params and does not create a secret during callback.',
      })
      .exactOptional(),
    workspaceId: z
      .uuid()
      .meta({ description: 'The workspace to create the secret and eventually the full source.' }),
    oAuthInputConfiguration: OAuthInputConfigurationSchema.meta({
      description: 'Input configuration for OAuth required by some sources.',
    }).exactOptional(),
    requestedScopes: z
      .array(z.string())
      .meta({
        description:
          "Optional OAuth scopes to request, overriding the connector's default scopes. Only supported for connectors that define scopes as an array.",
      })
      .exactOptional(),
    requestedOptionalScopes: z
      .array(z.string())
      .meta({
        description:
          "Optional OAuth optional_scopes to request, overriding the connector's default optional_scopes. Only applied when requestedScopes is also provided.",
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        redirectUrl: 'https://cloud.airbyte.io/v1/api/oauth/callback',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
        destinationId: '3d93b16c-ff5f-421c-8908-5a3c82088f14',
      },
    ],
  })

export type InitiateOauthRequest = z.infer<typeof InitiateOauthRequestSchema>

export const ActorTypeEnumSchema = z
  .enum(['source', 'destination'])
  .meta({ description: "Whether you're setting this override for a source or destination" })

export type ActorTypeEnum = z.infer<typeof ActorTypeEnumSchema>

export const OAuthCredentialsConfigurationSchema = z
  .object({})
  .meta({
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
  })

export type OAuthCredentialsConfiguration = z.infer<typeof OAuthCredentialsConfigurationSchema>

export const WorkspaceOAuthCredentialsRequestSchema = z
  .object({
    actorType: ActorTypeEnumSchema,
    name: z.string().meta({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  })
  .meta({ description: 'POST body for creating/updating workspace level OAuth credentials' })

export type WorkspaceOAuthCredentialsRequest = z.infer<
  typeof WorkspaceOAuthCredentialsRequestSchema
>

export const OrganizationOAuthCredentialsRequestSchema = z
  .object({
    actorType: ActorTypeEnumSchema,
    name: z.string().meta({ description: 'The name of the source i.e. google-ads' }),
    configuration: OAuthCredentialsConfigurationSchema,
  })
  .meta({ description: 'POST body for creating/updating organization level OAuth credentials' })

export type OrganizationOAuthCredentialsRequest = z.infer<
  typeof OrganizationOAuthCredentialsRequestSchema
>

export const ScheduleTypeWithBasicEnumSchema = z.enum(['manual', 'cron', 'basic'])

export type ScheduleTypeWithBasicEnum = z.infer<typeof ScheduleTypeWithBasicEnumSchema>

export const ConnectionScheduleResponseSchema = z
  .object({
    scheduleType: ScheduleTypeWithBasicEnumSchema,
    cronExpression: z.string().exactOptional(),
    basicTiming: z.string().exactOptional(),
  })
  .meta({ description: 'schedule for when the the connection should run, per the schedule type' })

export type ConnectionScheduleResponse = z.infer<typeof ConnectionScheduleResponseSchema>

export const ConnectionResponseSchema = z
  .object({
    connectionId: z.uuid(),
    name: z.string(),
    sourceId: z.uuid(),
    destinationId: z.uuid(),
    workspaceId: z.uuid(),
    status: ConnectionStatusEnumSchema,
    schedule: ConnectionScheduleResponseSchema,
    nonBreakingSchemaUpdatesBehavior: NonBreakingSchemaUpdatesBehaviorEnumSchema.exactOptional(),
    notifySchemaChanges: z
      .boolean()
      .meta({
        description:
          "Turns schema change notifications on or off for this connection. The workspace's notification settings decide where they are sent. Breaking changes use `connectionUpdateActionRequired`. Other schema changes use `connectionUpdate`.",
      })
      .exactOptional(),
    namespaceDefinition: NamespaceDefinitionEnumSchema.exactOptional(),
    namespaceFormat: z.string().exactOptional(),
    prefix: z.string().exactOptional(),
    configurations: StreamConfigurationsSchema,
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    tags: z.array(TagSchema),
    statusReason: z.string().exactOptional(),
  })
  .meta({ description: 'Provides details of a single connection.' })

export type ConnectionResponse = z.infer<typeof ConnectionResponseSchema>

export const DestinationResponseSchema = z
  .object({
    destinationId: z.uuid(),
    name: z.string(),
    destinationType: z.string(),
    definitionId: z.uuid(),
    workspaceId: z.uuid(),
    configuration: DestinationConfigurationSchema,
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  })
  .meta({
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
  })

export type DestinationResponse = z.infer<typeof DestinationResponseSchema>

export const SourceResponseSchema = z
  .object({
    sourceId: z.uuid(),
    name: z.string(),
    sourceType: z.string(),
    definitionId: z.uuid(),
    workspaceId: z.uuid(),
    configuration: SourceConfigurationSchema,
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
  })
  .meta({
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
  })

export type SourceResponse = z.infer<typeof SourceResponseSchema>

export const ConnectorTypeSchema = z.enum(['source', 'destination'])

export type ConnectorType = z.infer<typeof ConnectorTypeSchema>

export const ConnectorDefinitionResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    connectorDefinitionType: ConnectorTypeSchema,
    version: z.string(),
  })
  .meta({
    description: 'Provides details of a single connector definition.',
    examples: [
      {
        id: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Postgres',
        connectorDefinnitionType: 'source',
        version: '0.2.0',
      },
    ],
  })

export type ConnectorDefinitionResponse = z.infer<typeof ConnectorDefinitionResponseSchema>

export const TagResponseSchema = z
  .object({
    tagId: TagIdSchema,
    name: z.string(),
    color: z.string().meta({ description: 'A hexadecimal color value' }),
    workspaceId: WorkspaceIdSchema,
  })
  .meta({
    description: 'Provides details of a single tag.',
    examples: [
      {
        tagId: '18dccc91-0ab1-4f72-9ed7-0b8fc27c5826',
        name: 'Analytics Team',
        color: 'FF5733',
        workspaceId: '871d9b60-11d1-44cb-8c92-c246d53bf87e',
      },
    ],
  })

export type TagResponse = z.infer<typeof TagResponseSchema>

export const DestinationCreateRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the destination e.g. dev-mysql-instance.' }),
  definitionId: z
    .uuid()
    .meta({
      description:
        'The UUID of the connector definition. One of configuration.destinationType or definitionId must be provided.',
    })
    .exactOptional(),
  workspaceId: z.uuid(),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type DestinationCreateRequest = z.infer<typeof DestinationCreateRequestSchema>

export const DestinationPatchRequestSchema = z.object({
  name: z.string().exactOptional(),
  configuration: DestinationConfigurationSchema.exactOptional(),
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type DestinationPatchRequest = z.infer<typeof DestinationPatchRequestSchema>

export const DestinationPutRequestSchema = z.object({
  name: z.string(),
  configuration: DestinationConfigurationSchema,
  resourceAllocation: ScopedResourceRequirementsSchema.exactOptional(),
})

export type DestinationPutRequest = z.infer<typeof DestinationPutRequestSchema>

export const WorkspaceCreateRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the workspace' }),
  organizationId: z
    .uuid()
    .meta({ description: 'ID of organization to add workspace to.' })
    .exactOptional(),
  notifications: NotificationsConfigSchema.exactOptional(),
  regionId: z.uuid().exactOptional(),
})

export type WorkspaceCreateRequest = z.infer<typeof WorkspaceCreateRequestSchema>

export const WorkspaceUpdateRequestSchema = z.object({
  name: z.string().meta({ description: 'Name of the workspace' }).exactOptional(),
  notifications: NotificationsConfigSchema.exactOptional(),
  regionId: z.uuid().exactOptional(),
})

export type WorkspaceUpdateRequest = z.infer<typeof WorkspaceUpdateRequestSchema>

export const WorkspaceResponseSchema = z
  .object({
    workspaceId: z.uuid(),
    name: z.string(),
    dataResidency: z.string(),
    notifications: NotificationsConfigSchema,
  })
  .meta({ description: 'Provides details of a single workspace.' })

export type WorkspaceResponse = z.infer<typeof WorkspaceResponseSchema>

export const UserResponseSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the user' }),
    id: UserIdSchema,
    email: z.email(),
  })
  .meta({ description: 'Provides details of a single user in an organization.' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UsersResponseSchema = z
  .object({ data: z.array(UserResponseSchema) })
  .meta({ description: 'List/Array of multiple users in an organization' })

export type UsersResponse = z.infer<typeof UsersResponseSchema>

export const PermissionCreateRequestSchema = z.object({
  permissionType: PublicPermissionTypeSchema,
  userId: UserIdSchema,
  workspaceId: WorkspaceIdSchema.exactOptional(),
  organizationId: OrganizationIdSchema.exactOptional(),
})

export type PermissionCreateRequest = z.infer<typeof PermissionCreateRequestSchema>

export const PermissionUpdateRequestSchema = z.object({ permissionType: PermissionTypeSchema })

export type PermissionUpdateRequest = z.infer<typeof PermissionUpdateRequestSchema>

export const PermissionResponseSchema = z
  .object({
    permissionId: z.uuid(),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    workspaceId: WorkspaceIdSchema.exactOptional(),
    organizationId: OrganizationIdSchema.exactOptional(),
  })
  .meta({ description: 'Provides details of a single permission.' })

export type PermissionResponse = z.infer<typeof PermissionResponseSchema>

export const PermissionScopeSchema = z
  .enum(['workspace', 'organization', 'none'])
  .meta({ description: 'Scope of a single permission, e.g. workspace, organization' })

export type PermissionScope = z.infer<typeof PermissionScopeSchema>

export const PermissionResponseReadSchema = z
  .object({
    permissionId: z.uuid(),
    permissionType: PermissionTypeSchema,
    userId: UserIdSchema,
    scopeId: z.uuid(),
    scope: PermissionScopeSchema,
  })
  .meta({ description: 'Reformat PermissionResponse with permission scope' })

export type PermissionResponseRead = z.infer<typeof PermissionResponseReadSchema>

export const PermissionsResponseSchema = z
  .object({ data: z.array(PermissionResponseReadSchema) })
  .meta({ description: 'List/Array of multiple permissions' })

export type PermissionsResponse = z.infer<typeof PermissionsResponseSchema>

export const GroupReadSchema = z.object({
  groupId: z.uuid(),
  name: z.string(),
  description: z.string().nullable().exactOptional(),
  organizationId: z.uuid(),
  memberCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type GroupRead = z.infer<typeof GroupReadSchema>

export const GroupReadListSchema = z.object({ groups: z.array(GroupReadSchema) })

export type GroupReadList = z.infer<typeof GroupReadListSchema>

export const GroupCreateSchema = z.object({
  organizationId: z.uuid(),
  name: z.string().min(1).max(256),
  description: z.string().max(1024).exactOptional(),
})

export type GroupCreate = z.infer<typeof GroupCreateSchema>

export const GroupUpdateSchema = z.object({
  groupId: z.uuid(),
  name: z.string().min(1).max(256),
  description: z.string().max(1024).nullable().exactOptional(),
})

export type GroupUpdate = z.infer<typeof GroupUpdateSchema>

export const GroupIdRequestBodySchema = z.object({ groupId: z.uuid() })

export type GroupIdRequestBody = z.infer<typeof GroupIdRequestBodySchema>

export const GroupMemberReadSchema = z.object({
  memberId: z.uuid(),
  groupId: z.uuid(),
  userId: z.uuid(),
  userEmail: z.email(),
  userName: z.string(),
})

export type GroupMemberRead = z.infer<typeof GroupMemberReadSchema>

export const GroupMemberReadListSchema = z.object({ members: z.array(GroupMemberReadSchema) })

export type GroupMemberReadList = z.infer<typeof GroupMemberReadListSchema>

export const GroupMemberRequestBodySchema = z.object({ groupId: z.uuid(), userId: z.uuid() })

export type GroupMemberRequestBody = z.infer<typeof GroupMemberRequestBodySchema>

export const GroupResponseSchema = z
  .object({
    groupId: z.uuid().meta({ description: 'The ID of the group' }),
    name: z.string().meta({ description: 'The name of the group' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description of the group' })
      .exactOptional(),
    organizationId: z
      .uuid()
      .meta({ description: 'The ID of the organization the group belongs to' }),
    memberCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of members in the group' }),
  })
  .meta({ description: 'Provides details of a single group' })

export type GroupResponse = z.infer<typeof GroupResponseSchema>

export const GroupsResponseSchema = z
  .object({
    data: z.array(GroupResponseSchema),
    next: z
      .string()
      .nullable()
      .meta({ description: 'Link to the next page of results' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'Link to the previous page of results' })
      .exactOptional(),
  })
  .meta({ description: 'List/Array of multiple groups' })

export type GroupsResponse = z.infer<typeof GroupsResponseSchema>

export const GroupCreateRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the group' }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Optional description of the group' })
      .exactOptional(),
    organizationId: z
      .uuid()
      .meta({ description: 'The ID of the organization the group belongs to' }),
  })
  .meta({ description: 'Request body for creating a group' })

export type GroupCreateRequest = z.infer<typeof GroupCreateRequestSchema>

export const GroupUpdateRequestSchema = z
  .object({
    name: z.string().meta({ description: 'The updated name of the group' }).exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The updated description of the group' })
      .exactOptional(),
  })
  .meta({ description: 'Request body for updating a group' })

export type GroupUpdateRequest = z.infer<typeof GroupUpdateRequestSchema>

export const GroupMemberResponseSchema = z
  .object({
    memberId: z.uuid().meta({ description: 'The ID of the group membership' }),
    groupId: z.uuid().meta({ description: 'The ID of the group' }),
    userId: z.uuid().meta({ description: 'The ID of the user' }),
    userEmail: z.email().meta({ description: 'The email of the user' }),
    userName: z.string().meta({ description: 'The name of the user' }),
  })
  .meta({ description: 'Provides details of a single group member' })

export type GroupMemberResponse = z.infer<typeof GroupMemberResponseSchema>

export const GroupMembersResponseSchema = z
  .object({
    data: z.array(GroupMemberResponseSchema),
    next: z
      .string()
      .nullable()
      .meta({ description: 'Link to the next page of results' })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({ description: 'Link to the previous page of results' })
      .exactOptional(),
  })
  .meta({ description: 'List/Array of group members' })

export type GroupMembersResponse = z.infer<typeof GroupMembersResponseSchema>

export const GroupMemberAddRequestSchema = z
  .object({ userId: z.uuid().meta({ description: 'The ID of the user to add to the group' }) })
  .meta({ description: 'Request body for adding a member to a group' })

export type GroupMemberAddRequest = z.infer<typeof GroupMemberAddRequestSchema>

export const GroupPermissionResponseSchema = z
  .object({
    permissionId: z.uuid().meta({ description: 'The ID of the permission' }),
    groupId: z.uuid().meta({ description: 'The ID of the group' }),
    permissionType: PermissionTypeSchema,
    workspaceId: z
      .uuid()
      .nullable()
      .meta({ description: 'The workspace ID for workspace-scoped permissions' })
      .exactOptional(),
    organizationId: z
      .uuid()
      .nullable()
      .meta({ description: 'The organization ID for organization-scoped permissions' })
      .exactOptional(),
  })
  .meta({ description: 'Provides details of a single group permission' })

export type GroupPermissionResponse = z.infer<typeof GroupPermissionResponseSchema>

export const GroupPermissionsResponseSchema = z
  .object({ data: z.array(GroupPermissionResponseSchema) })
  .meta({ description: 'List/Array of group permissions' })

export type GroupPermissionsResponse = z.infer<typeof GroupPermissionsResponseSchema>

export const GroupPermissionCreateRequestSchema = z
  .object({
    permissionType: PermissionTypeSchema,
    workspaceId: z
      .uuid()
      .nullable()
      .meta({ description: 'Required for workspace-scoped permissions' })
      .exactOptional(),
    organizationId: z
      .uuid()
      .nullable()
      .meta({ description: 'Required for organization-scoped permissions' })
      .exactOptional(),
  })
  .meta({
    description:
      'Request body for creating a group permission. Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  })

export type GroupPermissionCreateRequest = z.infer<typeof GroupPermissionCreateRequestSchema>

export const GroupPermissionReadSchema = z.object({
  permissionId: z.uuid(),
  groupId: z.uuid(),
  permissionType: PermissionTypeSchema,
  workspaceId: z.uuid().nullable().exactOptional(),
  organizationId: z.uuid().nullable().exactOptional(),
})

export type GroupPermissionRead = z.infer<typeof GroupPermissionReadSchema>

export const GroupPermissionReadListSchema = z.object({
  permissions: z.array(GroupPermissionReadSchema),
})

export type GroupPermissionReadList = z.infer<typeof GroupPermissionReadListSchema>

export const GroupPermissionCreateSchema = z
  .object({
    groupId: z.uuid(),
    permissionType: PublicPermissionTypeSchema,
    workspaceId: z.uuid().nullable().exactOptional(),
    organizationId: z.uuid().nullable().exactOptional(),
  })
  .meta({
    description:
      'Exactly one of workspaceId or organizationId must be set, and the permissionType must match the chosen scope: workspace-scoped permission types require workspaceId, and organization-scoped permission types require organizationId.',
  })

export type GroupPermissionCreate = z.infer<typeof GroupPermissionCreateSchema>

export const GroupPermissionIdRequestBodySchema = z.object({
  groupId: z.uuid(),
  permissionId: z.uuid(),
})

export type GroupPermissionIdRequestBody = z.infer<typeof GroupPermissionIdRequestBodySchema>

export const OrganizationResponseSchema = z
  .object({ organizationId: OrganizationIdSchema, organizationName: z.string(), email: z.email() })
  .meta({ description: 'Provides details of a single organization for a user.' })

export type OrganizationResponse = z.infer<typeof OrganizationResponseSchema>

export const OrganizationsResponseSchema = z
  .object({ data: z.array(OrganizationResponseSchema) })
  .meta({ description: 'List/Array of multiple organizations.' })

export type OrganizationsResponse = z.infer<typeof OrganizationsResponseSchema>

export const ConnectionsResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(ConnectionResponseSchema).default([]),
  })
  .meta({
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
  })

export type ConnectionsResponse = z.infer<typeof ConnectionsResponseSchema>

export const SourcesResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(SourceResponseSchema),
  })
  .meta({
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
  })

export type SourcesResponse = z.infer<typeof SourcesResponseSchema>

export const DestinationsResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(DestinationResponseSchema),
  })
  .meta({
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
  })

export type DestinationsResponse = z.infer<typeof DestinationsResponseSchema>

export const ConnectorDefinitionsResponseSchema = z
  .object({ data: z.array(ConnectorDefinitionResponseSchema) })
  .meta({ description: '' })

export type ConnectorDefinitionsResponse = z.infer<typeof ConnectorDefinitionsResponseSchema>

export const CreateDeclarativeSourceDefinitionRequestSchema = z
  .looseObject({ name: z.string(), manifest: DeclarativeManifestSchema })
  .refine((val) => ['workspaceId'].every((key) => key in val))

export type CreateDeclarativeSourceDefinitionRequest = z.infer<
  typeof CreateDeclarativeSourceDefinitionRequestSchema
>

export const UpdateDeclarativeSourceDefinitionRequestSchema = z.object({
  manifest: DeclarativeManifestSchema,
})

export type UpdateDeclarativeSourceDefinitionRequest = z.infer<
  typeof UpdateDeclarativeSourceDefinitionRequestSchema
>

export const DeclarativeSourceDefinitionResponseSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  manifest: DeclarativeManifestSchema,
  version: ManifestVersionSchema,
})

export type DeclarativeSourceDefinitionResponse = z.infer<
  typeof DeclarativeSourceDefinitionResponseSchema
>

export const DeclarativeSourceDefinitionsResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(DeclarativeSourceDefinitionResponseSchema),
  })
  .meta({ description: '' })

export type DeclarativeSourceDefinitionsResponse = z.infer<
  typeof DeclarativeSourceDefinitionsResponseSchema
>

export const CreateDefinitionRequestSchema = z.object({
  name: z.string(),
  dockerRepository: z.string(),
  dockerImageTag: z.string(),
  documentationUrl: z.url().exactOptional(),
})

export type CreateDefinitionRequest = z.infer<typeof CreateDefinitionRequestSchema>

export const UpdateDefinitionRequestSchema = z.object({
  name: z.string(),
  dockerImageTag: z.string(),
})

export type UpdateDefinitionRequest = z.infer<typeof UpdateDefinitionRequestSchema>

export const DefinitionResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    dockerRepository: z.string(),
    dockerImageTag: z.string(),
    documentationUrl: z.string().exactOptional(),
  })
  .meta({ description: 'Provides details of a single connector definition.' })

export type DefinitionResponse = z.infer<typeof DefinitionResponseSchema>

export const DefinitionsResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(DefinitionResponseSchema),
  })
  .meta({ description: '' })

export type DefinitionsResponse = z.infer<typeof DefinitionsResponseSchema>

export const WorkspacesResponseSchema = z
  .object({
    previous: z.string().exactOptional(),
    next: z.string().exactOptional(),
    data: z.array(WorkspaceResponseSchema),
  })
  .meta({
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
  })

export type WorkspacesResponse = z.infer<typeof WorkspacesResponseSchema>

export const TagsResponseSchema = z
  .object({ data: z.array(TagResponseSchema) })
  .meta({ description: '' })

export type TagsResponse = z.infer<typeof TagsResponseSchema>

export const StreamPropertiesSchema = z
  .object({
    streamName: z.string().exactOptional(),
    syncModes: z.array(ConnectionSyncModeEnumSchema).exactOptional(),
    streamnamespace: z.string().exactOptional(),
    defaultCursorField: z.array(z.string()).exactOptional(),
    sourceDefinedCursorField: z.boolean().exactOptional(),
    sourceDefinedPrimaryKey: z.array(z.array(z.string())).exactOptional(),
    propertyFields: z.array(z.array(z.string())).exactOptional(),
  })
  .meta({ description: 'The stream properties associated with a connection.' })

export type StreamProperties = z.infer<typeof StreamPropertiesSchema>

export const StreamPropertiesResponseSchema = z
  .array(StreamPropertiesSchema)
  .meta({ description: 'A list of stream properties.' })

export type StreamPropertiesResponse = z.infer<typeof StreamPropertiesResponseSchema>

export const DiagnosticReportRequestBodySchema = z.object({ organizationId: OrganizationIdSchema })

export type DiagnosticReportRequestBody = z.infer<typeof DiagnosticReportRequestBodySchema>

export const SignalInputSchema = z.object({ workflowType: z.string(), workflowId: z.string() })

export type SignalInput = z.infer<typeof SignalInputSchema>

export const DataplaneGroupCreateRequestBodySchema = z.object({
  organization_id: z.uuid(),
  name: z.string(),
  enabled: z.boolean(),
})

export type DataplaneGroupCreateRequestBody = z.infer<typeof DataplaneGroupCreateRequestBodySchema>

export const DataplaneGroupUpdateRequestBodySchema = z.object({
  dataplane_group_id: z.uuid(),
  name: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type DataplaneGroupUpdateRequestBody = z.infer<typeof DataplaneGroupUpdateRequestBodySchema>

export const DataplaneGroupDeleteRequestBodySchema = z.object({ dataplane_group_id: z.uuid() })

export type DataplaneGroupDeleteRequestBody = z.infer<typeof DataplaneGroupDeleteRequestBodySchema>

export const DataplaneGroupListRequestBodySchema = z.object({ organization_id: z.uuid() })

export type DataplaneGroupListRequestBody = z.infer<typeof DataplaneGroupListRequestBodySchema>

export const DataplaneReadSchema = z.object({
  name: z.string(),
  dataplane_id: z.uuid(),
  dataplane_group_id: z.uuid(),
  enabled: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
})

export type DataplaneRead = z.infer<typeof DataplaneReadSchema>

export const DataplaneGroupReadSchema = z.object({
  name: z.string(),
  dataplane_group_id: z.uuid(),
  organization_id: z.uuid(),
  enabled: z.boolean(),
  created_at: z.iso.datetime({ offset: true }),
  updated_at: z.iso.datetime({ offset: true }),
  dataplanes: z.array(DataplaneReadSchema),
})

export type DataplaneGroupRead = z.infer<typeof DataplaneGroupReadSchema>

export const DataplaneGroupListResponseSchema = z.object({
  dataplaneGroups: z.array(DataplaneGroupReadSchema).exactOptional(),
})

export type DataplaneGroupListResponse = z.infer<typeof DataplaneGroupListResponseSchema>

export const DataWorkerAllocationListRequestBodySchema = z.object({ organization_id: z.uuid() })

export type DataWorkerAllocationListRequestBody = z.infer<
  typeof DataWorkerAllocationListRequestBodySchema
>

export const DataWorkerAllocationGetRequestBodySchema = z.object({
  organization_id: z.uuid(),
  dataplane_group_id: z.uuid(),
})

export type DataWorkerAllocationGetRequestBody = z.infer<
  typeof DataWorkerAllocationGetRequestBodySchema
>

export const DataWorkerReallocateRequestBodySchema = z.object({
  organization_id: z.uuid(),
  from_dataplane_group_id: z.uuid(),
  to_dataplane_group_id: z.uuid(),
  amount: z
    .number()
    .meta({
      description:
        "Capacity to move out of the source region and into the destination region. Must be positive. The organization's total capacity is unchanged by this operation.",
    }),
})

export type DataWorkerReallocateRequestBody = z.infer<typeof DataWorkerReallocateRequestBodySchema>

export const DataWorkerAddCapacityRequestBodySchema = z.object({
  organization_id: z.uuid(),
  dataplane_group_id: z
    .uuid()
    .meta({
      description:
        'The region to add capacity to. Optional; when omitted, the capacity goes to the default region.',
    })
    .exactOptional(),
  amount: z
    .number()
    .meta({
      description:
        "Capacity to add to the region, raising the organization's total. Must be positive.",
    }),
})

export type DataWorkerAddCapacityRequestBody = z.infer<
  typeof DataWorkerAddCapacityRequestBodySchema
>

export const DataWorkerRemoveCapacityRequestBodySchema = z.object({
  organization_id: z.uuid(),
  dataplane_group_id: z
    .uuid()
    .meta({
      description:
        'The region to take capacity from. Required because capacity is held per region, so there is no single place to remove it from.',
    }),
  amount: z
    .number()
    .meta({
      description:
        "Capacity to remove from the region, lowering the organization's total. Must be positive, and no greater than what the region currently holds.",
    }),
})

export type DataWorkerRemoveCapacityRequestBody = z.infer<
  typeof DataWorkerRemoveCapacityRequestBodySchema
>

export const DataWorkerAllocationReadSchema = z.object({
  dataplane_group_id: z.uuid(),
  allocated_capacity: z
    .number()
    .meta({
      description:
        'Capacity recorded against this region. Zero when the organization holds no capacity here.',
    }),
})

export type DataWorkerAllocationRead = z.infer<typeof DataWorkerAllocationReadSchema>

export const DataWorkerAllocationListResponseSchema = z.object({
  organization_id: z.uuid(),
  total_allocated_capacity: z
    .number()
    .meta({
      description:
        'Sum of allocated_capacity across every region below. This is what the allocation table records, which is not necessarily what the organization is entitled to.',
    }),
  allocations: z.array(DataWorkerAllocationReadSchema),
})

export type DataWorkerAllocationListResponse = z.infer<
  typeof DataWorkerAllocationListResponseSchema
>

export const DataplaneCreateRequestBodySchema = z.object({
  dataplane_group_id: z.uuid(),
  name: z.string(),
  enabled: z.boolean(),
  instanceScope: z.boolean().default(false).exactOptional(),
})

export type DataplaneCreateRequestBody = z.infer<typeof DataplaneCreateRequestBodySchema>

export const DataplaneCreateResponseSchema = z.object({
  dataplane_id: z.uuid(),
  region_id: z.uuid(),
  client_id: z.string(),
  client_secret: z.string(),
})

export type DataplaneCreateResponse = z.infer<typeof DataplaneCreateResponseSchema>

export const DataplaneUpdateRequestBodySchema = z.object({
  dataplane_id: z.uuid(),
  name: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type DataplaneUpdateRequestBody = z.infer<typeof DataplaneUpdateRequestBodySchema>

export const DataplaneDeleteRequestBodySchema = z.object({ dataplane_id: z.uuid() })

export type DataplaneDeleteRequestBody = z.infer<typeof DataplaneDeleteRequestBodySchema>

export const DataplaneListRequestBodySchema = z.object({ dataplane_group_id: z.uuid() })

export type DataplaneListRequestBody = z.infer<typeof DataplaneListRequestBodySchema>

export const DataplaneListResponseSchema = z.object({
  dataplanes: z.array(DataplaneReadSchema).exactOptional(),
})

export type DataplaneListResponse = z.infer<typeof DataplaneListResponseSchema>

export const DataplaneTokenRequestBodySchema = z.object({
  client_id: z.string(),
  client_secret: z.string(),
})

export type DataplaneTokenRequestBody = z.infer<typeof DataplaneTokenRequestBodySchema>

export const DataplaneSecretStoragesRequestBodySchema = z.object({ client_id: z.string() })

export type DataplaneSecretStoragesRequestBody = z.infer<
  typeof DataplaneSecretStoragesRequestBodySchema
>

export const DataplaneSecretStorageSchema = z
  .object({ secret_storage_id: z.uuid(), scope_type: ScopeTypeSchema, scope_id: z.uuid() })
  .meta({
    description: 'A secret storage, and the workspace or organization it is configured for.',
  })

export type DataplaneSecretStorage = z.infer<typeof DataplaneSecretStorageSchema>

export const DataplaneSecretStoragesResponseSchema = z.object({
  secret_storages: z.array(DataplaneSecretStorageSchema),
})

export type DataplaneSecretStoragesResponse = z.infer<typeof DataplaneSecretStoragesResponseSchema>

export const DataplaneDiagnosticStatusSchema = z
  .enum(['PASSED', 'FAILED', 'UNABLE_TO_COMPLETE', 'NOT_CONFIGURED'])
  .meta({
    description:
      'Outcome of one check. UNABLE_TO_COMPLETE means the result is unknown; NOT_CONFIGURED means there was nothing to check.',
  })

export type DataplaneDiagnosticStatus = z.infer<typeof DataplaneDiagnosticStatusSchema>

export const DataplaneDiagnosticResultSchema = z
  .object({
    kind: z
      .string()
      .meta({
        description:
          'A DataplaneDiagnosticKind value. It is a plain string so that a server that does not know a newer kind skips that result and still records the rest of the heartbeat.',
      }),
    target_id: z
      .uuid()
      .meta({
        description:
          'What was checked, such as a secret store ID. The data plane ID for checks on the whole data plane.',
      }),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When the check finished, in epoch milliseconds.' }),
    error_code: z
      .string()
      .meta({ description: 'Short failure code. Required unless status is PASSED.' })
      .exactOptional(),
    error_message: z
      .string()
      .meta({
        description:
          'Failure explanation that is safe to show the customer. Required unless status is PASSED.',
      })
      .exactOptional(),
    observation: z
      .any()
      .meta({
        description:
          'Details specific to the kind of check. SECRET_STORAGE sends scope_type and scope_id. WORKLOAD_SCHEDULING sends blocked_count, longest_blocked_since, longest_blocked_workload_type, last_scheduled {scheduled_at, workload_type} and last_problem {observed_at, reason, message}, with the data plane ID as target_id. Its times are epoch milliseconds, and its workload types are SYNC, CHECK or DISCOVER. A field left out reads as null: longest_blocked_since and longest_blocked_workload_type, which describe the pod that has waited longest, are left out when nothing is blocked, and last_scheduled and last_problem until observed. An UNABLE_TO_COMPLETE result leaves out blocked_count, longest_blocked_since and longest_blocked_workload_type, because the scan measured nothing; its last_scheduled and last_problem come from earlier scans.',
      })
      .exactOptional(),
  })
  .meta({ description: 'One completed check, as reported by the data plane.' })

export type DataplaneDiagnosticResult = z.infer<typeof DataplaneDiagnosticResultSchema>

export const DataplaneHeartbeatRequestBodySchema = z.object({
  client_id: z.string(),
  diagnostics: z
    .array(DataplaneDiagnosticResultSchema)
    .meta({
      description:
        'Latest completed result of each diagnostic check. A check left out keeps its saved result.',
    })
    .exactOptional(),
})

export type DataplaneHeartbeatRequestBody = z.infer<typeof DataplaneHeartbeatRequestBodySchema>

export const DataplaneHeartbeatResponseSchema = z.object({
  dataplane_name: z.string(),
  dataplane_id: z.uuid(),
  dataplane_enabled: z.boolean(),
  dataplane_group_name: z.string(),
  dataplane_group_id: z.uuid(),
  organization_id: z.uuid().exactOptional(),
})

export type DataplaneHeartbeatResponse = z.infer<typeof DataplaneHeartbeatResponseSchema>

export const HeartbeatRecordSchema = z.object({
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type HeartbeatRecord = z.infer<typeof HeartbeatRecordSchema>

export const DataplaneVersionSupportSchema = z
  .object({
    status: z
      .enum(['SUPPORTED', 'SUPPORT_ENDED', 'UNKNOWN'])
      .meta({
        description:
          'UNKNOWN when the data plane reported no version, or reported one that is not a published release, such as a custom build.',
      }),
    published_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'When the release was published, in epoch milliseconds. Absent when status is UNKNOWN.',
      })
      .exactOptional(),
    supported_until: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'First moment the release is no longer supported, in epoch milliseconds. Absent when status is UNKNOWN.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Whether the release in dataplane_version is still inside its support period, evaluated on every request. This is the age of the release, not its compatibility. Present only when the data plane health UI is enabled for the organization.',
  })

export type DataplaneVersionSupport = z.infer<typeof DataplaneVersionSupportSchema>

export const DataplaneHealthHistoryBucketSchema = z.object({
  bucket_start: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Start of the period in epoch milliseconds.' }),
  status: z
    .enum(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN'])
    .meta({
      description:
        'Worst check-in state reached inside the period. UNKNOWN when the period ends before the first known check-in.',
    }),
})

export type DataplaneHealthHistoryBucket = z.infer<typeof DataplaneHealthHistoryBucketSchema>

export const DataplaneDiagnosticKindSchema = z
  .enum(['SECRET_STORAGE', 'STORAGE_REACHABILITY', 'WORKLOAD_SCHEDULING', 'AUTHENTICATION'])
  .meta({ description: 'Which diagnostic check produced the result.' })

export type DataplaneDiagnosticKind = z.infer<typeof DataplaneDiagnosticKindSchema>

export const DataplaneDiagnosticReadSchema = z
  .object({
    kind: DataplaneDiagnosticKindSchema,
    target_id: z.uuid(),
    target_name: z
      .string()
      .meta({
        description: "Name of the target when Airbyte knows it, such as a secret store's name.",
      })
      .exactOptional(),
    status: DataplaneDiagnosticStatusSchema,
    checked_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When the check finished, in epoch milliseconds.' }),
    updated_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When Airbyte last received this result, in epoch milliseconds.' }),
    error_code: z.string().exactOptional(),
    error_message: z.string().exactOptional(),
    observation: z
      .any()
      .meta({
        description:
          'Details specific to the kind of check, as saved. AUTHENTICATION has association: REGISTERED_CLIENT_ID when the rejected client ID belongs to the data plane, or CLAIMED_DIAGNOSTIC_ID when the client ID matched no data plane and the unauthenticated X-Airbyte-Diagnostics-Dataplane-Id header named this one.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The saved result of one check.' })

export type DataplaneDiagnosticRead = z.infer<typeof DataplaneDiagnosticReadSchema>

export const DataplaneHealthReadSchema = z.object({
  dataplane_id: z.uuid(),
  dataplane_name: z.string(),
  dataplane_group_id: z.uuid(),
  organization_id: z.uuid(),
  status: z.enum(['HEALTHY', 'DEGRADED', 'UNHEALTHY', 'UNKNOWN']),
  last_heartbeat_timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  recent_heartbeats: z.array(HeartbeatRecordSchema).exactOptional(),
  control_plane_version: z.string().exactOptional(),
  dataplane_version: z.string().exactOptional(),
  dataplane_version_support: DataplaneVersionSupportSchema.exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'True when both the dataplane and its dataplane group are enabled.' })
    .exactOptional(),
  health_history: z
    .array(DataplaneHealthHistoryBucketSchema)
    .meta({
      description:
        '48 periods of 15 minutes aligned to the clock (:00, :15, :30, :45 UTC), oldest first. The last period is the current one, graded on the check-ins so far. Present only when the data plane health UI is enabled for the organization.',
    })
    .exactOptional(),
  diagnostics: z
    .array(DataplaneDiagnosticReadSchema)
    .meta({ description: 'Saved result of each diagnostic check the data plane has reported.' })
    .exactOptional(),
  unsupported_diagnostic_kinds: z
    .array(DataplaneDiagnosticKindSchema)
    .meta({
      description:
        "Checks this data plane's version is too old to run. A check with a saved result is never listed.",
    })
    .exactOptional(),
})

export type DataplaneHealthRead = z.infer<typeof DataplaneHealthReadSchema>

export const DataplaneHealthListResponseSchema = z.object({
  dataplanes: z.array(DataplaneHealthReadSchema),
})

export type DataplaneHealthListResponse = z.infer<typeof DataplaneHealthListResponseSchema>

export const DataplaneInitRequestBodySchema = z.object({ client_id: z.string() })

export type DataplaneInitRequestBody = z.infer<typeof DataplaneInitRequestBodySchema>

export const DataplaneInitResponseSchema = z.object({
  dataplane_name: z.string(),
  dataplane_id: z.uuid(),
  dataplane_enabled: z.boolean(),
  dataplane_group_name: z.string(),
  dataplane_group_id: z.uuid(),
  organization_id: z.uuid().exactOptional(),
})

export type DataplaneInitResponse = z.infer<typeof DataplaneInitResponseSchema>

export const RegionCreateRequestSchema = z.object({
  name: z.string(),
  organizationId: z.uuid(),
  enabled: z.boolean().exactOptional(),
})

export type RegionCreateRequest = z.infer<typeof RegionCreateRequestSchema>

export const RegionPatchRequestSchema = z.object({
  name: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type RegionPatchRequest = z.infer<typeof RegionPatchRequestSchema>

export const RegionResponseSchema = z.object({
  regionId: z.uuid(),
  name: z.string(),
  organizationId: z.uuid(),
  enabled: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type RegionResponse = z.infer<typeof RegionResponseSchema>

export const RegionsResponseSchema = z.object({ data: z.array(RegionResponseSchema) })

export type RegionsResponse = z.infer<typeof RegionsResponseSchema>

export const DataplaneCreateRequestSchema = z.object({
  regionId: z.uuid(),
  name: z.string(),
  enabled: z.boolean().exactOptional(),
})

export type DataplaneCreateRequest = z.infer<typeof DataplaneCreateRequestSchema>

export const DataplaneCreateResponseBodySchema = z.object({
  dataplaneId: z.uuid(),
  regionId: z.uuid(),
  clientId: z.string(),
  clientSecret: z.string(),
})

export type DataplaneCreateResponseBody = z.infer<typeof DataplaneCreateResponseBodySchema>

export const DataplanePatchRequestSchema = z.object({
  name: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type DataplanePatchRequest = z.infer<typeof DataplanePatchRequestSchema>

export const DataplaneResponseSchema = z.object({
  dataplaneId: z.uuid(),
  name: z.string(),
  regionId: z.uuid(),
  enabled: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type DataplaneResponse = z.infer<typeof DataplaneResponseSchema>

export const DataplanesResponseSchema = z.object({ data: z.array(DataplaneResponseSchema) })

export type DataplanesResponse = z.infer<typeof DataplanesResponseSchema>

export const EmbeddedWidgetRequestSchema = z.object({
  allowedOrigin: z.string(),
  externalUserId: z.string(),
  organizationId: z.uuid(),
})

export type EmbeddedWidgetRequest = z.infer<typeof EmbeddedWidgetRequestSchema>

export const EmbeddedWidgetResponseSchema = z.object({ token: z.string() })

export type EmbeddedWidgetResponse = z.infer<typeof EmbeddedWidgetResponseSchema>

export const EmbeddedScopedTokenRequestSchema = z.object({ workspaceId: z.uuid() })

export type EmbeddedScopedTokenRequest = z.infer<typeof EmbeddedScopedTokenRequestSchema>

export const EmbeddedScopedTokenResponseSchema = z.object({ token: z.string() })

export type EmbeddedScopedTokenResponse = z.infer<typeof EmbeddedScopedTokenResponseSchema>

export const ServiceAccountTokenRequestBodySchema = z.object({
  service_account_id: z.uuid(),
  secret: z.string(),
})

export type ServiceAccountTokenRequestBody = z.infer<typeof ServiceAccountTokenRequestBodySchema>

export const EmbeddedOrganizationListItemSchema = z.object({
  organizationId: z.uuid(),
  organizationName: z.string(),
  permission: PermissionTypeSchema,
})

export type EmbeddedOrganizationListItem = z.infer<typeof EmbeddedOrganizationListItemSchema>

export const EmbeddedOrganizationsListSchema = z.object({
  organizations: z.array(EmbeddedOrganizationListItemSchema),
})

export type EmbeddedOrganizationsList = z.infer<typeof EmbeddedOrganizationsListSchema>

export const GetSSOConfigRequestBodySchema = z.object({ organizationId: z.uuid() })

export type GetSSOConfigRequestBody = z.infer<typeof GetSSOConfigRequestBodySchema>

export const SSOConfigStatusSchema = z.enum(['draft', 'active'])

export type SSOConfigStatus = z.infer<typeof SSOConfigStatusSchema>

export const SSOConfigReadSchema = z.object({
  organizationId: z.uuid().exactOptional(),
  companyIdentifier: z.string().exactOptional(),
  clientId: z.string().exactOptional(),
  clientSecret: z.string().exactOptional(),
  emailDomains: z.array(z.string()).exactOptional(),
  status: SSOConfigStatusSchema.exactOptional(),
  defaultRole: SSOConfigDefaultRoleSchema.exactOptional(),
})

export type SSOConfigRead = z.infer<typeof SSOConfigReadSchema>

export const CreateSSOConfigRequestBodySchema = z.object({
  organizationId: z.uuid(),
  companyIdentifier: z.string().meta({ description: 'Used to name the keycloak realm' }),
  clientId: z.string(),
  clientSecret: z.string(),
  discoveryUrl: z.url(),
  emailDomain: z.string().exactOptional(),
  status: SSOConfigStatusSchema,
  defaultRole: SSOConfigDefaultRoleSchema.exactOptional(),
})

export type CreateSSOConfigRequestBody = z.infer<typeof CreateSSOConfigRequestBodySchema>

export const DeleteSSOConfigRequestBodySchema = z.object({
  organizationId: z.uuid(),
  companyIdentifier: z.string().meta({ description: 'Matches the keycloak realm to be removed' }),
})

export type DeleteSSOConfigRequestBody = z.infer<typeof DeleteSSOConfigRequestBodySchema>

export const UpdateSSOCredentialsRequestBodySchema = z.object({
  organizationId: z.uuid(),
  clientId: z.string(),
  clientSecret: z.string(),
})

export type UpdateSSOCredentialsRequestBody = z.infer<typeof UpdateSSOCredentialsRequestBodySchema>

export const ValidateSSOTokenRequestBodySchema = z.object({
  organizationId: z.uuid(),
  accessToken: z.string(),
})

export type ValidateSSOTokenRequestBody = z.infer<typeof ValidateSSOTokenRequestBodySchema>

export const ActivateSSOConfigRequestBodySchema = z.object({
  organizationId: z.uuid(),
  emailDomain: z.string().exactOptional(),
})

export type ActivateSSOConfigRequestBody = z.infer<typeof ActivateSSOConfigRequestBodySchema>

export const ScimIdpProviderSchema = z.enum(['okta', 'microsoft_entra_id'])

export type ScimIdpProvider = z.infer<typeof ScimIdpProviderSchema>

export const ScimConfigStatusSchema = z.enum(['not_configured', 'enabled', 'disabled'])

export type ScimConfigStatus = z.infer<typeof ScimConfigStatusSchema>

export const EnableScimRequestBodySchema = z.object({
  organizationId: z.uuid(),
  idpProvider: ScimIdpProviderSchema,
})

export type EnableScimRequestBody = z.infer<typeof EnableScimRequestBodySchema>

export const ScimConfigResponseSchema = z.object({
  status: ScimConfigStatusSchema,
  idpProvider: ScimIdpProviderSchema.exactOptional(),
  scimBaseUrl: z
    .string()
    .meta({ description: 'Absolute Airbyte SCIM endpoint configured in the identity provider.' }),
  available: z
    .boolean()
    .meta({
      description:
        'Whether SCIM is available to this organization (entitlements and rollout gating).',
    }),
  createdAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  updatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'One-time bearer token returned only after initial enable or rotation.' })
    .exactOptional(),
})

export type ScimConfigResponse = z.infer<typeof ScimConfigResponseSchema>

export const AirbyteVersionHeaderParamsSchema = z.string()
export const DiagnosticsDataplaneIdHeaderParamsSchema = z.string()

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
  param: z.object({ sourceId: z.uuid() }),
  json: FusionSearchRequestSchema,
  response: FusionSearchResponseSchema,
})

export const postV1DestinationsDestinationIdSearchHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: FusionSearchRequestSchema,
  response: FusionSearchResponseSchema,
})

export const getV1SourcesSourceIdSearchStatusHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  response: FusionSearchStatusResponseSchema,
})

export const getV1DestinationsDestinationIdSearchStatusHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  response: FusionSearchStatusResponseSchema,
})

export const getV1SourcesSourceIdEnablementHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  response: FusionSourceEnablementReadSchema,
})

export const putV1SourcesSourceIdEnablementHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  json: FusionSourceEnablementUpdateSchema,
  response: FusionSourceEnablementReadSchema,
})

export const postV1SourcesSourceIdEnablementHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  json: FusionSourceEnablementCreateSchema,
  response: FusionSourceEnablementReadSchema,
})

export const deleteV1SourcesSourceIdEnablementHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  response: FusionSourceEnablementReadSchema,
})

export const getV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  response: FusionDestinationEnablementReadSchema,
})

export const putV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: FusionDestinationEnablementUpdateSchema,
  response: FusionDestinationEnablementReadSchema,
})

export const postV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: FusionDestinationEnablementCreateSchema,
  response: FusionDestinationEnablementReadSchema,
})

export const deleteV1DestinationsDestinationIdEnablementHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  response: FusionDestinationEnablementReadSchema,
})

export const getV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  response: FusionConnectionEnablementReadSchema,
})

export const putV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  json: FusionConnectionEnablementUpdateSchema,
  response: FusionConnectionEnablementReadSchema,
})

export const postV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  json: FusionConnectionEnablementCreateSchema,
  response: FusionConnectionEnablementReadSchema,
})

export const deleteV1ConnectionsConnectionIdEnablementHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  response: FusionConnectionEnablementReadSchema,
})

export const postV1ConnectionsResolveEnablementForSyncHandler = defineHandler({
  json: FusionEnablementResolveRequestSchema,
  response: FusionEnablementResolveResponseSchema,
})

export const postV1ConnectionsConnectionIdBackfillHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  json: FusionConnectionBackfillRequestSchema,
  response: FusionConnectionBackfillResponseSchema,
})

export const postV1WorkspacesCreateHandler = defineHandler({
  json: WorkspaceCreateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesCreateIfNotExistHandler = defineHandler({
  json: WorkspaceCreateWithIdSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesDeleteHandler = defineHandler({ json: WorkspaceIdRequestBodySchema })

export const postV1WorkspacesListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesListByOrganizationIdHandler = defineHandler({
  json: ListWorkspacesInOrganizationRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesListByUserIdHandler = defineHandler({
  json: ListWorkspacesByUserRequestBodySchema,
  response: WorkspaceReadListSchema,
})

export const postV1WorkspacesGetAvailableDbtJobsHandler = defineHandler({
  json: WorkspaceGetDbtJobsRequestSchema,
  response: WorkspaceGetDbtJobsResponseSchema,
})

export const postV1WorkspacesGetHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetBySlugHandler = defineHandler({
  json: SlugRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetByConnectionIdHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetByConnectionIdWithTombstoneHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetOrganizationInfoHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: OrganizationInfoReadSchema,
})

export const postV1WorkspacesUpdateHandler = defineHandler({
  json: WorkspaceUpdateSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesUpdateNameHandler = defineHandler({
  json: WorkspaceUpdateNameSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesUpdateOrganizationHandler = defineHandler({
  json: WorkspaceUpdateOrganizationSchema,
  response: WorkspaceReadSchema,
})

export const postV1WorkspacesGetUsageHandler = defineHandler({
  json: WorkspaceUsageRequestBodySchema,
  response: WorkspaceUsageReadSchema,
})

export const postV1WorkspacesGetDataWorkerAvailabilityHandler = defineHandler({
  json: WorkspaceDataWorkerAvailabilityRequestBodySchema,
  response: WorkspaceDataWorkerAvailabilityReadSchema,
})

export const postV1WorkspacesTagFeedbackStatusAsDoneHandler = defineHandler({
  json: WorkspaceGiveFeedbackSchema,
})

export const postV1NotificationsTryHandler = defineHandler({
  json: NotificationSchema,
  response: NotificationReadSchema,
})

export const postV1NotificationsTryWebhookHandler = defineHandler({
  json: NotificationWebhookConfigValidationRequestBodySchema,
  response: NotificationReadSchema,
})

export const postV1SourceDefinitionsUpdateHandler = defineHandler({
  json: SourceDefinitionUpdateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsListHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListLatestHandler = defineHandler({
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsGetHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsDeleteHandler = defineHandler({
  json: SourceDefinitionIdRequestBodySchema,
})

export const postV1SourceDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateSourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdActorDefinitionRequestBodySchema,
  response: SourceDefinitionReadListSchema,
})

export const postV1SourceDefinitionsListEnterpriseSourceStubsHandler = defineHandler({
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1SourceDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1SourceDefinitionsCreateCustomHandler = defineHandler({
  json: CustomSourceDefinitionCreateSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGetForWorkspaceHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGetForScopeHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: SourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsGrantDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: PrivateSourceDefinitionReadSchema,
})

export const postV1SourceDefinitionsRevokeDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
})

export const postV1ActorDefinitionVersionsGetForSourceHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1SourceDefinitionSpecificationsGetHandler = defineHandler({
  json: SourceDefinitionIdWithWorkspaceIdSchema,
  response: SourceDefinitionSpecificationReadSchema,
})

export const postV1SourceDefinitionSpecificationsGetForSourceHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: SourceDefinitionSpecificationReadSchema,
})

export const postV1ActorDefinitionVersionsResolveHandler = defineHandler({
  json: ResolveActorDefinitionVersionRequestBodySchema,
  response: ResolveActorDefinitionVersionResponseSchema,
})

export const postV1ActorDefinitionVersionsGetDefaultHandler = defineHandler({
  json: GetActorDefinitionVersionDefaultRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1ActorDefinitionsCreateHandler = defineHandler({
  json: z.object({
    workspaceId: WorkspaceIdSchema.exactOptional(),
    scopeId: ScopeIdSchema.exactOptional(),
    scopeType: ScopeTypeSchema.exactOptional(),
    actorType: ActorTypeSchema,
    actorDefinition: ActorDefinitionSpecSchema,
  }),
  response: z.object({
    requestId: z
      .string()
      .meta({ description: 'Unique identifier for the async actor definition creation request' }),
  }),
})

export const postV1ActorDefinitionsUpdateHandler = defineHandler({
  json: z.object({
    actorDefinitionId: z.uuid().meta({ description: 'The ID of the actor definition to update' }),
    actorType: ActorTypeSchema,
    name: z
      .string()
      .meta({ description: 'Optional name update (mainly for custom connectors)' })
      .exactOptional(),
    dockerImageTag: z.string().meta({ description: 'The new docker image tag to update to' }),
    resourceRequirements: ScopedResourceRequirementsSchema.exactOptional(),
    workspaceId: WorkspaceIdSchema,
  }),
  response: z.object({
    requestId: z
      .string()
      .meta({ description: 'Unique identifier for the async actor definition update request' }),
  }),
})

export const postV1ActorDefinitionsFinishHandler = defineHandler({
  json: ActorDefinitionFinishRequestSchema,
  response: z.object({
    actorDefinitionId: z
      .uuid()
      .meta({
        description:
          'The ID of the actor definition (returned for create operations, null for updates)',
      })
      .exactOptional(),
    failureReason: FailureReasonSchema.exactOptional(),
  }),
})

export const postV1ActorDefinitionsResultHandler = defineHandler({
  json: z.object({
    requestId: z
      .string()
      .meta({ description: 'The request ID returned from the create or update operation' }),
  }),
  response: z.object({
    status: z
      .enum(['pending', 'running', 'succeeded', 'failed'])
      .meta({ description: 'The status of the operation' }),
    actorDefinitionId: z
      .uuid()
      .meta({
        description:
          'The ID of the actor definition (only present when status is succeeded and operation was create)',
      })
      .exactOptional(),
    failureReason: FailureReasonSchema.exactOptional(),
  }),
})

export const postV1DeclarativeSourceDefinitionsCreateManifestHandler = defineHandler({
  json: DeclarativeSourceDefinitionCreateManifestRequestBodySchema,
})

export const postV1DeclarativeSourceDefinitionsUpdateActiveManifestHandler = defineHandler({
  json: UpdateActiveManifestRequestBodySchema,
})

export const postV1DeclarativeSourceDefinitionsListManifestsHandler = defineHandler({
  json: ListDeclarativeManifestsRequestBodySchema,
  response: DeclarativeManifestsReadListSchema,
})

export const postV1ConnectorBuilderProjectsCreateHandler = defineHandler({
  json: ConnectorBuilderProjectWithWorkspaceIdSchema,
  response: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsPublishHandler = defineHandler({
  json: ConnectorBuilderPublishRequestBodySchema,
  response: SourceDefinitionIdBodySchema,
})

export const postV1ConnectorBuilderProjectsGetBaseImageHandler = defineHandler({
  json: DeclarativeManifestRequestBodySchema,
  response: DeclarativeManifestBaseImageReadSchema,
})

export const postV1ConnectorBuilderProjectsUpdateHandler = defineHandler({
  json: ExistingConnectorBuilderProjectWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsDeleteHandler = defineHandler({
  json: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectorBuilderProjectReadListSchema,
})

export const postV1ConnectorBuilderProjectsGetWithManifestHandler = defineHandler({
  json: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
  response: ConnectorBuilderProjectReadSchema,
})

export const postV1ConnectorBuilderProjectsGetForDefinitionIdHandler = defineHandler({
  json: BuilderProjectForDefinitionRequestBodySchema,
  response: BuilderProjectForDefinitionResponseSchema,
})

export const postV1ConnectorBuilderProjectsUpdateTestingValuesHandler = defineHandler({
  json: ConnectorBuilderProjectTestingValuesUpdateSchema,
  response: ConnectorBuilderProjectTestingValuesSchema,
})

export const postV1ConnectorBuilderProjectsReadStreamHandler = defineHandler({
  json: ConnectorBuilderProjectStreamReadRequestBodySchema,
  response: ConnectorBuilderProjectStreamReadSchema,
})

export const postV1ConnectorBuilderProjectsFullResolveHandler = defineHandler({
  json: ConnectorBuilderProjectFullResolveRequestBodySchema,
  response: ConnectorBuilderResolvedManifestSchema,
})

export const postV1ConnectorBuilderProjectsResolveHandler = defineHandler({
  json: ConnectorBuilderProjectResolveRequestBodySchema,
  response: ConnectorBuilderResolvedManifestSchema,
})

export const postV1ConnectorBuilderProjectsCapabilitiesHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectorBuilderCapabilitiesSchema,
})

export const postV1ConnectorBuilderProjectsForkHandler = defineHandler({
  json: ConnectorBuilderProjectForkRequestBodySchema,
  response: ConnectorBuilderProjectIdWithWorkspaceIdSchema,
})

export const postV1ConnectorBuilderProjectsContributeCheckHandler = defineHandler({
  json: CheckContributionRequestBodySchema,
  response: CheckContributionReadSchema,
})

export const postV1ConnectorBuilderProjectsContributeGenerateHandler = defineHandler({
  json: GenerateContributionRequestBodySchema,
  response: GenerateContributionResponseSchema,
})

export const postV1ConnectorBuilderAssistProcessHandler = defineHandler({
  json: AssistV1ProcessRequestBodySchema,
  response: AssistV1ProcessSchema,
})

export const postV1ConnectorBuilderAssistWarmHandler = defineHandler({
  json: AssistV1ProcessRequestBodySchema,
  response: AssistV1ProcessSchema,
})

export const postV1ConnectorDocumentationGetHandler = defineHandler({
  json: ConnectorDocumentationRequestBodySchema,
  response: ConnectorDocumentationReadSchema,
})

export const postV1SourcesCreateHandler = defineHandler({
  json: SourceCreateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesPartialUpdateHandler = defineHandler({
  json: PartialSourceUpdateSchema,
  response: SourceReadSchema,
})

export const postV1SourcesUpgradeVersionHandler = defineHandler({ json: SourceIdRequestBodySchema })

export const postV1SourcesListHandler = defineHandler({
  json: ActorListCursorPaginatedRequestBodySchema,
  response: SourceReadListSchema,
})

export const postV1SourcesListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: SourceReadListSchema,
})

export const postV1SourcesGetHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: SourceReadSchema,
})

export const postV1SourcesGetWithMetadataHandler = defineHandler({
  json: SourceIdWithSecretCoordinatesRequestBodySchema,
  response: SourceReadWithMetadataSchema,
})

export const postV1SourcesMostRecentSourceActorCatalogHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: ActorCatalogWithUpdatedAtSchema,
})

export const postV1SourcesSearchHandler = defineHandler({
  json: SourceSearchSchema,
  response: SourceReadListSchema,
})

export const postV1SourcesDeleteHandler = defineHandler({ json: SourceIdRequestBodySchema })

export const getV1WorkspacesWorkspaceIdSkillsDocsHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  query: z.object({ id: z.string(), section: z.string().exactOptional() }),
  response: SkillDocsResponseSchema,
})

export const postV1DestinationsDestinationIdExecuteHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: DestinationExecuteRequestSchema,
  response: DestinationExecuteResponseSchema,
})

export const postV1SourcesSourceIdExecuteHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  json: SourceExecuteRequestSchema,
  response: SourceExecuteResponseSchema,
})

export const postV1SourcesCheckConnectionHandler = defineHandler({
  json: SourceIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesCheckConnectionForUpdateHandler = defineHandler({
  json: SourceUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourcesDiscoverSchemaHandler = defineHandler({
  json: SourceDiscoverSchemaRequestBodySchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SourcesApplySchemaChangesHandler = defineHandler({
  json: SourceAutoPropagateChangeSchema,
})

export const postV1SourcesWriteDiscoverCatalogResultHandler = defineHandler({
  json: SourceDiscoverSchemaWriteRequestBodySchema,
  response: DiscoverCatalogResultSchema,
})

export const postV1DestinationsWriteDiscoverCatalogResultHandler = defineHandler({
  json: DestinationDiscoverSchemaWriteRequestBodySchema,
  response: DiscoverCatalogResultSchema,
})

export const postV1DestinationDefinitionsUpdateHandler = defineHandler({
  json: DestinationDefinitionUpdateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsListHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListLatestHandler = defineHandler({
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsGetHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsDeleteHandler = defineHandler({
  json: DestinationDefinitionIdRequestBodySchema,
})

export const postV1DestinationDefinitionsListPrivateHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: PrivateDestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListForWorkspaceHandler = defineHandler({
  json: WorkspaceIdActorDefinitionRequestBodySchema,
  response: DestinationDefinitionReadListSchema,
})

export const postV1DestinationDefinitionsListEnterpriseStubsForWorkspaceHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: EnterpriseConnectorStubsReadListSchema,
})

export const postV1DestinationDefinitionsCreateCustomHandler = defineHandler({
  json: CustomDestinationDefinitionCreateSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGetForWorkspaceHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGetForScopeHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: DestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsGrantDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
  response: PrivateDestinationDefinitionReadSchema,
})

export const postV1DestinationDefinitionsRevokeDefinitionHandler = defineHandler({
  json: ActorDefinitionIdWithScopeSchema,
})

export const postV1ActorDefinitionVersionsGetForDestinationHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: ActorDefinitionVersionReadSchema,
})

export const postV1DestinationDefinitionSpecificationsGetHandler = defineHandler({
  json: DestinationDefinitionIdWithWorkspaceIdSchema,
  response: DestinationDefinitionSpecificationReadSchema,
})

export const postV1DestinationDefinitionSpecificationsGetForDestinationHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: DestinationDefinitionSpecificationReadSchema,
})

export const postV1DestinationsCreateHandler = defineHandler({
  json: DestinationCreateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsPartialUpdateHandler = defineHandler({
  json: PartialDestinationUpdateSchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsUpgradeVersionHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
})

export const postV1DestinationsListHandler = defineHandler({
  json: ActorListCursorPaginatedRequestBodySchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsListPaginatedHandler = defineHandler({
  json: ListResourcesForWorkspacesRequestBodySchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsGetHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: DestinationReadSchema,
})

export const postV1DestinationsDiscoverSchemaHandler = defineHandler({
  json: DestinationDiscoverSchemaRequestBodySchema,
  response: DestinationDiscoverReadSchema,
})

export const postV1DestinationsGetCatalogForConnectionHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: DestinationDiscoverReadSchema,
})

export const postV1DestinationsSearchHandler = defineHandler({
  json: DestinationSearchSchema,
  response: DestinationReadListSchema,
})

export const postV1DestinationsCheckConnectionHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsCheckConnectionForUpdateHandler = defineHandler({
  json: DestinationUpdateSchema,
  response: CheckConnectionReadSchema,
})

export const postV1DestinationsDeleteHandler = defineHandler({
  json: DestinationIdRequestBodySchema,
})

export const postV1ConnectionsCreateHandler = defineHandler({
  json: ConnectionCreateSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsUpdateHandler = defineHandler({
  json: ConnectionUpdateSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsUpdateWithReasonHandler = defineHandler({
  json: ConnectionUpdateWithReasonSchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsListHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsListPaginatedHandler = defineHandler({
  json: ListConnectionsForWorkspacesRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsListAllHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsStatusHandler = defineHandler({
  json: ConnectionStatusesRequestBodySchema,
  response: ConnectionStatusesReadSchema,
})

export const postV1ConnectionsSyncProgressHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionSyncProgressReadSchema,
})

export const postV1ConnectionsHistoryUptimeHandler = defineHandler({
  json: ConnectionUptimeHistoryRequestBodySchema,
  response: ConnectionUptimeHistoryReadSchema,
})

export const postV1ConnectionsHistoryDataHandler = defineHandler({
  json: ConnectionDataHistoryRequestBodySchema,
  response: ConnectionUptimeHistoryReadSchema,
})

export const postV1ConnectionsStreamHistoryHandler = defineHandler({
  json: ConnectionStreamHistoryRequestBodySchema,
  response: ConnectionStreamHistoryReadSchema,
})

export const postV1ConnectionsEventsGetHandler = defineHandler({
  json: ConnectionEventIdRequestBodySchema,
  response: ConnectionEventWithDetailsSchema,
})

export const postV1ConnectionsEventsListHandler = defineHandler({
  json: ConnectionEventsRequestBodySchema,
  response: ConnectionEventListSchema,
})

export const postV1ConnectionsEventsListMinimalHandler = defineHandler({
  json: ConnectionEventsListMinimalRequestBodySchema,
  response: ConnectionEventListMinimalSchema,
})

export const postV1ConnectionsEventsBackfillHandler = defineHandler({
  json: ConnectionEventsBackfillRequestBodySchema,
})

export const postV1ConnectionsEventsListForJobHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: ConnectionEventListSchema,
})

export const postV1ConnectionsLastJobPerStreamHandler = defineHandler({
  json: ConnectionLastJobPerStreamRequestBodySchema,
  response: ConnectionLastJobPerStreamReadSchema,
})

export const postV1ConnectionsGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsGetForJobHandler = defineHandler({
  json: ConnectionAndJobIdRequestBodySchema,
  response: ConnectionReadSchema,
})

export const postV1ConnectionsListByActorDefinitionHandler = defineHandler({
  json: ActorDefinitionRequestBodySchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsApplySchemaChangesHandler = defineHandler({
  json: ConnectionAutoPropagateSchemaChangeSchema,
  response: ConnectionAutoPropagateResultSchema,
})

export const postV1ConnectionsPostprocessDiscoveredCatalogHandler = defineHandler({
  json: PostprocessDiscoveredCatalogRequestBodySchema,
  response: PostprocessDiscoveredCatalogResultSchema,
})

export const postV1ConnectionsGetContextHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionContextReadSchema,
})

export const postV1StateGetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateSchema,
})

export const postV1StateCreateOrUpdateHandler = defineHandler({
  json: ConnectionStateCreateOrUpdateSchema,
  response: ConnectionStateSchema,
})

export const postV1StateCreateOrUpdateSafeHandler = defineHandler({
  json: ConnectionStateCreateOrUpdateSchema,
  response: ConnectionStateSchema,
})

export const postV1ConnectionsSearchHandler = defineHandler({
  json: ConnectionSearchSchema,
  response: ConnectionReadListSchema,
})

export const postV1ConnectionsDeleteHandler = defineHandler({ json: ConnectionIdRequestBodySchema })

export const postV1ConnectionsSyncHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsResetHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsClearHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsAutoDisableHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1ConnectionsClearStreamHandler = defineHandler({
  json: ConnectionStreamRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsResetStreamHandler = defineHandler({
  json: ConnectionStreamRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1ConnectionsRefreshHandler = defineHandler({
  json: ConnectionStreamRefreshRequestBodySchema,
  response: JobReadResponseSchema,
})

export const postV1OperationsCheckHandler = defineHandler({
  json: OperatorConfigurationSchema,
  response: CheckOperationReadSchema,
})

export const postV1OperationsCreateHandler = defineHandler({
  json: OperationCreateSchema,
  response: OperationReadSchema,
})

export const postV1OperationsUpdateHandler = defineHandler({
  json: OperationUpdateSchema,
  response: OperationReadSchema,
})

export const postV1OperationsListHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: OperationReadListSchema,
})

export const postV1OperationsGetHandler = defineHandler({
  json: OperationIdRequestBodySchema,
  response: OperationReadSchema,
})

export const postV1OperationsDeleteHandler = defineHandler({ json: OperationIdRequestBodySchema })

export const postV1SchedulerSourcesCheckConnectionHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SchedulerSourcesDiscoverSchemaHandler = defineHandler({
  json: SourceCoreConfigSchema,
  response: SourceDiscoverSchemaReadSchema,
})

export const postV1SchedulerDestinationsCheckConnectionHandler = defineHandler({
  json: DestinationCoreConfigSchema,
  response: CheckConnectionReadSchema,
})

export const postV1SourceOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideSourceOauthParamsRequestBodySchema,
})

export const postV1SourceOauthsGetConsentUrlHandler = defineHandler({
  json: SourceOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1SourceOauthsGetEmbeddedConsentUrlHandler = defineHandler({
  json: EmbeddedSourceOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1ConnectorBuilderProjectsGetOauthConsentUrlHandler = defineHandler({
  json: BuilderProjectOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1SourceOauthsCompleteOauthHandler = defineHandler({
  json: CompleteSourceOauthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1ConnectorBuilderProjectsCompleteOauthHandler = defineHandler({
  json: CompleteConnectorBuilderProjectOauthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1SourceOauthsRevokeHandler = defineHandler({
  json: RevokeSourceOauthTokensRequestSchema,
})

export const postV1SourceOauthsGetScopesHandler = defineHandler({
  json: SourceOAuthScopesRequestSchema,
  response: SourceOAuthScopesReadSchema,
})

export const postV1DestinationOauthsGetConsentUrlHandler = defineHandler({
  json: DestinationOauthConsentRequestSchema,
  response: OAuthConsentReadSchema,
})

export const postV1DestinationOauthsCompleteOauthHandler = defineHandler({
  json: CompleteDestinationOAuthRequestSchema,
  response: CompleteOAuthResponseSchema,
})

export const postV1DestinationOauthsOauthParamsCreateHandler = defineHandler({
  json: SetInstancewideDestinationOauthParamsRequestBodySchema,
})

export const postV1WebBackendCheckUpdatesHandler = defineHandler({
  response: WebBackendCheckUpdatesReadSchema,
})

export const postV1WebBackendMappersValidateHandler = defineHandler({
  json: WebBackendValidateMappersRequestBodySchema,
  response: WebBackendValidateMappersResponseSchema,
})

export const postV1WebBackendConnectionsListHandler = defineHandler({
  json: WebBackendConnectionListRequestBodySchema,
  response: WebBackendConnectionReadListSchema,
})

export const postV1WebBackendConnectionsStatusCountsHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WebBackendConnectionStatusCountsSchema,
})

export const postV1WebBackendConnectionsGetHandler = defineHandler({
  json: WebBackendConnectionRequestBodySchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsCreateHandler = defineHandler({
  json: WebBackendConnectionCreateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendConnectionsUpdateHandler = defineHandler({
  json: WebBackendConnectionUpdateSchema,
  response: WebBackendConnectionReadSchema,
})

export const postV1WebBackendDescribeCronExpressionHandler = defineHandler({
  json: WebBackendDescribeCronExpressionRequestBodySchema,
  response: WebBackendCronExpressionDescriptionSchema,
})

export const postV1WebBackendStateGetTypeHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: ConnectionStateTypeSchema,
})

export const postV1WebBackendWorkspaceStateHandler = defineHandler({
  json: WebBackendWorkspaceStateSchema,
  response: WebBackendWorkspaceStateResultSchema,
})

export const getV1WebBackendConfigHandler = defineHandler({ response: WebappConfigResponseSchema })

export const postV1JobsCreateHandler = defineHandler({
  json: JobCreateSchema,
  response: JobInfoReadSchema,
})

export const postV1JobsJobSuccessWithAttemptNumberHandler = defineHandler({
  json: z.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    standardSyncOutput: z
      .object({})
      .meta({
        description: 'Absent when the attempt produced no output; the attempt still succeeds.',
      })
      .exactOptional(),
  }),
  response: InternalOperationResultSchema,
})

export const postV1JobsListHandler = defineHandler({
  json: JobListRequestBodySchema,
  response: JobReadListSchema,
})

export const postV1JobsListForWorkspacesHandler = defineHandler({
  json: JobListForWorkspacesRequestBodySchema,
  response: JobReadListSchema,
})

export const postV1JobsGetHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetLastReplicationJobHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobOptionalReadSchema,
})

export const postV1JobsGetLastReplicationJobWithCancelHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: JobOptionalReadSchema,
})

export const postV1JobsGetWithoutLogsHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetLightHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoLightReadSchema,
})

export const postV1JobsCancelHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobInfoReadSchema,
})

export const postV1JobsGetDebugInfoHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobDebugInfoReadSchema,
})

export const postV1JobsGetInputHandler = defineHandler({
  json: SyncInputSchema,
  response: SyncJobInputReadSchema,
})

export const postV1JobsFailNonTerminalHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
})

export const postV1JobsReportJobStartHandler = defineHandler({
  json: z.object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsSetJobQueuedHandler = defineHandler({
  json: z.object({ jobId: JobIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsCancelQueuedJobHandler = defineHandler({
  json: z.object({ jobId: JobIdSchema }),
  response: InternalOperationResultSchema,
})

export const postV1JobsCheckDataWorkerCapacityHandler = defineHandler({
  json: z.object({
    jobId: JobIdSchema,
    connectionId: ConnectionIdSchema,
    organizationId: OrganizationIdSchema,
  }),
  response: CheckDataWorkerCapacityReadSchema,
})

export const postV1JobsGetWebhookConfigHandler = defineHandler({
  json: z.object({
    jobId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  }),
  response: z.object({ value: z.string() }),
})

export const postV1JobsJobFailureHandler = defineHandler({
  json: z.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    reason: z.string().meta({ description: 'Reason of the failure' }),
  }),
  response: InternalOperationResultSchema,
})

export const postV1JobsDeleteStreamResetRecordsHandler = defineHandler({
  json: z.object({ connectionId: ConnectionIdSchema, jobId: JobIdSchema }),
})

export const postV1JobsExplainHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: JobExplainReadSchema,
})

export const postV1JobsEvaluateOutlierHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1JobsFinalizeHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1UsersGetHandler = defineHandler({
  json: UserIdRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetByAuthIdHandler = defineHandler({
  json: UserAuthIdRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetByEmailHandler = defineHandler({
  json: UserEmailRequestBodySchema,
  response: UserReadSchema,
})

export const postV1UsersGetOrCreateByAuthIdHandler = defineHandler({
  json: UserAuthIdRequestBodySchema,
  response: UserGetOrCreateByAuthIdResponseSchema,
})

export const postV1UsersUpdateHandler = defineHandler({
  json: UserUpdateSchema,
  response: UserReadSchema,
})

export const postV1UsersDeleteHandler = defineHandler({ json: UserIdRequestBodySchema })

export const postV1UsersListAccessInfoByWorkspaceIdHandler = defineHandler({
  json: WorkspaceIdRequestBodySchema,
  response: WorkspaceUserAccessInfoReadListSchema,
})

export const postV1UsersListByOrganizationIdHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationUserReadListSchema,
})

export const postV1UsersListInstanceAdminHandler = defineHandler({
  response: UserWithPermissionInfoReadListSchema,
})

export const postV1PermissionsCreateHandler = defineHandler({
  json: PermissionCreateSchema,
  response: PermissionReadSchema,
})

export const postV1PermissionsGetHandler = defineHandler({
  json: PermissionIdRequestBodySchema,
  response: PermissionReadSchema,
})

export const postV1PermissionsCheckHandler = defineHandler({
  json: PermissionCheckRequestSchema,
  response: PermissionCheckReadSchema,
})

export const postV1PermissionsCheckMultipleWorkspacesHandler = defineHandler({
  json: PermissionsCheckMultipleWorkspacesRequestSchema,
  response: PermissionCheckReadSchema,
})

export const postV1PermissionsUpdateHandler = defineHandler({ json: PermissionUpdateSchema })

export const postV1SecretsPersistenceConfigGetHandler = defineHandler({
  json: SecretPersistenceConfigGetRequestBodySchema,
  response: SecretPersistenceConfigSchema,
})

export const postV1SecretsPersistenceConfigCreateOrUpdateHandler = defineHandler({
  json: CreateOrUpdateSecretsPersistenceConfigRequestBodySchema,
})

export const postV1SecretStorageCreateHandler = defineHandler({
  json: SecretStorageCreateRequestBodySchema,
  response: SecretStorageReadSchema,
})

export const postV1SecretStorageListHandler = defineHandler({
  json: SecretStorageListRequestBodySchema,
  response: SecretStorageReadListSchema,
})

export const postV1SecretStorageDeleteHandler = defineHandler({
  json: SecretStorageIdRequestBodySchema,
})

export const postV1SecretStorageGetHandler = defineHandler({
  json: SecretStorageIdRequestBodySchema,
  response: SecretStorageReadSchema,
})

export const postV1SecretStorageMigrateHandler = defineHandler({
  json: MigrateSecretStorageRequestBodySchema,
})

export const postV1PermissionsDeleteHandler = defineHandler({ json: PermissionIdRequestBodySchema })

export const postV1PermissionsDeleteUserFromWorkspaceHandler = defineHandler({
  json: PermissionDeleteUserFromWorkspaceRequestBodySchema,
})

export const postV1PermissionsListByUserHandler = defineHandler({
  json: UserIdRequestBodySchema,
  response: PermissionReadListSchema,
})

export const getV1HealthHandler = defineHandler({ response: HealthCheckReadSchema })

export const getV1OpenapiHandler = defineHandler({})

export const postV1AttemptCreateNewAttemptNumberHandler = defineHandler({
  json: z.object({ jobId: JobIdSchema }),
  response: z.object({ attemptNumber: AttemptNumberSchema }),
})

export const postV1AttemptSaveStreamMetadataHandler = defineHandler({
  json: SaveStreamAttemptMetadataRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSaveStatsHandler = defineHandler({
  json: SaveStatsRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptSaveSyncConfigHandler = defineHandler({
  json: SaveAttemptSyncConfigRequestBodySchema,
  response: InternalOperationResultSchema,
})

export const postV1AttemptFailHandler = defineHandler({
  json: z.object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    failureSummary: z
      .object({})
      .meta({ description: 'Attempt failure summary serialized as a raw object' })
      .exactOptional(),
    standardSyncOutput: z
      .object({})
      .meta({ description: 'Sync output serialized as a raw object' })
      .exactOptional(),
  }),
})

export const postV1AttemptGetCombinedStatsHandler = defineHandler({
  json: GetAttemptStatsRequestBodySchema,
  response: AttemptStatsSchema,
})

export const postV1AttemptGetForJobHandler = defineHandler({
  json: GetAttemptStatsRequestBodySchema,
  response: AttemptInfoReadSchema,
})

export const postV1StreamStatusesListHandler = defineHandler({
  json: StreamStatusListRequestBodySchema,
  response: StreamStatusReadListSchema,
})

export const postV1StreamStatusesLatestPerRunStateHandler = defineHandler({
  json: ConnectionIdRequestBodySchema,
  response: StreamStatusReadListSchema,
})

export const postV1StreamStatusesCreateHandler = defineHandler({
  json: StreamStatusCreateRequestBodySchema,
  response: StreamStatusReadSchema,
})

export const postV1StreamStatusesUpdateHandler = defineHandler({
  json: StreamStatusUpdateRequestBodySchema,
  response: StreamStatusReadSchema,
})

export const getV1InstanceConfigurationHandler = defineHandler({
  response: InstanceConfigurationResponseSchema,
})

export const postV1InstanceConfigurationSetupHandler = defineHandler({
  json: InstanceConfigurationSetupRequestBodySchema,
  response: InstanceConfigurationResponseSchema,
})

export const postV1JobsRetryStatesCreateOrUpdateHandler = defineHandler({
  json: JobRetryStateRequestBodySchema,
})

export const postV1JobsRetryStatesGetHandler = defineHandler({
  json: JobIdRequestBodySchema,
  response: RetryStateReadSchema,
})

export const postV1JobsDidPreviousJobSucceedHandler = defineHandler({
  json: ConnectionJobRequestBodySchema,
  response: BooleanReadSchema,
})

export const postV1JobsPersistCancellationHandler = defineHandler({
  json: PersistCancelJobRequestBodySchema,
})

export const postV1BillingCustomerPortalHandler = defineHandler({
  json: CustomerPortalRequestBodySchema,
  response: CustomerPortalReadSchema,
})

export const postV1BillingBackfillUsageHandler = defineHandler({
  json: BillingBackfillUsageRequestSchema,
})

export const postV1BillingHandleWebhookHandler = defineHandler({ json: BillingEventSchema })

export const postV1BillingListInvoicesHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ListInvoicesReadSchema,
})

export const postV1BillingPaymentInformationHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: PaymentInformationReadSchema,
})

export const postV1BillingSubscriptionInfoHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationSubscriptionInfoReadSchema,
})

export const postV1BillingTrialStatusHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationTrialStatusReadSchema,
})

export const postV1BillingCancelSubscriptionHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: CancelSubscriptionReadSchema,
})

export const postV1BillingUnscheduleCancelSubscriptionHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1BillingUnschedulePlanChangeHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1BillingDisableDelinquentWorkspacesHandler = defineHandler({})

export const postV1BillingNotificationSettingsGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: BillingNotificationSettingsReadSchema,
})

export const postV1BillingNotificationSettingsUpdateHandler = defineHandler({
  json: BillingNotificationSettingsUpdateRequestBodySchema,
  response: BillingNotificationSettingsReadSchema,
})

export const getV1OrganizationPaymentConfigOrganizationIdHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: OrganizationPaymentConfigReadSchema,
})

export const postV1OrganizationPaymentConfigHandler = defineHandler({
  json: OrganizationPaymentConfigUpdateRequestBodySchema,
  response: OrganizationPaymentConfigReadSchema,
})

export const postV1OrganizationPaymentConfigOrganizationIdEndGracePeriodHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
})

export const postV1OrganizationsGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsGetSemanticSearchEnablementHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationSemanticSearchEnablementReadSchema,
})

export const postV1OrganizationsUpdateSemanticSearchEnablementHandler = defineHandler({
  json: OrganizationSemanticSearchEnablementUpdateRequestBodySchema,
  response: OrganizationSemanticSearchEnablementReadSchema,
})

export const postV1OrganizationsOnboardingUpdateHandler = defineHandler({
  json: OrganizationOnboardingStatusUpdateRequestBodySchema,
  response: OrganizationOnboardingStatusReadSchema,
})

export const postV1OrganizationsOnboardingSendMobileHandoffEmailHandler = defineHandler({
  json: OrganizationOnboardingMobileHandoffEmailRequestBodySchema,
})

export const postV1OrganizationsCreateHandler = defineHandler({
  json: OrganizationCreateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsUpdateHandler = defineHandler({
  json: OrganizationUpdateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsAgenticStatusHandler = defineHandler({
  json: OrganizationAgenticStatusUpdateRequestBodySchema,
  response: OrganizationReadSchema,
})

export const postV1OrganizationsDeleteHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1OrganizationsListByUserIdHandler = defineHandler({
  json: ListOrganizationsByUserRequestBodySchema,
  response: OrganizationReadListSchema,
})

export const postV1OrganizationsGetUsageHandler = defineHandler({
  json: OrganizationUsageRequestBodySchema,
  response: OrganizationUsageReadSchema,
})

export const postV1OrganizationsGetDataWorkerUsageHandler = defineHandler({
  json: OrganizationDataWorkerUsageRequestBodySchema,
  response: OrganizationDataWorkerUsageReadSchema,
})

export const postV1OrganizationsListSummariesHandler = defineHandler({
  json: ListOrganizationSummariesRequestBodySchema,
  response: ListOrganizationSummariesResponseSchema,
})

export const postV1OrganizationsGetOrganizationInfoHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: OrganizationInfoReadSchema,
})

export const postV1GroupsListHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: GroupReadListSchema,
})

export const postV1GroupsGetHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupReadSchema,
})

export const postV1GroupsCreateHandler = defineHandler({
  json: GroupCreateSchema,
  response: GroupReadSchema,
})

export const postV1GroupsUpdateHandler = defineHandler({
  json: GroupUpdateSchema,
  response: GroupReadSchema,
})

export const postV1GroupsDeleteHandler = defineHandler({ json: GroupIdRequestBodySchema })

export const postV1GroupsListMembersHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupMemberReadListSchema,
})

export const postV1GroupsAddMemberHandler = defineHandler({
  json: GroupMemberRequestBodySchema,
  response: GroupMemberReadSchema,
})

export const postV1GroupsRemoveMemberHandler = defineHandler({ json: GroupMemberRequestBodySchema })

export const postV1GroupPermissionsListHandler = defineHandler({
  json: GroupIdRequestBodySchema,
  response: GroupPermissionReadListSchema,
})

export const postV1GroupPermissionsCreateHandler = defineHandler({
  json: GroupPermissionCreateSchema,
  response: GroupPermissionReadSchema,
})

export const postV1GroupPermissionsDeleteHandler = defineHandler({
  json: GroupPermissionIdRequestBodySchema,
})

export const postV1DomainVerificationsListPendingHandler = defineHandler({
  response: DomainVerificationListResponseSchema,
})

export const postV1DomainVerificationsCheckHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1DeploymentMetadataHandler = defineHandler({
  response: DeploymentMetadataReadSchema,
})

export const postV1ApplicationsListHandler = defineHandler({ response: ApplicationReadListSchema })

export const postV1ApplicationsDeleteHandler = defineHandler({
  json: ApplicationIdRequestBodySchema,
})

export const postV1ApplicationsCreateHandler = defineHandler({
  json: ApplicationCreateSchema,
  response: ApplicationReadSchema,
})

export const postV1ApplicationsTokenHandler = defineHandler({
  json: ApplicationTokenRequestSchema,
  response: AccessTokenSchema,
})

export const postV1ScopedConfigurationListHandler = defineHandler({
  json: ScopedConfigurationListRequestBodySchema,
  response: ScopedConfigurationListResponseSchema,
})

export const postV1ScopedConfigurationGetContextHandler = defineHandler({
  json: ScopedConfigurationContextRequestBodySchema,
  response: ScopedConfigurationContextResponseSchema,
})

export const postV1ScopedConfigurationCreateHandler = defineHandler({
  json: ScopedConfigurationCreateRequestBodySchema,
  response: ScopedConfigurationCreateResponseSchema,
})

export const postV1ScopedConfigurationGetHandler = defineHandler({
  json: ScopedConfigurationReadRequestBodySchema,
  response: ScopedConfigurationReadResponseSchema,
})

export const postV1ScopedConfigurationUpdateHandler = defineHandler({
  json: ScopedConfigurationUpdateRequestBodySchema,
  response: ScopedConfigurationUpdateResponseSchema,
})

export const postV1ScopedConfigurationDeleteHandler = defineHandler({
  json: ScopedConfigurationDeleteRequestBodySchema,
  response: ScopedConfigurationDeleteResponseSchema,
})

export const postV1ConnectorRolloutListHandler = defineHandler({
  json: ConnectorRolloutListRequestBodySchema,
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutListByActorDefinitionIdHandler = defineHandler({
  json: ConnectorRolloutListByActorDefinitionIdRequestBodySchema,
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutListAllHandler = defineHandler({
  response: ConnectorRolloutListResponseSchema,
})

export const postV1ConnectorRolloutGetHandler = defineHandler({
  json: ConnectorRolloutReadRequestBodySchema,
  response: ConnectorRolloutReadResponseSchema,
})

export const postV1ConnectorRolloutGetActorSyncInfoHandler = defineHandler({
  json: ConnectorRolloutGetActorSyncInfoRequestBodySchema,
  response: ConnectorRolloutActorSyncInfoResponseSchema,
})

export const postV1ConnectorRolloutStartHandler = defineHandler({
  json: ConnectorRolloutStartRequestBodySchema,
  response: ConnectorRolloutStartResponseSchema,
})

export const postV1ConnectorRolloutRolloutHandler = defineHandler({
  json: ConnectorRolloutRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1ConnectorRolloutUpdateStateHandler = defineHandler({
  json: ConnectorRolloutUpdateStateRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1ConnectorRolloutFinalizeHandler = defineHandler({
  json: ConnectorRolloutFinalizeRequestBodySchema,
  response: ConnectorRolloutFinalizeResponseSchema,
})

export const postV1ConnectorRolloutManualStartHandler = defineHandler({
  json: ConnectorRolloutManualStartRequestBodySchema,
  response: ConnectorRolloutStartResponseSchema,
})

export const postV1ConnectorRolloutManualRolloutHandler = defineHandler({
  json: ConnectorRolloutManualRolloutRequestBodySchema,
  response: ConnectorRolloutManualRolloutResponseSchema,
})

export const postV1ConnectorRolloutManualFinalizeHandler = defineHandler({
  json: ConnectorRolloutManualFinalizeRequestBodySchema,
  response: ConnectorRolloutManualFinalizeResponseSchema,
})

export const postV1ConnectorRolloutManualPauseHandler = defineHandler({
  json: ConnectorRolloutUpdateStateRequestBodySchema,
  response: ConnectorRolloutResponseSchema,
})

export const postV1EntitlementsIsEntitledHandler = defineHandler({
  json: OrganizationIsEntitledRequestBodySchema,
  response: OrganizationIsEntitledResponseSchema,
})

export const postV1EntitlementsGetEntitlementsHandler = defineHandler({
  json: GetEntitlementsByOrganizationIdRequestBodySchema,
  response: GetEntitlementsByOrganizationIdResponseSchema,
})

export const postV1EntitlementsListPlansHandler = defineHandler({
  response: ListAllEntitlementPlansResponseSchema,
})

export const postV1EntitlementsUpdatePlanHandler = defineHandler({
  json: UpdateOrganizationEntitlementPlanRequestBodySchema,
  response: UpdateOrganizationEntitlementPlanResponseSchema,
})

export const postV1UserInvitationsCreateHandler = defineHandler({
  json: UserInvitationCreateRequestBodySchema,
  response: UserInvitationCreateResponseSchema,
})

export const getV1UserInvitationsByCodeInviteCodeHandler = defineHandler({
  param: z.object({ inviteCode: z.string() }),
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsListPendingHandler = defineHandler({
  json: UserInvitationListRequestBodySchema,
  response: z.array(UserInvitationAdminReadSchema),
})

export const postV1UserInvitationsAcceptHandler = defineHandler({
  json: InviteCodeRequestBodySchema,
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsDeclineHandler = defineHandler({
  json: InviteCodeRequestBodySchema,
  response: UserInvitationReadSchema,
})

export const postV1UserInvitationsCancelHandler = defineHandler({
  json: UserInvitationCancelRequestBodySchema,
  response: UserInvitationAdminReadSchema,
})

export const postV1TagsListHandler = defineHandler({
  json: TagListRequestBodySchema,
  response: z.array(TagSchema),
})

export const postV1TagsUpdateHandler = defineHandler({
  json: TagUpdateRequestBodySchema,
  response: TagSchema,
})

export const postV1TagsDeleteHandler = defineHandler({
  json: TagDeleteRequestBodySchema,
  response: TagSchema,
})

export const postV1TagsCreateHandler = defineHandler({
  json: TagCreateRequestBodySchema,
  response: TagSchema,
})

export const postV1DiagnosticToolGenerateReportHandler = defineHandler({
  json: DiagnosticReportRequestBodySchema,
})

export const postV1SignalHandler = defineHandler({ json: SignalInputSchema })

export const postV1CatalogsDiffHandler = defineHandler({
  json: z.object({
    current_catalog_id: z.uuid().meta({ description: 'The ID of the current catalog' }),
    new_catalog_id: z.uuid().meta({ description: 'The ID of the new catalog' }),
    connection_id: z
      .uuid()
      .meta({
        description:
          'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
      })
      .exactOptional(),
    persist_changes: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
      })
      .exactOptional(),
  }),
  response: z.object({
    catalog_diff: CatalogDiffSchema,
    schema_change: SchemaChangeSchema,
    merged_catalog: AirbyteCatalogSchema.meta({
      description:
        "The new catalog merged with the connection's configuration. Only included when connection_id is provided in the request.",
    }).exactOptional(),
  }),
})

export const postV1CommandsRunCheckHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'a command id which acts as an idempotency key.' }),
    workspace_id: z.uuid().exactOptional(),
    actor_id: z.uuid().exactOptional(),
    actor_definition_id: z.uuid().exactOptional(),
    config: z.object({}).exactOptional(),
    job_id: z.string().meta({ description: 'internal usage' }).exactOptional(),
    attempt_number: AttemptNumberSchema.exactOptional(),
    priority: z.string().meta({ description: 'internal usage' }).exactOptional(),
    signal_input: z.string().meta({ description: 'internal usage' }).exactOptional(),
  }),
  response: z.object({ id: z.string() }),
})

export const postV1CommandsRunDiscoverHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'a command id which acts as an idempotency key.' }),
    actor_id: z.uuid(),
    jobId: z.string().meta({ description: 'internal usage' }).exactOptional(),
    attemptNumber: AttemptNumberSchema.meta({ description: 'internal usage' }).exactOptional(),
    priority: z.string().meta({ description: 'internal usage' }).exactOptional(),
    signal_input: z.string().meta({ description: 'internal usage' }).exactOptional(),
  }),
  response: z.object({ id: z.string() }),
})

export const postV1CommandsRunConnectHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'a command id which acts as an idempotency key.' }),
    workspace_id: z.uuid(),
    host: z.string().min(1).max(253),
    port: z.int().min(1).max(65535),
  }),
  response: z.object({ id: z.string() }),
})

export const postV1CommandsRunReplicateHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'a command id which acts as an idempotency key.' }),
    connection_id: z.uuid(),
    job_id: z.string().meta({ description: 'internal usage' }),
    attempt_number: AttemptNumberSchema.meta({ description: 'internal usage' }),
    applied_catalog_diff: CatalogDiffSchema.meta({ description: 'internal usage' }).exactOptional(),
    signal_input: z.string().meta({ description: 'internal usage' }).exactOptional(),
  }),
  response: z.object({ id: z.string() }),
})

export const postV1CommandsRunSpecHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'a command id which acts as an idempotency key.' }),
    workspace_id: z.uuid(),
    docker_image: z
      .string()
      .meta({ description: 'the docker image (without tag) for a custom connector' })
      .exactOptional(),
    docker_image_tag: z.string().meta({ description: 'the docker image tag' }),
    actor_definition_id: z
      .uuid()
      .meta({ description: 'the actor definition id for a registered connector' })
      .exactOptional(),
    signal_input: z.string().meta({ description: 'internal usage' }).exactOptional(),
  }),
  response: z.object({ id: z.string() }),
})

export const postV1CommandsOutputCheckHandler = defineHandler({
  json: z.object({ id: z.string(), with_logs: z.boolean().default(false).exactOptional() }),
  response: z.object({
    id: z.string(),
    status: z.enum(['succeeded', 'failed']).exactOptional(),
    connectorConfigurationUpdated: z.boolean().exactOptional(),
    message: z.string().exactOptional(),
    failureReason: FailureReasonSchema.exactOptional(),
    logs: JobLogsSchema.exactOptional(),
  }),
})

export const postV1CommandsOutputConnectHandler = defineHandler({
  json: z.object({ id: z.string() }),
  response: z.object({
    id: z.string(),
    reachable: z.boolean(),
    error_code: z.enum(['none', 'dns_failed', 'connection_refused', 'timeout', 'unknown']),
    message: z.string(),
    resolved_addresses: z.array(z.string()),
    connect_latency_ms: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    failure_reason: FailureReasonSchema.meta({
      description:
        'Only set when the command failed for platform reasons rather than producing a probe result.',
    }).exactOptional(),
  }),
})

export const postV1CommandsOutputDiscoverHandler = defineHandler({
  json: z.object({ id: z.string(), with_logs: z.boolean().default(false).exactOptional() }),
  response: z.object({
    id: z.string(),
    status: z.enum(['succeeded', 'failed']).exactOptional(),
    catalog: AirbyteCatalogSchema.exactOptional(),
    catalogId: z.uuid().exactOptional(),
    destinationCatalog: DestinationCatalogSchema.exactOptional(),
    catalogDiff: CatalogDiffSchema.exactOptional(),
    failureReason: FailureReasonSchema.exactOptional(),
    logs: JobLogsSchema.exactOptional(),
  }),
})

export const postV1CommandsOutputReplicateHandler = defineHandler({
  json: z.object({ id: z.string() }),
  response: z.object({
    id: z.string(),
    attempt_summary: z.object({}).exactOptional(),
    failures: z.array(FailureReasonSchema).exactOptional(),
    catalog: AirbyteCatalogSchema.exactOptional(),
  }),
})

export const postV1CommandsOutputSpecHandler = defineHandler({
  json: z.object({ id: z.string(), with_logs: z.boolean().default(false).exactOptional() }),
  response: z.object({
    id: z.string(),
    status: z.enum(['succeeded', 'failed']).exactOptional(),
    spec: z.object({}).exactOptional(),
    failureReason: FailureReasonSchema.exactOptional(),
    logs: JobLogsSchema.exactOptional(),
  }),
})

export const postV1CommandsStatusHandler = defineHandler({
  json: z.object({ id: z.string() }),
  response: z.object({
    id: z.string(),
    status: z.enum(['pending', 'running', 'completed', 'cancelled']).exactOptional(),
  }),
})

export const postV1CommandsGetHandler = defineHandler({
  json: z.object({ id: z.string() }),
  response: z.object({
    id: z.string(),
    workload_id: z.string(),
    command_type: z.string(),
    command_input: z.string(),
    workspace_id: z.uuid(),
    organization_id: z.uuid(),
    created_at: z.iso.datetime({ offset: true }),
    updated_at: z.iso.datetime({ offset: true }),
  }),
})

export const postV1CommandsCancelHandler = defineHandler({
  json: z.object({ id: z.string() }),
  response: z.object({ id: z.string() }),
})

export const postV1WorkloadOutputWriteHandler = defineHandler({
  json: z.object({ workloadId: z.string(), output: z.string() }),
})

export const postV1DataplaneGroupCreateHandler = defineHandler({
  json: DataplaneGroupCreateRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupUpdateHandler = defineHandler({
  json: DataplaneGroupUpdateRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupDeleteHandler = defineHandler({
  json: DataplaneGroupDeleteRequestBodySchema,
  response: DataplaneGroupReadSchema,
})

export const postV1DataplaneGroupListHandler = defineHandler({
  json: DataplaneGroupListRequestBodySchema,
  response: DataplaneGroupListResponseSchema,
})

export const postV1DataWorkerAllocationListHandler = defineHandler({
  json: DataWorkerAllocationListRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationGetHandler = defineHandler({
  json: DataWorkerAllocationGetRequestBodySchema,
  response: DataWorkerAllocationReadSchema,
})

export const postV1DataWorkerAllocationReallocateHandler = defineHandler({
  json: DataWorkerReallocateRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationAddCapacityHandler = defineHandler({
  json: DataWorkerAddCapacityRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataWorkerAllocationRemoveCapacityHandler = defineHandler({
  json: DataWorkerRemoveCapacityRequestBodySchema,
  response: DataWorkerAllocationListResponseSchema,
})

export const postV1DataplanesCreateHandler = defineHandler({
  json: DataplaneCreateRequestBodySchema,
  response: DataplaneCreateResponseSchema,
})

export const postV1DataplanesUpdateHandler = defineHandler({
  json: DataplaneUpdateRequestBodySchema,
  response: DataplaneReadSchema,
})

export const postV1DataplanesDeleteHandler = defineHandler({
  json: DataplaneDeleteRequestBodySchema,
  response: DataplaneReadSchema,
})

export const postV1DataplanesListHandler = defineHandler({
  json: DataplaneListRequestBodySchema,
  response: DataplaneListResponseSchema,
})

export const postV1DataplanesTokenHandler = defineHandler({
  header: z.object({ 'x-airbyte-diagnostics-dataplane-id': z.string().exactOptional() }),
  form: DataplaneTokenRequestBodySchema,
  json: DataplaneTokenRequestBodySchema,
  response: AccessTokenSchema,
})

export const postV1DataplanesHeartbeatHandler = defineHandler({
  header: z.object({ 'x-airbyte-version': z.string().exactOptional() }),
  json: DataplaneHeartbeatRequestBodySchema,
  response: DataplaneHeartbeatResponseSchema,
})

export const postV1DataplanesSecretStoragesListHandler = defineHandler({
  json: DataplaneSecretStoragesRequestBodySchema,
  response: DataplaneSecretStoragesResponseSchema,
})

export const postV1DataplanesHealthHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: DataplaneHealthListResponseSchema,
})

export const postV1DataplanesInitializeHandler = defineHandler({
  header: z.object({ 'x-airbyte-version': z.string().exactOptional() }),
  json: DataplaneInitRequestBodySchema,
  response: DataplaneInitResponseSchema,
})

export const postV1SsoConfigGetHandler = defineHandler({
  json: GetSSOConfigRequestBodySchema,
  response: SSOConfigReadSchema,
})

export const postV1SsoConfigCreateHandler = defineHandler({
  json: CreateSSOConfigRequestBodySchema,
})

export const postV1SsoConfigDeleteHandler = defineHandler({
  json: DeleteSSOConfigRequestBodySchema,
})

export const postV1SsoConfigUpdateCredentialsHandler = defineHandler({
  json: UpdateSSOCredentialsRequestBodySchema,
})

export const postV1SsoConfigActivateHandler = defineHandler({
  json: ActivateSSOConfigRequestBodySchema,
})

export const postV1SsoConfigValidateTokenHandler = defineHandler({
  json: ValidateSSOTokenRequestBodySchema,
})

export const postV1ScimConfigGetHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigEnableHandler = defineHandler({
  json: EnableScimRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigRotateTokenHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: ScimConfigResponseSchema,
})

export const postV1ScimConfigDisableHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
})

export const postV1AuditLogsListHandler = defineHandler({
  json: AuditLogListRequestBodySchema,
  response: AuditLogReadListSchema,
})

export const postV1ServiceAccountsTokenHandler = defineHandler({
  form: ServiceAccountTokenRequestBodySchema,
  json: ServiceAccountTokenRequestBodySchema,
  response: AccessTokenSchema,
})

export const postV1DomainVerificationsCreateHandler = defineHandler({
  json: DomainVerificationCreateRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1DomainVerificationsListHandler = defineHandler({
  json: OrganizationIdRequestBodySchema,
  response: DomainVerificationListResponseSchema,
})

export const postV1DomainVerificationsDeleteHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
})

export const postV1DomainVerificationsResetHandler = defineHandler({
  json: DomainVerificationIdRequestBodySchema,
  response: DomainVerificationResponseSchema,
})

export const postV1AirbyteReleasesCreateHandler = defineHandler({
  json: AirbyteReleaseCreateRequestBodySchema,
  response: AirbyteReleaseReadSchema,
})

export const postV1PrivateLinkCreateHandler = defineHandler({
  json: PrivateLinkCreateRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkListHandler = defineHandler({
  json: PrivateLinkListRequestBodySchema,
  response: PrivateLinkReadListSchema,
})

export const postV1PrivateLinkDeleteHandler = defineHandler({
  json: PrivateLinkIdRequestBodySchema,
})

export const postV1PrivateLinkGetHandler = defineHandler({
  json: PrivateLinkInternalIdRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkUpdateHandler = defineHandler({
  json: PrivateLinkUpdateRequestBodySchema,
  response: PrivateLinkReadSchema,
})

export const postV1PrivateLinkListByStatusHandler = defineHandler({
  json: PrivateLinkListByStatusRequestBodySchema,
  response: PrivateLinkReadListSchema,
})

export const getV1OrganizationsOrganizationIdToolCallsUsageHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  response: FusionUsageReadSchema,
})

export const getPublicHandler = defineHandler({})

export const getPublicV1HealthHandler = defineHandler({})

export const getPublicV1ApplicationsHandler = defineHandler({ response: ApplicationReadListSchema })

export const postPublicV1ApplicationsHandler = defineHandler({
  json: ApplicationCreateSchema,
  response: ApplicationReadSchema,
})

export const getPublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  response: ApplicationReadSchema,
})

export const deletePublicV1ApplicationsApplicationIdHandler = defineHandler({
  param: z.object({ applicationId: z.string() }),
  response: ApplicationReadSchema,
})

export const postPublicV1ApplicationsTokenHandler = defineHandler({
  form: ApplicationTokenRequestWithGrantSchema,
  json: ApplicationTokenRequestWithGrantSchema,
  response: PublicAccessTokenResponseSchema,
})

export const getPublicV1JobsHandler = defineHandler({
  query: z.object({
    connectionId: z.uuid().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
    jobType: JobTypeEnumSchema.exactOptional(),
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    status: JobStatusEnumSchema.exactOptional(),
    createdAtStart: z.iso.datetime({ offset: true }).exactOptional(),
    createdAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAtStart: z.iso.datetime({ offset: true }).exactOptional(),
    updatedAtEnd: z.iso.datetime({ offset: true }).exactOptional(),
    orderBy: z
      .string()
      .regex(/\w+|(ASC|DESC)/)
      .exactOptional(),
  }),
  response: JobsResponseSchema,
})

export const postPublicV1JobsHandler = defineHandler({
  json: JobCreateRequestSchema,
  response: JobResponseSchema,
})

export const getPublicV1JobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.coerce.bigint().pipe(z.int64()) }),
  response: JobResponseSchema,
})

export const deletePublicV1JobsJobIdHandler = defineHandler({
  param: z.object({ jobId: z.coerce.bigint().pipe(z.int64()) }),
  response: JobResponseSchema,
})

export const getPublicV1RegionsHandler = defineHandler({
  query: z.object({ organizationId: z.uuid() }),
  response: RegionsResponseSchema,
})

export const postPublicV1RegionsHandler = defineHandler({
  json: RegionCreateRequestSchema,
  response: RegionResponseSchema,
})

export const getPublicV1RegionsRegionIdHandler = defineHandler({
  param: z.object({ regionId: z.uuid() }),
  response: RegionResponseSchema,
})

export const deletePublicV1RegionsRegionIdHandler = defineHandler({
  param: z.object({ regionId: z.uuid() }),
  response: RegionResponseSchema,
})

export const patchPublicV1RegionsRegionIdHandler = defineHandler({
  param: z.object({ regionId: z.uuid() }),
  json: RegionPatchRequestSchema,
  response: RegionResponseSchema,
})

export const getPublicV1DataplanesHandler = defineHandler({
  query: z.object({
    regionIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  response: DataplanesResponseSchema,
})

export const postPublicV1DataplanesHandler = defineHandler({
  json: DataplaneCreateRequestSchema,
  response: DataplaneCreateResponseBodySchema,
})

export const getPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: z.object({ dataplaneId: z.uuid() }),
  response: DataplaneResponseSchema,
})

export const deletePublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: z.object({ dataplaneId: z.uuid() }),
  response: DataplaneResponseSchema,
})

export const patchPublicV1DataplanesDataplaneIdHandler = defineHandler({
  param: z.object({ dataplaneId: z.uuid() }),
  json: DataplanePatchRequestSchema,
  response: DataplaneResponseSchema,
})

export const getPublicV1ConnectorDefinitionsHandler = defineHandler({
  query: z.object({ type: ConnectorTypeSchema, workspaceId: z.uuid().exactOptional() }),
  response: ConnectorDefinitionsResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  response: DeclarativeSourceDefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  json: CreateDeclarativeSourceDefinitionRequestSchema,
  response: DeclarativeSourceDefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    json: UpdateDeclarativeSourceDefinitionRequestSchema,
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    response: DeclarativeSourceDefinitionResponseSchema,
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  response: DefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsSourcesHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  json: CreateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
  response: DefinitionResponseSchema,
})

export const putPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
  json: UpdateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    response: DefinitionResponseSchema,
  })

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  response: DefinitionsResponseSchema,
})

export const postPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  json: CreateDefinitionRequestSchema,
  response: DefinitionResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    response: DefinitionResponseSchema,
  })

export const putPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    json: UpdateDefinitionRequestSchema,
    response: DefinitionResponseSchema,
  })

export const deletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), definitionId: z.uuid() }),
    response: DefinitionResponseSchema,
  })

export const getPublicV1SourcesHandler = defineHandler({
  query: z.object({
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: SourcesResponseSchema,
})

export const postPublicV1SourcesHandler = defineHandler({
  json: SourceCreateRequestSchema,
  response: SourceResponseSchema,
})

export const getPublicV1SourcesSourceIdHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  query: z.object({ includeSecretCoordinates: z.stringbool().exactOptional() }),
  response: SourceResponseSchema,
})

export const putPublicV1SourcesSourceIdHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  json: SourcePutRequestSchema,
  response: SourceResponseSchema,
})

export const deletePublicV1SourcesSourceIdHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
})

export const patchPublicV1SourcesSourceIdHandler = defineHandler({
  param: z.object({ sourceId: z.uuid() }),
  json: SourcePatchRequestSchema,
  response: SourceResponseSchema,
})

export const getPublicV1DestinationsHandler = defineHandler({
  query: z.object({
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: DestinationsResponseSchema,
})

export const postPublicV1DestinationsHandler = defineHandler({
  json: DestinationCreateRequestSchema,
  response: DestinationResponseSchema,
})

export const getPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  query: z.object({ includeSecretCoordinates: z.stringbool().exactOptional() }),
  response: DestinationResponseSchema,
})

export const putPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: DestinationPutRequestSchema,
  response: DestinationResponseSchema,
})

export const deletePublicV1DestinationsDestinationIdHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
})

export const patchPublicV1DestinationsDestinationIdHandler = defineHandler({
  param: z.object({ destinationId: z.uuid() }),
  json: DestinationPatchRequestSchema,
  response: DestinationResponseSchema,
})

export const getPublicV1OauthCallbackHandler = defineHandler({
  query: z.object({ queryParams: z.record(z.string(), z.string()).exactOptional() }),
})

export const postPublicV1SourcesInitiateOAuthHandler = defineHandler({
  json: InitiateOauthRequestSchema,
})

export const getPublicV1ConnectionsHandler = defineHandler({
  query: z.object({
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    tagIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ConnectionsResponseSchema,
})

export const postPublicV1ConnectionsHandler = defineHandler({
  json: ConnectionCreateRequestSchema,
  response: ConnectionResponseSchema,
})

export const getPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  response: ConnectionResponseSchema,
})

export const deletePublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
})

export const patchPublicV1ConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.uuid() }),
  json: ConnectionPatchRequestSchema,
  response: ConnectionResponseSchema,
})

export const getPublicV1StreamsHandler = defineHandler({
  query: z.object({
    sourceId: z.uuid(),
    destinationId: z.uuid().exactOptional(),
    ignoreCache: z.stringbool().default(false).exactOptional(),
  }),
  response: StreamPropertiesResponseSchema,
})

export const getPublicV1WorkspacesHandler = defineHandler({
  query: z.object({
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    includeDeleted: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: WorkspacesResponseSchema,
})

export const postPublicV1WorkspacesHandler = defineHandler({
  json: WorkspaceCreateRequestSchema,
  response: WorkspaceResponseSchema,
})

export const getPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  response: WorkspaceResponseSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
})

export const patchPublicV1WorkspacesWorkspaceIdHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  json: WorkspaceUpdateRequestSchema,
  response: WorkspaceResponseSchema,
})

export const putPublicV1WorkspacesWorkspaceIdOauthCredentialsHandler = defineHandler({
  param: z.object({ workspaceId: z.uuid() }),
  json: WorkspaceOAuthCredentialsRequestSchema,
})

export const deletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: z.object({ workspaceId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }),
  })

export const getPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permissionId: z.uuid() }),
  response: PermissionResponseSchema,
})

export const deletePublicV1PermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permissionId: z.uuid() }),
})

export const patchPublicV1PermissionsPermissionIdHandler = defineHandler({
  param: z.object({ permissionId: z.uuid() }),
  json: PermissionUpdateRequestSchema,
  response: PermissionResponseSchema,
})

export const getPublicV1PermissionsHandler = defineHandler({
  query: z.object({ userId: z.uuid().exactOptional(), organizationId: z.uuid().exactOptional() }),
  response: PermissionsResponseSchema,
})

export const postPublicV1PermissionsHandler = defineHandler({
  json: PermissionCreateRequestSchema,
  response: PermissionResponseSchema,
})

export const getPublicV1OrganizationsHandler = defineHandler({
  response: OrganizationsResponseSchema,
})

export const putPublicV1OrganizationsOrganizationIdOauthCredentialsHandler = defineHandler({
  param: z.object({ organizationId: z.uuid() }),
  json: OrganizationOAuthCredentialsRequestSchema,
})

export const deletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameHandler =
  defineHandler({
    param: z.object({ organizationId: z.uuid(), actorType: ActorTypeEnumSchema, name: z.string() }),
  })

export const getPublicV1UsersHandler = defineHandler({
  query: z.object({
    organizationId: z.uuid(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
    emails: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.email()),
      )
      .exactOptional(),
  }),
  response: UsersResponseSchema,
})

export const getPublicV1GroupsHandler = defineHandler({
  query: z.object({
    organizationId: z.uuid().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: GroupsResponseSchema,
})

export const postPublicV1GroupsHandler = defineHandler({
  json: GroupCreateRequestSchema,
  response: GroupResponseSchema,
})

export const getPublicV1GroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  response: GroupResponseSchema,
})

export const deletePublicV1GroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
})

export const patchPublicV1GroupsGroupIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  json: GroupUpdateRequestSchema,
  response: GroupResponseSchema,
})

export const getPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: GroupMembersResponseSchema,
})

export const postPublicV1GroupsGroupIdMembersHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  json: GroupMemberAddRequestSchema,
  response: GroupMemberResponseSchema,
})

export const deletePublicV1GroupsGroupIdMembersUserIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid(), userId: z.uuid() }),
})

export const getPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  response: GroupPermissionsResponseSchema,
})

export const postPublicV1GroupsGroupIdPermissionsHandler = defineHandler({
  param: z.object({ groupId: z.uuid() }),
  json: GroupPermissionCreateRequestSchema,
  response: GroupPermissionResponseSchema,
})

export const deletePublicV1GroupsGroupIdPermissionsPermissionIdHandler = defineHandler({
  param: z.object({ groupId: z.uuid(), permissionId: z.uuid() }),
})

export const getPublicV1TagsHandler = defineHandler({
  query: z.object({
    workspaceIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      )
      .exactOptional(),
  }),
  response: TagsResponseSchema,
})

export const postPublicV1TagsHandler = defineHandler({
  json: TagCreateRequestSchema,
  response: TagResponseSchema,
})

export const getPublicV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  response: TagResponseSchema,
})

export const deletePublicV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
})

export const patchPublicV1TagsTagIdHandler = defineHandler({
  param: z.object({ tagId: TagIdSchema }),
  json: TagPatchRequestSchema,
  response: TagResponseSchema,
})

export const postPublicV1EmbeddedWidgetTokenHandler = defineHandler({
  json: EmbeddedWidgetRequestSchema,
  response: EmbeddedWidgetResponseSchema,
})

export const postPublicV1EmbeddedScopedTokenHandler = defineHandler({
  json: EmbeddedScopedTokenRequestSchema,
  response: EmbeddedScopedTokenResponseSchema,
})

export const getPublicV1EmbeddedOrganizationsHandler = defineHandler({
  response: EmbeddedOrganizationsListSchema,
})
