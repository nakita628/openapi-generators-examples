import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateNexusEndpointRequestSchema,
  CreateScheduleRequestSchema,
  CreateWorkerDeploymentRequestSchema,
  CreateWorkerDeploymentVersionRequestSchema,
  CreateWorkflowRuleRequestSchema,
  FetchWorkerConfigRequestSchema,
  PatchScheduleRequestSchema,
  PauseActivityExecutionRequestSchema,
  PauseActivityRequestSchema,
  PauseWorkflowExecutionRequestSchema,
  QueryWorkflowRequestSchema,
  RecordActivityTaskHeartbeatByIdRequestSchema,
  RecordActivityTaskHeartbeatRequestSchema,
  RecordWorkerHeartbeatRequestSchema,
  RegisterNamespaceRequestSchema,
  RequestCancelActivityExecutionRequestSchema,
  RequestCancelNexusOperationExecutionRequestSchema,
  RequestCancelWorkflowExecutionRequestSchema,
  ResetActivityExecutionRequestSchema,
  ResetActivityRequestSchema,
  ResetWorkflowExecutionRequestSchema,
  RespondActivityTaskCanceledByIdRequestSchema,
  RespondActivityTaskCanceledRequestSchema,
  RespondActivityTaskCompletedByIdRequestSchema,
  RespondActivityTaskCompletedRequestSchema,
  RespondActivityTaskFailedByIdRequestSchema,
  RespondActivityTaskFailedRequestSchema,
  SetCurrentDeploymentRequestSchema,
  SetWorkerDeploymentCurrentVersionRequestSchema,
  SetWorkerDeploymentManagerRequestSchema,
  SetWorkerDeploymentRampingVersionRequestSchema,
  SignalWithStartWorkflowExecutionRequestSchema,
  SignalWorkflowExecutionRequestSchema,
  StartActivityExecutionRequestSchema,
  StartBatchOperationRequestSchema,
  StartNexusOperationExecutionRequestSchema,
  StartWorkflowExecutionRequestSchema,
  StopBatchOperationRequestSchema,
  TerminateActivityExecutionRequestSchema,
  TerminateNexusOperationExecutionRequestSchema,
  TerminateWorkflowExecutionRequestSchema,
  TriggerWorkflowRuleRequestSchema,
  UnpauseActivityExecutionRequestSchema,
  UnpauseActivityRequestSchema,
  UnpauseWorkflowExecutionRequestSchema,
  UpdateActivityExecutionOptionsRequestSchema,
  UpdateActivityOptionsRequestSchema,
  UpdateNamespaceRequestSchema,
  UpdateNexusEndpointRequestSchema,
  UpdateScheduleRequestSchema,
  UpdateTaskQueueConfigRequestSchema,
  UpdateWorkerConfigRequestSchema,
  UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
  UpdateWorkerDeploymentVersionMetadataRequestSchema,
  UpdateWorkflowExecutionOptionsRequestSchema,
  UpdateWorkflowExecutionRequestSchema,
  ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/cluster-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/namespaces',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        'namespaceFilter.includeDeleted': z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/namespaces', sValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/namespaces/:namespace',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string().exactOptional(), weakConsistency: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', PauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', ResetActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', UnpauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', UpdateActivityOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator(
      'query',
      z.object({
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', StartActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', RequestCancelActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('query', z.object({ runId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', TerminateActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    sValidator('param', z.object({ namespace: z.string(), activityId: z.string() })),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', RespondActivityTaskCompletedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', RespondActivityTaskFailedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', RecordActivityTaskHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', RespondActivityTaskCanceledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator('json', StartBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    sValidator('param', z.object({ namespace: z.string(), jobId: z.string() })),
    sValidator('json', StopBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    sValidator('param', z.object({ namespace: z.string(), 'deployment.series_name': z.string() })),
    sValidator('json', SetCurrentDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    sValidator('param', z.object({ namespace: z.string(), seriesName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        seriesName: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment.series_name': z.string(),
        'deployment.build_id': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        'deployment.seriesName': z.string().exactOptional(),
        'deployment.buildId': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', z.object({ namespace: z.string(), operationId: z.string() })),
    sValidator(
      'query',
      z.object({
        runId: z.string().exactOptional(),
        includeInput: z.stringbool().exactOptional(),
        includeOutcome: z.stringbool().exactOptional(),
        longPollToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', z.object({ namespace: z.string(), operationId: z.string() })),
    sValidator('json', StartNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    sValidator('param', z.object({ namespace: z.string(), operationId: z.string() })),
    sValidator('json', RequestCancelNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    sValidator('param', z.object({ namespace: z.string(), operationId: z.string() })),
    sValidator(
      'query',
      z.object({
        runId: z.string().exactOptional(),
        waitStage: z
          .enum([
            'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
            'NEXUS_OPERATION_WAIT_STAGE_STARTED',
            'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    sValidator('param', z.object({ namespace: z.string(), operationId: z.string() })),
    sValidator('json', TerminateNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    sValidator('json', CreateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    sValidator('query', z.object({ identity: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    sValidator(
      'query',
      z.object({
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    sValidator('json', PatchScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    sValidator('param', z.object({ namespace: z.string(), scheduleId: z.string() })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    sValidator('param', z.object({ namespace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    sValidator('param', z.object({ namespace: z.string(), taskQueue: z.string() })),
    sValidator('json', UpdateTaskQueueConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    sValidator('param', z.object({ namespace: z.string(), taskQueue: z.string() })),
    sValidator(
      'query',
      z.object({
        maxSets: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    sValidator('param', z.object({ namespace: z.string(), taskQueue: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    sValidator('param', z.object({ namespace: z.string(), 'task_queue.name': z.string() })),
    sValidator(
      'query',
      z.object({
        'taskQueue.name': z.string().exactOptional(),
        'taskQueue.kind': z
          .enum([
            'TASK_QUEUE_KIND_UNSPECIFIED',
            'TASK_QUEUE_KIND_NORMAL',
            'TASK_QUEUE_KIND_STICKY',
            'TASK_QUEUE_KIND_WORKER_COMMANDS',
          ])
          .exactOptional(),
        'taskQueue.normalName': z.string().exactOptional(),
        taskQueueType: z
          .enum([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ])
          .exactOptional(),
        reportStats: z.stringbool().exactOptional(),
        reportConfig: z.stringbool().exactOptional(),
        includeTaskQueueStatus: z.stringbool().exactOptional(),
        apiMode: z
          .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
          .exactOptional(),
        'versions.buildIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'versions.unversioned': z.stringbool().exactOptional(),
        'versions.allActive': z.stringbool().exactOptional(),
        taskQueueTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          )
          .exactOptional(),
        reportPollers: z.stringbool().exactOptional(),
        reportTaskReachability: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    sValidator(
      'param',
      z.object({ namespace: z.string(), 'deployment_version.deployment_name': z.string() }),
    ),
    sValidator('json', CreateWorkerDeploymentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        'deployment_version.build_id': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        version: z.string().exactOptional(),
        'deploymentVersion.buildId': z.string().exactOptional(),
        'deploymentVersion.deploymentName': z.string().exactOptional(),
        reportTaskQueueStats: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        'deployment_version.build_id': z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        version: z.string().exactOptional(),
        'deploymentVersion.buildId': z.string().exactOptional(),
        'deploymentVersion.deploymentName': z.string().exactOptional(),
        skipDrainage: z.stringbool().exactOptional(),
        identity: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        'deployment_version.build_id': z.string(),
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        'deployment_version.build_id': z.string(),
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'deployment_version.deployment_name': z.string(),
        'deployment_version.build_id': z.string(),
      }),
    ),
    sValidator('json', ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    sValidator('json', CreateWorkerDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    sValidator('query', z.object({ identity: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    sValidator('json', SetWorkerDeploymentCurrentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    sValidator('json', SetWorkerDeploymentManagerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    sValidator('param', z.object({ namespace: z.string(), deploymentName: z.string() })),
    sValidator('json', SetWorkerDeploymentRampingVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        buildIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        taskQueues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        reachability: z
          .enum([
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
        includeSystemWorkers: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    sValidator('param', z.object({ namespace: z.string(), workerInstanceKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', FetchWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', RecordWorkerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', UpdateWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ query: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('query', z.object({ nextPageToken: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator('json', CreateWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', z.object({ namespace: z.string(), ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', z.object({ namespace: z.string(), ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    sValidator('param', z.object({ namespace: z.string() })),
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    sValidator('param', z.object({ namespace: z.string(), 'execution.workflow_id': z.string() })),
    sValidator(
      'query',
      z.object({
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    sValidator('param', z.object({ namespace: z.string(), 'execution.workflow_id': z.string() })),
    sValidator(
      'query',
      z.object({
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        waitNewEvent: z.stringbool().exactOptional(),
        historyEventFilterType: z
          .enum([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ])
          .exactOptional(),
        skipArchival: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    sValidator('param', z.object({ namespace: z.string(), 'execution.workflow_id': z.string() })),
    sValidator(
      'query',
      z.object({
        'execution.workflowId': z.string().exactOptional(),
        'execution.runId': z.string().exactOptional(),
        maximumPageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'execution.workflow_id': z.string(),
        'query.query_type': z.string(),
      }),
    ),
    sValidator('json', QueryWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    sValidator('param', z.object({ namespace: z.string(), 'execution.workflow_id': z.string() })),
    sValidator('json', TriggerWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    sValidator('param', z.object({ namespace: z.string(), workflowId: z.string() })),
    sValidator('json', StartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    ),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    sValidator('param', z.object({ namespace: z.string(), workflowId: z.string() })),
    sValidator('json', PauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    sValidator(
      'param',
      z.object({ namespace: z.string(), workflowId: z.string(), signalName: z.string() }),
    ),
    sValidator('json', SignalWithStartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    sValidator('param', z.object({ namespace: z.string(), workflowId: z.string() })),
    sValidator('json', UnpauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    sValidator(
      'param',
      z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    ),
    sValidator('json', RequestCancelWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    sValidator(
      'param',
      z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    ),
    sValidator('json', ResetWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        signalName: z.string(),
      }),
    ),
    sValidator('json', SignalWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    sValidator(
      'param',
      z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    ),
    sValidator('json', TerminateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    sValidator(
      'param',
      z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    ),
    sValidator('json', UpdateWorkflowExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    sValidator(
      'param',
      z.object({
        namespace: z.string(),
        'workflow_execution.workflow_id': z.string(),
        'request.input.name': z.string(),
      }),
    ),
    sValidator('json', UpdateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    sValidator(
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        nextPageToken: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/nexus/endpoints', sValidator('json', CreateNexusEndpointRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/nexus/endpoints/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/nexus/endpoints/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ version: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system-info', (c) => { throw new Error('Not implemented') })
