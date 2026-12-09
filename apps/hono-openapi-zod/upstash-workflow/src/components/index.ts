import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorSchema = z
  .object({ error: z.string().meta({ description: 'Error message' }) })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const DLQBulkActionCreatedSchema = z
  .object({
    actionId: z
      .string()
      .meta({ description: "ID used to check the background action's progress." }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of failed workflow runs matching the filters when the action was created.',
      }),
  })
  .meta({ examples: [{ actionId: 'action_...', total: 42 }] })
  .meta({ ref: 'DLQBulkActionCreated' })

export type DLQBulkActionCreated = z.infer<typeof DLQBulkActionCreatedSchema>

export const DLQMultipleIdsRequestSchema = z
  .object({ dlqIds: z.array(z.string()).min(1).meta({ description: 'DLQ IDs to process.' }) })
  .meta({ examples: [{ dlqIds: ['dlq_id_1', 'dlq_id_2'] }] })
  .meta({ ref: 'DLQMultipleIdsRequest' })

export type DLQMultipleIdsRequest = z.infer<typeof DLQMultipleIdsRequestSchema>

export const DLQMultipleWorkflowResponseSchema = z
  .object({
    workflowRuns: z
      .array(
        z.object({
          workflowRunId: z.string().meta({ description: 'ID of the new workflow run.' }),
          workflowCreatedAt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Creation time of the new run in Unix milliseconds.' }),
          deduplicated: z
            .boolean()
            .meta({ description: 'Whether the workflow run was deduplicated.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Results for the Workflow DLQ entries in the supplied ID list, in request order.',
      }),
  })
  .meta({ ref: 'DLQMultipleWorkflowResponse' })

export type DLQMultipleWorkflowResponse = z.infer<typeof DLQMultipleWorkflowResponseSchema>

export const FlowControlKeySchema = z
  .object({
    flowControlKey: z.string().meta({ description: 'The flow control key name' }).exactOptional(),
    waitlistSize: z
      .int()
      .meta({ description: 'The number of messages waiting due to flow control configuration.' })
      .exactOptional(),
  })
  .meta({ ref: 'FlowControlKey' })

export type FlowControlKey = z.infer<typeof FlowControlKeySchema>

export const SigningKeysSchema = z
  .object({
    current: z.string().meta({ description: 'The current signing key.' }).exactOptional(),
    next: z.string().meta({ description: 'The next signing key.' }).exactOptional(),
  })
  .meta({ ref: 'SigningKeys' })

export type SigningKeys = z.infer<typeof SigningKeysSchema>

export const WorkflowDLQMessageSchema = z
  .object({
    dlqId: z
      .string()
      .meta({ description: 'The DLQ ID of the failed workflow message.' })
      .exactOptional(),
    workflowUrl: z.string().meta({ description: 'The URL of the workflow.' }).exactOptional(),
    workflowRunId: z.string().meta({ description: 'The ID of the workflow run.' }).exactOptional(),
    workflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the failed workflow step.' }).exactOptional(),
    method: z
      .string()
      .meta({ description: 'The HTTP method used for the workflow step.' })
      .exactOptional(),
    header: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The HTTP headers sent to the workflow step.' })
      .exactOptional(),
    body: z
      .string()
      .meta({
        description:
          'The body of the message if it is composed of utf8 chars only, empty otherwise.',
      })
      .exactOptional(),
    bodyBase64: z
      .string()
      .meta({
        description:
          'The base64 encoded body if the body contains a non-utf8 char only, empty otherwise.',
      })
      .exactOptional(),
    maxRetries: z
      .int()
      .meta({
        description: 'The number of retries that should be attempted in case of delivery failure.',
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unix timestamp in milliseconds when the message was created.' })
      .exactOptional(),
    failureCallback: z
      .string()
      .meta({ description: 'The url where we send a callback to after the workflow fails.' })
      .exactOptional(),
    callerIP: z
      .string()
      .meta({ description: 'IP address of the publisher of this workflow.' })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'The label assigned to the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ description: 'The list of labels assigned to the workflow run.' })
      .exactOptional(),
    flowControlKey: z
      .string()
      .meta({ description: 'The flow control key used for rate limiting.' })
      .exactOptional(),
    failureFunctionState: z
      .string()
      .meta({ description: 'The state of the failure function if applicable.' })
      .exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'The HTTP status code received from the destination API.' })
      .exactOptional(),
    responseHeader: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The HTTP response headers received from the destination API.' })
      .exactOptional(),
    responseBody: z
      .string()
      .meta({
        description:
          'The body of the response if it is composed of utf8 chars only, empty otherwise.',
      })
      .exactOptional(),
    responseBodyBase64: z
      .string()
      .meta({
        description:
          'The base64 encoded body of the response if the body contains a non-utf8 char only, empty otherwise.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowDLQMessage' })

export type WorkflowDLQMessage = z.infer<typeof WorkflowDLQMessageSchema>

export const WaiterSchema = z
  .object({
    url: z
      .string()
      .meta({ description: 'The URL that is waiting for the event notification.' })
      .exactOptional(),
    headers: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The HTTP headers to send with the notification.' })
      .exactOptional(),
    deadline: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The Unix timestamp in seconds when the wait operation times out.' })
      .exactOptional(),
    timeoutBody: z
      .string()
      .meta({ description: 'The body to send if the wait times out.' })
      .exactOptional(),
    timeoutUrl: z
      .string()
      .meta({ description: 'The URL to call if the wait times out.' })
      .exactOptional(),
    timeoutHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The HTTP headers to send with the timeout callback.' })
      .exactOptional(),
  })
  .meta({ ref: 'Waiter' })

export type Waiter = z.infer<typeof WaiterSchema>

export const NotifyResponseSchema = z
  .object({
    waiter: WaiterSchema.meta({ description: 'The waiter that was notified.' }).exactOptional(),
    messageId: z
      .string()
      .meta({ description: 'The ID of the notification message that was published.' })
      .exactOptional(),
    deduplicated: z
      .boolean()
      .meta({ description: 'Whether this notification was deduplicated.' })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message if the notification failed.' })
      .exactOptional(),
    workflowRunId: z
      .string()
      .meta({ description: 'The workflow run ID if the notification was sent within a workflow.' })
      .exactOptional(),
    workflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
  })
  .meta({ ref: 'NotifyResponse' })

export type NotifyResponse = z.infer<typeof NotifyResponseSchema>

export const StepInfoSchema = z
  .object({
    stepId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The unique identifier for this step.' })
      .exactOptional(),
    stepName: z.string().meta({ description: 'The name of the step.' }).exactOptional(),
    stepType: z
      .string()
      .meta({ description: 'The type of step (e.g., call, wait, sleep, invoke).' })
      .exactOptional(),
    callType: z
      .string()
      .meta({ description: 'The call type (e.g., step, parallelPlan, parallelResult).' })
      .exactOptional(),
    messageId: z.string().meta({ description: 'The message ID for this step.' }).exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The state of the step (STEP_SUCCESS, STEP_RETRY, STEP_FAILED, STEP_PROGRESS, STEP_CANCELED).',
      })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When the step was created (Unix timestamp in milliseconds).' })
      .exactOptional(),
    out: z.string().meta({ description: 'The output/result of the step.' }).exactOptional(),
    callUrl: z.string().meta({ description: 'The URL called in this step.' }).exactOptional(),
    callMethod: z.string().meta({ description: 'The HTTP method used.' }).exactOptional(),
    callBody: z.string().meta({ description: 'The request body sent.' }).exactOptional(),
    callHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The request headers sent.' })
      .exactOptional(),
    callResponseStatus: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The HTTP status code received.' })
      .exactOptional(),
    callResponseBody: z
      .string()
      .meta({ description: 'The response body received.' })
      .exactOptional(),
    callResponseHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The response headers received.' })
      .exactOptional(),
    waitEventId: z
      .string()
      .meta({ description: 'The event ID being waited for (wait steps only).' })
      .exactOptional(),
    waitTimeout: z.boolean().meta({ description: 'Whether the wait timed out.' }).exactOptional(),
    invokedWorkflowRunId: z
      .string()
      .meta({ description: 'The run ID of the invoked workflow (invoke steps only).' })
      .exactOptional(),
    invokedWorkflowUrl: z
      .string()
      .meta({ description: 'The URL of the invoked workflow.' })
      .exactOptional(),
    retries: z.int().meta({ description: 'Maximum number of retries configured.' }).exactOptional(),
    nextDeliveryTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Next scheduled retry time (Unix timestamp in milliseconds).' })
      .exactOptional(),
  })
  .meta({ ref: 'StepInfo' })

export type StepInfo = z.infer<typeof StepInfoSchema>

export const WorkflowEventSchema = z
  .object({
    time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The timestamp of the event (Unix timestamp in milliseconds).' })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'The state of the workflow or step (e.g., RUN_STARTED, STEP_SUCCESS, RUN_FAILED).',
      })
      .exactOptional(),
    workflowRunId: z.string().meta({ description: 'The ID of the workflow run.' }).exactOptional(),
    workflowUrl: z.string().meta({ description: 'The URL of the workflow.' }).exactOptional(),
    workflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
    stepInfo: StepInfoSchema.exactOptional(),
    nextDeliveryTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The next scheduled delivery time for a retrying step (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
    error: z.string().meta({ description: 'Error message if the state is error.' }).exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'HTTP status code of the response for error states.' })
      .exactOptional(),
    responseBody: z
      .string()
      .meta({ description: 'Response body for error states.' })
      .exactOptional(),
    responseHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Response headers for error states.' })
      .exactOptional(),
    headers: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The headers of the message.' })
      .exactOptional(),
    invokerWorkflowRunId: z
      .string()
      .meta({
        description: 'The run ID of the workflow that started this workflow (only in RUN_STARTED).',
      })
      .exactOptional(),
    invokerWorkflowUrl: z
      .string()
      .meta({
        description: 'The URL of the workflow that started this workflow (only in RUN_STARTED).',
      })
      .exactOptional(),
    invokerWorkflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The creation timestamp of the invoker workflow (only in RUN_STARTED).',
      })
      .exactOptional(),
    workflowRunResponse: z
      .string()
      .meta({ description: 'The response returned by the workflow run (only in RUN_SUCCESS).' })
      .exactOptional(),
    dlqId: z
      .string()
      .meta({ description: 'The DLQ ID if the workflow run failed (only in RUN_FAILED).' })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'Label of the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ description: 'List of labels assigned to the workflow run.' })
      .exactOptional(),
    callerIp: z
      .string()
      .meta({ description: 'IP address of the client who submitted the workflow.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowEvent' })

