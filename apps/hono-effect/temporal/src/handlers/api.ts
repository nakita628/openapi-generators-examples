import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          'namespaceFilter.includeDeleted': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces',
    sValidator('json', Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          weakConsistency: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PauseActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ResetActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UnpauseActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateActivityOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.optionalKey(Schema.String),
          includeInput: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeOutcome: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          longPollToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestCancelActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ runId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminateActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCompletedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskFailedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCanceledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, jobId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, jobId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartBatchOperationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, jobId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StopBatchOperationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'deployment.series_name': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetCurrentDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, seriesName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          seriesName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment.series_name': Schema.String,
          'deployment.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deployment.seriesName': Schema.optionalKey(Schema.String),
          'deployment.buildId': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment.series_name': Schema.String,
          'deployment.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'deployment.seriesName': Schema.optionalKey(Schema.String),
          'deployment.buildId': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.optionalKey(Schema.String),
          includeInput: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeOutcome: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          longPollToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartNexusOperationExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          runId: Schema.optionalKey(Schema.String),
          waitStage: Schema.optionalKey(
            Schema.Literals([
              'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
              'NEXUS_OPERATION_WAIT_STAGE_STARTED',
              'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminateNexusOperationExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maximumPageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateTaskQueueConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxSets: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'task_queue.name': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'taskQueue.name': Schema.optionalKey(Schema.String),
          'taskQueue.kind': Schema.optionalKey(
            Schema.Literals([
              'TASK_QUEUE_KIND_UNSPECIFIED',
              'TASK_QUEUE_KIND_NORMAL',
              'TASK_QUEUE_KIND_STICKY',
              'TASK_QUEUE_KIND_WORKER_COMMANDS',
            ]),
          ),
          'taskQueue.normalName': Schema.optionalKey(Schema.String),
          taskQueueType: Schema.optionalKey(
            Schema.Literals([
              'TASK_QUEUE_TYPE_UNSPECIFIED',
              'TASK_QUEUE_TYPE_WORKFLOW',
              'TASK_QUEUE_TYPE_ACTIVITY',
              'TASK_QUEUE_TYPE_NEXUS',
            ]),
          ),
          reportStats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          reportConfig: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeTaskQueueStatus: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          apiMode: Schema.optionalKey(
            Schema.Literals([
              'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED',
              'DESCRIBE_TASK_QUEUE_MODE_ENHANCED',
            ]),
          ),
          'versions.buildIds': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'versions.unversioned': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'versions.allActive': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          taskQueueTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'TASK_QUEUE_TYPE_UNSPECIFIED',
                    'TASK_QUEUE_TYPE_WORKFLOW',
                    'TASK_QUEUE_TYPE_ACTIVITY',
                    'TASK_QUEUE_TYPE_NEXUS',
                  ]),
                ),
              ),
            ),
          ),
          reportPollers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          reportTaskReachability: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          'deployment_version.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String),
          'deploymentVersion.buildId': Schema.optionalKey(Schema.String),
          'deploymentVersion.deploymentName': Schema.optionalKey(Schema.String),
          reportTaskQueueStats: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          'deployment_version.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String),
          'deploymentVersion.buildId': Schema.optionalKey(Schema.String),
          'deploymentVersion.deploymentName': Schema.optionalKey(Schema.String),
          skipDrainage: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          identity: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          'deployment_version.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          'deployment_version.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'deployment_version.deployment_name': Schema.String,
          'deployment_version.build_id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkerDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetWorkerDeploymentManagerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buildIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          taskQueues: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          reachability: Schema.optionalKey(
            Schema.Literals([
              'TASK_REACHABILITY_UNSPECIFIED',
              'TASK_REACHABILITY_NEW_WORKFLOWS',
              'TASK_REACHABILITY_EXISTING_WORKFLOWS',
              'TASK_REACHABILITY_OPEN_WORKFLOWS',
              'TASK_REACHABILITY_CLOSED_WORKFLOWS',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          includeSystemWorkers: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, workerInstanceKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(FetchWorkerConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(RecordWorkerHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWorkerConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ nextPageToken: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateWorkflowRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, ruleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String, ruleId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
          maximumPageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          waitNewEvent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          historyEventFilterType: Schema.optionalKey(
            Schema.Literals([
              'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
              'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
              'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
            ]),
          ),
          skipArchival: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'execution.workflowId': Schema.optionalKey(Schema.String),
          'execution.runId': Schema.optionalKey(Schema.String),
          maximumPageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'execution.workflow_id': Schema.String,
          'query.query_type': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QueryWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TriggerWorkflowRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StartWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          activityId: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PauseWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          workflowId: Schema.String,
          signalName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnpauseWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ResetWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          signalName: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SignalWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TerminateWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.String,
          'workflow_execution.workflow_id': Schema.String,
          'request.input.name': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          nextPageToken: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints',
    sValidator('json', Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/nexus/endpoints/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/system-info', (c) => { throw new Error('Not implemented') })
