import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.object({ error: v.pipe(v.string(), v.description('Error message')) }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const DLQBulkActionCreatedSchema = v.pipe(
  v.pipe(
    v.object({
      actionId: v.pipe(
        v.string(),
        v.description("ID used to check the background action's progress."),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Number of failed workflow runs matching the filters when the action was created.',
        ),
      ),
    }),
    v.metadata({ examples: [{ actionId: 'action_...', total: 42 }] }),
  ),
  v.metadata({ ref: 'DLQBulkActionCreated' }),
)

export type DLQBulkActionCreated = v.InferOutput<typeof DLQBulkActionCreatedSchema>

export const DLQMultipleIdsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      dlqIds: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('DLQ IDs to process.'),
      ),
    }),
    v.metadata({ examples: [{ dlqIds: ['dlq_id_1', 'dlq_id_2'] }] }),
  ),
  v.metadata({ ref: 'DLQMultipleIdsRequest' }),
)

export type DLQMultipleIdsRequest = v.InferOutput<typeof DLQMultipleIdsRequestSchema>

export const DLQMultipleWorkflowResponseSchema = v.pipe(
  v.object({
    workflowRuns: v.pipe(
      v.array(
        v.object({
          workflowRunId: v.pipe(v.string(), v.description('ID of the new workflow run.')),
          workflowCreatedAt: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Creation time of the new run in Unix milliseconds.'),
          ),
          deduplicated: v.optional(
            v.pipe(v.boolean(), v.description('Whether the workflow run was deduplicated.')),
          ),
        }),
      ),
      v.description(
        'Results for the Workflow DLQ entries in the supplied ID list, in request order.',
      ),
    ),
  }),
  v.metadata({ ref: 'DLQMultipleWorkflowResponse' }),
)

export type DLQMultipleWorkflowResponse = v.InferOutput<typeof DLQMultipleWorkflowResponseSchema>

export const FlowControlKeySchema = v.pipe(
  v.partial(
    v.object({
      flowControlKey: v.pipe(v.string(), v.description('The flow control key name')),
      waitlistSize: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of messages waiting due to flow control configuration.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FlowControlKey' }),
)

export type FlowControlKey = v.InferOutput<typeof FlowControlKeySchema>

export const SigningKeysSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(v.string(), v.description('The current signing key.')),
      next: v.pipe(v.string(), v.description('The next signing key.')),
    }),
  ),
  v.metadata({ ref: 'SigningKeys' }),
)

export type SigningKeys = v.InferOutput<typeof SigningKeysSchema>

export const WorkflowDLQMessageSchema = v.pipe(
  v.partial(
    v.object({
      dlqId: v.pipe(v.string(), v.description('The DLQ ID of the failed workflow message.')),
      workflowUrl: v.pipe(v.string(), v.description('The URL of the workflow.')),
      workflowRunId: v.pipe(v.string(), v.description('The ID of the workflow run.')),
      workflowCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
        ),
      ),
      url: v.pipe(v.string(), v.description('The URL of the failed workflow step.')),
      method: v.pipe(v.string(), v.description('The HTTP method used for the workflow step.')),
      header: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The HTTP headers sent to the workflow step.'),
      ),
      body: v.pipe(
        v.string(),
        v.description(
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
        ),
      ),
      bodyBase64: v.pipe(
        v.string(),
        v.description(
          'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
        ),
      ),
      maxRetries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of retries that should be attempted in case of delivery failure.',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unix timestamp in milliseconds when the message was created.'),
      ),
      failureCallback: v.pipe(
        v.string(),
        v.description('The url where we send a callback to after the workflow fails.'),
      ),
      callerIP: v.pipe(v.string(), v.description('IP address of the publisher of this workflow.')),
      label: v.pipe(
        v.string(),
        v.description('The label assigned to the workflow run. Deprecated in favor of `labels`.'),
        v.metadata({ deprecated: true }),
      ),
      labels: v.pipe(
        v.array(v.string()),
        v.description('The list of labels assigned to the workflow run.'),
      ),
      flowControlKey: v.pipe(
        v.string(),
        v.description('The flow control key used for rate limiting.'),
      ),
      failureFunctionState: v.pipe(
        v.string(),
        v.description('The state of the failure function if applicable.'),
      ),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code received from the destination API.'),
      ),
      responseHeader: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The HTTP response headers received from the destination API.'),
      ),
      responseBody: v.pipe(
        v.string(),
        v.description(
          'The body of the response if it is composed of utf8 chars only, empty otherwise.',
        ),
      ),
      responseBodyBase64: v.pipe(
        v.string(),
        v.description(
          'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowDLQMessage' }),
)