export type WorkflowEvent = z.infer<typeof WorkflowEventSchema>

export const GroupedStepsSchema = z
  .object({
    steps: z
      .array(StepInfoSchema)
      .meta({ description: 'Array of steps in this group.' })
      .exactOptional(),
    type: z
      .enum(['parallel', 'sequential', 'next'])
      .meta({ description: 'The type of grouping (parallel, sequential, or next).' })
      .exactOptional(),
  })
  .meta({ ref: 'GroupedSteps' })

export type GroupedSteps = z.infer<typeof GroupedStepsSchema>

export const InvokerContextSchema = z
  .object({
    workflowRunId: z
      .string()
      .meta({ description: 'The workflow run ID of the invoker.' })
      .exactOptional(),
    workflowUrl: z
      .string()
      .meta({ description: 'The workflow URL of the invoker.' })
      .exactOptional(),
    workflowRunCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The creation timestamp of the invoker workflow run.' })
      .exactOptional(),
  })
  .meta({ ref: 'InvokerContext' })

export type InvokerContext = z.infer<typeof InvokerContextSchema>

export const FailureFunctionSchema = z
  .object({
    messageId: z
      .string()
      .meta({ description: 'The message ID of the failure callback.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The URL of the failure callback.' }).exactOptional(),
    state: z.string().meta({ description: 'The state of the failure callback.' }).exactOptional(),
    dlqId: z
      .string()
      .meta({ description: 'The DLQ ID of the failure callback if it failed.' })
      .exactOptional(),
    failHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The headers from the failed workflow step.' })
      .exactOptional(),
    failStatus: z
      .int()
      .meta({ description: 'The status code from the failed workflow step.' })
      .exactOptional(),
    failResponse: z
      .string()
      .meta({ description: 'The response body from the failed workflow step.' })
      .exactOptional(),
    responseBody: z
      .string()
      .meta({ description: 'The response body from the failure callback attempt.' })
      .exactOptional(),
    responseHeaders: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'The response headers from the failure callback attempt.' })
      .exactOptional(),
    responseStatus: z
      .int()
      .meta({ description: 'The response status from the failure callback attempt.' })
      .exactOptional(),
    maxRetries: z
      .int()
      .meta({ description: 'Maximum number of retries configured for the failure callback.' })
      .exactOptional(),
  })
  .meta({ ref: 'FailureFunction' })

