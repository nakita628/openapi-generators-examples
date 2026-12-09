import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({ error: type('string').describe('Error message') })

export type Error = typeof ErrorSchema.infer

export const DLQBulkActionCreatedSchema = type({
  actionId: type('string').describe("ID used to check the background action's progress."),
  total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of failed workflow runs matching the filters when the action was created.'),
})

export type DLQBulkActionCreated = typeof DLQBulkActionCreatedSchema.infer

export const DLQMultipleIdsRequestSchema = type({
  dlqIds: type('string[]').and(type('unknown[] >= 1')).describe('DLQ IDs to process.'),
})

export type DLQMultipleIdsRequest = typeof DLQMultipleIdsRequestSchema.infer

export const DLQMultipleWorkflowResponseSchema = type({
  workflowRuns: type(
    type({
      workflowRunId: type('string').describe('ID of the new workflow run.'),
      workflowCreatedAt: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Creation time of the new run in Unix milliseconds.'),
      'deduplicated?': type('boolean').describe('Whether the workflow run was deduplicated.'),
    }),
  )
    .array()
    .describe('Results for the Workflow DLQ entries in the supplied ID list, in request order.'),
})

export type DLQMultipleWorkflowResponse = typeof DLQMultipleWorkflowResponseSchema.infer

export const FlowControlKeySchema = type({
  'flowControlKey?': type('string').describe('The flow control key name'),
  'waitlistSize?': type('number.integer').describe(
    'The number of messages waiting due to flow control configuration.',
  ),
})

export type FlowControlKey = typeof FlowControlKeySchema.infer

export const SigningKeysSchema = type({
  'current?': type('string').describe('The current signing key.'),
  'next?': type('string').describe('The next signing key.'),
})

export type SigningKeys = typeof SigningKeysSchema.infer

export const WorkflowDLQMessageSchema = type({
  'dlqId?': type('string').describe('The DLQ ID of the failed workflow message.'),
  'workflowUrl?': type('string').describe('The URL of the workflow.'),
  'workflowRunId?': type('string').describe('The ID of the workflow run.'),
  'workflowCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp when the workflow run was created (Unix timestamp in milliseconds).'),
  'url?': type('string').describe('The URL of the failed workflow step.'),
  'method?': type('string').describe('The HTTP method used for the workflow step.'),
  'header?': type({ '[string]': 'string[]' }).describe(
    'The HTTP headers sent to the workflow step.',
  ),
  'body?': type('string').describe(
    'The body of the message if it is composed of utf8 chars only, empty otherwise.',
  ),
  'bodyBase64?': type('string').describe(
    'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
  ),
  'maxRetries?': type('number.integer').describe(
    'The number of retries that should be attempted in case of delivery failure.',
  ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unix timestamp in milliseconds when the message was created.'),
  'failureCallback?': type('string').describe(
    'The url where we send a callback to after the workflow fails.',
  ),
  'callerIP?': type('string').describe('IP address of the publisher of this workflow.'),
  'label?': type('string').describe(
    'The label assigned to the workflow run. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('The list of labels assigned to the workflow run.'),
  'flowControlKey?': type('string').describe('The flow control key used for rate limiting.'),
  'failureFunctionState?': type('string').describe(
    'The state of the failure function if applicable.',
  ),
  'responseStatus?': type('number.integer').describe(
    'The HTTP status code received from the destination API.',
  ),
  'responseHeader?': type({ '[string]': 'string[]' }).describe(
    'The HTTP response headers received from the destination API.',
  ),
  'responseBody?': type('string').describe(
    'The body of the response if it is composed of utf8 chars only, empty otherwise.',
  ),
  'responseBodyBase64?': type('string').describe(
    'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
  ),
})

export type WorkflowDLQMessage = typeof WorkflowDLQMessageSchema.infer

export const WaiterSchema = type({
  'url?': type('string').describe('The URL that is waiting for the event notification.'),
  'headers?': type({ '[string]': 'string[]' }).describe(
    'The HTTP headers to send with the notification.',
  ),
  'deadline?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Unix timestamp in seconds when the wait operation times out.'),
  'timeoutBody?': type('string').describe('The body to send if the wait times out.'),
  'timeoutUrl?': type('string').describe('The URL to call if the wait times out.'),
  'timeoutHeaders?': type({ '[string]': 'string[]' }).describe(
    'The HTTP headers to send with the timeout callback.',
  ),
})

