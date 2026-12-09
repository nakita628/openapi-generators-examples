import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const ErrorSchema = Type.Object(
  { error: Type.String({ description: 'Error message' }) },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const DLQBulkActionCreatedSchema = Type.Object(
  {
    actionId: Type.String({ description: "ID used to check the background action's progress." }),
    total: Type.Integer({
      description:
        'Number of failed workflow runs matching the filters when the action was created.',
    }),
  },
  { ref: 'DLQBulkActionCreated', examples: [{ actionId: 'action_...', total: 42 }] },
)

export type DLQBulkActionCreated = Static<typeof DLQBulkActionCreatedSchema>

export const DLQMultipleIdsRequestSchema = Type.Object(
  { dlqIds: Type.Array(Type.String(), { minItems: 1, description: 'DLQ IDs to process.' }) },
  { ref: 'DLQMultipleIdsRequest', examples: [{ dlqIds: ['dlq_id_1', 'dlq_id_2'] }] },
)

export type DLQMultipleIdsRequest = Static<typeof DLQMultipleIdsRequestSchema>

export const DLQMultipleWorkflowResponseSchema = Type.Object(
  {
    workflowRuns: Type.Array(
      Type.Object({
        workflowRunId: Type.String({ description: 'ID of the new workflow run.' }),
        workflowCreatedAt: Type.Integer({
          description: 'Creation time of the new run in Unix milliseconds.',
        }),
        deduplicated: Type.Optional(
          Type.Boolean({ description: 'Whether the workflow run was deduplicated.' }),
        ),
      }),
      {
        description:
          'Results for the Workflow DLQ entries in the supplied ID list, in request order.',
      },
    ),
  },
  { ref: 'DLQMultipleWorkflowResponse' },
)

export type DLQMultipleWorkflowResponse = Static<typeof DLQMultipleWorkflowResponseSchema>

export const FlowControlKeySchema = Type.Object(
  {
    flowControlKey: Type.Optional(Type.String({ description: 'The flow control key name' })),
    waitlistSize: Type.Optional(
      Type.Integer({
        description: 'The number of messages waiting due to flow control configuration.',
      }),
    ),
  },
  { ref: 'FlowControlKey' },
)

export type FlowControlKey = Static<typeof FlowControlKeySchema>

export const SigningKeysSchema = Type.Object(
  {
    current: Type.Optional(Type.String({ description: 'The current signing key.' })),
    next: Type.Optional(Type.String({ description: 'The next signing key.' })),
  },
  { ref: 'SigningKeys' },
)

export type SigningKeys = Static<typeof SigningKeysSchema>

export const WorkflowDLQMessageSchema = Type.Object(
  {
    dlqId: Type.Optional(
      Type.String({ description: 'The DLQ ID of the failed workflow message.' }),
    ),
    workflowUrl: Type.Optional(Type.String({ description: 'The URL of the workflow.' })),
    workflowRunId: Type.Optional(Type.String({ description: 'The ID of the workflow run.' })),
    workflowCreatedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of the failed workflow step.' })),
    method: Type.Optional(
      Type.String({ description: 'The HTTP method used for the workflow step.' }),
    ),
    header: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP headers sent to the workflow step.',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      }),
    ),
    bodyBase64: Type.Optional(
      Type.String({
        description:
          'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description: 'The number of retries that should be attempted in case of delivery failure.',
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
    ),
    failureCallback: Type.Optional(
      Type.String({ description: 'The url where we send a callback to after the workflow fails.' }),
    ),
    callerIP: Type.Optional(
      Type.String({ description: 'IP address of the publisher of this workflow.' }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'The label assigned to the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of labels assigned to the workflow run.',
      }),
    ),
    flowControlKey: Type.Optional(
      Type.String({ description: 'The flow control key used for rate limiting.' }),
    ),
    failureFunctionState: Type.Optional(
      Type.String({ description: 'The state of the failure function if applicable.' }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'The HTTP status code received from the destination API.' }),
    ),
    responseHeader: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP response headers received from the destination API.',
      }),
    ),
    responseBody: Type.Optional(
      Type.String({
        description:
          'The body of the response if it is composed of utf8 chars only, empty otherwise.',
      }),
    ),
    responseBodyBase64: Type.Optional(
      Type.String({
        description:
          'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
      }),
    ),
  },
  { ref: 'WorkflowDLQMessage' },
)

