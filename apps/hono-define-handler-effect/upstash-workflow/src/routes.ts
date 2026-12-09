import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.Struct({
  error: Schema.String.annotate({ description: 'Error message' }),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const DLQBulkActionCreatedSchema = Schema.Struct({
  actionId: Schema.String.annotate({
    description: "ID used to check the background action's progress.",
  }),
  total: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'Number of failed workflow runs matching the filters when the action was created.',
    }),
}).annotate({ jsonSchemaExamples: [{ actionId: 'action_...', total: 42 }] })

export type DLQBulkActionCreated = Schema.Schema.Type<typeof DLQBulkActionCreatedSchema>

export const DLQMultipleIdsRequestSchema = Schema.Struct({
  dlqIds: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'DLQ IDs to process.' }),
}).annotate({ jsonSchemaExamples: [{ dlqIds: ['dlq_id_1', 'dlq_id_2'] }] })

export type DLQMultipleIdsRequest = Schema.Schema.Type<typeof DLQMultipleIdsRequestSchema>

export const DLQMultipleWorkflowResponseSchema = Schema.Struct({
  workflowRuns: Schema.Array(
    Schema.Struct({
      workflowRunId: Schema.String.annotate({ description: 'ID of the new workflow run.' }),
      workflowCreatedAt: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Creation time of the new run in Unix milliseconds.' }),
      deduplicated: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the workflow run was deduplicated.' }),
      ),
    }),
  ).annotate({
    description: 'Results for the Workflow DLQ entries in the supplied ID list, in request order.',
  }),
})

export type DLQMultipleWorkflowResponse = Schema.Schema.Type<
  typeof DLQMultipleWorkflowResponseSchema
>

export const FlowControlKeySchema = Schema.Struct({
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key name' }),
  ),
  waitlistSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of messages waiting due to flow control configuration.',
    }),
  ),
})

export type FlowControlKey = Schema.Schema.Type<typeof FlowControlKeySchema>

export const SigningKeysSchema = Schema.Struct({
  current: Schema.optionalKey(Schema.String.annotate({ description: 'The current signing key.' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'The next signing key.' })),
})

export type SigningKeys = Schema.Schema.Type<typeof SigningKeysSchema>

export const WorkflowDLQMessageSchema = Schema.Struct({
  dlqId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The DLQ ID of the failed workflow message.' }),
  ),
  workflowUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the workflow.' }),
  ),
  workflowRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the workflow run.' }),
  ),
  workflowCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the failed workflow step.' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP method used for the workflow step.' }),
  ),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP headers sent to the workflow step.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  bodyBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of retries that should be attempted in case of delivery failure.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The unix timestamp in milliseconds when the message was created.',
      }),
  ),
  failureCallback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url where we send a callback to after the workflow fails.',
    }),
  ),
  callerIP: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the publisher of this workflow.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label assigned to the workflow run. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of labels assigned to the workflow run.',
    }),
  ),
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'The flow control key used for rate limiting.' }),
  ),
  failureFunctionState: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the failure function if applicable.' }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code received from the destination API.',
    }),
  ),
  responseHeader: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP response headers received from the destination API.',
    }),
  ),
  responseBody: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The body of the response if it is composed of utf8 chars only, empty otherwise.',
    }),
  ),
  responseBodyBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
    }),
  ),
})

export type WorkflowDLQMessage = Schema.Schema.Type<typeof WorkflowDLQMessageSchema>

export const WaiterSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL that is waiting for the event notification.' }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP headers to send with the notification.',
    }),
  ),
  deadline: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The Unix timestamp in seconds when the wait operation times out.',
      }),
  ),
  timeoutBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body to send if the wait times out.' }),
  ),
  timeoutUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL to call if the wait times out.' }),
  ),
  timeoutHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The HTTP headers to send with the timeout callback.',
    }),
  ),
})

export type Waiter = Schema.Schema.Type<typeof WaiterSchema>

export const NotifyResponseSchema = Schema.Struct({
  waiter: Schema.optionalKey(
    WaiterSchema.annotate({ description: 'The waiter that was notified.' }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the notification message that was published.',
    }),
  ),
  deduplicated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this notification was deduplicated.' }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if the notification failed.' }),
  ),
  workflowRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workflow run ID if the notification was sent within a workflow.',
    }),
  ),
  workflowCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
  ),
})

export type NotifyResponse = Schema.Schema.Type<typeof NotifyResponseSchema>