export type WorkflowDLQMessage = v.InferOutput<typeof WorkflowDLQMessageSchema>

export const WaiterSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(v.string(), v.description('The URL that is waiting for the event notification.')),
      headers: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The HTTP headers to send with the notification.'),
      ),
      deadline: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The Unix timestamp in seconds when the wait operation times out.'),
      ),
      timeoutBody: v.pipe(v.string(), v.description('The body to send if the wait times out.')),
      timeoutUrl: v.pipe(v.string(), v.description('The URL to call if the wait times out.')),
      timeoutHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The HTTP headers to send with the timeout callback.'),
      ),
    }),
  ),
  v.metadata({ ref: 'Waiter' }),
)

export type Waiter = v.InferOutput<typeof WaiterSchema>

export const NotifyResponseSchema = v.pipe(
  v.partial(
    v.object({
      waiter: v.pipe(WaiterSchema, v.description('The waiter that was notified.')),
      messageId: v.pipe(
        v.string(),
        v.description('The ID of the notification message that was published.'),
      ),
      deduplicated: v.pipe(
        v.boolean(),
        v.description('Whether this notification was deduplicated.'),
      ),
      error: v.pipe(v.string(), v.description('Error message if the notification failed.')),
      workflowRunId: v.pipe(
        v.string(),
        v.description('The workflow run ID if the notification was sent within a workflow.'),
      ),
      workflowCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'NotifyResponse' }),
)

export type NotifyResponse = v.InferOutput<typeof NotifyResponseSchema>

export const StepInfoSchema = v.pipe(
  v.partial(
    v.object({
      stepId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier for this step.'),
      ),
      stepName: v.pipe(v.string(), v.description('The name of the step.')),
      stepType: v.pipe(
        v.string(),
        v.description('The type of step (e.g., call, wait, sleep, invoke).'),
      ),
      callType: v.pipe(
        v.string(),
        v.description('The call type (e.g., step, parallelPlan, parallelResult).'),
      ),
      messageId: v.pipe(v.string(), v.description('The message ID for this step.')),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('When the step was created (Unix timestamp in milliseconds).'),
      ),
      out: v.pipe(v.string(), v.description('The output/result of the step.')),
      callUrl: v.pipe(v.string(), v.description('The URL called in this step.')),
      callMethod: v.pipe(v.string(), v.description('The HTTP method used.')),
      callBody: v.pipe(v.string(), v.description('The request body sent.')),
      callHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The request headers sent.'),
      ),
      callResponseStatus: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The HTTP status code received.'),
      ),
      callResponseBody: v.pipe(v.string(), v.description('The response body received.')),
      callResponseHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The response headers received.'),
      ),
      waitEventId: v.pipe(
        v.string(),
        v.description('The event ID being waited for (wait steps only).'),
      ),
      waitTimeout: v.pipe(v.boolean(), v.description('Whether the wait timed out.')),
      invokedWorkflowRunId: v.pipe(
        v.string(),
        v.description('The run ID of the invoked workflow (invoke steps only).'),
      ),
      invokedWorkflowUrl: v.pipe(v.string(), v.description('The URL of the invoked workflow.')),
      retries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of retries configured.'),
      ),
      nextDeliveryTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Next scheduled retry time (Unix timestamp in milliseconds).'),
      ),
    }),
  ),
  v.metadata({ ref: 'StepInfo' }),
)

export type StepInfo = v.InferOutput<typeof StepInfoSchema>