export type WorkflowDLQMessage = Static<typeof WorkflowDLQMessageSchema>

export const WaiterSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({ description: 'The URL that is waiting for the event notification.' }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP headers to send with the notification.',
      }),
    ),
    deadline: Type.Optional(
      Type.Integer({
        description: 'The Unix timestamp in seconds when the wait operation times out.',
      }),
    ),
    timeoutBody: Type.Optional(
      Type.String({ description: 'The body to send if the wait times out.' }),
    ),
    timeoutUrl: Type.Optional(
      Type.String({ description: 'The URL to call if the wait times out.' }),
    ),
    timeoutHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The HTTP headers to send with the timeout callback.',
      }),
    ),
  },
  { ref: 'Waiter' },
)

export type Waiter = Static<typeof WaiterSchema>

export const NotifyResponseSchema = Type.Object(
  {
    waiter: Type.Optional(WaiterSchema),
    messageId: Type.Optional(
      Type.String({ description: 'The ID of the notification message that was published.' }),
    ),
    deduplicated: Type.Optional(
      Type.Boolean({ description: 'Whether this notification was deduplicated.' }),
    ),
    error: Type.Optional(Type.String({ description: 'Error message if the notification failed.' })),
    workflowRunId: Type.Optional(
      Type.String({
        description: 'The workflow run ID if the notification was sent within a workflow.',
      }),
    ),
    workflowCreatedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
  },
  { ref: 'NotifyResponse' },
)

export type NotifyResponse = Static<typeof NotifyResponseSchema>

export const StepInfoSchema = Type.Object(
  {
    stepId: Type.Optional(Type.Integer({ description: 'The unique identifier for this step.' })),
    stepName: Type.Optional(Type.String({ description: 'The name of the step.' })),
    stepType: Type.Optional(
      Type.String({ description: 'The type of step (e.g., call, wait, sleep, invoke).' }),
    ),
    callType: Type.Optional(
      Type.String({ description: 'The call type (e.g., step, parallelPlan, parallelResult).' }),
    ),
    messageId: Type.Optional(Type.String({ description: 'The message ID for this step.' })),
    state: Type.Optional(
      Type.String({
        description:
          'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({ description: 'When the step was created (Unix timestamp in milliseconds).' }),
    ),
    out: Type.Optional(Type.String({ description: 'The output/result of the step.' })),
    callUrl: Type.Optional(Type.String({ description: 'The URL called in this step.' })),
    callMethod: Type.Optional(Type.String({ description: 'The HTTP method used.' })),
    callBody: Type.Optional(Type.String({ description: 'The request body sent.' })),
    callHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The request headers sent.',
      }),
    ),
    callResponseStatus: Type.Optional(
      Type.Integer({ description: 'The HTTP status code received.' }),
    ),
    callResponseBody: Type.Optional(Type.String({ description: 'The response body received.' })),
    callResponseHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The response headers received.',
      }),
    ),
    waitEventId: Type.Optional(
      Type.String({ description: 'The event ID being waited for (wait steps only).' }),
    ),
    waitTimeout: Type.Optional(Type.Boolean({ description: 'Whether the wait timed out.' })),
    invokedWorkflowRunId: Type.Optional(
      Type.String({ description: 'The run ID of the invoked workflow (invoke steps only).' }),
    ),
    invokedWorkflowUrl: Type.Optional(
      Type.String({ description: 'The URL of the invoked workflow.' }),
    ),
    retries: Type.Optional(Type.Integer({ description: 'Maximum number of retries configured.' })),
    nextDeliveryTime: Type.Optional(
      Type.Integer({ description: 'Next scheduled retry time (Unix timestamp in milliseconds).' }),
    ),
  },
  { ref: 'StepInfo' },
)

export type StepInfo = Static<typeof StepInfoSchema>