export const StepInfoSchema = Schema.Struct({
  stepId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier for this step.' }),
  ),
  stepName: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the step.' })),
  stepType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of step (e.g., call, wait, sleep, invoke).' }),
  ),
  callType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The call type (e.g., step, parallelPlan, parallelResult).',
    }),
  ),
  messageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message ID for this step.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'When the step was created (Unix timestamp in milliseconds).' }),
  ),
  out: Schema.optionalKey(
    Schema.String.annotate({ description: 'The output/result of the step.' }),
  ),
  callUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL called in this step.' }),
  ),
  callMethod: Schema.optionalKey(Schema.String.annotate({ description: 'The HTTP method used.' })),
  callBody: Schema.optionalKey(Schema.String.annotate({ description: 'The request body sent.' })),
  callHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The request headers sent.',
    }),
  ),
  callResponseStatus: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The HTTP status code received.' }),
  ),
  callResponseBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response body received.' }),
  ),
  callResponseHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The response headers received.',
    }),
  ),
  waitEventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The event ID being waited for (wait steps only).' }),
  ),
  waitTimeout: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the wait timed out.' }),
  ),
  invokedWorkflowRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The run ID of the invoked workflow (invoke steps only).',
    }),
  ),
  invokedWorkflowUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the invoked workflow.' }),
  ),
  retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of retries configured.',
    }),
  ),
  nextDeliveryTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Next scheduled retry time (Unix timestamp in milliseconds).' }),
  ),
})

export type StepInfo = Schema.Schema.Type<typeof StepInfoSchema>

export const WorkflowEventSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The timestamp of the event (Unix timestamp in milliseconds).' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
    }),
  ),
  workflowRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the workflow run.' }),
  ),
  workflowUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the workflow.' }),
  ),
  workflowCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      }),
  ),
  stepInfo: Schema.optionalKey(StepInfoSchema),
  nextDeliveryTime: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
      }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message if the state is error.' }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'HTTP status code of the response for error states.',
    }),
  ),
  responseBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'Response body for error states.' }),
  ),
  responseHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Response headers for error states.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers of the message.',
    }),
  ),
  invokerWorkflowRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
    }),
  ),
  invokerWorkflowUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the workflow that started this workflow (only in RUN_STARTED).',
    }),
  ),
  invokerWorkflowCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The creation timestamp of the invoker workflow (only in RUN_STARTED).',
      }),
  ),
  workflowRunResponse: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The response returned by the workflow run (only in RUN_SUCCESS).',
    }),
  ),
  dlqId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The DLQ ID if the workflow run failed (only in RUN_FAILED).',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label of the workflow run. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of labels assigned to the workflow run.',
    }),
  ),
  callerIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the client who submitted the workflow.' }),
  ),
})

export type WorkflowEvent = Schema.Schema.Type<typeof WorkflowEventSchema>

export const GroupedStepsSchema = Schema.Struct({
  steps: Schema.optionalKey(
    Schema.Array(StepInfoSchema).annotate({ description: 'Array of steps in this group.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['parallel', 'sequential', 'next']).annotate({
      description: 'The type of grouping (parallel, sequential, or next).',
    }),
  ),
})

export type GroupedSteps = Schema.Schema.Type<typeof GroupedStepsSchema>

export const InvokerContextSchema = Schema.Struct({
  workflowRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The workflow run ID of the invoker.' }),
  ),
  workflowUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The workflow URL of the invoker.' }),
  ),
  workflowRunCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The creation timestamp of the invoker workflow run.' }),
  ),
})

export type InvokerContext = Schema.Schema.Type<typeof InvokerContextSchema>

export const FailureFunctionSchema = Schema.Struct({
  messageId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message ID of the failure callback.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the failure callback.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the failure callback.' }),
  ),
  dlqId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The DLQ ID of the failure callback if it failed.' }),
  ),
  failHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The headers from the failed workflow step.',
    }),
  ),
  failStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status code from the failed workflow step.',
    }),
  ),
  failResponse: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response body from the failed workflow step.' }),
  ),
  responseBody: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response body from the failure callback attempt.' }),
  ),
  responseHeaders: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The response headers from the failure callback attempt.',
    }),
  ),
  responseStatus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The response status from the failure callback attempt.',
    }),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of retries configured for the failure callback.',
    }),
  ),
})

export type FailureFunction = Schema.Schema.Type<typeof FailureFunctionSchema>

