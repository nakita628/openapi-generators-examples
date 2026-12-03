import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'namespaceFilter.includeDeleted?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/namespaces', sValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/namespaces/:namespace',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'id?': 'string',
        'weakConsistency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', PauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', ResetActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', UnpauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', UpdateActivityOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator(
      'query',
      type({
        'runId?': 'string',
        'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'longPollToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', StartActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', RequestCancelActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('query', type({ 'runId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', TerminateActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    sValidator('param', type({ namespace: 'string', activityId: 'string' })),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', RespondActivityTaskCompletedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', RespondActivityTaskFailedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', RecordActivityTaskHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', RespondActivityTaskCanceledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator('json', StartBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    sValidator('param', type({ namespace: 'string', jobId: 'string' })),
    sValidator('json', StopBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    sValidator('param', type({ namespace: 'string', 'deployment.series_name': 'string' })),
    sValidator('json', SetCurrentDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    sValidator('param', type({ namespace: 'string', seriesName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'seriesName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      }),
    ),
    sValidator(
      'query',
      type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment.series_name': 'string',
        'deployment.build_id': 'string',
      }),
    ),
    sValidator(
      'query',
      type({ 'deployment.seriesName?': 'string', 'deployment.buildId?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', type({ namespace: 'string', operationId: 'string' })),
    sValidator(
      'query',
      type({
        'runId?': 'string',
        'includeInput?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeOutcome?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'longPollToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator('param', type({ namespace: 'string', operationId: 'string' })),
    sValidator('json', StartNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    sValidator('param', type({ namespace: 'string', operationId: 'string' })),
    sValidator('json', RequestCancelNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    sValidator('param', type({ namespace: 'string', operationId: 'string' })),
    sValidator(
      'query',
      type({
        'runId?': 'string',
        'waitStage?':
          "'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED' | 'NEXUS_OPERATION_WAIT_STAGE_STARTED' | 'NEXUS_OPERATION_WAIT_STAGE_CLOSED'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    sValidator('param', type({ namespace: 'string', operationId: 'string' })),
    sValidator('json', TerminateNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'maximumPageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    sValidator('json', CreateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    sValidator('query', type({ 'identity?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    sValidator(
      'query',
      type({
        'startTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    sValidator('json', PatchScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    sValidator('param', type({ namespace: 'string', scheduleId: 'string' })),
    sValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    sValidator('param', type({ namespace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    sValidator('param', type({ namespace: 'string', taskQueue: 'string' })),
    sValidator('json', UpdateTaskQueueConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    sValidator('param', type({ namespace: 'string', taskQueue: 'string' })),
    sValidator(
      'query',
      type({
        'maxSets?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    sValidator('param', type({ namespace: 'string', taskQueue: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    sValidator('param', type({ namespace: 'string', 'task_queue.name': 'string' })),
    sValidator(
      'query',
      type({
        'taskQueue.name?': 'string',
        'taskQueue.kind?':
          "'TASK_QUEUE_KIND_UNSPECIFIED' | 'TASK_QUEUE_KIND_NORMAL' | 'TASK_QUEUE_KIND_STICKY' | 'TASK_QUEUE_KIND_WORKER_COMMANDS'",
        'taskQueue.normalName?': 'string',
        'taskQueueType?':
          "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
        'reportStats?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reportConfig?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTaskQueueStatus?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'apiMode?': "'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED' | 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'",
        'versions.buildIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'versions.unversioned?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'versions.allActive?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'taskQueueTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'TASK_QUEUE_TYPE_UNSPECIFIED' | 'TASK_QUEUE_TYPE_WORKFLOW' | 'TASK_QUEUE_TYPE_ACTIVITY' | 'TASK_QUEUE_TYPE_NEXUS'",
          ).array(),
        ),
        'reportPollers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reportTaskReachability?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    sValidator(
      'param',
      type({ namespace: 'string', 'deployment_version.deployment_name': 'string' }),
    ),
    sValidator('json', CreateWorkerDeploymentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'reportTaskQueueStats?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      }),
    ),
    sValidator(
      'query',
      type({
        'version?': 'string',
        'deploymentVersion.buildId?': 'string',
        'deploymentVersion.deploymentName?': 'string',
        'skipDrainage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'identity?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      }),
    ),
    sValidator('json', UpdateWorkerDeploymentVersionMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'deployment_version.deployment_name': 'string',
        'deployment_version.build_id': 'string',
      }),
    ),
    sValidator('json', ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    sValidator('json', CreateWorkerDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    sValidator('query', type({ 'identity?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    sValidator('json', SetWorkerDeploymentCurrentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    sValidator('json', SetWorkerDeploymentManagerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    sValidator('param', type({ namespace: 'string', deploymentName: 'string' })),
    sValidator('json', SetWorkerDeploymentRampingVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'buildIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'taskQueues?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'reachability?':
          "'TASK_REACHABILITY_UNSPECIFIED' | 'TASK_REACHABILITY_NEW_WORKFLOWS' | 'TASK_REACHABILITY_EXISTING_WORKFLOWS' | 'TASK_REACHABILITY_OPEN_WORKFLOWS' | 'TASK_REACHABILITY_CLOSED_WORKFLOWS'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
        'includeSystemWorkers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    sValidator('param', type({ namespace: 'string', workerInstanceKey: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', FetchWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', RecordWorkerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', UpdateWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'query?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('query', type({ 'nextPageToken?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', type({ namespace: 'string' })),
    sValidator('json', CreateWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', type({ namespace: 'string', ruleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator('param', type({ namespace: 'string', ruleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    sValidator('param', type({ namespace: 'string' })),
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    sValidator('param', type({ namespace: 'string', 'execution.workflow_id': 'string' })),
    sValidator('query', type({ 'execution.workflowId?': 'string', 'execution.runId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    sValidator('param', type({ namespace: 'string', 'execution.workflow_id': 'string' })),
    sValidator(
      'query',
      type({
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'waitNewEvent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'historyEventFilterType?':
          "'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED' | 'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT' | 'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT'",
        'skipArchival?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    sValidator('param', type({ namespace: 'string', 'execution.workflow_id': 'string' })),
    sValidator(
      'query',
      type({
        'execution.workflowId?': 'string',
        'execution.runId?': 'string',
        'maximumPageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'execution.workflow_id': 'string',
        'query.query_type': 'string',
      }),
    ),
    sValidator('json', QueryWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    sValidator('param', type({ namespace: 'string', 'execution.workflow_id': 'string' })),
    sValidator('json', TriggerWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    sValidator('param', type({ namespace: 'string', workflowId: 'string' })),
    sValidator('json', StartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', activityId: 'string' })),
    sValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    sValidator('param', type({ namespace: 'string', workflowId: 'string' })),
    sValidator('json', PauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    sValidator('param', type({ namespace: 'string', workflowId: 'string', signalName: 'string' })),
    sValidator('json', SignalWithStartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    sValidator('param', type({ namespace: 'string', workflowId: 'string' })),
    sValidator('json', UnpauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    sValidator('param', type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })),
    sValidator('json', RequestCancelWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    sValidator('param', type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })),
    sValidator('json', ResetWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        signalName: 'string',
      }),
    ),
    sValidator('json', SignalWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    sValidator('param', type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })),
    sValidator('json', TerminateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    sValidator('param', type({ namespace: 'string', 'workflow_execution.workflow_id': 'string' })),
    sValidator('json', UpdateWorkflowExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    sValidator(
      'param',
      type({
        namespace: 'string',
        'workflow_execution.workflow_id': 'string',
        'request.input.name': 'string',
      }),
    ),
    sValidator('json', UpdateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    sValidator(
      'query',
      type({
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'nextPageToken?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/nexus/endpoints', sValidator('json', CreateNexusEndpointRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/nexus/endpoints/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/nexus/endpoints/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system-info', (c) => { throw new Error('Not implemented') })
