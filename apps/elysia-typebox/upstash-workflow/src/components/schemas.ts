import { t } from 'elysia'

export const ErrorSchema = t.Object({ error: t.String({ description: 'Error message' }) })

export const DLQBulkActionCreatedSchema = t.Object(
  {
    actionId: t.String({ description: "ID used to check the background action's progress." }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Number of failed workflow runs matching the filters when the action was created.',
    }),
  },
  { example: { actionId: 'action_...', total: 42 } },
)

export const DLQMultipleIdsRequestSchema = t.Object(
  { dlqIds: t.Array(t.String(), { minItems: 1, description: 'DLQ IDs to process.' }) },
  { example: { dlqIds: ['dlq_id_1', 'dlq_id_2'] } },
)

export const DLQMultipleWorkflowResponseSchema = t.Object({
  workflowRuns: t.Array(
    t.Object({
      workflowRunId: t.String({ description: 'ID of the new workflow run.' }),
      workflowCreatedAt: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Creation time of the new run in Unix milliseconds.',
      }),
      deduplicated: t.Optional(
        t.Boolean({ description: 'Whether the workflow run was deduplicated.' }),
      ),
    }),
    {
      description:
        'Results for the Workflow DLQ entries in the supplied ID list, in request order.',
    },
  ),
})

export const FlowControlKeySchema = t.Object({
  flowControlKey: t.Optional(t.String({ description: 'The flow control key name' })),
  waitlistSize: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of messages waiting due to flow control configuration.',
    }),
  ),
})

export const SigningKeysSchema = t.Object({
  current: t.Optional(t.String({ description: 'The current signing key.' })),
  next: t.Optional(t.String({ description: 'The next signing key.' })),
})

export const WorkflowDLQMessageSchema = t.Object({
  dlqId: t.Optional(t.String({ description: 'The DLQ ID of the failed workflow message.' })),
  workflowUrl: t.Optional(t.String({ description: 'The URL of the workflow.' })),
  workflowRunId: t.Optional(t.String({ description: 'The ID of the workflow run.' })),
  workflowCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
    }),
  ),
  url: t.Optional(t.String({ description: 'The URL of the failed workflow step.' })),
  method: t.Optional(t.String({ description: 'The HTTP method used for the workflow step.' })),
  header: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP headers sent to the workflow step.',
    }),
  ),
  body: t.Optional(
    t.String({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: t.Optional(
    t.String({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The unix timestamp in milliseconds when the message was created.',
    }),
  ),
  failureCallback: t.Optional(
    t.String({ description: 'The url where we send a callback to after the workflow fails.' }),
  ),
  callerIP: t.Optional(t.String({ description: 'IP address of the publisher of this workflow.' })),
  label: t.Optional(
    t.String({
      description: 'The label assigned to the workflow run. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'The list of labels assigned to the workflow run.' }),
  ),
  flowControlKey: t.Optional(
    t.String({ description: 'The flow control key used for rate limiting.' }),
  ),
  failureFunctionState: t.Optional(
    t.String({ description: 'The state of the failure function if applicable.' }),
  ),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The HTTP status code received from the destination API.',
    }),
  ),
  responseHeader: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP response headers received from the destination API.',
    }),
  ),
  responseBody: t.Optional(
    t.String({
      description:
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  responseBodyBase64: t.Optional(
    t.String({
      description:
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
})

export const WaiterSchema = t.Object({
  url: t.Optional(t.String({ description: 'The URL that is waiting for the event notification.' })),
  headers: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP headers to send with the notification.',
    }),
  ),
  deadline: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The Unix timestamp in seconds when the wait operation times out.',
    }),
  ),
  timeoutBody: t.Optional(
    t.String({ format: 'byte', description: 'The body to send if the wait times out.' }),
  ),
  timeoutUrl: t.Optional(t.String({ description: 'The URL to call if the wait times out.' })),
  timeoutHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The HTTP headers to send with the timeout callback.',
    }),
  ),
})

