import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityOptionsSchema,
  ActivityTypeSchema,
  BatchOperationCancellationSchema,
  BatchOperationDeletionSchema,
  BatchOperationResetActivitiesSchema,
  BatchOperationResetSchema,
  BatchOperationSignalSchema,
  BatchOperationTerminationSchema,
  BatchOperationUnpauseActivitiesSchema,
  BatchOperationUpdateActivityOptionsSchema,
  BatchOperationUpdateWorkflowExecutionOptionsSchema,
  CallbackSchema,
  ComputeConfigScalingGroupUpdateSchema,
  ComputeConfigSchema,
  CountActivityExecutionsResponseSchema,
  CountNexusOperationExecutionsResponseSchema,
  CountSchedulesResponseSchema,
  CountWorkflowExecutionsResponseSchema,
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  CreateScheduleResponseSchema,
  CreateWorkerDeploymentResponseSchema,
  CreateWorkerDeploymentVersionResponseSchema,
  CreateWorkflowRuleResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DeleteScheduleResponseSchema,
  DeleteWorkerDeploymentResponseSchema,
  DeleteWorkerDeploymentVersionResponseSchema,
  DeleteWorkflowRuleResponseSchema,
  DeploymentSchema,
  DescribeActivityExecutionResponseSchema,
  DescribeBatchOperationResponseSchema,
  DescribeDeploymentResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeNexusOperationExecutionResponseSchema,
  DescribeScheduleResponseSchema,
  DescribeTaskQueueResponseSchema,
  DescribeWorkerDeploymentResponseSchema,
  DescribeWorkerDeploymentVersionResponseSchema,
  DescribeWorkerResponseSchema,
  DescribeWorkflowExecutionResponseSchema,
  DescribeWorkflowRuleResponseSchema,
  EndpointSpecSchema,
  FailureSchema,
  FetchWorkerConfigResponseSchema,
  GetClusterInfoResponseSchema,
  GetCurrentDeploymentResponseSchema,
  GetDeploymentReachabilityResponseSchema,
  GetNexusEndpointResponseSchema,
  GetSystemInfoResponseSchema,
  GetWorkerBuildIdCompatibilityResponseSchema,
  GetWorkerTaskReachabilityResponseSchema,
  GetWorkerVersioningRulesResponseSchema,
  GetWorkflowExecutionHistoryResponseSchema,
  GetWorkflowExecutionHistoryReverseResponseSchema,
  HeaderSchema,
  LinkSchema,
  ListActivityExecutionsResponseSchema,
  ListArchivedWorkflowExecutionsResponseSchema,
  ListBatchOperationsResponseSchema,
  ListDeploymentsResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListNexusOperationExecutionsResponseSchema,
  ListScheduleMatchingTimesResponseSchema,
  ListSchedulesResponseSchema,
  ListSearchAttributesResponseSchema,
  ListWorkerDeploymentsResponseSchema,
  ListWorkersResponseSchema,
  ListWorkflowExecutionsResponseSchema,
  ListWorkflowRulesResponseSchema,
  MemoSchema,
  NamespaceConfigSchema,
  NamespaceReplicationConfigSchema,
  OnConflictOptionsSchema,
  PatchScheduleResponseSchema,
  PauseActivityExecutionResponseSchema,
  PauseActivityResponseSchema,
  PauseWorkflowExecutionResponseSchema,
  PayloadSchema,
  PayloadsSchema,
  PollActivityExecutionResponseSchema,
  PollNexusOperationExecutionResponseSchema,
  PostResetOperationSchema,
  PrioritySchema,
  QueryWorkflowResponseSchema,
  RecordActivityTaskHeartbeatByIdResponseSchema,
  RecordActivityTaskHeartbeatResponseSchema,
  RecordWorkerHeartbeatResponseSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  RequestCancelActivityExecutionResponseSchema,
  RequestCancelNexusOperationExecutionResponseSchema,
  RequestCancelWorkflowExecutionResponseSchema,
  RequestSchema,
  ResetActivityExecutionResponseSchema,
  ResetActivityResponseSchema,
  ResetWorkflowExecutionResponseSchema,
  RespondActivityTaskCanceledByIdResponseSchema,
  RespondActivityTaskCanceledResponseSchema,
  RespondActivityTaskCompletedByIdResponseSchema,
  RespondActivityTaskCompletedResponseSchema,
  RespondActivityTaskFailedByIdResponseSchema,
  RespondActivityTaskFailedResponseSchema,
  RetryPolicySchema,
  SchedulePatchSchema,
  ScheduleSchema,
  SearchAttributesSchema,
  SetCurrentDeploymentResponseSchema,
  SetWorkerDeploymentCurrentVersionResponseSchema,
  SetWorkerDeploymentManagerResponseSchema,
  SetWorkerDeploymentRampingVersionResponseSchema,
  SignalWithStartWorkflowExecutionResponseSchema,
  SignalWorkflowExecutionResponseSchema,
  StartActivityExecutionResponseSchema,
  StartBatchOperationResponseSchema,
  StartNexusOperationExecutionResponseSchema,
  StartWorkflowExecutionResponseSchema,
  StopBatchOperationResponseSchema,
  TaskQueueSchema,
  TerminateActivityExecutionResponseSchema,
  TerminateNexusOperationExecutionResponseSchema,
  TerminateWorkflowExecutionResponseSchema,
  TimeSkippingConfigSchema,
  TriggerWorkflowRuleResponseSchema,
  UnpauseActivityExecutionResponseSchema,
  UnpauseActivityResponseSchema,
  UnpauseWorkflowExecutionResponseSchema,
  UpdateActivityExecutionOptionsResponseSchema,
  UpdateActivityOptionsResponseSchema,
  UpdateDeploymentMetadataSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointResponseSchema,
  UpdateScheduleResponseSchema,
  UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
  UpdateTaskQueueConfigResponseSchema,
  UpdateWorkerConfigResponseSchema,
  UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  UpdateWorkerDeploymentVersionMetadataResponseSchema,
  UpdateWorkflowExecutionOptionsResponseSchema,
  UpdateWorkflowExecutionResponseSchema,
  UserMetadataSchema,
  ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  VersioningOverrideSchema,
  WaitPolicySchema,
  WorkerConfigSchema,
  WorkerDeploymentOptionsSchema,
  WorkerDeploymentVersionSchema,
  WorkerHeartbeatSchema,
  WorkerSelectorSchema,
  WorkerVersionStampSchema,
  WorkflowExecutionOptionsSchema,
  WorkflowExecutionSchema,
  WorkflowQuerySchema,
  WorkflowRuleSpecSchema,
  WorkflowTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ClusterInfo: t.procedure.output(GetClusterInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Namespaces: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'namespaceFilter.includeDeleted?': 'boolean',
      }),
    )
    .output(ListNamespacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Namespaces: t.procedure
    .input(RegisterNamespaceRequestSchema)
    .output(RegisterNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespace: t.procedure
    .input(type({ namespace: 'string', 'id?': 'string', 'weakConsistency?': 'boolean' }))
    .output(DescribeNamespaceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivities: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(ListActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedPause: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution?': WorkflowExecutionSchema.describe(
          'Execution info of the workflow which scheduled this activity',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'id?': type('string').describe('Only the activity with this ID will be paused.'),
        'type?': type('string').describe(
          'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
        ),
        'reason?': type('string').describe('Reason to pause the activity.'),
        'requestId?': type('string').describe('Used to de-dupe pause requests.'),
      }),
    )
    .output(PauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedReset: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution?': WorkflowExecutionSchema.describe(
          'Execution info of the workflow which scheduled this activity',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'id?': type('string').describe('Only activity with this ID will be reset.'),
        'type?': type('string').describe('Reset all running activities with of this type.'),
        'matchAll?': type('boolean').describe('Reset all running activities.'),
        'resetHeartbeat?': type('boolean').describe(
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
        ),
        'keepPaused?': type('boolean').describe(
          'If activity is paused, it will remain paused after reset',
        ),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          ),
        'restoreOriginalOptions?': type('boolean').describe(
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
        ),
      }),
    )
    .output(ResetActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUnpause: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution?': WorkflowExecutionSchema.describe(
          'Execution info of the workflow which scheduled this activity',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'id?': type('string').describe('Only the activity with this ID will be unpaused.'),
        'type?': type('string').describe('Unpause all running activities with of this type.'),
        'unpauseAll?': type('boolean').describe('Unpause all running activities.'),
        'resetAttempts?': type('boolean').describe(
          'Providing this flag will also reset the number of attempts.',
        ),
        'resetHeartbeat?': type('boolean').describe(
          'Providing this flag will also reset the heartbeat details.',
        ),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, the activity will start at a random time within the specified jitter duration.',
          ),
      }),
    )
    .output(UnpauseActivityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptions: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution?': WorkflowExecutionSchema.describe(
          'Execution info of the workflow which scheduled this activity',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
        'activityOptions?': ActivityOptionsSchema.describe(
          'Activity options. Partial updates are accepted and controlled by update_mask',
        ),
        'updateMask?': type('string').describe(
          'Controls which fields from `activity_options` will be applied',
        ),
        'id?': type('string').describe('Only activity with this ID will be updated.'),
        'type?': type('string').describe('Update all running activities of this type.'),
        'matchAll?': type('boolean').describe('Update all running activities.'),
        'restoreOriginal?': type('boolean').describe(
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
        ),
      }),
    )
    .output(UpdateActivityOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'runId?': 'string',
        'includeInput?': 'boolean',
        'includeOutcome?': 'boolean',
        'longPollToken?': 'string',
      }),
    )
    .output(DescribeActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityId: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this start request. Typically UUIDv4.',
        ),
        'activityType?': ActivityTypeSchema.describe(
          'The type of the activity, a string that corresponds to a registered activity on a worker.',
        ),
        'taskQueue?': TaskQueueSchema.describe('Task queue to schedule this activity on.'),
        'scheduleToCloseTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'scheduleToStartTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'startToCloseTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'heartbeatTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Maximum permitted time between successful worker heartbeats.'),
        'retryPolicy?': RetryPolicySchema.describe(
          'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
        ),
        'input?': PayloadsSchema.describe(
          'Serialized arguments to the activity. These are passed as arguments to the activity function.',
        ),
        'idReusePolicy?': type(
          "'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED' | 'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE'",
        ).describe(
          'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        ),
        'idConflictPolicy?': type(
          "'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED' | 'ACTIVITY_ID_CONFLICT_POLICY_FAIL' | 'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING'",
        ).describe(
          'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
        ),
        'searchAttributes?': SearchAttributesSchema.describe('Search attributes for indexing.'),
        'header?': HeaderSchema.describe('Header for context propagation and tracing purposes.'),
        'userMetadata?': UserMetadataSchema.describe(
          'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
        ),
        'priority?': PrioritySchema.describe('Priority metadata.'),
        'completionCallbacks?': type(CallbackSchema)
          .array()
          .describe(
            "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
          ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
          ),
        'onConflictOptions?': OnConflictOptionsSchema.describe(
          'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
        ),
        'startDelay?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
          ),
      }),
    )
    .output(StartActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdCancel: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'Activity run ID, targets the latest run if run_id is empty.',
        ),
        'identity?': type('string').describe('The identity of the worker/client.'),
        'requestId?': type('string').describe('Used to de-dupe cancellation requests.'),
        'reason?': type('string').describe(
          'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
        ),
      }),
    )
    .output(RequestCancelActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdComplete: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
        ),
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'result?': PayloadsSchema.describe('The serialized result of activity execution'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdFail: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
        ),
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'failure?': FailureSchema.describe('Detailed failure information'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'lastHeartbeatDetails?': PayloadsSchema.describe(
          'Additional details to be stored as last activity heartbeat',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeat: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
        ),
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'details?': PayloadsSchema.describe(
          'Arbitrary data, of which the most recent call is kept, to store for this activity',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivitiesActivityIdOutcome: t.procedure
    .input(type({ namespace: 'string', activityId: 'string', 'runId?': 'string' }))
    .output(PollActivityExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdPause: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
        ),
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe('Reason to pause the activity.'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
        'requestId?': type('string').describe('Used to de-dupe pause requests.'),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdReset: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
        ),
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'resetHeartbeat?': type('boolean').describe(
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
        ),
        'keepPaused?': type('boolean').describe(
          'If activity is paused, it will remain paused after reset',
        ),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          ),
        'restoreOriginalOptions?': type('boolean').describe(
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
        ),
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'details?': PayloadsSchema.describe(
          'Serialized additional information to attach to the cancellation',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Worker deployment options that user has set in the worker.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdTerminate: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'Activity run ID, targets the latest run if run_id is empty.',
        ),
        'identity?': type('string').describe('The identity of the worker/client.'),
        'requestId?': type('string').describe('Used to de-dupe termination requests.'),
        'reason?': type('string').describe(
          "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
        ),
      }),
    )
    .output(TerminateActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUnpause: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
        ),
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'resetAttempts?': type('boolean').describe(
          'Providing this flag will also reset the number of attempts.',
        ),
        'resetHeartbeat?': type('boolean').describe(
          'Providing this flag will also reset the heartbeat details.',
        ),
        'reason?': type('string').describe('Reason to unpause the activity.'),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, the activity will start at a random time within the specified jitter duration.',
          ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      type({
        namespace: 'string',
        activityId: 'string',
        'workflowId?': type('string').describe(
          'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
        ),
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
        'activityOptions?': ActivityOptionsSchema.describe(
          'Activity options. Partial updates are accepted and controlled by update_mask',
        ),
        'updateMask?': type('string').describe(
          'Controls which fields from `activity_options` will be applied',
        ),
        'restoreOriginal?': type('boolean').describe(
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityComplete: t.procedure
    .input(
      type({
        namespace: 'string',
        'taskToken?': type('string').describe(
          'The task token as received in `PollActivityTaskQueueResponse`',
        ),
        'result?': PayloadsSchema.describe('The result of successfully executing the activity'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
        ),
        'workerVersion?': WorkerVersionStampSchema.describe(
          "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        ),
        'deployment?': DeploymentSchema.describe(
          'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        ),
        'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Worker deployment options that user has set in the worker.',
        ),
      }),
    )
    .output(RespondActivityTaskCompletedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceActivityCount: t.procedure
    .input(type({ namespace: 'string', 'query?': 'string' }))
    .output(CountActivityExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityFail: t.procedure
    .input(
      type({
        namespace: 'string',
        'taskToken?': type('string').describe(
          'The task token as received in `PollActivityTaskQueueResponse`',
        ),
        'failure?': FailureSchema.describe('Detailed failure information'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
        ),
        'lastHeartbeatDetails?': PayloadsSchema.describe(
          'Additional details to be stored as last activity heartbeat',
        ),
        'workerVersion?': WorkerVersionStampSchema.describe(
          "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        ),
        'deployment?': DeploymentSchema.describe(
          'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        ),
        'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Worker deployment options that user has set in the worker.',
        ),
      }),
    )
    .output(RespondActivityTaskFailedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityHeartbeat: t.procedure
    .input(
      type({
        namespace: 'string',
        'taskToken?': type('string').describe(
          'The task token as received in `PollActivityTaskQueueResponse`',
        ),
        'details?': PayloadsSchema.describe(
          'Arbitrary data, of which the most recent call is kept, to store for this activity',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceActivityResolveAsCanceled: t.procedure
    .input(
      type({
        namespace: 'string',
        'taskToken?': type('string').describe(
          'The task token as received in `PollActivityTaskQueueResponse`',
        ),
        'details?': PayloadsSchema.describe(
          'Serialized additional information to attach to the cancellation',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
        ),
        'workerVersion?': WorkerVersionStampSchema.describe(
          "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
        ),
        'deployment?': DeploymentSchema.describe(
          'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
        ),
        'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Worker deployment options that user has set in the worker.',
        ),
      }),
    )
    .output(RespondActivityTaskCanceledResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceArchivedWorkflows: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(ListArchivedWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperations: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
      }),
    )
    .output(ListBatchOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(type({ namespace: 'string', jobId: 'string' }))
    .output(DescribeBatchOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobId: t.procedure
    .input(
      type({
        namespace: 'string',
        jobId: 'string',
        'visibilityQuery?': type('string').describe(
          'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
        ),
        'reason?': type('string').describe('Reason to perform the batch operation'),
        'executions?': type(WorkflowExecutionSchema)
          .array()
          .describe(
            'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
          ),
        'maxOperationsPerSecond?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
          ),
        'terminationOperation?': BatchOperationTerminationSchema,
        'signalOperation?': BatchOperationSignalSchema,
        'cancellationOperation?': BatchOperationCancellationSchema,
        'deletionOperation?': BatchOperationDeletionSchema,
        'resetOperation?': BatchOperationResetSchema,
        'updateWorkflowOptionsOperation?': BatchOperationUpdateWorkflowExecutionOptionsSchema,
        'unpauseActivitiesOperation?': BatchOperationUnpauseActivitiesSchema,
        'resetActivitiesOperation?': BatchOperationResetActivitiesSchema,
        'updateActivityOptionsOperation?': BatchOperationUpdateActivityOptionsSchema,
      }),
    )
    .output(StartBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceBatchOperationsJobIdStop: t.procedure
    .input(
      type({
        namespace: 'string',
        jobId: 'string',
        'reason?': type('string').describe('Reason to stop a batch operation'),
        'identity?': type('string').describe('Identity of the operator'),
      }),
    )
    .output(StopBatchOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesName: t.procedure
    .input(
      type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment?': DeploymentSchema,
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
        'updateMetadata?': UpdateDeploymentMetadataSchema.describe(
          'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
        ),
      }),
    )
    .output(SetCurrentDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceCurrentDeploymentSeriesName: t.procedure
    .input(type({ namespace: 'string', seriesName: 'string' }))
    .output(GetCurrentDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeployments: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'seriesName?': 'string',
      }),
    )
    .output(ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildId: t.procedure
    .input(
      type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
        'deployment.seriesName?': 'string',
        'deployment.buildId?': 'string',
      }),
    )
    .output(DescribeDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachability:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment.series_name': 'string',
          'deployment.build_id': 'string',
          'deployment.seriesName?': 'string',
          'deployment.buildId?': 'string',
        }),
      )
      .output(GetDeploymentReachabilityResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceNexusOperationCount: t.procedure
    .input(type({ namespace: 'string', 'query?': 'string' }))
    .output(CountNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperations: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(ListNexusOperationExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      type({
        namespace: 'string',
        operationId: 'string',
        'runId?': 'string',
        'includeInput?': 'boolean',
        'includeOutcome?': 'boolean',
        'longPollToken?': 'string',
      }),
    )
    .output(DescribeNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationId: t.procedure
    .input(
      type({
        namespace: 'string',
        operationId: 'string',
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
        ),
        'endpoint?': type('string').describe(
          "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
        ),
        'service?': type('string').describe('Service name.'),
        'operation?': type('string').describe('Operation name.'),
        'scheduleToCloseTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'scheduleToStartTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'startToCloseTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
          ),
        'input?': PayloadSchema.describe(
          'Serialized input to the operation. Passed as the request payload.',
        ),
        'idReusePolicy?': type(
          "'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED' | 'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE'",
        ).describe(
          'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
        ),
        'idConflictPolicy?': type(
          "'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED' | 'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL' | 'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING'",
        ).describe(
          'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
        ),
        'searchAttributes?': SearchAttributesSchema.describe('Search attributes for indexing.'),
        'nexusHeader?': type({ '[string]': 'string' }).describe(
          'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
        ),
        'userMetadata?': UserMetadataSchema.describe(
          'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
        ),
      }),
    )
    .output(StartNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdCancel: t.procedure
    .input(
      type({
        namespace: 'string',
        operationId: 'string',
        'runId?': type('string').describe('Operation run ID, targets the latest run if empty.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe('Used to de-dupe cancellation requests.'),
        'reason?': type('string').describe(
          'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
        ),
      }),
    )
    .output(RequestCancelNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceNexusOperationsOperationIdPoll: t.procedure
    .input(
      type({
        namespace: 'string',
        operationId: 'string',
        'runId?': 'string',
        'waitStage?':
          "'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED' | 'NEXUS_OPERATION_WAIT_STAGE_STARTED' | 'NEXUS_OPERATION_WAIT_STAGE_CLOSED'",
      }),
    )
    .output(PollNexusOperationExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminate: t.procedure
    .input(
      type({
        namespace: 'string',
        operationId: 'string',
        'runId?': type('string').describe('Operation run ID, targets the latest run if empty.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe('Used to de-dupe termination requests.'),
        'reason?': type('string').describe(
          "Reason for requesting the termination, recorded in the operation's result failure outcome.",
        ),
      }),
    )
    .output(TerminateNexusOperationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceScheduleCount: t.procedure
    .input(type({ namespace: 'string', 'query?': 'string' }))
    .output(CountSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedules: t.procedure
    .input(
      type({
        namespace: 'string',
        'maximumPageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(ListSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(type({ namespace: 'string', scheduleId: 'string' }))
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(
      type({
        namespace: 'string',
        scheduleId: 'string',
        'schedule?': ScheduleSchema.describe(
          'The schedule spec, policies, action, and initial state.',
        ),
        'initialPatch?': SchedulePatchSchema.describe(
          'Optional initial patch (e.g. to run the action once immediately).',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
        ),
        'memo?': MemoSchema.describe(
          'Memo and search attributes to attach to the schedule itself.',
        ),
        'searchAttributes?': SearchAttributesSchema,
      }),
    )
    .output(CreateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceSchedulesScheduleId: t.procedure
    .input(type({ namespace: 'string', scheduleId: 'string', 'identity?': 'string' }))
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimes: t.procedure
    .input(
      type({
        namespace: 'string',
        scheduleId: 'string',
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(ListScheduleMatchingTimesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdPatch: t.procedure
    .input(
      type({
        namespace: 'string',
        scheduleId: 'string',
        'patch?': SchedulePatchSchema,
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this update request for idempotence. Typically UUIDv4.',
        ),
      }),
    )
    .output(PatchScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceSchedulesScheduleIdUpdate: t.procedure
    .input(
      type({
        namespace: 'string',
        scheduleId: 'string',
        'schedule?': ScheduleSchema.describe(
          'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
        ),
        'conflictToken?': type('string').describe(
          'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this update request for idempotence. Typically UUIDv4.',
        ),
        'searchAttributes?': SearchAttributesSchema.describe(
          'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
        ),
        'memo?': MemoSchema.describe(
          'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
        ),
      }),
    )
    .output(UpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceSearchAttributes: t.procedure
    .input(type({ namespace: 'string' }))
    .output(ListSearchAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfig: t.procedure
    .input(
      type({
        namespace: 'string',
        taskQueue: 'string',
        'identity?': 'string',
        'taskQueueType?':
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        'updateQueueRateLimit?': UpdateTaskQueueConfigRequestRateLimitUpdateSchema.describe(
          'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
        ),
        'updateFairnessKeyRateLimitDefault?':
          UpdateTaskQueueConfigRequestRateLimitUpdateSchema.describe(
            'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
          ),
        'setFairnessWeightOverrides?': type({
          '[string]': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }).describe(
          'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
        ),
        'unsetFairnessWeightOverrides?': type('string[]').describe(
          'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
        ),
      }),
    )
    .output(UpdateTaskQueueConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibility: t.procedure
    .input(
      type({
        namespace: 'string',
        taskQueue: 'string',
        'maxSets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GetWorkerBuildIdCompatibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRules: t.procedure
    .input(type({ namespace: 'string', taskQueue: 'string' }))
    .output(GetWorkerVersioningRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceTaskQueuesTaskQueueName: t.procedure
    .input(
      type({
        namespace: 'string',
        'task_queue.name': 'string',
        'taskQueue.name?': 'string',
        'taskQueue.kind?':
          "'TASK_QUEUE_KIND_UNSPECIFIED' | 'TASK_QUEUE_KIND_NORMAL' | 'TASK_QUEUE_KIND_STICKY' | 'TASK_QUEUE_KIND_WORKER_COMMANDS'",
        'taskQueue.normalName?': 'string',
        'taskQueueType?':
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        'reportStats?': 'boolean',
        'reportConfig?': 'boolean',
        'includeTaskQueueStatus?': 'boolean',
        'apiMode?': "'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED' | 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'",
        'versions.buildIds?': 'string[]',
        'versions.unversioned?': 'boolean',
        'versions.allActive?': 'boolean',
        'taskQueueTypes?': type(
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        ).array(),
        'reportPollers?': 'boolean',
        'reportTaskReachability?': 'boolean',
      }),
    )
    .output(DescribeTaskQueueResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceUpdate: t.procedure
    .input(
      type({
        namespace: 'string',
        'updateInfo?': UpdateNamespaceInfoSchema,
        'config?': NamespaceConfigSchema,
        'replicationConfig?': NamespaceReplicationConfigSchema,
        'securityToken?': 'string',
        'deleteBadBinary?': 'string',
        'promoteNamespace?': type('boolean').describe(
          'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
        ),
      }),
    )
    .output(UpdateNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentName: t.procedure
    .input(
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
        'computeConfig?': ComputeConfigSchema.describe(
          'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
        ),
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
        ),
      }),
    )
    .output(CreateWorkerDeploymentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment_version.deployment_name': 'string',
          'deployment_version.build_id': 'string',
          'version?': 'string',
          'deploymentVersion.buildId?': 'string',
          'deploymentVersion.deploymentName?': 'string',
          'reportTaskQueueStats?': 'boolean',
        }),
      )
      .output(DescribeWorkerDeploymentVersionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildId:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment_version.deployment_name': 'string',
          'deployment_version.build_id': 'string',
          'version?': 'string',
          'deploymentVersion.buildId?': 'string',
          'deploymentVersion.deploymentName?': 'string',
          'skipDrainage?': 'boolean',
          'identity?': 'string',
        }),
      )
      .output(DeleteWorkerDeploymentVersionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfig:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment_version.deployment_name': 'string',
          'deployment_version.build_id': 'string',
          'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
          'computeConfigScalingGroups?': type({
            '[string]': ComputeConfigScalingGroupUpdateSchema,
          }).describe(
            'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
          ),
          'removeComputeConfigScalingGroups?': type('string[]').describe(
            'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
          ),
          'identity?': type('string').describe(
            'Optional. The identity of the client who initiated this request.',
          ),
          'requestId?': type('string').describe(
            'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
          ),
        }),
      )
      .output(UpdateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadata:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment_version.deployment_name': 'string',
          'deployment_version.build_id': 'string',
          'version?': type('string').describe('Deprecated. Use `deployment_version`.'),
          'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
          'upsertEntries?': type({ '[string]': PayloadSchema }),
          'removeEntries?': type('string[]').describe('List of keys to remove from the metadata.'),
          'identity?': type('string').describe(
            'Optional. The identity of the client who initiated this request.',
          ),
        }),
      )
      .output(UpdateWorkerDeploymentVersionMetadataResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfig:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'deployment_version.deployment_name': 'string',
          'deployment_version.build_id': 'string',
          'deploymentVersion?': WorkerDeploymentVersionSchema.describe('Required.'),
          'computeConfigScalingGroups?': type({
            '[string]': ComputeConfigScalingGroupUpdateSchema,
          }).describe(
            'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
          ),
          'removeComputeConfigScalingGroups?': type('string[]').describe(
            'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
          ),
          'identity?': type('string').describe(
            'Optional. The identity of the client who initiated this request.',
          ),
        }),
      )
      .output(ValidateWorkerDeploymentVersionComputeConfigResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NamespacesNamespaceWorkerDeployments: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
      }),
    )
    .output(ListWorkerDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(type({ namespace: 'string', deploymentName: 'string' }))
    .output(DescribeWorkerDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(
      type({
        namespace: 'string',
        deploymentName: 'string',
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
        ),
      }),
    )
    .output(CreateWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentName: t.procedure
    .input(type({ namespace: 'string', deploymentName: 'string', 'identity?': 'string' }))
    .output(DeleteWorkerDeploymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersion: t.procedure
    .input(
      type({
        namespace: 'string',
        deploymentName: 'string',
        'version?': type('string').describe('Deprecated. Use `build_id`.'),
        'buildId?': type('string').describe(
          'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
        ),
        'conflictToken?': type('string').describe(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
        'ignoreMissingTaskQueues?': type('boolean').describe(
          'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
        ),
        'allowNoPollers?': type('boolean').describe(
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
        ),
      }),
    )
    .output(SetWorkerDeploymentCurrentVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManager: t.procedure
    .input(
      type({
        namespace: 'string',
        deploymentName: 'string',
        'managerIdentity?': type('string').describe(
          'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
        ),
        'self?': type('boolean').describe('True will set `manager_identity` to `identity`.'),
        'conflictToken?': type('string').describe(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
        'identity?': type('string').describe(
          'Required. The identity of the client who initiated this request.',
        ),
      }),
    )
    .output(SetWorkerDeploymentManagerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersion: t.procedure
    .input(
      type({
        namespace: 'string',
        deploymentName: 'string',
        'version?': type('string').describe('Deprecated. Use `build_id`.'),
        'buildId?': type('string').describe(
          'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
        ),
        'percentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Ramp percentage to set. Valid range: [0,100].'),
        'conflictToken?': type('string').describe(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
        'ignoreMissingTaskQueues?': type('boolean').describe(
          "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
        ),
        'allowNoPollers?': type('boolean').describe(
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
        ),
      }),
    )
    .output(SetWorkerDeploymentRampingVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkerTaskReachability: t.procedure
    .input(
      type({
        namespace: 'string',
        'buildIds?': 'string[]',
        'taskQueues?': 'string[]',
        'reachability?':
          "'TASK_REACHABILITY_UNSPECIFIED' | 'TASK_REACHABILITY_NEW_WORKFLOWS' | 'TASK_REACHABILITY_EXISTING_WORKFLOWS' | 'TASK_REACHABILITY_OPEN_WORKFLOWS' | 'TASK_REACHABILITY_CLOSED_WORKFLOWS'",
      }),
    )
    .output(GetWorkerTaskReachabilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkers: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
        'includeSystemWorkers?': 'boolean',
      }),
    )
    .output(ListWorkersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKey: t.procedure
    .input(type({ namespace: 'string', workerInstanceKey: 'string' }))
    .output(DescribeWorkerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersFetchConfig: t.procedure
    .input(
      type({
        namespace: 'string',
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe(
          'Reason for sending worker command, can be used for audit purpose.',
        ),
        'selector?': WorkerSelectorSchema.describe(
          'Defines which workers should receive this command.\n only single worker is supported at this time.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the worker grouping key.',
        ),
      }),
    )
    .output(FetchWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersHeartbeat: t.procedure
    .input(
      type({
        namespace: 'string',
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'workerHeartbeat?': type(WorkerHeartbeatSchema).array(),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the worker grouping key.',
        ),
      }),
    )
    .output(RecordWorkerHeartbeatResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkersUpdateConfig: t.procedure
    .input(
      type({
        namespace: 'string',
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe(
          'Reason for sending worker command, can be used for audit purpose.',
        ),
        'workerConfig?': WorkerConfigSchema.describe(
          'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
        ),
        'updateMask?': type('string').describe(
          'Controls which fields from `worker_config` will be applied',
        ),
        'selector?': WorkerSelectorSchema.describe(
          'Defines which workers should receive this command.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains the worker grouping key.',
        ),
      }),
    )
    .output(UpdateWorkerConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowCount: t.procedure
    .input(type({ namespace: 'string', 'query?': 'string' }))
    .output(CountWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(type({ namespace: 'string', 'nextPageToken?': 'string' }))
    .output(ListWorkflowRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowRules: t.procedure
    .input(
      type({
        namespace: 'string',
        'spec?': WorkflowRuleSpecSchema.describe('The rule specification .'),
        'forceScan?': type('boolean').describe(
          'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
        ),
        'requestId?': type('string').describe(
          'Used to de-dupe requests. Typically should be UUID.',
        ),
        'identity?': type('string').describe(
          'Identity of the actor who created the rule. Will be stored with the rule.',
        ),
        'description?': type('string').describe('Rule description.Will be stored with the rule.'),
      }),
    )
    .output(CreateWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(type({ namespace: 'string', ruleId: 'string' }))
    .output(DescribeWorkflowRuleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NamespacesNamespaceWorkflowRulesRuleId: t.procedure
    .input(type({ namespace: 'string', ruleId: 'string' }))
    .output(DeleteWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflows: t.procedure
    .input(
      type({
        namespace: 'string',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    )
    .output(ListWorkflowExecutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowId: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
      }),
    )
    .output(DescribeWorkflowExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistory: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'waitNewEvent?': 'boolean',
        'historyEventFilterType?':
          "'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED' | 'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT' | 'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT'",
        'skipArchival?': 'boolean',
      }),
    )
    .output(GetWorkflowExecutionHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverse: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
      }),
    )
    .output(GetWorkflowExecutionHistoryReverseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryType: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'query.query_type': 'string',
        'execution?': WorkflowExecutionSchema,
        'query?': WorkflowQuerySchema,
        'queryRejectCondition?': type(
          "'QUERY_REJECT_CONDITION_UNSPECIFIED' | 'QUERY_REJECT_CONDITION_NONE' | 'QUERY_REJECT_CONDITION_NOT_OPEN' | 'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY'",
        ).describe(
          'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
        ),
      }),
    )
    .output(QueryWorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRule: t.procedure
    .input(
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'execution?': WorkflowExecutionSchema.describe(
          'Execution info of the workflow which scheduled this activity',
        ),
        'id?': 'string',
        'spec?': WorkflowRuleSpecSchema.describe(
          'Note: Rule ID and expiration date are not used in the trigger request.',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
      }),
    )
    .output(TriggerWorkflowRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowId: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        'workflowType?': WorkflowTypeSchema,
        'taskQueue?': TaskQueueSchema,
        'input?': PayloadsSchema.describe(
          'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
        ),
        'workflowExecutionTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Total workflow execution timeout including retries and continue as new.'),
        'workflowRunTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Timeout of a single workflow run.'),
        'workflowTaskTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Timeout of a single workflow task.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
        'requestId?': type('string').describe(
          'A unique identifier for this start request. Typically UUIDv4.',
        ),
        'workflowIdReusePolicy?': type(
          "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
        ).describe(
          'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
        ),
        'workflowIdConflictPolicy?': type(
          "'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_CONFLICT_POLICY_FAIL' | 'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING' | 'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'",
        ).describe(
          'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        ),
        'retryPolicy?': RetryPolicySchema.describe(
          'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
        ),
        'cronSchedule?': type('string').describe(
          'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
        ),
        'memo?': MemoSchema,
        'searchAttributes?': SearchAttributesSchema,
        'header?': HeaderSchema,
        'requestEagerExecution?': type('boolean').describe(
          'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
        ),
        'continuedFailure?': FailureSchema.describe(
          'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
        ),
        'lastCompletionResult?': PayloadsSchema,
        'workflowStartDelay?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
          ),
        'completionCallbacks?': type(CallbackSchema)
          .array()
          .describe(
            "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
          ),
        'userMetadata?': UserMetadataSchema.describe(
          'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
        ),
        'links?': type(LinkSchema).array().describe('Links to be associated with the workflow.'),
        'versioningOverride?': VersioningOverrideSchema.describe(
          'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
        ),
        'onConflictOptions?': OnConflictOptionsSchema.describe(
          "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
        ),
        'priority?': PrioritySchema.describe('Priority metadata'),
        'eagerWorkerDeploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
        ),
        'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
          'Time-skipping configuration. If not set, time skipping is disabled.',
        ),
      }),
    )
    .output(StartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdComplete: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'result?': PayloadsSchema.describe('The serialized result of activity execution'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskCompletedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFail: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'failure?': FailureSchema.describe('Detailed failure information'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'lastHeartbeatDetails?': PayloadsSchema.describe(
          'Additional details to be stored as last activity heartbeat',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskFailedByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeat: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'details?': PayloadsSchema.describe(
          'Arbitrary data, of which the most recent call is kept, to store for this activity',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RecordActivityTaskHeartbeatByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPause: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe('Reason to pause the activity.'),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
        'requestId?': type('string').describe('Used to de-dupe pause requests.'),
      }),
    )
    .output(PauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdReset: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'resetHeartbeat?': type('boolean').describe(
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
        ),
        'keepPaused?': type('boolean').describe(
          'If activity is paused, it will remain paused after reset',
        ),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
          ),
        'restoreOriginalOptions?': type('boolean').describe(
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(ResetActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceled: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe(
          'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
        ),
        'details?': PayloadsSchema.describe(
          'Serialized additional information to attach to the cancellation',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'deploymentOptions?': WorkerDeploymentOptionsSchema.describe(
          'Worker deployment options that user has set in the worker.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
        ),
      }),
    )
    .output(RespondActivityTaskCanceledByIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpause: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'resetAttempts?': type('boolean').describe(
          'Providing this flag will also reset the number of attempts.',
        ),
        'resetHeartbeat?': type('boolean').describe(
          'Providing this flag will also reset the heartbeat details.',
        ),
        'reason?': type('string').describe('Reason to unpause the activity.'),
        'jitter?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'If set, the activity will start at a random time within the specified jitter duration.',
          ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(UnpauseActivityExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptions: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        activityId: 'string',
        'runId?': type('string').describe('Run ID of the workflow or standalone activity.'),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request',
        ),
        'activityOptions?': ActivityOptionsSchema.describe(
          'Activity options. Partial updates are accepted and controlled by update_mask',
        ),
        'updateMask?': type('string').describe(
          'Controls which fields from `activity_options` will be applied',
        ),
        'restoreOriginal?': type('boolean').describe(
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
        ),
        'resourceId?': type('string').describe(
          'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
        ),
      }),
    )
    .output(UpdateActivityExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdPause: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        'runId?': type('string').describe(
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe('Reason to pause the workflow execution.'),
        'requestId?': type('string').describe(
          'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
        ),
      }),
    )
    .output(PauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalName: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        signalName: 'string',
        'workflowType?': WorkflowTypeSchema,
        'taskQueue?': TaskQueueSchema.describe(
          'The task queue to start this workflow on, if it will be started',
        ),
        'input?': PayloadsSchema.describe(
          'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
        ),
        'workflowExecutionTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Total workflow execution timeout including retries and continue as new'),
        'workflowRunTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Timeout of a single workflow run'),
        'workflowTaskTimeout?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe('Timeout of a single workflow task'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'requestId?': type('string').describe('Used to de-dupe signal w/ start requests'),
        'workflowIdReusePolicy?': type(
          "'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY' | 'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE' | 'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING'",
        ).describe(
          'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
        ),
        'workflowIdConflictPolicy?': type(
          "'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED' | 'WORKFLOW_ID_CONFLICT_POLICY_FAIL' | 'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING' | 'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING'",
        ).describe(
          'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
        ),
        'signalInput?': PayloadsSchema.describe('Serialized value(s) to provide with the signal'),
        'control?': type('string').describe('Deprecated.'),
        'retryPolicy?': RetryPolicySchema.describe('Retry policy for the workflow'),
        'cronSchedule?': type('string').describe(
          'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
        ),
        'memo?': MemoSchema,
        'searchAttributes?': SearchAttributesSchema,
        'header?': HeaderSchema,
        'workflowStartDelay?': type('string')
          .and(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
          .describe(
            'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
          ),
        'userMetadata?': UserMetadataSchema.describe(
          'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe(
            'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
          ),
        'versioningOverride?': VersioningOverrideSchema.describe(
          'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
        ),
        'priority?': PrioritySchema.describe('Priority metadata'),
        'timeSkippingConfig?': TimeSkippingConfigSchema.describe(
          'Time-skipping configuration. If not set, time skipping is disabled.',
        ),
      }),
    )
    .output(SignalWithStartWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpause: t.procedure
    .input(
      type({
        namespace: 'string',
        workflowId: 'string',
        'runId?': type('string').describe(
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
        ),
        'identity?': type('string').describe(
          'The identity of the client who initiated this request.',
        ),
        'reason?': type('string').describe('Reason to unpause the workflow execution.'),
        'requestId?': type('string').describe(
          'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
        ),
      }),
    )
    .output(UnpauseWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancel: t.procedure
    .input(
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'workflowExecution?': WorkflowExecutionSchema,
        'identity?': type('string').describe('The identity of the worker/client'),
        'requestId?': type('string').describe('Used to de-dupe cancellation requests'),
        'firstExecutionRunId?': type('string').describe(
          'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
        ),
        'reason?': type('string').describe('Reason for requesting the cancellation'),
        'links?': type(LinkSchema)
          .array()
          .describe('Links to be associated with the WorkflowExecutionCanceled event.'),
      }),
    )
    .output(RequestCancelWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdReset: t.procedure
    .input(
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'workflowExecution?': WorkflowExecutionSchema.describe(
          'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
        ),
        'reason?': 'string',
        'workflowTaskFinishEventId?': type('string').describe(
          'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
        ),
        'requestId?': type('string').describe('Used to de-dupe reset requests'),
        'resetReapplyType?': type(
          "'RESET_REAPPLY_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_TYPE_SIGNAL' | 'RESET_REAPPLY_TYPE_NONE' | 'RESET_REAPPLY_TYPE_ALL_ELIGIBLE'",
        ).describe('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
        'resetReapplyExcludeTypes?': type(
          "'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED' | 'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL' | 'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE' | 'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS' | 'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST'",
        )
          .array()
          .describe('Event types not to be reapplied'),
        'postResetOperations?': type(PostResetOperationSchema)
          .array()
          .describe(
            'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
          ),
        'identity?': type('string').describe('The identity of the worker/client'),
      }),
    )
    .output(ResetWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalName: t.procedure
    .input(
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        signalName: 'string',
        'workflowExecution?': WorkflowExecutionSchema,
        'input?': PayloadsSchema.describe('Serialized value(s) to provide with the signal'),
        'identity?': type('string').describe('The identity of the worker/client'),
        'requestId?': type('string').describe('Used to de-dupe sent signals'),
        'control?': type('string').describe('Deprecated.'),
        'header?': HeaderSchema.describe(
          'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe('Links to be associated with the WorkflowExecutionSignaled event.'),
      }),
    )
    .output(SignalWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminate: t.procedure
    .input(
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'workflowExecution?': WorkflowExecutionSchema,
        'reason?': 'string',
        'details?': PayloadsSchema.describe(
          'Serialized additional information to attach to the termination event',
        ),
        'identity?': type('string').describe('The identity of the worker/client'),
        'firstExecutionRunId?': type('string').describe(
          'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
        ),
        'links?': type(LinkSchema)
          .array()
          .describe('Links to be associated with the WorkflowExecutionTerminated event.'),
      }),
    )
    .output(TerminateWorkflowExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptions: t.procedure
    .input(
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'workflowExecution?': WorkflowExecutionSchema.describe(
          'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
        ),
        'workflowExecutionOptions?': WorkflowExecutionOptionsSchema.describe(
          'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
        ),
        'updateMask?': type('string').describe(
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
        ),
        'identity?': type('string').describe(
          'Optional. The identity of the client who initiated this request.',
        ),
      }),
    )
    .output(UpdateWorkflowExecutionOptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputName:
    t.procedure
      .input(
        type({
          namespace: 'string',
          'workflow_execution.workflow_id': 'string',
          'request.input.name': 'string',
          'workflowExecution?': WorkflowExecutionSchema.describe(
            'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
          ),
          'firstExecutionRunId?': type('string').describe(
            'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
          ),
          'waitPolicy?': WaitPolicySchema.describe(
            "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
          ),
          'request?': RequestSchema.describe(
            'The request information that will be delivered all the way down to the\n Workflow Execution.',
          ),
        }),
      )
      .output(UpdateWorkflowExecutionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1NexusEndpoints: t.procedure
    .input(
      type({
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'nextPageToken?': 'string',
        'name?': 'string',
      }),
    )
    .output(ListNexusEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpoints: t.procedure
    .input(CreateNexusEndpointRequestSchema)
    .output(CreateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NexusEndpointsId: t.procedure
    .input(type({ id: 'string' }))
    .output(GetNexusEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NexusEndpointsId: t.procedure
    .input(type({ id: 'string', 'version?': 'string' }))
    .output(DeleteNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NexusEndpointsIdUpdate: t.procedure
    .input(
      type({
        id: 'string',
        'version?': type('string').describe(
          'Data version for this endpoint. Must match current version.',
        ),
        'spec?': EndpointSpecSchema,
      }),
    )
    .output(UpdateNexusEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemInfo: t.procedure.output(GetSystemInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
