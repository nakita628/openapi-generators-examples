import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        'namespaceFilter.includeDeleted': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/namespaces', tbValidator('json', RegisterNamespaceRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/namespaces/:namespace',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        weakConsistency: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', PauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', ResetActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', UnpauseActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', UpdateActivityOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runId: Type.Optional(Type.String()),
        includeInput: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeOutcome: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        longPollToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', StartActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', RequestCancelActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('query', Type.Object({ runId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', TerminateActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    tbValidator('param', Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    tbValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', RespondActivityTaskCompletedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', RespondActivityTaskFailedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', RecordActivityTaskHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', RespondActivityTaskCanceledRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator('json', StartBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    tbValidator('param', Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    tbValidator('json', StopBatchOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'deployment.series_name': Type.String() }),
    ),
    tbValidator('json', SetCurrentDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    tbValidator('param', Type.Object({ namespace: Type.String(), seriesName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        seriesName: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment.series_name': Type.String(),
        'deployment.build_id': Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'deployment.seriesName': Type.Optional(Type.String()),
        'deployment.buildId': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment.series_name': Type.String(),
        'deployment.build_id': Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'deployment.seriesName': Type.Optional(Type.String()),
        'deployment.buildId': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    tbValidator('param', Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runId: Type.Optional(Type.String()),
        includeInput: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeOutcome: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        longPollToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    tbValidator('param', Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    tbValidator('json', StartNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    tbValidator('param', Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    tbValidator('json', RequestCancelNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    tbValidator('param', Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        runId: Type.Optional(Type.String()),
        waitStage: Type.Optional(
          Type.Union([
            Type.Literal('NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED'),
            Type.Literal('NEXUS_OPERATION_WAIT_STAGE_STARTED'),
            Type.Literal('NEXUS_OPERATION_WAIT_STAGE_CLOSED'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    tbValidator('param', Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    tbValidator('json', TerminateNexusOperationExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maximumPageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    tbValidator('json', CreateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    tbValidator('query', Type.Object({ identity: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        startTime: Type.Optional(Type.String({ format: 'date-time' })),
        endTime: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    tbValidator('json', PatchScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    tbValidator('param', Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    tbValidator('json', UpdateScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    tbValidator('param', Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    tbValidator('json', UpdateTaskQueueConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    tbValidator('param', Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        maxSets: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    tbValidator('param', Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'task_queue.name': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'taskQueue.name': Type.Optional(Type.String()),
        'taskQueue.kind': Type.Optional(
          Type.Union([
            Type.Literal('TASK_QUEUE_KIND_UNSPECIFIED'),
            Type.Literal('TASK_QUEUE_KIND_NORMAL'),
            Type.Literal('TASK_QUEUE_KIND_STICKY'),
            Type.Literal('TASK_QUEUE_KIND_WORKER_COMMANDS'),
          ]),
        ),
        'taskQueue.normalName': Type.Optional(Type.String()),
        taskQueueType: Type.Optional(
          Type.Union([
            Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
            Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
            Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
            Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
          ]),
        ),
        reportStats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reportConfig: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeTaskQueueStatus: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        apiMode: Type.Optional(
          Type.Union([
            Type.Literal('DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED'),
            Type.Literal('DESCRIBE_TASK_QUEUE_MODE_ENHANCED'),
          ]),
        ),
        'versions.buildIds': Type.Optional(Type.Array(Type.String())),
        'versions.unversioned': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'versions.allActive': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        taskQueueTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('TASK_QUEUE_TYPE_UNSPECIFIED'),
              Type.Literal('TASK_QUEUE_TYPE_WORKFLOW'),
              Type.Literal('TASK_QUEUE_TYPE_ACTIVITY'),
              Type.Literal('TASK_QUEUE_TYPE_NEXUS'),
            ]),
          ),
        ),
        reportPollers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        reportTaskReachability: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', UpdateNamespaceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
      }),
    ),
    tbValidator('json', CreateWorkerDeploymentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
        'deployment_version.build_id': Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(Type.String()),
        'deploymentVersion.buildId': Type.Optional(Type.String()),
        'deploymentVersion.deploymentName': Type.Optional(Type.String()),
        reportTaskQueueStats: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
        'deployment_version.build_id': Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(Type.String()),
        'deploymentVersion.buildId': Type.Optional(Type.String()),
        'deploymentVersion.deploymentName': Type.Optional(Type.String()),
        skipDrainage: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        identity: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
        'deployment_version.build_id': Type.String(),
      }),
    ),
    tbValidator('json', UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
        'deployment_version.build_id': Type.String(),
      }),
    ),
    tbValidator('json', UpdateWorkerDeploymentVersionMetadataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'deployment_version.deployment_name': Type.String(),
        'deployment_version.build_id': Type.String(),
      }),
    ),
    tbValidator('json', ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    tbValidator('json', CreateWorkerDeploymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    tbValidator('query', Type.Object({ identity: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    tbValidator('json', SetWorkerDeploymentCurrentVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    tbValidator('json', SetWorkerDeploymentManagerRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    tbValidator('param', Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    tbValidator('json', SetWorkerDeploymentRampingVersionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        buildIds: Type.Optional(Type.Array(Type.String())),
        taskQueues: Type.Optional(Type.Array(Type.String())),
        reachability: Type.Optional(
          Type.Union([
            Type.Literal('TASK_REACHABILITY_UNSPECIFIED'),
            Type.Literal('TASK_REACHABILITY_NEW_WORKFLOWS'),
            Type.Literal('TASK_REACHABILITY_EXISTING_WORKFLOWS'),
            Type.Literal('TASK_REACHABILITY_OPEN_WORKFLOWS'),
            Type.Literal('TASK_REACHABILITY_CLOSED_WORKFLOWS'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        includeSystemWorkers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), workerInstanceKey: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', FetchWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', RecordWorkerHeartbeatRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', UpdateWorkerConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ query: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('query', Type.Object({ nextPageToken: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator('json', CreateWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    tbValidator('param', Type.Object({ namespace: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    tbValidator('param', Type.Object({ namespace: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'execution.workflowId': Type.Optional(Type.String()),
        'execution.runId': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'execution.workflowId': Type.Optional(Type.String()),
        'execution.runId': Type.Optional(Type.String()),
        maximumPageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        waitNewEvent: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        historyEventFilterType: Type.Optional(
          Type.Union([
            Type.Literal('HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED'),
            Type.Literal('HISTORY_EVENT_FILTER_TYPE_ALL_EVENT'),
            Type.Literal('HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT'),
          ]),
        ),
        skipArchival: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        'execution.workflowId': Type.Optional(Type.String()),
        'execution.runId': Type.Optional(Type.String()),
        maximumPageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'execution.workflow_id': Type.String(),
        'query.query_type': Type.String(),
      }),
    ),
    tbValidator('json', QueryWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
    ),
    tbValidator('json', TriggerWorkflowRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    tbValidator('param', Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    tbValidator('json', StartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', RespondActivityTaskCompletedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', RespondActivityTaskFailedByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', RecordActivityTaskHeartbeatByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', PauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', ResetActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', RespondActivityTaskCanceledByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', UnpauseActivityExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        activityId: Type.String(),
      }),
    ),
    tbValidator('json', UpdateActivityExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    tbValidator('param', Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    tbValidator('json', PauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        workflowId: Type.String(),
        signalName: Type.String(),
      }),
    ),
    tbValidator('json', SignalWithStartWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    tbValidator('param', Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    tbValidator('json', UnpauseWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
    ),
    tbValidator('json', RequestCancelWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
    ),
    tbValidator('json', ResetWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'workflow_execution.workflow_id': Type.String(),
        signalName: Type.String(),
      }),
    ),
    tbValidator('json', SignalWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
    ),
    tbValidator('json', TerminateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    tbValidator(
      'param',
      Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
    ),
    tbValidator('json', UpdateWorkflowExecutionOptionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    tbValidator(
      'param',
      Type.Object({
        namespace: Type.String(),
        'workflow_execution.workflow_id': Type.String(),
        'request.input.name': Type.String(),
      }),
    ),
    tbValidator('json', UpdateWorkflowExecutionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextPageToken: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/nexus/endpoints', tbValidator('json', CreateNexusEndpointRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/nexus/endpoints/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/nexus/endpoints/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('query', Type.Object({ version: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateNexusEndpointRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system-info', (c) => { throw new Error('Not implemented') })