export const WorkflowEventSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The timestamp of the event (Unix timestamp in milliseconds).'),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
        ),
      ),
      workflowRunId: v.pipe(v.string(), v.description('The ID of the workflow run.')),
      workflowUrl: v.pipe(v.string(), v.description('The URL of the workflow.')),
      workflowCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
        ),
      ),
      stepInfo: StepInfoSchema,
      nextDeliveryTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
        ),
      ),
      error: v.pipe(v.string(), v.description('Error message if the state is error.')),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code of the response for error states.'),
      ),
      responseBody: v.pipe(v.string(), v.description('Response body for error states.')),
      responseHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('Response headers for error states.'),
      ),
      headers: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The headers of the message.'),
      ),
      invokerWorkflowRunId: v.pipe(
        v.string(),
        v.description(
          'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
        ),
      ),
      invokerWorkflowUrl: v.pipe(
        v.string(),
        v.description('The URL of the workflow that started this workflow (only in RUN_STARTED).'),
      ),
      invokerWorkflowCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The creation timestamp of the invoker workflow (only in RUN_STARTED).'),
      ),
      workflowRunResponse: v.pipe(
        v.string(),
        v.description('The response returned by the workflow run (only in RUN_SUCCESS).'),
      ),
      dlqId: v.pipe(
        v.string(),
        v.description('The DLQ ID if the workflow run failed (only in RUN_FAILED).'),
      ),
      label: v.pipe(
        v.string(),
        v.description('Label of the workflow run. Deprecated in favor of `labels`.'),
        v.metadata({ deprecated: true }),
      ),
      labels: v.pipe(
        v.array(v.string()),
        v.description('List of labels assigned to the workflow run.'),
      ),
      callerIp: v.pipe(
        v.string(),
        v.description('IP address of the client who submitted the workflow.'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowEvent' }),
)

export type WorkflowEvent = v.InferOutput<typeof WorkflowEventSchema>

export const GroupedStepsSchema = v.pipe(
  v.partial(
    v.object({
      steps: v.pipe(v.array(StepInfoSchema), v.description('Array of steps in this group.')),
      type: v.pipe(
        v.picklist(['parallel', 'sequential', 'next']),
        v.description('The type of grouping (parallel, sequential, or next).'),
      ),
    }),
  ),
  v.metadata({ ref: 'GroupedSteps' }),
)

export type GroupedSteps = v.InferOutput<typeof GroupedStepsSchema>

export const InvokerContextSchema = v.pipe(
  v.partial(
    v.object({
      workflowRunId: v.pipe(v.string(), v.description('The workflow run ID of the invoker.')),
      workflowUrl: v.pipe(v.string(), v.description('The workflow URL of the invoker.')),
      workflowRunCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The creation timestamp of the invoker workflow run.'),
      ),
    }),
  ),
  v.metadata({ ref: 'InvokerContext' }),
)

export type InvokerContext = v.InferOutput<typeof InvokerContextSchema>

export const FailureFunctionSchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.pipe(v.string(), v.description('The message ID of the failure callback.')),
      url: v.pipe(v.string(), v.description('The URL of the failure callback.')),
      state: v.pipe(v.string(), v.description('The state of the failure callback.')),
      dlqId: v.pipe(v.string(), v.description('The DLQ ID of the failure callback if it failed.')),
      failHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The headers from the failed workflow step.'),
      ),
      failStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The status code from the failed workflow step.'),
      ),
      failResponse: v.pipe(
        v.string(),
        v.description('The response body from the failed workflow step.'),
      ),
      responseBody: v.pipe(
        v.string(),
        v.description('The response body from the failure callback attempt.'),
      ),
      responseHeaders: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The response headers from the failure callback attempt.'),
      ),
      responseStatus: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The response status from the failure callback attempt.'),
      ),
      maxRetries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum number of retries configured for the failure callback.'),
      ),
    }),
  ),
  v.metadata({ ref: 'FailureFunction' }),
)

export type FailureFunction = v.InferOutput<typeof FailureFunctionSchema>