export const NotifyResponseSchema = t.Object({
  waiter: t.Optional(WaiterSchema),
  messageId: t.Optional(
    t.String({ description: 'The ID of the notification message that was published.' }),
  ),
  deduplicated: t.Optional(
    t.Boolean({ description: 'Whether this notification was deduplicated.' }),
  ),
  error: t.Optional(t.String({ description: 'Error message if the notification failed.' })),
  workflowRunId: t.Optional(
    t.String({
      description: 'The workflow run ID if the notification was sent within a workflow.',
    }),
  ),
  workflowCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
    }),
  ),
})

export const StepInfoSchema = t.Object({
  stepId: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The unique identifier for this step.',
    }),
  ),
  stepName: t.Optional(t.String({ description: 'The name of the step.' })),
  stepType: t.Optional(
    t.String({ description: 'The type of step (e.g., call, wait, sleep, invoke).' }),
  ),
  callType: t.Optional(
    t.String({ description: 'The call type (e.g., step, parallelPlan, parallelResult).' }),
  ),
  messageId: t.Optional(t.String({ description: 'The message ID for this step.' })),
  state: t.Optional(
    t.String({
      description:
        'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When the step was created (Unix timestamp in milliseconds).',
    }),
  ),
  out: t.Optional(t.String({ description: 'The output/result of the step.' })),
  callUrl: t.Optional(t.String({ description: 'The URL called in this step.' })),
  callMethod: t.Optional(t.String({ description: 'The HTTP method used.' })),
  callBody: t.Optional(t.String({ description: 'The request body sent.' })),
  callHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), { description: 'The request headers sent.' }),
  ),
  callResponseStatus: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The HTTP status code received.',
    }),
  ),
  callResponseBody: t.Optional(t.String({ description: 'The response body received.' })),
  callResponseHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), { description: 'The response headers received.' }),
  ),
  waitEventId: t.Optional(
    t.String({ description: 'The event ID being waited for (wait steps only).' }),
  ),
  waitTimeout: t.Optional(t.Boolean({ description: 'Whether the wait timed out.' })),
  invokedWorkflowRunId: t.Optional(
    t.String({ description: 'The run ID of the invoked workflow (invoke steps only).' }),
  ),
  invokedWorkflowUrl: t.Optional(t.String({ description: 'The URL of the invoked workflow.' })),
  retries: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Maximum number of retries configured.' }),
  ),
  nextDeliveryTime: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Next scheduled retry time (Unix timestamp in milliseconds).',
    }),
  ),
})

export const WorkflowEventSchema = t.Object({
  time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The timestamp of the event (Unix timestamp in milliseconds).',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
    }),
  ),
  workflowRunId: t.Optional(t.String({ description: 'The ID of the workflow run.' })),
  workflowUrl: t.Optional(t.String({ description: 'The URL of the workflow.' })),
  workflowCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
    }),
  ),
  stepInfo: t.Optional(StepInfoSchema),
  nextDeliveryTime: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
    }),
  ),
  error: t.Optional(t.String({ description: 'Error message if the state is error.' })),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'HTTP status code of the response for error states.',
    }),
  ),
  responseBody: t.Optional(t.String({ description: 'Response body for error states.' })),
  responseHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'Response headers for error states.',
    }),
  ),
  headers: t.Optional(
    t.Record(t.String(), t.Array(t.String()), { description: 'The headers of the message.' }),
  ),
  invokerWorkflowRunId: t.Optional(
    t.String({
      description: 'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
    }),
  ),
  invokerWorkflowUrl: t.Optional(
    t.String({
      description: 'The URL of the workflow that started this workflow (only in RUN_STARTED).',
    }),
  ),
  invokerWorkflowCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation timestamp of the invoker workflow (only in RUN_STARTED).',
    }),
  ),
  workflowRunResponse: t.Optional(
    t.String({ description: 'The response returned by the workflow run (only in RUN_SUCCESS).' }),
  ),
  dlqId: t.Optional(
    t.String({ description: 'The DLQ ID if the workflow run failed (only in RUN_FAILED).' }),
  ),
  label: t.Optional(
    t.String({
      description: 'Label of the workflow run. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'List of labels assigned to the workflow run.' }),
  ),
  callerIp: t.Optional(
    t.String({ description: 'IP address of the client who submitted the workflow.' }),
  ),
})