export const WorkflowRunSchema = Schema.Struct({
  workflowRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for this workflow run.' }),
  ),
  workflowUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the workflow.' }),
  ),
  workflowState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
    }),
  ),
  workflowRunCreatedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'When the workflow run was created (Unix timestamp in milliseconds).',
      }),
  ),
  workflowRunCompletedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'When the workflow run completed (Unix timestamp in milliseconds).',
      }),
  ),
  workflowRunCallerIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'IP address of the client who triggered the workflow.' }),
  ),
  steps: Schema.optionalKey(
    Schema.Array(GroupedStepsSchema).annotate({
      description: 'The workflow steps grouped by execution pattern.',
    }),
  ),
  workflowRunResponse: Schema.optionalKey(
    Schema.String.annotate({ description: 'The response returned by the workflow run.' }),
  ),
  invoker: Schema.optionalKey(
    InvokerContextSchema.annotate({
      description: 'Information about the workflow that invoked this one.',
    }),
  ),
  failureFunction: Schema.optionalKey(
    FailureFunctionSchema.annotate({
      description: 'Information about the failure callback if configured.',
    }),
  ),
  dlqId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The DLQ ID if the workflow run failed.' }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label assigned to the workflow run. Deprecated in favor of `labels`.',
      jsonSchemaDeprecated: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of labels assigned to the workflow run.',
    }),
  ),
  flowControlKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Flow Control Key assigned to the workflow run.' }),
  ),
})

export type WorkflowRun = Schema.Schema.Type<typeof WorkflowRunSchema>

export const BulkActionSchema = Schema.Struct({
  actionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the bulk action.' }),
  ),
  kind: Schema.optionalKey(
    Schema.Literals(['cancel', 'dlq_delete', 'dlq_resume', 'dlq_restart']).annotate({
      description: 'The kind of the bulk action.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'FINISHED']).annotate({
      description:
        'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of workflow runs that matched the filter when the bulk action was created.',
      }),
  ),
  processed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The number of workflow runs processed by the bulk action so far.',
      }),
  ),
  createdAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
      }),
  ),
  completedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      }),
  ),
  filter: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description:
        "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
      jsonSchemaExamples: [
        { workflowUrl: ['https://example.com/api/workflow'], label: ['label_1', 'label_2'] },
      ],
    }),
  ),
})

export type BulkAction = Schema.Schema.Type<typeof BulkActionSchema>

export const DLQMultipleIdsQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
)
export const DLQOverrideRetriesParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const DLQOverrideDelayParamsSchema = Schema.String
export const DLQOverrideRetryDelayParamsSchema = Schema.String
export const DLQOverrideFlowControlKeyParamsSchema = Schema.String
export const DLQOverrideFlowControlValueParamsSchema = Schema.String
export const DLQOverrideLabelParamsSchema = Schema.String
export const DLQOverrideFailureCallbackParamsSchema = Schema.String
export const DLQFromDateFilterParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const DLQToDateFilterParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const DLQWorkflowUrlFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DLQWorkflowRunIdFilterParamsSchema = Schema.String
export const DLQWorkflowCreatedAtFilterParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
)
export const DLQLabelFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DLQFailureFunctionStateFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DLQCallerIpFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DLQFlowControlKeyFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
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

export const postV2TriggerWorkflowUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowUrl: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-workflow-runid': Schema.optionalKey(Schema.String),
      'upstash-forward-*': Schema.optionalKey(Schema.String),
      'upstash-retries': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(3))),
      'upstash-delay': Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['50s', '1d10h30m', '10h', '1d'] }),
      ),
      'upstash-not-before': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
      'upstash-failure-callback-forward-*': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRunId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the triggered workflow run.' }),
      ),
      workflowCreatedAt: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The timestamp when the workflow run was created.' }),
      ),
    }),
  ),
})

export const postV2BatchTriggerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        destination: Schema.String.annotate({ description: 'The URL of the workflow to trigger.' }),
        body: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
          }),
        ),
        headers: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
          }),
        ),
      }),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        workflowRunId: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the triggered workflow run.' }),
        ),
        workflowCreatedAt: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The unix timestamp in milliseconds when the workflow run was created.',
            }),
        ),
        deduplicated: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
          }),
        ),
      }),
    ),
  ),
})

export const deleteV2WorkflowsRunsWorkflowRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workflowRunId: Schema.String })),
})

export const deleteV2WorkflowsRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRunIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowUrlExactMatch: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fromDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      host: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      path: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      async: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      count: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cancelled: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
        }),
      ),
      actionId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
        }),
      ),
    }),
  ),
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })),
})

export const getV2WorkflowsBulkActionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      state: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'FINISHED'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bulkActions: Schema.optionalKey(Schema.Array(BulkActionSchema)),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
        }),
      ),
    }),
  ),
})

export const getV2WorkflowsBulkActionsActionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })),
  response: Schema.toStandardSchemaV1(BulkActionSchema),
})

