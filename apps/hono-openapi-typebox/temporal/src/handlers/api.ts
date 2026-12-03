import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CountActivityExecutionsResponseSchema,
  CountNexusOperationExecutionsResponseSchema,
  CountSchedulesResponseSchema,
  CountWorkflowExecutionsResponseSchema,
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  CreateScheduleRequestSchema,
  CreateScheduleResponseSchema,
  CreateWorkerDeploymentRequestSchema,
  CreateWorkerDeploymentResponseSchema,
  CreateWorkerDeploymentVersionRequestSchema,
  CreateWorkerDeploymentVersionResponseSchema,
  CreateWorkflowRuleRequestSchema,
  CreateWorkflowRuleResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DeleteScheduleResponseSchema,
  DeleteWorkerDeploymentResponseSchema,
  DeleteWorkerDeploymentVersionResponseSchema,
  DeleteWorkflowRuleResponseSchema,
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
  FetchWorkerConfigRequestSchema,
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
  PatchScheduleRequestSchema,
  PatchScheduleResponseSchema,
  PauseActivityExecutionRequestSchema,
  PauseActivityExecutionResponseSchema,
  PauseActivityRequestSchema,
  PauseActivityResponseSchema,
  PauseWorkflowExecutionRequestSchema,
  PauseWorkflowExecutionResponseSchema,
  PollActivityExecutionResponseSchema,
  PollNexusOperationExecutionResponseSchema,
  QueryWorkflowRequestSchema,
  QueryWorkflowResponseSchema,
  RecordActivityTaskHeartbeatByIdRequestSchema,
  RecordActivityTaskHeartbeatByIdResponseSchema,
  RecordActivityTaskHeartbeatRequestSchema,
  RecordActivityTaskHeartbeatResponseSchema,
  RecordWorkerHeartbeatRequestSchema,
  RecordWorkerHeartbeatResponseSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  RequestCancelActivityExecutionRequestSchema,
  RequestCancelActivityExecutionResponseSchema,
  RequestCancelNexusOperationExecutionRequestSchema,
  RequestCancelNexusOperationExecutionResponseSchema,
  RequestCancelWorkflowExecutionRequestSchema,
  RequestCancelWorkflowExecutionResponseSchema,
  ResetActivityExecutionRequestSchema,
  ResetActivityExecutionResponseSchema,
  ResetActivityRequestSchema,
  ResetActivityResponseSchema,
  ResetWorkflowExecutionRequestSchema,
  ResetWorkflowExecutionResponseSchema,
  RespondActivityTaskCanceledByIdRequestSchema,
  RespondActivityTaskCanceledByIdResponseSchema,
  RespondActivityTaskCanceledRequestSchema,
  RespondActivityTaskCanceledResponseSchema,
  RespondActivityTaskCompletedByIdRequestSchema,
  RespondActivityTaskCompletedByIdResponseSchema,
  RespondActivityTaskCompletedRequestSchema,
  RespondActivityTaskCompletedResponseSchema,
  RespondActivityTaskFailedByIdRequestSchema,
  RespondActivityTaskFailedByIdResponseSchema,
  RespondActivityTaskFailedRequestSchema,
  RespondActivityTaskFailedResponseSchema,
  SetCurrentDeploymentRequestSchema,
  SetCurrentDeploymentResponseSchema,
  SetWorkerDeploymentCurrentVersionRequestSchema,
  SetWorkerDeploymentCurrentVersionResponseSchema,
  SetWorkerDeploymentManagerRequestSchema,
  SetWorkerDeploymentManagerResponseSchema,
  SetWorkerDeploymentRampingVersionRequestSchema,
  SetWorkerDeploymentRampingVersionResponseSchema,
  SignalWithStartWorkflowExecutionRequestSchema,
  SignalWithStartWorkflowExecutionResponseSchema,
  SignalWorkflowExecutionRequestSchema,
  SignalWorkflowExecutionResponseSchema,
  StartActivityExecutionRequestSchema,
  StartActivityExecutionResponseSchema,
  StartBatchOperationRequestSchema,
  StartBatchOperationResponseSchema,
  StartNexusOperationExecutionRequestSchema,
  StartNexusOperationExecutionResponseSchema,
  StartWorkflowExecutionRequestSchema,
  StartWorkflowExecutionResponseSchema,
  StatusSchema,
  StopBatchOperationRequestSchema,
  StopBatchOperationResponseSchema,
  TerminateActivityExecutionRequestSchema,
  TerminateActivityExecutionResponseSchema,
  TerminateNexusOperationExecutionRequestSchema,
  TerminateNexusOperationExecutionResponseSchema,
  TerminateWorkflowExecutionRequestSchema,
  TerminateWorkflowExecutionResponseSchema,
  TriggerWorkflowRuleRequestSchema,
  TriggerWorkflowRuleResponseSchema,
  UnpauseActivityExecutionRequestSchema,
  UnpauseActivityExecutionResponseSchema,
  UnpauseActivityRequestSchema,
  UnpauseActivityResponseSchema,
  UnpauseWorkflowExecutionRequestSchema,
  UnpauseWorkflowExecutionResponseSchema,
  UpdateActivityExecutionOptionsRequestSchema,
  UpdateActivityExecutionOptionsResponseSchema,
  UpdateActivityOptionsRequestSchema,
  UpdateActivityOptionsResponseSchema,
  UpdateNamespaceRequestSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointRequestSchema,
  UpdateNexusEndpointResponseSchema,
  UpdateScheduleRequestSchema,
  UpdateScheduleResponseSchema,
  UpdateTaskQueueConfigRequestSchema,
  UpdateTaskQueueConfigResponseSchema,
  UpdateWorkerConfigRequestSchema,
  UpdateWorkerConfigResponseSchema,
  UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
  UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  UpdateWorkerDeploymentVersionMetadataRequestSchema,
  UpdateWorkerDeploymentVersionMetadataResponseSchema,
  UpdateWorkflowExecutionOptionsRequestSchema,
  UpdateWorkflowExecutionOptionsResponseSchema,
  UpdateWorkflowExecutionRequestSchema,
  UpdateWorkflowExecutionResponseSchema,
  ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
  ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
} from '../components'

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