export const GroupedStepsSchema = t.Object({
  steps: t.Optional(t.Array(StepInfoSchema, { description: 'Array of steps in this group.' })),
  type: t.Optional(
    t.UnionEnum(['parallel', 'sequential', 'next'], {
      description: 'The type of grouping (parallel, sequential, or next).',
      default: undefined,
    }),
  ),
})

export const InvokerContextSchema = t.Object({
  workflowRunId: t.Optional(t.String({ description: 'The workflow run ID of the invoker.' })),
  workflowUrl: t.Optional(t.String({ description: 'The workflow URL of the invoker.' })),
  workflowRunCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation timestamp of the invoker workflow run.',
    }),
  ),
})

export const FailureFunctionSchema = t.Object({
  messageId: t.Optional(t.String({ description: 'The message ID of the failure callback.' })),
  url: t.Optional(t.String({ description: 'The URL of the failure callback.' })),
  state: t.Optional(t.String({ description: 'The state of the failure callback.' })),
  dlqId: t.Optional(t.String({ description: 'The DLQ ID of the failure callback if it failed.' })),
  failHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The headers from the failed workflow step.',
    }),
  ),
  failStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The status code from the failed workflow step.',
    }),
  ),
  failResponse: t.Optional(
    t.String({ description: 'The response body from the failed workflow step.' }),
  ),
  responseBody: t.Optional(
    t.String({ description: 'The response body from the failure callback attempt.' }),
  ),
  responseHeaders: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      description: 'The response headers from the failure callback attempt.',
    }),
  ),
  responseStatus: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The response status from the failure callback attempt.',
    }),
  ),
  maxRetries: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of retries configured for the failure callback.',
    }),
  ),
})

export const WorkflowRunSchema = t.Object({
  workflowRunId: t.Optional(
    t.String({ description: 'The unique identifier for this workflow run.' }),
  ),
  workflowUrl: t.Optional(t.String({ description: 'The URL of the workflow.' })),
  workflowState: t.Optional(
    t.String({
      description:
        'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
    }),
  ),
  workflowRunCreatedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When the workflow run was created (Unix timestamp in milliseconds).',
    }),
  ),
  workflowRunCompletedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When the workflow run completed (Unix timestamp in milliseconds).',
    }),
  ),
  workflowRunCallerIp: t.Optional(
    t.String({ description: 'IP address of the client who triggered the workflow.' }),
  ),
  steps: t.Optional(
    t.Array(GroupedStepsSchema, {
      description: 'The workflow steps grouped by execution pattern.',
    }),
  ),
  workflowRunResponse: t.Optional(
    t.String({ description: 'The response returned by the workflow run.' }),
  ),
  invoker: t.Optional(InvokerContextSchema),
  failureFunction: t.Optional(FailureFunctionSchema),
  dlqId: t.Optional(t.String({ description: 'The DLQ ID if the workflow run failed.' })),
  label: t.Optional(
    t.String({
      description: 'Label assigned to the workflow run. Deprecated in favor of `labels`.',
      deprecated: true,
    }),
  ),
  labels: t.Optional(
    t.Array(t.String(), { description: 'List of labels assigned to the workflow run.' }),
  ),
  flowControlKey: t.Optional(
    t.String({ description: 'Flow Control Key assigned to the workflow run.' }),
  ),
})

export const BulkActionSchema = t.Object({
  actionId: t.Optional(t.String({ description: 'The ID of the bulk action.' })),
  kind: t.Optional(
    t.UnionEnum(['cancel', 'dlq_delete', 'dlq_resume', 'dlq_restart'], {
      description: 'The kind of the bulk action.',
      default: undefined,
    }),
  ),
  state: t.Optional(
    t.UnionEnum(['IN_PROGRESS', 'FINISHED'], {
      description:
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      default: undefined,
    }),
  ),
  total: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The number of workflow runs that matched the filter when the bulk action was created.',
    }),
  ),
  processed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of workflow runs processed by the bulk action so far.',
    }),
  ),
  createdAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
    }),
  ),
  completedAt: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
    }),
  ),
  filter: t.Optional(
    t.Record(t.String(), t.Array(t.String()), {
      example: { workflowUrl: ['https://example.com/api/workflow'], label: ['label_1', 'label_2'] },
      description:
        "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
    }),
  ),
})