export const WorkflowRunSchema = v.pipe(
  v.partial(
    v.object({
      workflowRunId: v.pipe(
        v.string(),
        v.description('The unique identifier for this workflow run.'),
      ),
      workflowUrl: v.pipe(v.string(), v.description('The URL of the workflow.')),
      workflowState: v.pipe(
        v.string(),
        v.description(
          'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
        ),
      ),
      workflowRunCreatedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('When the workflow run was created (Unix timestamp in milliseconds).'),
      ),
      workflowRunCompletedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('When the workflow run completed (Unix timestamp in milliseconds).'),
      ),
      workflowRunCallerIp: v.pipe(
        v.string(),
        v.description('IP address of the client who triggered the workflow.'),
      ),
      steps: v.pipe(
        v.array(GroupedStepsSchema),
        v.description('The workflow steps grouped by execution pattern.'),
      ),
      workflowRunResponse: v.pipe(
        v.string(),
        v.description('The response returned by the workflow run.'),
      ),
      invoker: v.pipe(
        InvokerContextSchema,
        v.description('Information about the workflow that invoked this one.'),
      ),
      failureFunction: v.pipe(
        FailureFunctionSchema,
        v.description('Information about the failure callback if configured.'),
      ),
      dlqId: v.pipe(v.string(), v.description('The DLQ ID if the workflow run failed.')),
      label: v.pipe(
        v.string(),
        v.description('Label assigned to the workflow run. Deprecated in favor of `labels`.'),
        v.metadata({ deprecated: true }),
      ),
      labels: v.pipe(
        v.array(v.string()),
        v.description('List of labels assigned to the workflow run.'),
      ),
      flowControlKey: v.pipe(
        v.string(),
        v.description('Flow Control Key assigned to the workflow run.'),
      ),
    }),
  ),
  v.metadata({ ref: 'WorkflowRun' }),
)

export type WorkflowRun = v.InferOutput<typeof WorkflowRunSchema>

export const BulkActionSchema = v.pipe(
  v.partial(
    v.object({
      actionId: v.pipe(v.string(), v.description('The ID of the bulk action.')),
      kind: v.pipe(
        v.picklist(['cancel', 'dlq_delete', 'dlq_resume', 'dlq_restart']),
        v.description('The kind of the bulk action.'),
      ),
      state: v.pipe(
        v.picklist(['IN_PROGRESS', 'FINISHED']),
        v.description(
          'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
        ),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of workflow runs that matched the filter when the bulk action was created.',
        ),
      ),
      processed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of workflow runs processed by the bulk action so far.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The creation time of the bulk action, in milliseconds (Unix timestamp).'),
      ),
      completedAt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
        ),
      ),
      filter: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description(
          "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
        ),
        v.metadata({
          examples: [
            { workflowUrl: ['https://example.com/api/workflow'], label: ['label_1', 'label_2'] },
          ],
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'BulkAction' }),
)

export type BulkAction = v.InferOutput<typeof BulkActionSchema>

export const DLQMultipleIdsQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', minItems: 1, items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.minLength(1),
  ),
)
export const DLQOverrideRetriesParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const DLQOverrideDelayParamsSchema = resolver(v.string())
export const DLQOverrideRetryDelayParamsSchema = resolver(v.string())
export const DLQOverrideFlowControlKeyParamsSchema = resolver(v.string())
export const DLQOverrideFlowControlValueParamsSchema = resolver(v.string())
export const DLQOverrideLabelParamsSchema = resolver(v.string())
export const DLQOverrideFailureCallbackParamsSchema = resolver(v.string())
export const DLQFromDateFilterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.metadata({ type: 'integer', format: 'int64' }),
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
)
export const DLQToDateFilterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.metadata({ type: 'integer', format: 'int64' }),
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
)
export const DLQWorkflowUrlFilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const DLQWorkflowRunIdFilterParamsSchema = resolver(v.string())
export const DLQWorkflowCreatedAtFilterParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.metadata({ type: 'integer', format: 'int64' }),
    v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
)
export const DLQLabelFilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const DLQFailureFunctionStateFilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const DLQCallerIpFilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const DLQFlowControlKeyFilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.metadata({ type: 'array', items: { type: 'string' } }),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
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