export type FailureFunction = z.infer<typeof FailureFunctionSchema>

export const WorkflowRunSchema = z
  .object({
    workflowRunId: z
      .string()
      .meta({ description: 'The unique identifier for this workflow run.' })
      .exactOptional(),
    workflowUrl: z.string().meta({ description: 'The URL of the workflow.' }).exactOptional(),
    workflowState: z
      .string()
      .meta({
        description:
          'The current state of the workflow run \n\n| Value          | Description                                                    |\n  | -------------- | -------------------------------------------------------------- |\n  | `RUN_STARTED`  | The workflow has started to run and currently in progress.     |\n  | `RUN_SUCCESS`  | The workflow run has completed succesfully.                    |\n  | `RUN_FAILED`   | Some errors has occured and workflow failed after all retries. |\n  | `RUN_CANCELED` | The workflow run has canceled upon user request.               |\n',
      })
      .exactOptional(),
    workflowRunCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When the workflow run was created (Unix timestamp in milliseconds).' })
      .exactOptional(),
    workflowRunCompletedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'When the workflow run completed (Unix timestamp in milliseconds).' })
      .exactOptional(),
    workflowRunCallerIp: z
      .string()
      .meta({ description: 'IP address of the client who triggered the workflow.' })
      .exactOptional(),
    steps: z
      .array(GroupedStepsSchema)
      .meta({ description: 'The workflow steps grouped by execution pattern.' })
      .exactOptional(),
    workflowRunResponse: z
      .string()
      .meta({ description: 'The response returned by the workflow run.' })
      .exactOptional(),
    invoker: InvokerContextSchema.meta({
      description: 'Information about the workflow that invoked this one.',
    }).exactOptional(),
    failureFunction: FailureFunctionSchema.meta({
      description: 'Information about the failure callback if configured.',
    }).exactOptional(),
    dlqId: z
      .string()
      .meta({ description: 'The DLQ ID if the workflow run failed.' })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'Label assigned to the workflow run. Deprecated in favor of `labels`.',
        deprecated: true,
      })
      .exactOptional(),
    labels: z
      .array(z.string())
      .meta({ description: 'List of labels assigned to the workflow run.' })
      .exactOptional(),
    flowControlKey: z
      .string()
      .meta({ description: 'Flow Control Key assigned to the workflow run.' })
      .exactOptional(),
  })
  .meta({ ref: 'WorkflowRun' })