export const apiHandler = new Hono()
  .get(
    '/api/v1/cluster-info',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'GetClusterInfo returns information about temporal cluster',
      operationId: 'GetClusterInfo',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetClusterInfoResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'ListNamespaces returns the information and configuration for all namespaces.',
      operationId: 'ListNamespaces',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNamespacesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
      operationId: 'RegisterNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterNamespaceResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(RegisterNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeNamespace returns the information and configuration for a registered namespace.',
      operationId: 'DescribeNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeNamespaceResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ListActivityExecutions is a visibility API to list activity executions in a specific namespace.',
      operationId: 'ListActivityExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListActivityExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/pause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "PauseActivity pauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be paused\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n - The activity should respond to the cancellation accordingly.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer PauseActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'PauseActivity',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PauseActivityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(PauseActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/reset',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "ResetActivity resets the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be reset.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag),\n\n Flags:\n\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n If the activity currently paused it will be unpaused, unless 'keep_paused' flag is provided.\n 'reset_heartbeats': the activity heartbeat timer and heartbeats will be reset.\n 'keep_paused': if the activity is paused, it will remain paused.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.\n This API will be deprecated soon and replaced with a newer ResetActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'ResetActivity',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResetActivityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(ResetActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/unpause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "UnpauseActivity unpauses the execution of an activity specified by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be unpaused.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Flags:\n 'jitter': the activity will be scheduled at a random time within the jitter duration.\n 'reset_attempts': the number of attempts will be reset.\n 'reset_heartbeat': the activity heartbeat timer and heartbeats will be reset.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type\n This API will be deprecated soon and replaced with a newer UnpauseActivityExecution that is better named and\n structured to work well for standalone activities.",
      operationId: 'UnpauseActivity',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnpauseActivityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(UnpauseActivityRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities-deprecated/update-options',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateActivityOptions is called by the client to update the options of an activity by its ID or type.\n If there are multiple pending activities of the provided type - all of them will be updated.\n This API will be deprecated soon and replaced with a newer UpdateActivityExecutionOptions that is better named and\n structured to work well for standalone activities.',
      operationId: 'UpdateActivityOptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateActivityOptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateActivityOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeActivityExecution returns information about an activity execution.\n It can be used to:\n - Get current activity info without waiting\n - Long-poll for next state change and return new activity info\n Response can optionally include activity input or outcome (if the activity has completed).',
      operationId: 'DescribeActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'StartActivityExecution starts a new activity execution.\n\n Returns an `ActivityExecutionAlreadyStarted` error if an instance already exists with same activity ID in this namespace\n unless permitted by the specified ID conflict policy.',
      operationId: 'StartActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StartActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/cancel',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RequestCancelActivityExecution requests cancellation of an activity execution.\n\n Cancellation is cooperative: this call records the request, but the activity must detect and\n acknowledge it for the activity to reach CANCELED status. The cancellation signal is\n delivered via `cancel_requested` in the heartbeat response; SDKs surface this via\n language-idiomatic mechanisms (context cancellation, exceptions, abort signals).',
      operationId: 'RequestCancelActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestCancelActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RequestCancelActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/complete',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskCompletedById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/fail',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskFailedById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/heartbeat',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RecordActivityTaskHeartbeatById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activities/:activityId/outcome',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'PollActivityExecution long-polls for an activity execution to complete and returns the\n outcome (result or failure).',
      operationId: 'PollActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PollActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ runId: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/pause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'PauseActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PauseActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/reset',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
      operationId: 'ResetActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResetActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ResetActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/resolve-as-canceled',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskCanceledById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/terminate',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'TerminateActivityExecution terminates an existing activity execution immediately.\n\n Termination does not reach the worker and the activity code cannot react to it. A terminated activity may have a\n running attempt.',
      operationId: 'TerminateActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TerminateActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TerminateActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/unpause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'UnpauseActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnpauseActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UnpauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activities/:activityId/update-options',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
      operationId: 'UpdateActivityExecutionOptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), activityId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-complete',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskCompleted is called by workers when they successfully complete an activity\n task.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_COMPLETED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskCompleted',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCompletedResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(RespondActivityTaskCompletedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/activity-count',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'CountActivityExecutions is a visibility API to count activity executions in a specific namespace.',
      operationId: 'CountActivityExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountActivityExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-fail',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n This results in a new `ACTIVITY_TASK_FAILED` event being written to the workflow history and\n a new workflow task created for the workflow. Fails with `NotFound` if the task token is no\n longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskFailed',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskFailedResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(RespondActivityTaskFailedRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-heartbeat',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RecordActivityTaskHeartbeat is optionally called by workers while they execute activities.\n\n If a worker fails to heartbeat within the `heartbeat_timeout` interval for the activity task,\n then the current attempt times out. Depending on RetryPolicy, this may trigger a retry or\n time out the activity.\n\n For workflow activities, an `ACTIVITY_TASK_TIMED_OUT` event will be written to the workflow\n history. Calling `RecordActivityTaskHeartbeat` will fail with `NotFound` in such situations,\n in that event, the SDK should request cancellation of the activity.\n\n The request may contain response `details` which will be persisted by the server and may be\n used by the activity to checkpoint progress. The `cancel_requested` field in the response\n indicates whether cancellation has been requested for the activity.',
      operationId: 'RecordActivityTaskHeartbeat',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecordActivityTaskHeartbeatResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(RecordActivityTaskHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/activity-resolve-as-canceled',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RespondActivityTaskFailed is called by workers when processing an activity task fails.\n\n For workflow activities, this results in a new `ACTIVITY_TASK_CANCELED` event being written to the workflow history\n and a new workflow task created for the workflow. Fails with `NotFound` if the task token is\n no longer valid due to activity timeout, already being completed, or never having existed.',
      operationId: 'RespondActivityTaskCanceled',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCanceledResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(RespondActivityTaskCanceledRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/archived-workflows',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ListArchivedWorkflowExecutions is a visibility API to list archived workflow executions in a specific namespace.',
      operationId: 'ListArchivedWorkflowExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListArchivedWorkflowExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'ListBatchOperations returns a list of batch operations',
      operationId: 'ListBatchOperations',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListBatchOperationsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'DescribeBatchOperation returns the information about a batch operation',
      operationId: 'DescribeBatchOperation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeBatchOperationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'StartBatchOperation starts a new batch operation',
      operationId: 'StartBatchOperation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartBatchOperationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StartBatchOperationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/batch-operations/:jobId/stop',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'StopBatchOperation stops a batch operation',
      operationId: 'StopBatchOperation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StopBatchOperationResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), jobId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StopBatchOperationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/current-deployment/:deployment.series_name',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Sets a deployment as the current deployment for its deployment series. Can optionally update\n the metadata of the deployment as well.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `SetWorkerDeploymentCurrentVersion`.',
      operationId: 'SetCurrentDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetCurrentDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'deployment.series_name': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetCurrentDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/current-deployment/:seriesName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Returns the current deployment (and its info) for a given deployment series.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced by `current_version` returned by `DescribeWorkerDeployment`.',
      operationId: 'GetCurrentDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetCurrentDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), seriesName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Lists worker deployments in the namespace. Optionally can filter based on deployment series\n name.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `ListWorkerDeployments`.',
      operationId: 'ListDeployments',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDeploymentsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Describes a worker deployment.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DescribeWorkerDeploymentVersion`.',
      operationId: 'DescribeDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment.series_name': Type.String(),
          'deployment.build_id': Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'deployment.seriesName': Type.Optional(Type.String()),
          'deployment.buildId': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/deployments/:deployment.series_name/:deployment.build_id/reachability',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "Returns the reachability level of a worker deployment to help users decide when it is time\n to decommission a deployment. Reachability level is calculated based on the deployment's\n `status` and existing workflows that depend on the given deployment for their execution.\n Calculating reachability is relatively expensive. Therefore, server might return a recently\n cached value. In such a case, the `last_update_time` will inform you about the actual\n reachability calculation time.\n Experimental. This API might significantly change or be removed in a future release.\n Deprecated. Replaced with `DrainageInfo` returned by `DescribeWorkerDeploymentVersion`.",
      operationId: 'GetDeploymentReachability',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeploymentReachabilityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment.series_name': Type.String(),
          'deployment.build_id': Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'deployment.seriesName': Type.Optional(Type.String()),
          'deployment.buildId': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operation-count',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'CountNexusOperationExecutions is a visibility API to count Nexus operations in a specific namespace.',
      operationId: 'CountNexusOperationExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountNexusOperationExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ListNexusOperationExecutions is a visibility API to list Nexus operations in a specific namespace.',
      operationId: 'ListNexusOperationExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNexusOperationExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeNexusOperationExecution returns information about a Nexus operation.\n Supported use cases include:\n - Get current operation info without waiting\n - Long-poll for next state change and return new operation info\n Response can optionally include operation input or outcome (if the operation has completed).',
      operationId: 'DescribeNexusOperationExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeNexusOperationExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'StartNexusOperationExecution starts a new Nexus operation.\n\n Returns a `NexusOperationExecutionAlreadyStarted` error if an instance already exists with same operation ID in this\n namespace unless permitted by the specified ID conflict policy.',
      operationId: 'StartNexusOperationExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartNexusOperationExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StartNexusOperationExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/cancel',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'RequestCancelNexusOperationExecution requests cancellation of a Nexus operation.\n\n Requesting to cancel an operation does not automatically transition the operation to canceled status.\n The operation will only transition to canceled status if it supports cancellation and the handler\n processes the cancellation request.',
      operationId: 'RequestCancelNexusOperationExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(RequestCancelNexusOperationExecutionResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(RequestCancelNexusOperationExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/poll',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'PollNexusOperationExecution long-polls for a Nexus operation for a given wait stage to complete and returns\n the outcome (result or failure).',
      operationId: 'PollNexusOperationExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PollNexusOperationExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/nexus-operations/:operationId/terminate',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'TerminateNexusOperationExecution terminates an existing Nexus operation immediately.\n\n Termination happens immediately and the operation handler cannot react to it. A terminated operation will have\n its outcome set to a failure with a termination reason.',
      operationId: 'TerminateNexusOperationExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TerminateNexusOperationExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), operationId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(TerminateNexusOperationExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedule-count',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'CountSchedules is a visibility API to count schedules in a specific namespace.',
      operationId: 'CountSchedules',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountSchedulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'List all schedules in a namespace.',
      operationId: 'ListSchedules',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSchedulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Returns the schedule description and current state of an existing schedule.',
      operationId: 'DescribeSchedule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeScheduleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Creates a new schedule.',
      operationId: 'CreateSchedule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateScheduleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Deletes a schedule, removing it from the system.',
      operationId: 'DeleteSchedule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteScheduleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ identity: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/matching-times',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Lists matching times within a range.',
      operationId: 'ListScheduleMatchingTimes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListScheduleMatchingTimesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startTime: Type.Optional(Type.String({ format: 'date-time' })),
          endTime: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/patch',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Makes a specific change to a schedule or triggers an immediate action.',
      operationId: 'PatchSchedule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PatchScheduleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PatchScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/schedules/:scheduleId/update',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Changes the configuration or state of an existing schedule.',
      operationId: 'UpdateSchedule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateScheduleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), scheduleId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateScheduleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/search-attributes',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'ListSearchAttributes returns comprehensive information about search attributes.',
      operationId: 'ListSearchAttributes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSearchAttributesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/update-config',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Updates task queue configuration.\n For the overall queue rate limit: the rate limit set by this api overrides the worker-set rate limit,\n which uncouples the rate limit from the worker lifecycle.\n If the overall queue rate limit is unset, the worker-set rate limit takes effect.',
      operationId: 'UpdateTaskQueueConfig',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateTaskQueueConfigResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UpdateTaskQueueConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-build-id-compatibility',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Deprecated. Use `GetWorkerVersioningRules`.\n Fetches the worker build id versioning sets for a task queue.',
      operationId: 'GetWorkerBuildIdCompatibility',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWorkerBuildIdCompatibilityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:taskQueue/worker-versioning-rules',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Fetches the Build ID assignment and redirect rules for a Task Queue.\n WARNING: Worker Versioning is not yet stable and the API and behavior may change incompatibly.',
      operationId: 'GetWorkerVersioningRules',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWorkerVersioningRulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), taskQueue: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/task-queues/:task_queue.name',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeTaskQueue returns the following information about the target task queue, broken down by Build ID:\n   - List of pollers\n   - Workflow Reachability status\n   - Backlog info for Workflow and/or Activity tasks',
      operationId: 'DescribeTaskQueue',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeTaskQueueResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'task_queue.name': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/update',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
      operationId: 'UpdateNamespace',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateNamespaceResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateNamespaceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment Version.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
      operationId: 'CreateWorkerDeploymentVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWorkerDeploymentVersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateWorkerDeploymentVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Describes a worker deployment version.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'DescribeWorkerDeploymentVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeWorkerDeploymentVersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
          'deployment_version.build_id': Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Used for manual deletion of Versions. User can delete a Version only when all the\n following conditions are met:\n  - It is not the Current or Ramping Version of its Deployment.\n  - It has no active pollers (none of the task queues in the Version have pollers)\n  - It is not draining (see WorkerDeploymentVersionInfo.drainage_info). This condition\n    can be skipped by passing `skip-drainage=true`.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'DeleteWorkerDeploymentVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteWorkerDeploymentVersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
          'deployment_version.build_id': Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-compute-config',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Updates the compute config attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'UpdateWorkerDeploymentVersionComputeConfig',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
          'deployment_version.build_id': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/update-metadata',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Updates the user-given metadata attached to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'UpdateWorkerDeploymentVersionMetadata',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
          'deployment_version.build_id': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployment-versions/:deployment_version.deployment_name/:deployment_version.build_id/validate-compute-config',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Validates the compute config without attaching it to a Worker Deployment Version.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'ValidateWorkerDeploymentVersionComputeConfig',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'deployment_version.deployment_name': Type.String(),
          'deployment_version.build_id': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Lists all Worker Deployments that are tracked in the Namespace.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'ListWorkerDeployments',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWorkerDeploymentsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Describes a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'DescribeWorkerDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeWorkerDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Creates a new Worker Deployment.\n\n Experimental. This API might significantly change or be removed in a\n future release.',
      operationId: 'CreateWorkerDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWorkerDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CreateWorkerDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Deletes records of (an old) Deployment. A deployment can only be deleted if\n it has no Version in it.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'DeleteWorkerDeployment',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteWorkerDeploymentResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ identity: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-current-version',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Set/unset the Current Version of a Worker Deployment. Automatically unsets the Ramping\n Version if it is the Version being set as Current.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'SetWorkerDeploymentCurrentVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetWorkerDeploymentCurrentVersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SetWorkerDeploymentCurrentVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-manager',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Set/unset the ManagerIdentity of a Worker Deployment.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'SetWorkerDeploymentManager',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetWorkerDeploymentManagerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SetWorkerDeploymentManagerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/worker-deployments/:deploymentName/set-ramping-version',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage. Can be used for\n gradual ramp to unversioned workers too.\n Experimental. This API might significantly change or be removed in a future release.',
      operationId: 'SetWorkerDeploymentRampingVersion',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SetWorkerDeploymentRampingVersionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), deploymentName: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SetWorkerDeploymentRampingVersionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/worker-task-reachability',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "Deprecated. Use `DescribeTaskQueue`.\n\n Fetches task reachability to determine whether a worker may be retired.\n The request may specify task queues to query for or let the server fetch all task queues mapped to the given\n build IDs.\n\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
      operationId: 'GetWorkerTaskReachability',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWorkerTaskReachabilityResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ListWorkers is a visibility API to list worker status information in a specific namespace.',
      operationId: 'ListWorkers',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListWorkersResponseSchema)) },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workers/describe/:workerInstanceKey',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'DescribeWorker returns information about the specified worker.',
      operationId: 'DescribeWorker',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeWorkerResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), workerInstanceKey: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/fetch-config',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'FetchWorkerConfig returns the worker configuration for a specific worker.',
      operationId: 'FetchWorkerConfig',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FetchWorkerConfigResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(FetchWorkerConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/heartbeat',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'WorkerHeartbeat receive heartbeat request from the worker.',
      operationId: 'RecordWorkerHeartbeat',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecordWorkerHeartbeatResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(RecordWorkerHeartbeatRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workers/update-config',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateWorkerConfig updates the worker configuration of one or more workers.\n Can be used to partially update the worker configuration.\n Can be used to update the configuration of multiple workers.',
      operationId: 'UpdateWorkerConfig',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateWorkerConfigResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateWorkerConfigRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-count',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'CountWorkflowExecutions is a visibility API to count of workflow executions in a specific namespace.',
      operationId: 'CountWorkflowExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CountWorkflowExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ query: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Return all namespace workflow rules',
      operationId: 'ListWorkflowRules',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWorkflowRulesResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ nextPageToken: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflow-rules',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Create a new workflow rule. The rules are used to control the workflow execution.\n The rule will be applied to all running and new workflows in the namespace.\n If the rule with such ID already exist this call will fail\n Note: the rules are part of namespace configuration and will be stored in the namespace config.\n Namespace config is eventually consistent.',
      operationId: 'CreateWorkflowRule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWorkflowRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateWorkflowRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowRule return the rule specification for existing rule id.\n If there is no rule with such id - NOT FOUND error will be returned.',
      operationId: 'DescribeWorkflowRule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeWorkflowRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), ruleId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/workflow-rules/:ruleId',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Delete rule by rule id',
      operationId: 'DeleteWorkflowRule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteWorkflowRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), ruleId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ListWorkflowExecutions is a visibility API to list workflow executions in a specific namespace.',
      operationId: 'ListWorkflowExecutions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWorkflowExecutionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'DescribeWorkflowExecution returns information about the specified workflow execution.',
      operationId: 'DescribeWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DescribeWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'execution.workflowId': Type.Optional(Type.String()),
          'execution.runId': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistory returns the history of specified workflow execution. Fails with\n `NotFound` if the specified workflow execution is unknown to the service.',
      operationId: 'GetWorkflowExecutionHistory',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetWorkflowExecutionHistoryResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/history-reverse',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'GetWorkflowExecutionHistoryReverse returns the history of specified workflow execution in reverse\n order (starting from last event). Fails with`NotFound` if the specified workflow execution is\n unknown to the service.',
      operationId: 'GetWorkflowExecutionHistoryReverse',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(GetWorkflowExecutionHistoryReverseResponseSchema),
              ),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/query/:query.query_type',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'QueryWorkflow requests a query be executed for a specified workflow execution.',
      operationId: 'QueryWorkflow',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryWorkflowResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'execution.workflow_id': Type.String(),
          'query.query_type': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QueryWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:execution.workflow_id/trigger-rule',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'TriggerWorkflowRule allows to:\n  * trigger existing rule for a specific workflow execution;\n  * trigger rule for a specific workflow execution without creating a rule;\n This is useful for one-off operations.',
      operationId: 'TriggerWorkflowRule',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TriggerWorkflowRuleResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'execution.workflow_id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(TriggerWorkflowRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'StartWorkflowExecution starts a new workflow execution.\n\n It will create the execution with a `WORKFLOW_EXECUTION_STARTED` event in its history and\n also schedule the first workflow task. Returns `WorkflowExecutionAlreadyStarted`, if an\n instance already exists with same workflow id.',
      operationId: 'StartWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StartWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(StartWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/complete',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCompleted`. This version allows clients to record completions by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskCompletedById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/fail',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskFailed`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskFailedById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/heartbeat',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RecordActivityTaskHeartbeat`. This version allows clients to record heartbeats by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RecordActivityTaskHeartbeatById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/pause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "PauseActivityExecution pauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity\n\n Pausing an activity means:\n - If the activity is currently waiting for a retry or is running and subsequently fails,\n   it will not be rescheduled until it is unpaused.\n - If the activity is already paused, calling this method will have no effect.\n - If the activity is running and finishes successfully, the activity will be completed.\n - If the activity is running and finishes with failure:\n   * if there is no retry left - the activity will be completed.\n   * if there are more retries left - the activity will be paused.\n For long-running activities:\n - activities in paused state will send a cancellation with \"activity_paused\" set to 'true' in response to 'RecordActivityTaskHeartbeat'.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'PauseActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PauseActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/reset',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "ResetActivityExecution resets the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n Resetting an activity means:\n * number of attempts will be reset to 0.\n * activity timeouts will be reset.\n * if the activity is waiting for retry, and it is not paused or 'keep_paused' is not provided:\n    it will be scheduled immediately (* see 'jitter' flag)\n\n Returns a `NotFound` error if there is no pending activity with the provided ID or type.",
      operationId: 'ResetActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResetActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResetActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/resolve-as-canceled',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'See `RespondActivityTaskCanceled`. This version allows clients to record failures by\n namespace/workflow id/activity id instead of task token.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "By" is used to indicate request type. --)',
      operationId: 'RespondActivityTaskCanceledById',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/unpause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "UnpauseActivityExecution unpauses the execution of an activity specified by its ID.\n This API can be used to target a workflow activity or a standalone activity.\n\n If activity is not paused, this call will have no effect.\n If the activity was paused while waiting for retry, it will be scheduled immediately (* see 'jitter' flag).\n Once the activity is unpaused, all timeout timers will be regenerated.\n\n Returns a `NotFound` error if there is no pending activity with the provided ID",
      operationId: 'UnpauseActivityExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnpauseActivityExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UnpauseActivityExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/activities/:activityId/update-options',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateActivityExecutionOptions is called by the client to update the options of an activity by its ID.\n This API can be used to target a workflow activity or a standalone activity.',
      operationId: 'UpdateActivityExecutionOptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          activityId: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/pause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n PauseWorkflowExecution pauses the workflow execution specified in the request. Pausing a workflow execution results in\n - The workflow execution status changes to `PAUSED` and a new WORKFLOW_EXECUTION_PAUSED event is added to the history\n - No new workflow tasks or activity tasks are dispatched.\n   - Any workflow task currently executing on the worker will be allowed to complete.\n   - Any activity task currently executing will be paused.\n - All server-side events will continue to be processed by the server.\n - Queries & Updates on a paused workflow will be rejected.',
      operationId: 'PauseWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PauseWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(PauseWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/signal-with-start/:signalName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'SignalWithStartWorkflowExecution is used to ensure a signal is sent to a workflow, even if\n it isn\'t yet started.\n\n If the workflow is running, a `WORKFLOW_EXECUTION_SIGNALED` event is recorded in the history\n and a workflow task is generated.\n\n If the workflow is not running or not found, then the workflow is created with\n `WORKFLOW_EXECUTION_STARTED` and `WORKFLOW_EXECUTION_SIGNALED` events in its history, and a\n workflow task is generated.\n\n (-- api-linter: core::0136::prepositions=disabled\n     aip.dev/not-precedent: "With" is used to indicate combined operation. --)',
      operationId: 'SignalWithStartWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalWithStartWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          workflowId: Type.String(),
          signalName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SignalWithStartWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflowId/unpause',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'Note: This is an experimental API and the behavior may change in a future release.\n UnpauseWorkflowExecution unpauses a previously paused workflow execution specified in the request.\n Unpausing a workflow execution results in\n - The workflow execution status changes to `RUNNING` and a new WORKFLOW_EXECUTION_UNPAUSED event is added to the history\n - Workflow tasks and activity tasks are resumed.',
      operationId: 'UnpauseWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnpauseWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ namespace: Type.String(), workflowId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(UnpauseWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/cancel',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        "RequestCancelWorkflowExecution is called by workers when they want to request cancellation of\n a workflow execution.\n\n This results in a new `WORKFLOW_EXECUTION_CANCEL_REQUESTED` event being written to the\n workflow history and a new workflow task created for the workflow. It returns success if the requested\n workflow is already closed. It fails with 'NotFound' if the requested workflow doesn't exist.",
      operationId: 'RequestCancelWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RequestCancelWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(RequestCancelWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/reset',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'ResetWorkflowExecution will reset an existing workflow execution to a specified\n `WORKFLOW_TASK_COMPLETED` event (exclusive). It will immediately terminate the current\n execution instance. "Exclusive" means the identified completed event itself is not replayed\n in the reset history; the preceding `WORKFLOW_TASK_STARTED` event remains and will be marked as failed\n immediately, and a new workflow task will be scheduled to retry it.',
      operationId: 'ResetWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResetWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResetWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/signal/:signalName',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'SignalWorkflowExecution is used to send a signal to a running workflow execution.\n\n This results in a `WORKFLOW_EXECUTION_SIGNALED` event recorded in the history and a workflow\n task being created for the execution.',
      operationId: 'SignalWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SignalWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'workflow_execution.workflow_id': Type.String(),
          signalName: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SignalWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/terminate',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'TerminateWorkflowExecution terminates an existing workflow execution by recording a\n `WORKFLOW_EXECUTION_TERMINATED` event in the history and immediately terminating the\n execution instance.',
      operationId: 'TerminateWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TerminateWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(TerminateWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update-options',
    describeRoute({
      tags: ['WorkflowService'],
      description:
        'UpdateWorkflowExecutionOptions partially updates the WorkflowExecutionOptions of an existing workflow execution.',
      operationId: 'UpdateWorkflowExecutionOptions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateWorkflowExecutionOptionsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ namespace: Type.String(), 'workflow_execution.workflow_id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateWorkflowExecutionOptionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/workflows/:workflow_execution.workflow_id/update/:request.input.name',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'Invokes the specified Update function on user Workflow code.',
      operationId: 'UpdateWorkflowExecution',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateWorkflowExecutionResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          namespace: Type.String(),
          'workflow_execution.workflow_id': Type.String(),
          'request.input.name': Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateWorkflowExecutionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints',
    describeRoute({
      tags: ['OperatorService'],
      description:
        "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
      operationId: 'ListNexusEndpoints',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListNexusEndpointsResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
      operationId: 'CreateNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateNexusEndpointResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nexus/endpoints/:id',
    describeRoute({
      tags: ['OperatorService'],
      description:
        'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
      operationId: 'GetNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetNexusEndpointResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/nexus/endpoints/:id',
    describeRoute({
      tags: ['OperatorService'],
      description: 'Delete an incoming Nexus service by ID.',
      operationId: 'DeleteNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteNexusEndpointResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ version: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nexus/endpoints/:id/update',
    describeRoute({
      tags: ['OperatorService'],
      description:
        "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
      operationId: 'UpdateNexusEndpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateNexusEndpointResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateNexusEndpointRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system-info',
    describeRoute({
      tags: ['WorkflowService'],
      description: 'GetSystemInfo returns information about the system.',
      operationId: 'GetSystemInfo',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetSystemInfoResponseSchema)),
            },
          },
        },
        default: {
          description: 'Default error response',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(StatusSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