export type Waiter = typeof WaiterSchema.infer

export const NotifyResponseSchema = type({
  'waiter?': WaiterSchema.describe('The waiter that was notified.'),
  'messageId?': type('string').describe('The ID of the notification message that was published.'),
  'deduplicated?': type('boolean').describe('Whether this notification was deduplicated.'),
  'error?': type('string').describe('Error message if the notification failed.'),
  'workflowRunId?': type('string').describe(
    'The workflow run ID if the notification was sent within a workflow.',
  ),
  'workflowCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp when the workflow run was created (Unix timestamp in milliseconds).'),
})

export type NotifyResponse = typeof NotifyResponseSchema.infer

export const StepInfoSchema = type({
  'stepId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for this step.'),
  'stepName?': type('string').describe('The name of the step.'),
  'stepType?': type('string').describe('The type of step (e.g., call, wait, sleep, invoke).'),
  'callType?': type('string').describe('The call type (e.g., step, parallelPlan, parallelResult).'),
  'messageId?': type('string').describe('The message ID for this step.'),
  'state?': type('string').describe(
    'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
  ),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the step was created (Unix timestamp in milliseconds).'),
  'out?': type('string').describe('The output/result of the step.'),
  'callUrl?': type('string').describe('The URL called in this step.'),
  'callMethod?': type('string').describe('The HTTP method used.'),
  'callBody?': type('string').describe('The request body sent.'),
  'callHeaders?': type({ '[string]': 'string[]' }).describe('The request headers sent.'),
  'callResponseStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The HTTP status code received.'),
  'callResponseBody?': type('string').describe('The response body received.'),
  'callResponseHeaders?': type({ '[string]': 'string[]' }).describe(
    'The response headers received.',
  ),
  'waitEventId?': type('string').describe('The event ID being waited for (wait steps only).'),
  'waitTimeout?': type('boolean').describe('Whether the wait timed out.'),
  'invokedWorkflowRunId?': type('string').describe(
    'The run ID of the invoked workflow (invoke steps only).',
  ),
  'invokedWorkflowUrl?': type('string').describe('The URL of the invoked workflow.'),
  'retries?': type('number.integer').describe('Maximum number of retries configured.'),
  'nextDeliveryTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Next scheduled retry time (Unix timestamp in milliseconds).'),
})

export type StepInfo = typeof StepInfoSchema.infer

export const WorkflowEventSchema = type({
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp of the event (Unix timestamp in milliseconds).'),
  'state?': type('string').describe(
    'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
  ),
  'workflowRunId?': type('string').describe('The ID of the workflow run.'),
  'workflowUrl?': type('string').describe('The URL of the workflow.'),
  'workflowCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp when the workflow run was created (Unix timestamp in milliseconds).'),
  'stepInfo?': StepInfoSchema,
  'nextDeliveryTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
    ),
  'error?': type('string').describe('Error message if the state is error.'),
  'responseStatus?': type('number.integer').describe(
    'HTTP status code of the response for error states.',
  ),
  'responseBody?': type('string').describe('Response body for error states.'),
  'responseHeaders?': type({ '[string]': 'string[]' }).describe(
    'Response headers for error states.',
  ),
  'headers?': type({ '[string]': 'string[]' }).describe('The headers of the message.'),
  'invokerWorkflowRunId?': type('string').describe(
    'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
  ),
  'invokerWorkflowUrl?': type('string').describe(
    'The URL of the workflow that started this workflow (only in RUN_STARTED).',
  ),
  'invokerWorkflowCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the invoker workflow (only in RUN_STARTED).'),
  'workflowRunResponse?': type('string').describe(
    'The response returned by the workflow run (only in RUN_SUCCESS).',
  ),
  'dlqId?': type('string').describe('The DLQ ID if the workflow run failed (only in RUN_FAILED).'),
  'label?': type('string').describe('Label of the workflow run. Deprecated in favor of `labels`.'),
  'labels?': type('string[]').describe('List of labels assigned to the workflow run.'),
  'callerIp?': type('string').describe('IP address of the client who submitted the workflow.'),
})

