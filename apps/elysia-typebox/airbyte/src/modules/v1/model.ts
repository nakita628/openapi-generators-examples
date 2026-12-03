import { t, type UnwrapSchema } from 'elysia'
import {
  ActorDefinitionSpecSchema,
  ActorTypeSchema,
  AirbyteCatalogSchema,
  AttemptNumberSchema,
  CatalogDiffSchema,
  ConnectionIdSchema,
  DestinationCatalogSchema,
  FailureReasonSchema,
  JobIdSchema,
  JobLogsSchema,
  OrganizationIdSchema,
  SchemaChangeSchema,
  ScopeIdSchema,
  ScopeTypeSchema,
  ScopedResourceRequirementsSchema,
  TagSchema,
  UserInvitationAdminReadSchema,
  WorkspaceIdSchema,
} from '../../components/schemas'

export const V1Model = {
  searchFusionSourceParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  searchFusionDestinationParams: t.Object({ destinationId: t.String({ format: 'uuid' }) }),
  getFusionSourceSearchStatusParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  getFusionDestinationSearchStatusParams: t.Object({ destinationId: t.String({ format: 'uuid' }) }),
  getFusionSourceEnablementParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  updateFusionSourceEnablementParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  createFusionSourceEnablementParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  deleteFusionSourceEnablementParams: t.Object({ sourceId: t.String({ format: 'uuid' }) }),
  getFusionDestinationEnablementParams: t.Object({ destinationId: t.String({ format: 'uuid' }) }),
  updateFusionDestinationEnablementParams: t.Object({
    destinationId: t.String({ format: 'uuid' }),
  }),
  createFusionDestinationEnablementParams: t.Object({
    destinationId: t.String({ format: 'uuid' }),
  }),
  deleteFusionDestinationEnablementParams: t.Object({
    destinationId: t.String({ format: 'uuid' }),
  }),
  getFusionConnectionEnablementParams: t.Object({ connectionId: t.String({ format: 'uuid' }) }),
  updateFusionConnectionEnablementParams: t.Object({ connectionId: t.String({ format: 'uuid' }) }),
  createFusionConnectionEnablementParams: t.Object({ connectionId: t.String({ format: 'uuid' }) }),
  deleteFusionConnectionEnablementParams: t.Object({ connectionId: t.String({ format: 'uuid' }) }),
  requestFusionConnectionBackfillParams: t.Object({ connectionId: t.String({ format: 'uuid' }) }),
  createActorDefinitionBody: t.Object(
    {
      workspaceId: t.Optional(WorkspaceIdSchema),
      scopeId: t.Optional(ScopeIdSchema),
      scopeType: t.Optional(ScopeTypeSchema),
      actorType: ActorTypeSchema,
      actorDefinition: ActorDefinitionSpecSchema,
    },
    { title: 'ActorDefinitionCreateRequest' },
  ),
  createActorDefinitionResponse200: t.Object(
    {
      requestId: t.String({
        description: 'Unique identifier for the async actor definition creation request',
      }),
    },
    { title: 'ActorDefinitionCreateResponse' },
  ),
  updateActorDefinitionBody: t.Object(
    {
      actorDefinitionId: t.String({
        format: 'uuid',
        description: 'The ID of the actor definition to update',
      }),
      actorType: ActorTypeSchema,
      name: t.Optional(
        t.String({ description: 'Optional name update (mainly for custom connectors)' }),
      ),
      dockerImageTag: t.String({ description: 'The new docker image tag to update to' }),
      resourceRequirements: t.Optional(ScopedResourceRequirementsSchema),
      workspaceId: WorkspaceIdSchema,
    },
    { title: 'ActorDefinitionUpdateRequest' },
  ),
  updateActorDefinitionResponse200: t.Object(
    {
      requestId: t.String({
        description: 'Unique identifier for the async actor definition update request',
      }),
    },
    { title: 'ActorDefinitionUpdateResponse' },
  ),
  finishActorDefinitionUpdateResponse200: t.Object(
    {
      actorDefinitionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'The ID of the actor definition (returned for create operations, null for updates)',
        }),
      ),
      failureReason: t.Optional(FailureReasonSchema),
    },
    { title: 'ActorDefinitionFinishResponse' },
  ),
  getActorDefinitionResultBody: t.Object(
    {
      requestId: t.String({
        description: 'The request ID returned from the create or update operation',
      }),
    },
    { title: 'ActorDefinitionResultRequest' },
  ),
  getActorDefinitionResultResponse200: t.Object(
    {
      status: t.UnionEnum(['pending', 'running', 'succeeded', 'failed'], {
        description: 'The status of the operation',
        default: undefined,
      }),
      actorDefinitionId: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'The ID of the actor definition (only present when status is succeeded and operation was create)',
        }),
      ),
      failureReason: t.Optional(FailureReasonSchema),
    },
    { title: 'ActorDefinitionResultResponse' },
  ),
  getWorkspaceSkillDocsParams: t.Object({ workspaceId: t.String() }),
  getWorkspaceSkillDocsQuery: t.Object({ id: t.String(), section: t.Optional(t.String()) }),
  executeDestinationParams: t.Object({ destinationId: t.String() }),
  executeSourceParams: t.Object({ sourceId: t.String() }),
  jobSuccessWithAttemptNumberBody: t.Object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    standardSyncOutput: t.Optional(
      t.Object(
        {},
        { description: 'Absent when the attempt produced no output; the attempt still succeeds.' },
      ),
    ),
  }),
  reportJobStartBody: t.Object({ jobId: JobIdSchema, connectionId: ConnectionIdSchema }),
  setJobQueuedBody: t.Object({ jobId: JobIdSchema }, { title: 'SetJobQueuedRequest' }),
  cancelQueuedJobBody: t.Object({ jobId: JobIdSchema }, { title: 'CancelQueuedJobRequest' }),
  checkDataWorkerCapacityBody: t.Object(
    { jobId: JobIdSchema, connectionId: ConnectionIdSchema, organizationId: OrganizationIdSchema },
    { title: 'CheckDataWorkerCapacityRequest' },
  ),
  getWebhookConfigBody: t.Object({
    jobId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getWebhookConfigResponse200: t.Object(
    { value: t.String() },
    { title: 'GetWebhookConfigResponse' },
  ),
  jobFailureBody: t.Object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    connectionId: ConnectionIdSchema,
    reason: t.String({ description: 'Reason of the failure' }),
  }),
  deleteStreamResetRecordsForJobBody: t.Object({
    connectionId: ConnectionIdSchema,
    jobId: JobIdSchema,
  }),
  createNewAttemptNumberBody: t.Object({ jobId: JobIdSchema }),
  createNewAttemptNumberResponse200: t.Object(
    { attemptNumber: AttemptNumberSchema },
    { title: 'CreateNewAttemptNumberResponse' },
  ),
  failAttemptBody: t.Object({
    jobId: JobIdSchema,
    attemptNumber: AttemptNumberSchema,
    failureSummary: t.Optional(
      t.Object({}, { description: 'Attempt failure summary serialized as a raw object' }),
    ),
    standardSyncOutput: t.Optional(
      t.Object({}, { description: 'Sync output serialized as a raw object' }),
    ),
  }),
  getOrganizationPaymentConfigParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  endGracePeriodParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
  getUserInvitationParams: t.Object({ inviteCode: t.String() }),
  listPendingInvitationsResponse200: t.Array(UserInvitationAdminReadSchema),
  listTagsResponse200: t.Array(TagSchema),
  diffCatalogsBody: t.Object(
    {
      current_catalog_id: t.String({
        format: 'uuid',
        description: 'The ID of the current catalog',
      }),
      new_catalog_id: t.String({ format: 'uuid', description: 'The ID of the new catalog' }),
      connection_id: t.Optional(
        t.String({
          format: 'uuid',
          description:
            'Optional connection ID for additional workspace validation and breaking change detection based on configured streams',
        }),
      ),
      persist_changes: t.Optional(
        t.Boolean({
          description:
            'If true, persist the catalog changes to the connection (requires connection_id and WORKSPACE_EDITOR role). Updates breakingChange flag and status (set to INACTIVE if breaking change detected or if nonBreakingChangesPreference is DISABLE and there are any changes). Does not update sourceCatalogId or syncCatalog.',
          default: false,
        }),
      ),
    },
    { title: 'DiffCatalogsRequest' },
  ),
  diffCatalogsResponse200: t.Object(
    {
      catalog_diff: CatalogDiffSchema,
      schema_change: SchemaChangeSchema,
      merged_catalog: t.Optional(AirbyteCatalogSchema),
    },
    { title: 'DiffCatalogsResponse' },
  ),
  runCheckCommandBody: t.Object(
    {
      id: t.String({ description: 'a command id which acts as an idempotency key.' }),
      workspace_id: t.Optional(t.String({ format: 'uuid' })),
      actor_id: t.Optional(t.String({ format: 'uuid' })),
      actor_definition_id: t.Optional(t.String({ format: 'uuid' })),
      config: t.Optional(t.Object({})),
      job_id: t.Optional(t.String({ description: 'internal usage' })),
      attempt_number: t.Optional(AttemptNumberSchema),
      priority: t.Optional(t.String({ description: 'internal usage' })),
      signal_input: t.Optional(t.String({ description: 'internal usage' })),
    },
    { title: 'RunCheckCommandRequest' },
  ),
  runCheckCommandResponse200: t.Object({ id: t.String() }, { title: 'RunCheckCommandResponse' }),
  runDiscoverCommandBody: t.Object(
    {
      id: t.String({ description: 'a command id which acts as an idempotency key.' }),
      actor_id: t.String({ format: 'uuid' }),
      jobId: t.Optional(t.String({ description: 'internal usage' })),
      attemptNumber: t.Optional(AttemptNumberSchema),
      priority: t.Optional(t.String({ description: 'internal usage' })),
      signal_input: t.Optional(t.String({ description: 'internal usage' })),
    },
    { title: 'RunDiscoverCommandRequest' },
  ),
  runDiscoverCommandResponse200: t.Object(
    { id: t.String() },
    { title: 'RunDiscoverCommandResponse' },
  ),
  runConnectCommandBody: t.Object(
    {
      id: t.String({ description: 'a command id which acts as an idempotency key.' }),
      workspace_id: t.String({ format: 'uuid' }),
      host: t.String({ minLength: 1, maxLength: 253 }),
      port: t.Integer({ minimum: 1, maximum: 65535 }),
    },
    { title: 'RunConnectCommandRequest' },
  ),
  runConnectCommandResponse200: t.Object(
    { id: t.String() },
    { title: 'RunConnectCommandResponse' },
  ),
  runReplicateCommandBody: t.Object(
    {
      id: t.String({ description: 'a command id which acts as an idempotency key.' }),
      connection_id: t.String({ format: 'uuid' }),
      job_id: t.String({ description: 'internal usage' }),
      attempt_number: AttemptNumberSchema,
      applied_catalog_diff: t.Optional(CatalogDiffSchema),
      signal_input: t.Optional(t.String({ description: 'internal usage' })),
    },
    { title: 'RunReplicateCommandRequest' },
  ),
  runReplicateCommandResponse200: t.Object(
    { id: t.String() },
    { title: 'RunReplicateCommandResponse' },
  ),
  runSpecCommandBody: t.Object(
    {
      id: t.String({ description: 'a command id which acts as an idempotency key.' }),
      workspace_id: t.String({ format: 'uuid' }),
      docker_image: t.Optional(
        t.String({ description: 'the docker image (without tag) for a custom connector' }),
      ),
      docker_image_tag: t.String({ description: 'the docker image tag' }),
      actor_definition_id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'the actor definition id for a registered connector',
        }),
      ),
      signal_input: t.Optional(t.String({ description: 'internal usage' })),
    },
    { title: 'RunSpecCommandRequest' },
  ),
  runSpecCommandResponse200: t.Object({ id: t.String() }, { title: 'RunSpecCommandResponse' }),
  getCheckCommandOutputBody: t.Object(
    { id: t.String(), with_logs: t.Optional(t.Boolean({ default: false })) },
    { title: 'CheckCommandOutputRequest' },
  ),
  getCheckCommandOutputResponse200: t.Object(
    {
      id: t.String(),
      status: t.Optional(t.UnionEnum(['succeeded', 'failed'], { default: undefined })),
      connectorConfigurationUpdated: t.Optional(t.Boolean()),
      message: t.Optional(t.String()),
      failureReason: t.Optional(FailureReasonSchema),
      logs: t.Optional(JobLogsSchema),
    },
    { title: 'CheckCommandOutputResponse' },
  ),
  getConnectCommandOutputBody: t.Object(
    { id: t.String() },
    { title: 'ConnectCommandOutputRequest' },
  ),
  getConnectCommandOutputResponse200: t.Object(
    {
      id: t.String(),
      reachable: t.Boolean(),
      error_code: t.UnionEnum(['none', 'dns_failed', 'connection_refused', 'timeout', 'unknown'], {
        default: undefined,
      }),
      message: t.String(),
      resolved_addresses: t.Array(t.String()),
      connect_latency_ms: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      failure_reason: t.Optional(FailureReasonSchema),
    },
    { title: 'ConnectCommandOutputResponse' },
  ),
  getDiscoverCommandOutputBody: t.Object(
    { id: t.String(), with_logs: t.Optional(t.Boolean({ default: false })) },
    { title: 'DiscoverCommandOutputRequest' },
  ),
  getDiscoverCommandOutputResponse200: t.Object(
    {
      id: t.String(),
      status: t.Optional(t.UnionEnum(['succeeded', 'failed'], { default: undefined })),
      catalog: t.Optional(AirbyteCatalogSchema),
      catalogId: t.Optional(t.String({ format: 'uuid' })),
      destinationCatalog: t.Optional(DestinationCatalogSchema),
      catalogDiff: t.Optional(CatalogDiffSchema),
      failureReason: t.Optional(FailureReasonSchema),
      logs: t.Optional(JobLogsSchema),
    },
    { title: 'DiscoverCommandOutputResponse' },
  ),
  getReplicateCommandOutputBody: t.Object(
    { id: t.String() },
    { title: 'ReplicateCommandOutputRequest' },
  ),
  getReplicateCommandOutputResponse200: t.Object(
    {
      id: t.String(),
      attempt_summary: t.Optional(t.Object({})),
      failures: t.Optional(t.Array(FailureReasonSchema)),
      catalog: t.Optional(AirbyteCatalogSchema),
    },
    { title: 'ReplicateCommandOutputResponse' },
  ),
  getSpecCommandOutputBody: t.Object(
    { id: t.String(), with_logs: t.Optional(t.Boolean({ default: false })) },
    { title: 'SpecCommandOutputRequest' },
  ),
  getSpecCommandOutputResponse200: t.Object(
    {
      id: t.String(),
      status: t.Optional(t.UnionEnum(['succeeded', 'failed'], { default: undefined })),
      spec: t.Optional(t.Object({})),
      failureReason: t.Optional(FailureReasonSchema),
      logs: t.Optional(JobLogsSchema),
    },
    { title: 'SpecCommandOutputResponse' },
  ),
  getCommandStatusBody: t.Object({ id: t.String() }, { title: 'CommandStatusRequest' }),
  getCommandStatusResponse200: t.Object(
    {
      id: t.String(),
      status: t.Optional(
        t.UnionEnum(['pending', 'running', 'completed', 'cancelled'], { default: undefined }),
      ),
    },
    { title: 'CommandStatusResponse' },
  ),
  getCommandBody: t.Object({ id: t.String() }, { title: 'CommandGetRequest' }),
  getCommandResponse200: t.Object(
    {
      id: t.String(),
      workload_id: t.String(),
      command_type: t.String(),
      command_input: t.String(),
      workspace_id: t.String({ format: 'uuid' }),
      organization_id: t.String({ format: 'uuid' }),
      created_at: t.Date(),
      updated_at: t.Date(),
    },
    { title: 'CommandGetResponse' },
  ),
  cancelCommandBody: t.Object({ id: t.String() }, { title: 'CancelCommandRequest' }),
  cancelCommandResponse200: t.Object({ id: t.String() }, { title: 'CancelCommandResponse' }),
  writeWorkloadOutputBody: t.Object(
    { workloadId: t.String(), output: t.String() },
    { title: 'WorkloadOutputWriteRequest' },
  ),
  getDataplaneTokenHeaders: t.Object({
    'x-airbyte-diagnostics-dataplane-id': t.Optional(t.String()),
  }),
  heartbeatDataplaneHeaders: t.Object({ 'x-airbyte-version': t.Optional(t.String()) }),
  initializeDataplaneHeaders: t.Object({ 'x-airbyte-version': t.Optional(t.String()) }),
  getFusionUsageParams: t.Object({ organizationId: t.String({ format: 'uuid' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
