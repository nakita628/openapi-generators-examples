import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string().meta({ description: 'Error message' }) })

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

export type DLQBulkActionCreated = z.infer<typeof DLQBulkActionCreatedSchema>

export const DLQMultipleIdsRequestSchema = z
  .object({ dlqIds: z.array(z.string()).min(1).meta({ description: 'DLQ IDs to process.' }) })
  .meta({ examples: [{ dlqIds: ['dlq_id_1', 'dlq_id_2'] }] })

export type DLQMultipleIdsRequest = z.infer<typeof DLQMultipleIdsRequestSchema>

export const DLQMultipleWorkflowResponseSchema = z.object({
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

export type DLQMultipleWorkflowResponse = z.infer<typeof DLQMultipleWorkflowResponseSchema>

export const FlowControlKeySchema = z.object({
  flowControlKey: z.string().meta({ description: 'The flow control key name' }).exactOptional(),
  waitlistSize: z
    .int()
    .meta({ description: 'The number of messages waiting due to flow control configuration.' })
    .exactOptional(),
})

export type FlowControlKey = z.infer<typeof FlowControlKeySchema>

export const SigningKeysSchema = z.object({
  current: z.string().meta({ description: 'The current signing key.' }).exactOptional(),
  next: z.string().meta({ description: 'The next signing key.' }).exactOptional(),
})

export type SigningKeys = z.infer<typeof SigningKeysSchema>

export const WorkflowDLQMessageSchema = z.object({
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
      description: 'The body of the message if it is composed of utf8 chars only, empty otherwise.',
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

export type WorkflowDLQMessage = z.infer<typeof WorkflowDLQMessageSchema>

export const WaiterSchema = z.object({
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

export type Waiter = z.infer<typeof WaiterSchema>

export const NotifyResponseSchema = z.object({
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

export type NotifyResponse = z.infer<typeof NotifyResponseSchema>

export const StepInfoSchema = z.object({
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
  callResponseBody: z.string().meta({ description: 'The response body received.' }).exactOptional(),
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

export type StepInfo = z.infer<typeof StepInfoSchema>

export const WorkflowEventSchema = z.object({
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
  responseBody: z.string().meta({ description: 'Response body for error states.' }).exactOptional(),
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
    .meta({ description: 'The creation timestamp of the invoker workflow (only in RUN_STARTED).' })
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

export type WorkflowEvent = z.infer<typeof WorkflowEventSchema>

export const GroupedStepsSchema = z.object({
  steps: z
    .array(StepInfoSchema)
    .meta({ description: 'Array of steps in this group.' })
    .exactOptional(),
  type: z
    .enum(['parallel', 'sequential', 'next'])
    .meta({ description: 'The type of grouping (parallel, sequential, or next).' })
    .exactOptional(),
})

export type GroupedSteps = z.infer<typeof GroupedStepsSchema>

export const InvokerContextSchema = z.object({
  workflowRunId: z
    .string()
    .meta({ description: 'The workflow run ID of the invoker.' })
    .exactOptional(),
  workflowUrl: z.string().meta({ description: 'The workflow URL of the invoker.' }).exactOptional(),
  workflowRunCreatedAt: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The creation timestamp of the invoker workflow run.' })
    .exactOptional(),
})

export type InvokerContext = z.infer<typeof InvokerContextSchema>

export const FailureFunctionSchema = z.object({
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

export type FailureFunction = z.infer<typeof FailureFunctionSchema>

export const WorkflowRunSchema = z.object({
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
  dlqId: z.string().meta({ description: 'The DLQ ID if the workflow run failed.' }).exactOptional(),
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

export type WorkflowRun = z.infer<typeof WorkflowRunSchema>

export const BulkActionSchema = z.object({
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

export type BulkAction = z.infer<typeof BulkActionSchema>

export const DLQMultipleIdsQueryParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()).min(1),
)
export const DLQOverrideRetriesParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const DLQOverrideDelayParamsSchema = z.string()
export const DLQOverrideRetryDelayParamsSchema = z.string()
export const DLQOverrideFlowControlKeyParamsSchema = z.string()
export const DLQOverrideFlowControlValueParamsSchema = z.string()
export const DLQOverrideLabelParamsSchema = z.string()
export const DLQOverrideFailureCallbackParamsSchema = z.string()
export const DLQFromDateFilterParamsSchema = z.coerce.bigint().pipe(z.int64())
export const DLQToDateFilterParamsSchema = z.coerce.bigint().pipe(z.int64())
export const DLQWorkflowUrlFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DLQWorkflowRunIdFilterParamsSchema = z.string()
export const DLQWorkflowCreatedAtFilterParamsSchema = z.coerce.bigint().pipe(z.int64())
export const DLQLabelFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DLQFailureFunctionStateFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DLQCallerIpFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DLQFlowControlKeyFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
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
  param: z.object({ workflowUrl: z.string() }),
  header: z.object({
    'upstash-workflow-runid': z.string().exactOptional(),
    'upstash-forward-*': z.string().exactOptional(),
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(3)
      .exactOptional(),
    'upstash-delay': z
      .string()
      .meta({ examples: ['50s', '1d10h30m', '10h', '1d'] })
      .exactOptional(),
    'upstash-not-before': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
    'upstash-failure-callback-forward-*': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
  }),
  json: z.object({}),
  response: z.object({
    workflowRunId: z
      .string()
      .meta({ description: 'The ID of the triggered workflow run.' })
      .exactOptional(),
    workflowCreatedAt: z
      .number()
      .meta({ description: 'The timestamp when the workflow run was created.' })
      .exactOptional(),
  }),
})

export const postV2BatchTriggerHandler = defineHandler({
  json: z.array(
    z.object({
      destination: z.string().meta({ description: 'The URL of the workflow to trigger.' }),
      body: z
        .string()
        .meta({
          description:
            'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
        })
        .exactOptional(),
      headers: z
        .record(z.string(), z.string())
        .meta({
          description:
            'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
        })
        .exactOptional(),
    }),
  ),
  response: z.array(
    z.object({
      workflowRunId: z
        .string()
        .meta({ description: 'The ID of the triggered workflow run.' })
        .exactOptional(),
      workflowCreatedAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'The unix timestamp in milliseconds when the workflow run was created.',
        })
        .exactOptional(),
      deduplicated: z
        .boolean()
        .meta({
          description:
            'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
        })
        .exactOptional(),
    }),
  ),
})

export const deleteV2WorkflowsRunsWorkflowRunIdHandler = defineHandler({
  param: z.object({ workflowRunId: z.string() }),
})

export const deleteV2WorkflowsRunsHandler = defineHandler({
  query: z.object({
    workflowRunIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowUrlExactMatch: z.stringbool().default(false).exactOptional(),
    fromDate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    toDate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    host: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    path: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    async: z.stringbool().default(false).exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    cancelled: z
      .int()
      .meta({
        description:
          'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
      })
      .exactOptional(),
    actionId: z
      .string()
      .meta({
        description:
          'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
      })
      .exactOptional(),
  }),
})

export const postV2MessagesMessageIdRetryHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
})

export const getV2WorkflowsBulkActionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    state: z.enum(['IN_PROGRESS', 'FINISHED']).exactOptional(),
  }),
  response: z.object({
    bulkActions: z.array(BulkActionSchema).exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
      })
      .exactOptional(),
  }),
})

export const getV2WorkflowsBulkActionsActionIdHandler = defineHandler({
  param: z.object({ actionId: z.string() }),
  response: BulkActionSchema,
})

export const getV2WorkflowsLogsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    workflowUrl: z.string().exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowRuns: z.string().exactOptional(),
    state: z.string().exactOptional(),
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(1000)
      .exactOptional(),
    trimBody: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z.string().exactOptional(),
    callerIp: z.string().exactOptional(),
  }),
  response: z.object({
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor for the next page. Empty if no more results.' })
      .exactOptional(),
    runs: z
      .array(WorkflowRunSchema)
      .meta({ description: 'Array of complete workflow runs with all steps and metadata.' })
      .exactOptional(),
  }),
})