export type WorkflowEvent = typeof WorkflowEventSchema.infer

export const GroupedStepsSchema = type({
  'steps?': type(StepInfoSchema).array().describe('Array of steps in this group.'),
  'type?': type("'parallel' | 'sequential' | 'next'").describe(
    'The type of grouping (parallel, sequential, or next).',
  ),
})

export type GroupedSteps = typeof GroupedStepsSchema.infer

export const InvokerContextSchema = type({
  'workflowRunId?': type('string').describe('The workflow run ID of the invoker.'),
  'workflowUrl?': type('string').describe('The workflow URL of the invoker.'),
  'workflowRunCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation timestamp of the invoker workflow run.'),
})

export type InvokerContext = typeof InvokerContextSchema.infer

export const FailureFunctionSchema = type({
  'messageId?': type('string').describe('The message ID of the failure callback.'),
  'url?': type('string').describe('The URL of the failure callback.'),
  'state?': type('string').describe('The state of the failure callback.'),
  'dlqId?': type('string').describe('The DLQ ID of the failure callback if it failed.'),
  'failHeaders?': type({ '[string]': 'string[]' }).describe(
    'The headers from the failed workflow step.',
  ),
  'failStatus?': type('number.integer').describe('The status code from the failed workflow step.'),
  'failResponse?': type('string').describe('The response body from the failed workflow step.'),
  'responseBody?': type('string').describe('The response body from the failure callback attempt.'),
  'responseHeaders?': type({ '[string]': 'string[]' }).describe(
    'The response headers from the failure callback attempt.',
  ),
  'responseStatus?': type('number.integer').describe(
    'The response status from the failure callback attempt.',
  ),
  'maxRetries?': type('number.integer').describe(
    'Maximum number of retries configured for the failure callback.',
  ),
})

export type FailureFunction = typeof FailureFunctionSchema.infer

export const WorkflowRunSchema = type({
  'workflowRunId?': type('string').describe('The unique identifier for this workflow run.'),
  'workflowUrl?': type('string').describe('The URL of the workflow.'),
  'workflowState?': type('string').describe(
    'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
  ),
  'workflowRunCreatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the workflow run was created (Unix timestamp in milliseconds).'),
  'workflowRunCompletedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('When the workflow run completed (Unix timestamp in milliseconds).'),
  'workflowRunCallerIp?': type('string').describe(
    'IP address of the client who triggered the workflow.',
  ),
  'steps?': type(GroupedStepsSchema)
    .array()
    .describe('The workflow steps grouped by execution pattern.'),
  'workflowRunResponse?': type('string').describe('The response returned by the workflow run.'),
  'invoker?': InvokerContextSchema.describe(
    'Information about the workflow that invoked this one.',
  ),
  'failureFunction?': FailureFunctionSchema.describe(
    'Information about the failure callback if configured.',
  ),
  'dlqId?': type('string').describe('The DLQ ID if the workflow run failed.'),
  'label?': type('string').describe(
    'Label assigned to the workflow run. Deprecated in favor of `labels`.',
  ),
  'labels?': type('string[]').describe('List of labels assigned to the workflow run.'),
  'flowControlKey?': type('string').describe('Flow Control Key assigned to the workflow run.'),
})

export type WorkflowRun = typeof WorkflowRunSchema.infer

export const BulkActionSchema = type({
  'actionId?': type('string').describe('The ID of the bulk action.'),
  'kind?': type("'cancel' | 'dlq_delete' | 'dlq_resume' | 'dlq_restart'").describe(
    'The kind of the bulk action.',
  ),
  'state?': type("'IN_PROGRESS' | 'FINISHED'").describe(
    'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
  ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of workflow runs that matched the filter when the bulk action was created.',
    ),
  'processed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of workflow runs processed by the bulk action so far.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The creation time of the bulk action, in milliseconds (Unix timestamp).'),
  'completedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
    ),
  'filter?': type({ '[string]': 'string[]' }).describe(
    "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
  ),
})

export type BulkAction = typeof BulkActionSchema.infer

export const DLQMultipleIdsQueryParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type('string[]').and(type('unknown[] >= 1')),
)
export const DLQOverrideRetriesParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const DLQOverrideDelayParamsSchema = type('string')
export const DLQOverrideRetryDelayParamsSchema = type('string')
export const DLQOverrideFlowControlKeyParamsSchema = type('string')
export const DLQOverrideFlowControlValueParamsSchema = type('string')
export const DLQOverrideLabelParamsSchema = type('string')
export const DLQOverrideFailureCallbackParamsSchema = type('string')
export const DLQFromDateFilterParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const DLQToDateFilterParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const DLQWorkflowUrlFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const DLQWorkflowRunIdFilterParamsSchema = type('string')
export const DLQWorkflowCreatedAtFilterParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const DLQLabelFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const DLQFailureFunctionStateFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const DLQCallerIpFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const DLQFlowControlKeyFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')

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

export const postV2TriggerWorkflowUrlHandler = defineHandler({
  param: { '~standard': type({ workflowUrl: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'upstash-workflow-runid?': 'string',
      'upstash-forward-*?': 'string',
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-not-before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-label?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-failure-callback?': 'string',
      'upstash-failure-callback-forward-*?': 'string',
      'upstash-retry-delay?': 'string',
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
      'workflowCreatedAt?': type('number').describe(
        'The timestamp when the workflow run was created.',
      ),
    })['~standard'],
  },
})

export const postV2BatchTriggerHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        destination: type('string').describe('The URL of the workflow to trigger.'),
        'body?': type('string').describe(
          'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
        ),
        'headers?': type({ '[string]': 'string' }).describe(
          'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
        ),
      }),
    ).array()['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'workflowRunId?': type('string').describe('The ID of the triggered workflow run.'),
        'workflowCreatedAt?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The unix timestamp in milliseconds when the workflow run was created.'),
        'deduplicated?': type('boolean').describe(
          'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
        ),
      }),
    ).array()['~standard'],
  },
})

export const deleteV2WorkflowsRunsWorkflowRunIdHandler = defineHandler({
  param: { '~standard': type({ workflowRunId: 'string' })['~standard'] },
})

export const deleteV2WorkflowsRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'workflowRunIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowUrlExactMatch?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fromDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'toDate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'host?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'path?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'async?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cancelled?': type('number.integer').describe(
        'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
      ),
      'actionId?': type('string').describe(
        'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      ),
    })['~standard'],
  },
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
})

export const getV2WorkflowsBulkActionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'state?': "'IN_PROGRESS' | 'FINISHED'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'bulkActions?': type(BulkActionSchema).array(),
      'cursor?': type('string').describe(
        'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      ),
    })['~standard'],
  },
})

export const getV2WorkflowsBulkActionsActionIdHandler = defineHandler({
  param: { '~standard': type({ actionId: 'string' })['~standard'] },
  response: { '~standard': BulkActionSchema['~standard'] },
})

export const getV2WorkflowsLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'workflowUrl?': 'string',
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowRuns?': 'string',
      'state?': 'string',
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'trimBody?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': 'string',
      'callerIp?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'Pagination cursor for the next page. Empty if no more results.',
      ),
      'runs?': type(WorkflowRunSchema)
        .array()
        .describe('Array of complete workflow runs with all steps and metadata.'),
    })['~standard'],
  },
})

export const getV2WorkflowsDlqHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'cursor?': type('string').describe(
        'Pagination cursor for the next page. Empty if no more results.',
      ),
      'messages?': type(WorkflowDLQMessageSchema)
        .array()
        .describe('Array of failed workflow messages.'),
    })['~standard'],
  },
})

export const deleteV2WorkflowsDlqHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'deleted?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of workflow runs that were deleted.'),
      'cursor?': type('string').describe(
        'Pagination cursor for the next batch, when more results remain.',
      ),
    })['~standard'],
  },
})

export const deleteV2WorkflowsDlqBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': DLQBulkActionCreatedSchema['~standard'] },
})

export const postV2WorkflowsDlqResumeBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: { '~standard': DLQBulkActionCreatedSchema['~standard'] },
})

export const postV2WorkflowsDlqRestartBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: { '~standard': DLQBulkActionCreatedSchema['~standard'] },
})

export const deleteV2WorkflowsDlqMultiHandler = defineHandler({
  query: {
    '~standard': type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    })['~standard'],
  },
  json: { '~standard': DLQMultipleIdsRequestSchema['~standard'] },
  response: {
    '~standard': type({
      deleted: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of DLQ entries deleted.'),
    })['~standard'],
  },
})

