import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  ListNamespacesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    'namespaceFilter.includeDeleted': t.Optional(t.Boolean()),
  }),
  DescribeNamespaceParams: t.Object({ namespace: t.String() }),
  DescribeNamespaceQuery: t.Object({
    id: t.Optional(t.String()),
    weakConsistency: t.Optional(t.Boolean()),
  }),
  ListActivityExecutionsParams: t.Object({ namespace: t.String() }),
  ListActivityExecutionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  PauseActivityParams: t.Object({ namespace: t.String() }),
  ResetActivityParams: t.Object({ namespace: t.String() }),
  UnpauseActivityParams: t.Object({ namespace: t.String() }),
  UpdateActivityOptionsParams: t.Object({ namespace: t.String() }),
  DescribeActivityExecutionParams: t.Object({ namespace: t.String(), activityId: t.String() }),
  DescribeActivityExecutionQuery: t.Object({
    runId: t.Optional(t.String()),
    includeInput: t.Optional(t.Boolean()),
    includeOutcome: t.Optional(t.Boolean()),
    longPollToken: t.Optional(t.String()),
  }),
  StartActivityExecutionParams: t.Object({ namespace: t.String(), activityId: t.String() }),
  RequestCancelActivityExecutionParams: t.Object({ namespace: t.String(), activityId: t.String() }),
  RespondActivityTaskCompletedByIdParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  RespondActivityTaskFailedByIdParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  RecordActivityTaskHeartbeatByIdParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  PollActivityExecutionParams: t.Object({ namespace: t.String(), activityId: t.String() }),
  PollActivityExecutionQuery: t.Object({ runId: t.Optional(t.String()) }),
  PauseActivityExecutionParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  ResetActivityExecutionParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  RespondActivityTaskCanceledByIdParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  TerminateActivityExecutionParams: t.Object({ namespace: t.String(), activityId: t.String() }),
  UnpauseActivityExecutionParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  UpdateActivityExecutionOptionsParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    activityId: t.String(),
  }),
  RespondActivityTaskCompletedParams: t.Object({ namespace: t.String() }),
  CountActivityExecutionsParams: t.Object({ namespace: t.String() }),
  CountActivityExecutionsQuery: t.Object({ query: t.Optional(t.String()) }),
  RespondActivityTaskFailedParams: t.Object({ namespace: t.String() }),
  RecordActivityTaskHeartbeatParams: t.Object({ namespace: t.String() }),
  RespondActivityTaskCanceledParams: t.Object({ namespace: t.String() }),
  ListArchivedWorkflowExecutionsParams: t.Object({ namespace: t.String() }),
  ListArchivedWorkflowExecutionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  ListBatchOperationsParams: t.Object({ namespace: t.String() }),
  ListBatchOperationsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
  }),
  DescribeBatchOperationParams: t.Object({ namespace: t.String(), jobId: t.String() }),
  StartBatchOperationParams: t.Object({ namespace: t.String(), jobId: t.String() }),
  StopBatchOperationParams: t.Object({ namespace: t.String(), jobId: t.String() }),
  SetCurrentDeploymentParams: t.Object({
    namespace: t.String(),
    'deployment.series_name': t.String(),
  }),
  GetCurrentDeploymentParams: t.Object({ namespace: t.String(), seriesName: t.String() }),
  ListDeploymentsParams: t.Object({ namespace: t.String() }),
  ListDeploymentsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    seriesName: t.Optional(t.String()),
  }),
  DescribeDeploymentParams: t.Object({
    namespace: t.String(),
    'deployment.series_name': t.String(),
    'deployment.build_id': t.String(),
  }),
  DescribeDeploymentQuery: t.Object({
    'deployment.seriesName': t.Optional(t.String()),
    'deployment.buildId': t.Optional(t.String()),
  }),
  GetDeploymentReachabilityParams: t.Object({
    namespace: t.String(),
    'deployment.series_name': t.String(),
    'deployment.build_id': t.String(),
  }),
  GetDeploymentReachabilityQuery: t.Object({
    'deployment.seriesName': t.Optional(t.String()),
    'deployment.buildId': t.Optional(t.String()),
  }),
  CountNexusOperationExecutionsParams: t.Object({ namespace: t.String() }),
  CountNexusOperationExecutionsQuery: t.Object({ query: t.Optional(t.String()) }),
  ListNexusOperationExecutionsParams: t.Object({ namespace: t.String() }),
  ListNexusOperationExecutionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  DescribeNexusOperationExecutionParams: t.Object({
    namespace: t.String(),
    operationId: t.String(),
  }),
  DescribeNexusOperationExecutionQuery: t.Object({
    runId: t.Optional(t.String()),
    includeInput: t.Optional(t.Boolean()),
    includeOutcome: t.Optional(t.Boolean()),
    longPollToken: t.Optional(t.String()),
  }),
  StartNexusOperationExecutionParams: t.Object({ namespace: t.String(), operationId: t.String() }),
  RequestCancelNexusOperationExecutionParams: t.Object({
    namespace: t.String(),
    operationId: t.String(),
  }),
  PollNexusOperationExecutionParams: t.Object({ namespace: t.String(), operationId: t.String() }),
  PollNexusOperationExecutionQuery: t.Object({
    runId: t.Optional(t.String()),
    waitStage: t.Optional(
      t.UnionEnum(
        [
          'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
          'NEXUS_OPERATION_WAIT_STAGE_STARTED',
          'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
        ],
        { default: undefined },
      ),
    ),
  }),
  TerminateNexusOperationExecutionParams: t.Object({
    namespace: t.String(),
    operationId: t.String(),
  }),
  CountSchedulesParams: t.Object({ namespace: t.String() }),
  CountSchedulesQuery: t.Object({ query: t.Optional(t.String()) }),
  ListSchedulesParams: t.Object({ namespace: t.String() }),
  ListSchedulesQuery: t.Object({
    maximumPageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  DescribeScheduleParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  CreateScheduleParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  DeleteScheduleParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  DeleteScheduleQuery: t.Object({ identity: t.Optional(t.String()) }),
  ListScheduleMatchingTimesParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  ListScheduleMatchingTimesQuery: t.Object({
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
  }),
  PatchScheduleParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  UpdateScheduleParams: t.Object({ namespace: t.String(), scheduleId: t.String() }),
  ListSearchAttributesParams: t.Object({ namespace: t.String() }),
  UpdateTaskQueueConfigParams: t.Object({ namespace: t.String(), taskQueue: t.String() }),
  GetWorkerBuildIdCompatibilityParams: t.Object({ namespace: t.String(), taskQueue: t.String() }),
  GetWorkerBuildIdCompatibilityQuery: t.Object({
    maxSets: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetWorkerVersioningRulesParams: t.Object({ namespace: t.String(), taskQueue: t.String() }),
  DescribeTaskQueueParams: t.Object({ namespace: t.String(), 'task_queue.name': t.String() }),
  DescribeTaskQueueQuery: t.Object({
    'taskQueue.name': t.Optional(t.String()),
    'taskQueue.kind': t.Optional(
      t.UnionEnum(
        [
          'TASK_QUEUE_KIND_UNSPECIFIED',
          'TASK_QUEUE_KIND_NORMAL',
          'TASK_QUEUE_KIND_STICKY',
          'TASK_QUEUE_KIND_WORKER_COMMANDS',
        ],
        { default: undefined },
      ),
    ),
    'taskQueue.normalName': t.Optional(t.String()),
    taskQueueType: t.Optional(
      t.UnionEnum(
        [
          'TASK_QUEUE_TYPE_UNSPECIFIED',
          'TASK_QUEUE_TYPE_WORKFLOW',
          'TASK_QUEUE_TYPE_ACTIVITY',
          'TASK_QUEUE_TYPE_NEXUS',
        ],
        { default: undefined },
      ),
    ),
    reportStats: t.Optional(t.Boolean()),
    reportConfig: t.Optional(t.Boolean()),
    includeTaskQueueStatus: t.Optional(t.Boolean()),
    apiMode: t.Optional(
      t.UnionEnum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'], {
        default: undefined,
      }),
    ),
    'versions.buildIds': t.Optional(t.Array(t.String())),
    'versions.unversioned': t.Optional(t.Boolean()),
    'versions.allActive': t.Optional(t.Boolean()),
    taskQueueTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ],
          { default: undefined },
        ),
      ),
    ),
    reportPollers: t.Optional(t.Boolean()),
    reportTaskReachability: t.Optional(t.Boolean()),
  }),
  UpdateNamespaceParams: t.Object({ namespace: t.String() }),
  CreateWorkerDeploymentVersionParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
  }),
  DescribeWorkerDeploymentVersionParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
    'deployment_version.build_id': t.String(),
  }),
  DescribeWorkerDeploymentVersionQuery: t.Object({
    version: t.Optional(t.String()),
    'deploymentVersion.buildId': t.Optional(t.String()),
    'deploymentVersion.deploymentName': t.Optional(t.String()),
    reportTaskQueueStats: t.Optional(t.Boolean()),
  }),
  DeleteWorkerDeploymentVersionParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
    'deployment_version.build_id': t.String(),
  }),
  DeleteWorkerDeploymentVersionQuery: t.Object({
    version: t.Optional(t.String()),
    'deploymentVersion.buildId': t.Optional(t.String()),
    'deploymentVersion.deploymentName': t.Optional(t.String()),
    skipDrainage: t.Optional(t.Boolean()),
    identity: t.Optional(t.String()),
  }),
  UpdateWorkerDeploymentVersionComputeConfigParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
    'deployment_version.build_id': t.String(),
  }),
  UpdateWorkerDeploymentVersionMetadataParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
    'deployment_version.build_id': t.String(),
  }),
  ValidateWorkerDeploymentVersionComputeConfigParams: t.Object({
    namespace: t.String(),
    'deployment_version.deployment_name': t.String(),
    'deployment_version.build_id': t.String(),
  }),
  ListWorkerDeploymentsParams: t.Object({ namespace: t.String() }),
  ListWorkerDeploymentsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
  }),
  DescribeWorkerDeploymentParams: t.Object({ namespace: t.String(), deploymentName: t.String() }),
  CreateWorkerDeploymentParams: t.Object({ namespace: t.String(), deploymentName: t.String() }),
  DeleteWorkerDeploymentParams: t.Object({ namespace: t.String(), deploymentName: t.String() }),
  DeleteWorkerDeploymentQuery: t.Object({ identity: t.Optional(t.String()) }),
  SetWorkerDeploymentCurrentVersionParams: t.Object({
    namespace: t.String(),
    deploymentName: t.String(),
  }),
  SetWorkerDeploymentManagerParams: t.Object({ namespace: t.String(), deploymentName: t.String() }),
  SetWorkerDeploymentRampingVersionParams: t.Object({
    namespace: t.String(),
    deploymentName: t.String(),
  }),
  GetWorkerTaskReachabilityParams: t.Object({ namespace: t.String() }),
  GetWorkerTaskReachabilityQuery: t.Object({
    buildIds: t.Optional(t.Array(t.String())),
    taskQueues: t.Optional(t.Array(t.String())),
    reachability: t.Optional(
      t.UnionEnum(
        [
          'TASK_REACHABILITY_UNSPECIFIED',
          'TASK_REACHABILITY_NEW_WORKFLOWS',
          'TASK_REACHABILITY_EXISTING_WORKFLOWS',
          'TASK_REACHABILITY_OPEN_WORKFLOWS',
          'TASK_REACHABILITY_CLOSED_WORKFLOWS',
        ],
        { default: undefined },
      ),
    ),
  }),
  ListWorkersParams: t.Object({ namespace: t.String() }),
  ListWorkersQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
    includeSystemWorkers: t.Optional(t.Boolean()),
  }),
  DescribeWorkerParams: t.Object({ namespace: t.String(), workerInstanceKey: t.String() }),
  FetchWorkerConfigParams: t.Object({ namespace: t.String() }),
  RecordWorkerHeartbeatParams: t.Object({ namespace: t.String() }),
  UpdateWorkerConfigParams: t.Object({ namespace: t.String() }),
  CountWorkflowExecutionsParams: t.Object({ namespace: t.String() }),
  CountWorkflowExecutionsQuery: t.Object({ query: t.Optional(t.String()) }),
  ListWorkflowRulesParams: t.Object({ namespace: t.String() }),
  ListWorkflowRulesQuery: t.Object({ nextPageToken: t.Optional(t.String()) }),
  CreateWorkflowRuleParams: t.Object({ namespace: t.String() }),
  DescribeWorkflowRuleParams: t.Object({ namespace: t.String(), ruleId: t.String() }),
  DeleteWorkflowRuleParams: t.Object({ namespace: t.String(), ruleId: t.String() }),
  ListWorkflowExecutionsParams: t.Object({ namespace: t.String() }),
  ListWorkflowExecutionsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    query: t.Optional(t.String()),
  }),
  DescribeWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'execution.workflow_id': t.String(),
  }),
  DescribeWorkflowExecutionQuery: t.Object({
    'execution.workflowId': t.Optional(t.String()),
    'execution.runId': t.Optional(t.String()),
  }),
  GetWorkflowExecutionHistoryParams: t.Object({
    namespace: t.String(),
    'execution.workflow_id': t.String(),
  }),
  GetWorkflowExecutionHistoryQuery: t.Object({
    'execution.workflowId': t.Optional(t.String()),
    'execution.runId': t.Optional(t.String()),
    maximumPageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nextPageToken: t.Optional(t.String()),
    waitNewEvent: t.Optional(t.Boolean()),
    historyEventFilterType: t.Optional(
      t.UnionEnum(
        [
          'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
          'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
          'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
        ],
        { default: undefined },
      ),
    ),
    skipArchival: t.Optional(t.Boolean()),
  }),
  GetWorkflowExecutionHistoryReverseParams: t.Object({
    namespace: t.String(),
    'execution.workflow_id': t.String(),
  }),
  GetWorkflowExecutionHistoryReverseQuery: t.Object({
    'execution.workflowId': t.Optional(t.String()),
    'execution.runId': t.Optional(t.String()),
    maximumPageSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    nextPageToken: t.Optional(t.String()),
  }),
  QueryWorkflowParams: t.Object({
    namespace: t.String(),
    'execution.workflow_id': t.String(),
    'query.query_type': t.String(),
  }),
  TriggerWorkflowRuleParams: t.Object({
    namespace: t.String(),
    'execution.workflow_id': t.String(),
  }),
  StartWorkflowExecutionParams: t.Object({ namespace: t.String(), workflowId: t.String() }),
  PauseWorkflowExecutionParams: t.Object({ namespace: t.String(), workflowId: t.String() }),
  SignalWithStartWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    workflowId: t.String(),
    signalName: t.String(),
  }),
  UnpauseWorkflowExecutionParams: t.Object({ namespace: t.String(), workflowId: t.String() }),
  RequestCancelWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
  }),
  ResetWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
  }),
  SignalWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
    signalName: t.String(),
  }),
  TerminateWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
  }),
  UpdateWorkflowExecutionOptionsParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
  }),
  UpdateWorkflowExecutionParams: t.Object({
    namespace: t.String(),
    'workflow_execution.workflow_id': t.String(),
    'request.input.name': t.String(),
  }),
  ListNexusEndpointsQuery: t.Object({
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    nextPageToken: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  GetNexusEndpointParams: t.Object({ id: t.String() }),
  DeleteNexusEndpointParams: t.Object({ id: t.String() }),
  DeleteNexusEndpointQuery: t.Object({ version: t.Optional(t.String()) }),
  UpdateNexusEndpointParams: t.Object({ id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