export const getV2WorkflowsDlqHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .default(100)
      .exactOptional(),
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor for the next page. Empty if no more results.' })
      .exactOptional(),
    messages: z
      .array(WorkflowDLQMessageSchema)
      .meta({ description: 'Array of failed workflow messages.' })
      .exactOptional(),
  }),
})

export const deleteV2WorkflowsDlqHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    deleted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of workflow runs that were deleted.' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({ description: 'Pagination cursor for the next batch, when more results remain.' })
      .exactOptional(),
  }),
})

export const deleteV2WorkflowsDlqBulkHandler = defineHandler({
  query: z.object({
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: DLQBulkActionCreatedSchema,
})

export const postV2WorkflowsDlqResumeBulkHandler = defineHandler({
  query: z.object({
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: DLQBulkActionCreatedSchema,
})

export const postV2WorkflowsDlqRestartBulkHandler = defineHandler({
  query: z.object({
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: DLQBulkActionCreatedSchema,
})

export const deleteV2WorkflowsDlqMultiHandler = defineHandler({
  query: z.object({
    dlqIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1),
      )
      .exactOptional(),
  }),
  json: DLQMultipleIdsRequestSchema,
  response: z.object({
    deleted: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Number of DLQ entries deleted.' }),
  }),
})

export const getV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  response: WorkflowDLQMessageSchema,
})

export const deleteV2WorkflowsDlqDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
})