export const getV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  response: { '~standard': WorkflowDLQMessageSchema['~standard'] },
})

export const deleteV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
})

export const postV2WorkflowsDlqResumeMultiHandler = defineHandler({
  query: {
    '~standard': type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  json: { '~standard': DLQMultipleIdsRequestSchema['~standard'] },
  response: { '~standard': DLQMultipleWorkflowResponseSchema['~standard'] },
})

export const postV2WorkflowsDlqResumeDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'workflowRunId?': type('string').describe(
        'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
      ),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
        ),
    })['~standard'],
  },
})

export const postV2WorkflowsDlqResumeHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'workflowRuns?': type(
        type({
          'workflowRunId?': type('string').describe(
            'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
          ),
          'workflowCreatedAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
            ),
        }),
      )
        .array()
        .describe('Array of resumed workflow runs.'),
      'cursor?': type('string').describe(
        'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      ),
    })['~standard'],
  },
})

export const postV2WorkflowsDlqRestartMultiHandler = defineHandler({
  query: {
    '~standard': type({
      'dlqIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').and(type('unknown[] >= 1')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  json: { '~standard': DLQMultipleIdsRequestSchema['~standard'] },
  response: { '~standard': DLQMultipleWorkflowResponseSchema['~standard'] },
})

export const postV2WorkflowsDlqRestartDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'workflowRunId?': type('string').describe(
        'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
      ),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
        ),
    })['~standard'],
  },
})

export const postV2WorkflowsDlqRestartHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'toDate?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'workflowUrl?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflowRunId?': 'string',
      'workflowCreatedAt?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'label?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'failureFunctionState?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'callerIp?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'flowControlKey?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'upstash-retries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'upstash-delay?': 'string',
      'upstash-retry-delay?': 'string',
      'upstash-flow-control-key?': 'string',
      'upstash-flow-control-value?': 'string',
      'upstash-label?': 'string',
      'upstash-failure-callback?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'workflowRuns?': type(
        type({
          'workflowRunId?': type('string').describe(
            'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
          ),
          'workflowCreatedAt?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
            ),
        }),
      )
        .array()
        .describe('Array of restarted workflow runs.'),
      'cursor?': type('string').describe(
        'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      ),
    })['~standard'],
  },
})

export const postV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'workflowRunId?': type('string').describe('The ID of the workflow run.'),
      'workflowCreatedAt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
        ),
    })['~standard'],
  },
})

export const deleteV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: { '~standard': type({ dlqId: 'string' })['~standard'] },
})

export const getV2FlowControlHandler = defineHandler({
  response: { '~standard': type(FlowControlKeySchema).array()['~standard'] },
})

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  response: { '~standard': FlowControlKeySchema['~standard'] },
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'parallelism?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'period?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'parallelism?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: {
    '~standard': type({
      'parallelismMax?': type('number.integer').describe(
        'The configured maximum global parallelism',
      ),
      'parallelismCount?': type('number.integer').describe(
        'The current number of messages running globally in parallel',
      ),
    })['~standard'],
  },
})

export const getV2KeysHandler = defineHandler({
  response: { '~standard': SigningKeysSchema['~standard'] },
})

export const getV2KeysRotateHandler = defineHandler({
  param: { '~standard': type({ flowControlKey: 'string' })['~standard'] },
  response: { '~standard': FlowControlKeySchema['~standard'] },
})

export const postV2KeysRotateHandler = defineHandler({
  response: { '~standard': SigningKeysSchema['~standard'] },
})

export const postV2NotifyEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type(NotifyResponseSchema)
      .array()
      .describe('Array of notification results, one for each notified waiter.')['~standard'],
  },
})

export const postV2NotifyWorkflowRunIdEventIdHandler = defineHandler({
  param: { '~standard': type({ workflowRunId: 'string', eventId: 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': NotifyResponseSchema['~standard'] },
})

export const getV2WaitersEventIdHandler = defineHandler({
  param: { '~standard': type({ eventId: 'string' })['~standard'] },
  response: {
    '~standard': type(WaiterSchema)
      .array()
      .describe('Array of waiters currently listening for this event.')['~standard'],
  },
})