export const getV2WorkflowsLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      workflowUrl: Schema.optionalKey(Schema.String),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowRuns: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.String),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
      trimBody: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(Schema.String),
      callerIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination cursor for the next page. Empty if no more results.',
        }),
      ),
      runs: Schema.optionalKey(
        Schema.Array(WorkflowRunSchema).annotate({
          description: 'Array of complete workflow runs with all steps and metadata.',
        }),
      ),
    }),
  ),
})

export const getV2WorkflowsDlqHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination cursor for the next page. Empty if no more results.',
        }),
      ),
      messages: Schema.optionalKey(
        Schema.Array(WorkflowDLQMessageSchema).annotate({
          description: 'Array of failed workflow messages.',
        }),
      ),
    }),
  ),
})

export const deleteV2WorkflowsDlqHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'The number of workflow runs that were deleted.' }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Pagination cursor for the next batch, when more results remain.',
        }),
      ),
    }),
  ),
})

export const deleteV2WorkflowsDlqBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema),
})

export const postV2WorkflowsDlqResumeBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema),
})

export const postV2WorkflowsDlqRestartBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema),
})

export const deleteV2WorkflowsDlqMultiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dlqIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DLQMultipleIdsRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleted: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Number of DLQ entries deleted.' }),
    }),
  ),
})

export const getV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkflowDLQMessageSchema),
})

export const deleteV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
})

export const postV2WorkflowsDlqResumeMultiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dlqIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DLQMultipleIdsRequestSchema),
  response: Schema.toStandardSchemaV1(DLQMultipleWorkflowResponseSchema),
})

export const postV2WorkflowsDlqResumeDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRunId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
        }),
      ),
      workflowCreatedAt: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
          }),
      ),
    }),
  ),
})

export const postV2WorkflowsDlqResumeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRuns: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflowRunId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
              }),
            ),
            workflowCreatedAt: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                }),
            ),
          }),
        ).annotate({ description: 'Array of resumed workflow runs.' }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
        }),
      ),
    }),
  ),
})

export const postV2WorkflowsDlqRestartMultiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dlqIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(DLQMultipleIdsRequestSchema),
  response: Schema.toStandardSchemaV1(DLQMultipleWorkflowResponseSchema),
})

export const postV2WorkflowsDlqRestartDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRunId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
        }),
      ),
      workflowCreatedAt: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
          }),
      ),
    }),
  ),
})

export const postV2WorkflowsDlqRestartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      count: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      fromDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      toDate: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      workflowUrl: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      workflowRunId: Schema.optionalKey(Schema.String),
      workflowCreatedAt: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      label: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      failureFunctionState: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      callerIp: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      flowControlKey: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'upstash-retries': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'upstash-delay': Schema.optionalKey(Schema.String),
      'upstash-retry-delay': Schema.optionalKey(Schema.String),
      'upstash-flow-control-key': Schema.optionalKey(Schema.String),
      'upstash-flow-control-value': Schema.optionalKey(Schema.String),
      'upstash-label': Schema.optionalKey(Schema.String),
      'upstash-failure-callback': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRuns: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            workflowRunId: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
              }),
            ),
            workflowCreatedAt: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                }),
            ),
          }),
        ).annotate({ description: 'Array of restarted workflow runs.' }),
      ),
      cursor: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
        }),
      ),
    }),
  ),
})

export const postV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflowRunId: Schema.optionalKey(
        Schema.String.annotate({ description: 'The ID of the workflow run.' }),
      ),
      workflowCreatedAt: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
          }),
      ),
    }),
  ),
})

export const deleteV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })),
})

export const getV2FlowControlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FlowControlKeySchema)),
})

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  response: Schema.toStandardSchemaV1(FlowControlKeySchema),
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelism: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      rate: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      period: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelism: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      rate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      parallelismMax: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The configured maximum global parallelism',
        }),
      ),
      parallelismCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The current number of messages running globally in parallel',
        }),
      ),
    }),
  ),
})

export const getV2KeysHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SigningKeysSchema),
})

export const getV2KeysRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })),
  response: Schema.toStandardSchemaV1(FlowControlKeySchema),
})

export const postV2KeysRotateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SigningKeysSchema),
})

export const postV2NotifyEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(
    Schema.Array(NotifyResponseSchema).annotate({
      description: 'Array of notification results, one for each notified waiter.',
    }),
  ),
})

export const postV2NotifyWorkflowRunIdEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workflowRunId: Schema.String, eventId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({})),
  response: Schema.toStandardSchemaV1(NotifyResponseSchema),
})

export const getV2WaitersEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(WaiterSchema).annotate({
      description: 'Array of waiters currently listening for this event.',
    }),
  ),
})