export const WorkflowEventSchema = Type.Object(
  {
    time: Type.Optional(
      Type.Integer({ description: 'The timestamp of the event (Unix timestamp in milliseconds).' }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
      }),
    ),
    workflowRunId: Type.Optional(Type.String({ description: 'The ID of the workflow run.' })),
    workflowUrl: Type.Optional(Type.String({ description: 'The URL of the workflow.' })),
    workflowCreatedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
    stepInfo: Type.Optional(StepInfoSchema),
    nextDeliveryTime: Type.Optional(
      Type.Integer({
        description:
          'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
      }),
    ),
    error: Type.Optional(Type.String({ description: 'Error message if the state is error.' })),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'HTTP status code of the response for error states.' }),
    ),
    responseBody: Type.Optional(Type.String({ description: 'Response body for error states.' })),
    responseHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'Response headers for error states.',
      }),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers of the message.',
      }),
    ),
    invokerWorkflowRunId: Type.Optional(
      Type.String({
        description: 'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
      }),
    ),
    invokerWorkflowUrl: Type.Optional(
      Type.String({
        description: 'The URL of the workflow that started this workflow (only in RUN_STARTED).',
      }),
    ),
    invokerWorkflowCreatedAt: Type.Optional(
      Type.Integer({
        description: 'The creation timestamp of the invoker workflow (only in RUN_STARTED).',
      }),
    ),
    workflowRunResponse: Type.Optional(
      Type.String({
        description: 'The response returned by the workflow run (only in RUN_SUCCESS).',
      }),
    ),
    dlqId: Type.Optional(
      Type.String({ description: 'The DLQ ID if the workflow run failed (only in RUN_FAILED).' }),
    ),
    label: Type.Optional(
      Type.String({
        description: 'Label of the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'List of labels assigned to the workflow run.' }),
    ),
    callerIp: Type.Optional(
      Type.String({ description: 'IP address of the client who submitted the workflow.' }),
    ),
  },
  { ref: 'WorkflowEvent' },
)

export type WorkflowEvent = Static<typeof WorkflowEventSchema>

export const GroupedStepsSchema = Type.Object(
  {
    steps: Type.Optional(
      Type.Array(StepInfoSchema, { description: 'Array of steps in this group.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('parallel'), Type.Literal('sequential'), Type.Literal('next')], {
        description: 'The type of grouping (parallel, sequential, or next).',
      }),
    ),
  },
  { ref: 'GroupedSteps' },
)

export type GroupedSteps = Static<typeof GroupedStepsSchema>

export const InvokerContextSchema = Type.Object(
  {
    workflowRunId: Type.Optional(
      Type.String({ description: 'The workflow run ID of the invoker.' }),
    ),
    workflowUrl: Type.Optional(Type.String({ description: 'The workflow URL of the invoker.' })),
    workflowRunCreatedAt: Type.Optional(
      Type.Integer({ description: 'The creation timestamp of the invoker workflow run.' }),
    ),
  },
  { ref: 'InvokerContext' },
)

export type InvokerContext = Static<typeof InvokerContextSchema>

export const FailureFunctionSchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.String({ description: 'The message ID of the failure callback.' }),
    ),
    url: Type.Optional(Type.String({ description: 'The URL of the failure callback.' })),
    state: Type.Optional(Type.String({ description: 'The state of the failure callback.' })),
    dlqId: Type.Optional(
      Type.String({ description: 'The DLQ ID of the failure callback if it failed.' }),
    ),
    failHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The headers from the failed workflow step.',
      }),
    ),
    failStatus: Type.Optional(
      Type.Integer({ description: 'The status code from the failed workflow step.' }),
    ),
    failResponse: Type.Optional(
      Type.String({ description: 'The response body from the failed workflow step.' }),
    ),
    responseBody: Type.Optional(
      Type.String({ description: 'The response body from the failure callback attempt.' }),
    ),
    responseHeaders: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'The response headers from the failure callback attempt.',
      }),
    ),
    responseStatus: Type.Optional(
      Type.Integer({ description: 'The response status from the failure callback attempt.' }),
    ),
    maxRetries: Type.Optional(
      Type.Integer({
        description: 'Maximum number of retries configured for the failure callback.',
      }),
    ),
  },
  { ref: 'FailureFunction' },
)

export type FailureFunction = Static<typeof FailureFunctionSchema>

