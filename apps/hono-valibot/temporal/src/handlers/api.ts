import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          'namespaceFilter.includeDeleted': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/namespaces', sValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/namespaces/:namespace',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.string(),
          weakConsistency: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', PauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', ResetActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', UnpauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', UpdateActivityOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          runId: v.string(),
          includeInput: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeOutcome: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          longPollToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', StartActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', RequestCancelActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('query', v.partial(v.object({ runId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', TerminateActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    sValidator('param', v.object({ namespace: v.string(), activityId: v.string() })),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', RespondActivityTaskCompletedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', RespondActivityTaskFailedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', RecordActivityTaskHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', RespondActivityTaskCanceledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator('json', StartBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    sValidator('param', v.object({ namespace: v.string(), jobId: v.string() })),
    sValidator('json', StopBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    sValidator('param', v.object({ namespace: v.string(), 'deployment.series_name': v.string() })),
    sValidator('json', SetCurrentDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    sValidator('param', v.object({ namespace: v.string(), seriesName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          seriesName: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment.series_name': v.string(),
        'deployment.build_id': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', v.object({ namespace: v.string(), operationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          runId: v.string(),
          includeInput: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeOutcome: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          longPollToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', v.object({ namespace: v.string(), operationId: v.string() })),
    sValidator('json', StartNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    sValidator('param', v.object({ namespace: v.string(), operationId: v.string() })),
    sValidator('json', RequestCancelNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    sValidator('param', v.object({ namespace: v.string(), operationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          runId: v.string(),
          waitStage: v.picklist([
            'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
            'NEXUS_OPERATION_WAIT_STAGE_STARTED',
            'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    sValidator('param', v.object({ namespace: v.string(), operationId: v.string() })),
    sValidator('json', TerminateNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maximumPageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    sValidator('json', CreateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    sValidator('query', v.partial(v.object({ identity: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          startTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    sValidator('json', PatchScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    sValidator('param', v.object({ namespace: v.string(), scheduleId: v.string() })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    sValidator('param', v.object({ namespace: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    sValidator('param', v.object({ namespace: v.string(), taskQueue: v.string() })),
    sValidator('json', UpdateTaskQueueConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    sValidator('param', v.object({ namespace: v.string(), taskQueue: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxSets: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    sValidator('param', v.object({ namespace: v.string(), taskQueue: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    sValidator('param', v.object({ namespace: v.string(), 'task_queue.name': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'taskQueue.name': v.string(),
          'taskQueue.kind': v.picklist([
            'TASK_QUEUE_KIND_UNSPECIFIED',
            'TASK_QUEUE_KIND_NORMAL',
            'TASK_QUEUE_KIND_STICKY',
            'TASK_QUEUE_KIND_WORKER_COMMANDS',
          ]),
          'taskQueue.normalName': v.string(),
          taskQueueType: v.picklist([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
          reportStats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          reportConfig: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeTaskQueueStatus: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          apiMode: v.picklist([
            'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED',
            'DESCRIBE_TASK_QUEUE_MODE_ENHANCED',
          ]),
          'versions.buildIds': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'versions.unversioned': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'versions.allActive': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          taskQueueTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'TASK_QUEUE_TYPE_UNSPECIFIED',
                'TASK_QUEUE_TYPE_WORKFLOW',
                'TASK_QUEUE_TYPE_ACTIVITY',
                'TASK_QUEUE_TYPE_NEXUS',
              ]),
            ),
          ),
          reportPollers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          reportTaskReachability: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    sValidator(
      'param',
      v.object({ namespace: v.string(), 'deployment_version.deployment_name': v.string() }),
    ),
    sValidator('json', CreateWorkerDeploymentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        'deployment_version.build_id': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.string(),
          'deploymentVersion.buildId': v.string(),
          'deploymentVersion.deploymentName': v.string(),
          reportTaskQueueStats: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        'deployment_version.build_id': v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.string(),
          'deploymentVersion.buildId': v.string(),
          'deploymentVersion.deploymentName': v.string(),
          skipDrainage: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          identity: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        'deployment_version.build_id': v.string(),
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        'deployment_version.build_id': v.string(),
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'deployment_version.deployment_name': v.string(),
        'deployment_version.build_id': v.string(),
      }),
    ),
    sValidator('json', ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    sValidator('json', CreateWorkerDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    sValidator('query', v.partial(v.object({ identity: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    sValidator('json', SetWorkerDeploymentCurrentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    sValidator('json', SetWorkerDeploymentManagerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    sValidator('param', v.object({ namespace: v.string(), deploymentName: v.string() })),
    sValidator('json', SetWorkerDeploymentRampingVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          buildIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          taskQueues: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          reachability: v.picklist([
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
          includeSystemWorkers: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    sValidator('param', v.object({ namespace: v.string(), workerInstanceKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', FetchWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', RecordWorkerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', UpdateWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('query', v.partial(v.object({ nextPageToken: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator('json', CreateWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', v.object({ namespace: v.string(), ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', v.object({ namespace: v.string(), ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    sValidator('param', v.object({ namespace: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          query: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    sValidator('param', v.object({ namespace: v.string(), 'execution.workflow_id': v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ 'execution.workflowId': v.string(), 'execution.runId': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    sValidator('param', v.object({ namespace: v.string(), 'execution.workflow_id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'execution.workflowId': v.string(),
          'execution.runId': v.string(),
          maximumPageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          waitNewEvent: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          historyEventFilterType: v.picklist([
            'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
            'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
            'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
          ]),
          skipArchival: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    sValidator('param', v.object({ namespace: v.string(), 'execution.workflow_id': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'execution.workflowId': v.string(),
          'execution.runId': v.string(),
          maximumPageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'execution.workflow_id': v.string(),
        'query.query_type': v.string(),
      }),
    ),
    sValidator('json', QueryWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    sValidator('param', v.object({ namespace: v.string(), 'execution.workflow_id': v.string() })),
    sValidator('json', TriggerWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    sValidator('param', v.object({ namespace: v.string(), workflowId: v.string() })),
    sValidator('json', StartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    ),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    sValidator('param', v.object({ namespace: v.string(), workflowId: v.string() })),
    sValidator('json', PauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    sValidator(
      'param',
      v.object({ namespace: v.string(), workflowId: v.string(), signalName: v.string() }),
    ),
    sValidator('json', SignalWithStartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    sValidator('param', v.object({ namespace: v.string(), workflowId: v.string() })),
    sValidator('json', UnpauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    sValidator(
      'param',
      v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    ),
    sValidator('json', RequestCancelWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    sValidator(
      'param',
      v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    ),
    sValidator('json', ResetWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        signalName: v.string(),
      }),
    ),
    sValidator('json', SignalWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    sValidator(
      'param',
      v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    ),
    sValidator('json', TerminateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    sValidator(
      'param',
      v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    ),
    sValidator('json', UpdateWorkflowExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    sValidator(
      'param',
      v.object({
        namespace: v.string(),
        'workflow_execution.workflow_id': v.string(),
        'request.input.name': v.string(),
      }),
    ),
    sValidator('json', UpdateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    sValidator(
      'query',
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          nextPageToken: v.string(),
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/nexus/endpoints', sValidator('json', CreateNexusEndpointRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/nexus/endpoints/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/nexus/endpoints/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ version: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system-info', (c) => { throw new Error('Not implemented') })