export const postV2WorkflowsDlqResumeMultiHandler = defineHandler({
  query: z.object({
    dlqIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  json: DLQMultipleIdsRequestSchema,
  response: DLQMultipleWorkflowResponseSchema,
})

export const postV2WorkflowsDlqResumeDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: z.object({
    workflowRunId: z
      .string()
      .meta({
        description:
          'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
      })
      .exactOptional(),
    workflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
  }),
})

export const postV2WorkflowsDlqResumeHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: z.object({
    workflowRuns: z
      .array(
        z.object({
          workflowRunId: z
            .string()
            .meta({
              description:
                'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
            })
            .exactOptional(),
          workflowCreatedAt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of resumed workflow runs.' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      })
      .exactOptional(),
  }),
})

export const postV2WorkflowsDlqRestartMultiHandler = defineHandler({
  query: z.object({
    dlqIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()).min(1),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  json: DLQMultipleIdsRequestSchema,
  response: DLQMultipleWorkflowResponseSchema,
})

export const postV2WorkflowsDlqRestartDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: z.object({
    workflowRunId: z
      .string()
      .meta({
        description:
          'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
      })
      .exactOptional(),
    workflowCreatedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
      })
      .exactOptional(),
  }),
})

export const postV2WorkflowsDlqRestartHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fromDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    toDate: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    workflowUrl: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflowRunId: z.string().exactOptional(),
    workflowCreatedAt: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    label: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    failureFunctionState: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    callerIp: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    flowControlKey: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  header: z.object({
    'upstash-retries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'upstash-delay': z.string().exactOptional(),
    'upstash-retry-delay': z.string().exactOptional(),
    'upstash-flow-control-key': z.string().exactOptional(),
    'upstash-flow-control-value': z.string().exactOptional(),
    'upstash-label': z.string().exactOptional(),
    'upstash-failure-callback': z.string().exactOptional(),
  }),
  response: z.object({
    workflowRuns: z
      .array(
        z.object({
          workflowRunId: z
            .string()
            .meta({
              description:
                'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
            })
            .exactOptional(),
          workflowCreatedAt: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of restarted workflow runs.' })
      .exactOptional(),
    cursor: z
      .string()
      .meta({
        description:
          'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
      })
      .exactOptional(),
  }),
})

export const postV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
  response: z.object({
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
  }),
})

export const deleteV2WorkflowsDlqCallbackDlqIdHandler = defineHandler({
  param: z.object({ dlqId: z.string() }),
})

export const getV2FlowControlHandler = defineHandler({ response: z.array(FlowControlKeySchema) })

export const getV2FlowControlFlowControlKeyHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  response: FlowControlKeySchema,
})

export const postV2FlowControlFlowControlKeyPauseHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const postV2FlowControlFlowControlKeyResumeHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const postV2FlowControlFlowControlKeyPinHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  query: z.object({
    parallelism: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    rate: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    period: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const postV2FlowControlFlowControlKeyUnpinHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  query: z.object({
    parallelism: z.stringbool().default(false).exactOptional(),
    rate: z.stringbool().default(false).exactOptional(),
  }),
})

export const postV2FlowControlFlowControlKeyResetRateHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
})

export const getV2GlobalParallelismHandler = defineHandler({
  response: z.object({
    parallelismMax: z
      .int()
      .meta({ description: 'The configured maximum global parallelism' })
      .exactOptional(),
    parallelismCount: z
      .int()
      .meta({ description: 'The current number of messages running globally in parallel' })
      .exactOptional(),
  }),
})

export const getV2KeysHandler = defineHandler({ response: SigningKeysSchema })

export const getV2KeysRotateHandler = defineHandler({
  param: z.object({ flowControlKey: z.string() }),
  response: FlowControlKeySchema,
})

export const postV2KeysRotateHandler = defineHandler({ response: SigningKeysSchema })

export const postV2NotifyEventIdHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  json: z.object({}),
  response: z
    .array(NotifyResponseSchema)
    .meta({ description: 'Array of notification results, one for each notified waiter.' }),
})

export const postV2NotifyWorkflowRunIdEventIdHandler = defineHandler({
  param: z.object({ workflowRunId: z.string(), eventId: z.string() }),
  json: z.object({}),
  response: NotifyResponseSchema,
})

export const getV2WaitersEventIdHandler = defineHandler({
  param: z.object({ eventId: z.string() }),
  response: z
    .array(WaiterSchema)
    .meta({ description: 'Array of waiters currently listening for this event.' }),
})