export const WorkflowRunSchema = Type.Object(
  {
    workflowRunId: Type.Optional(
      Type.String({ description: 'The unique identifier for this workflow run.' }),
    ),
    workflowUrl: Type.Optional(Type.String({ description: 'The URL of the workflow.' })),
    workflowState: Type.Optional(
      Type.String({
        description:
          'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
      }),
    ),
    workflowRunCreatedAt: Type.Optional(
      Type.Integer({
        description: 'When the workflow run was created (Unix timestamp in milliseconds).',
      }),
    ),
    workflowRunCompletedAt: Type.Optional(
      Type.Integer({
        description: 'When the workflow run completed (Unix timestamp in milliseconds).',
      }),
    ),
    workflowRunCallerIp: Type.Optional(
      Type.String({ description: 'IP address of the client who triggered the workflow.' }),
    ),
    steps: Type.Optional(
      Type.Array(GroupedStepsSchema, {
        description: 'The workflow steps grouped by execution pattern.',
      }),
    ),
    workflowRunResponse: Type.Optional(
      Type.String({ description: 'The response returned by the workflow run.' }),
    ),
    invoker: Type.Optional(InvokerContextSchema),
    failureFunction: Type.Optional(FailureFunctionSchema),
    dlqId: Type.Optional(Type.String({ description: 'The DLQ ID if the workflow run failed.' })),
    label: Type.Optional(
      Type.String({
        description: 'Label assigned to the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      }),
    ),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'List of labels assigned to the workflow run.' }),
    ),
    flowControlKey: Type.Optional(
      Type.String({ description: 'Flow Control Key assigned to the workflow run.' }),
    ),
  },
  { ref: 'WorkflowRun' },
)

export type WorkflowRun = Static<typeof WorkflowRunSchema>

export const BulkActionSchema = Type.Object(
  {
    actionId: Type.Optional(Type.String({ description: 'The ID of the bulk action.' })),
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('cancel'),
          Type.Literal('dlq_delete'),
          Type.Literal('dlq_resume'),
          Type.Literal('dlq_restart'),
        ],
        { description: 'The kind of the bulk action.' },
      ),
    ),
    state: Type.Optional(
      Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('FINISHED')], {
        description:
          'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      }),
    ),
    total: Type.Optional(
      Type.Integer({
        description:
          'The number of workflow runs that matched the filter when the bulk action was created.',
      }),
    ),
    processed: Type.Optional(
      Type.Integer({
        description: 'The number of workflow runs processed by the bulk action so far.',
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
      }),
    ),
    completedAt: Type.Optional(
      Type.Integer({
        description:
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      }),
    ),
    filter: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
        examples: [
          { workflowUrl: ['https://example.com/api/workflow'], label: ['label_1', 'label_2'] },
        ],
      }),
    ),
  },
  { ref: 'BulkAction' },
)

export type BulkAction = Static<typeof BulkActionSchema>

export const DLQMultipleIdsQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { minItems: 1 })),
)
export const DLQOverrideRetriesParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const DLQOverrideDelayParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQOverrideRetryDelayParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQOverrideFlowControlKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQOverrideFlowControlValueParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQOverrideLabelParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQOverrideFailureCallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQFromDateFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -9223372036854775808n,
          () => 'must be >= -9223372036854775808',
        ),
        (value) => BigInt(value) <= 9223372036854775807n,
        () => 'must be <= 9223372036854775807',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const DLQToDateFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -9223372036854775808n,
          () => 'must be >= -9223372036854775808',
        ),
        (value) => BigInt(value) <= 9223372036854775807n,
        () => 'must be <= 9223372036854775807',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const DLQWorkflowUrlFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const DLQWorkflowRunIdFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DLQWorkflowCreatedAtFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?\\d+$' }),
          (value) => BigInt(value) >= -9223372036854775808n,
          () => 'must be >= -9223372036854775808',
        ),
        (value) => BigInt(value) <= 9223372036854775807n,
        () => 'must be <= 9223372036854775807',
      ),
    )
      .Decode((value) => BigInt(value))
      .Encode((value) => String(value)),
  ),
)
export const DLQLabelFilterParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const DLQFailureFunctionStateFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const DLQCallerIpFilterParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const DLQFlowControlKeyFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description: 'QStash authentication token',
}
export const BearerAuthQuerySecurityScheme = {
  type: 'apiKey',
  in: 'query',
  name: 'qstash_token',
  description: 'QStash authentication token passed as a query parameter',
}