export type WorkflowRun = z.infer<typeof WorkflowRunSchema>

export const BulkActionSchema = z
  .object({
    actionId: z.string().meta({ description: 'The ID of the bulk action.' }).exactOptional(),
    kind: z
      .enum(['cancel', 'dlq_delete', 'dlq_resume', 'dlq_restart'])
      .meta({ description: 'The kind of the bulk action.' })
      .exactOptional(),
    state: z
      .enum(['IN_PROGRESS', 'FINISHED'])
      .meta({
        description:
          'The state of the bulk action.\n\n|Value\t|Description|\n|-------|------------|\n| IN_PROGRESS\t|The bulk action is running in the background.|\n| FINISHED\t|The bulk action has finished.|\n',
      })
      .exactOptional(),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of workflow runs that matched the filter when the bulk action was created.',
      })
      .exactOptional(),
    processed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of workflow runs processed by the bulk action so far.' })
      .exactOptional(),
    createdAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The creation time of the bulk action, in milliseconds (Unix timestamp).',
      })
      .exactOptional(),
    completedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The completion time of the bulk action, in milliseconds (Unix timestamp). Only present once the bulk action has finished.',
      })
      .exactOptional(),
    filter: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description:
          "The filter the bulk action was created with. Keys are the request's filter parameter names, such as `workflowUrl`, `label` or `fromDate`, and values are the given values.\n",
        examples: [
          { workflowUrl: ['https://example.com/api/workflow'], label: ['label_1', 'label_2'] },
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'BulkAction' })

export type BulkAction = z.infer<typeof BulkActionSchema>

export const DLQMultipleIdsQueryParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()).min(1),
  ),
)
export const DLQOverrideRetriesParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const DLQOverrideDelayParamsSchema = resolver(z.string())
export const DLQOverrideRetryDelayParamsSchema = resolver(z.string())
export const DLQOverrideFlowControlKeyParamsSchema = resolver(z.string())
export const DLQOverrideFlowControlValueParamsSchema = resolver(z.string())
export const DLQOverrideLabelParamsSchema = resolver(z.string())
export const DLQOverrideFailureCallbackParamsSchema = resolver(z.string())
export const DLQFromDateFilterParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const DLQToDateFilterParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const DLQWorkflowUrlFilterParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const DLQWorkflowRunIdFilterParamsSchema = resolver(z.string())
export const DLQWorkflowCreatedAtFilterParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const DLQLabelFilterParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const DLQFailureFunctionStateFilterParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const DLQCallerIpFilterParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const DLQFlowControlKeyFilterParamsSchema = resolver(
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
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
