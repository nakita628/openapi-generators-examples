import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActivityTypeSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({
    description:
      'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
  })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const RetryPolicySchema = z
  .object({
    initialInterval: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
      })
      .exactOptional(),
    backoffCoefficient: z
      .number()
      .meta({
        description:
          'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
      })
      .exactOptional(),
    maximumInterval: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
      })
      .exactOptional(),
    maximumAttempts: z
      .int32()
      .meta({
        description:
          'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
      })
      .exactOptional(),
    nonRetryableErrorTypes: z
      .array(z.string())
      .meta({
        description:
          'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
      })
      .exactOptional(),
  })
  .meta({ description: 'How retries ought to be handled, usable by both workflows and activities' })

export type RetryPolicy = z.infer<typeof RetryPolicySchema>

export const PayloadSchema = z
  .any()
  .meta({
    description:
      'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with\n metadata which describes this binary data (format, encoding, encryption, etc). Serialization\n of the data may be user-defined.',
  })

export type Payload = z.infer<typeof PayloadSchema>

export const PayloadsSchema = z
  .object({ payloads: z.array(PayloadSchema).exactOptional() })
  .meta({ description: 'See `Payload`' })

export type Payloads = z.infer<typeof PayloadsSchema>

export const ApplicationFailureInfoSchema = z.object({
  type: z.string().exactOptional(),
  nonRetryable: z.boolean().exactOptional(),
  details: PayloadsSchema.exactOptional(),
  nextRetryDelay: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
    })
    .exactOptional(),
  category: z
    .enum(['APPLICATION_ERROR_CATEGORY_UNSPECIFIED', 'APPLICATION_ERROR_CATEGORY_BENIGN'])
    .exactOptional(),
})

export type ApplicationFailureInfo = z.infer<typeof ApplicationFailureInfoSchema>

export const TimeoutFailureInfoSchema = z.object({
  timeoutType: z
    .enum([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ])
    .exactOptional(),
  lastHeartbeatDetails: PayloadsSchema.exactOptional(),
})

export type TimeoutFailureInfo = z.infer<typeof TimeoutFailureInfoSchema>

export const CanceledFailureInfoSchema = z.object({
  details: PayloadsSchema.exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the worker or client that requested the cancellation.' })
    .exactOptional(),
})

export type CanceledFailureInfo = z.infer<typeof CanceledFailureInfoSchema>

export const TerminatedFailureInfoSchema = z.object({
  identity: z
    .string()
    .meta({ description: 'The identity of the worker or client that requested the termination.' })
    .exactOptional(),
})

export type TerminatedFailureInfo = z.infer<typeof TerminatedFailureInfoSchema>

export const ServerFailureInfoSchema = z.object({ nonRetryable: z.boolean().exactOptional() })

export type ServerFailureInfo = z.infer<typeof ServerFailureInfoSchema>

export const ResetWorkflowFailureInfoSchema = z.object({
  lastHeartbeatDetails: PayloadsSchema.exactOptional(),
})

export type ResetWorkflowFailureInfo = z.infer<typeof ResetWorkflowFailureInfoSchema>

export const ActivityFailureInfoSchema = z.object({
  scheduledEventId: z.string().exactOptional(),
  startedEventId: z.string().exactOptional(),
  identity: z.string().exactOptional(),
  activityType: ActivityTypeSchema.exactOptional(),
  activityId: z.string().exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
})

export type ActivityFailureInfo = z.infer<typeof ActivityFailureInfoSchema>

export const WorkflowExecutionSchema = z
  .object({ workflowId: z.string().exactOptional(), runId: z.string().exactOptional() })
  .meta({
    description:
      'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
  })

export type WorkflowExecution = z.infer<typeof WorkflowExecutionSchema>

export const WorkflowTypeSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({
    description:
      'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
  })

export type WorkflowType = z.infer<typeof WorkflowTypeSchema>

export const ChildWorkflowExecutionFailureInfoSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z.string().exactOptional(),
  startedEventId: z.string().exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
})

export type ChildWorkflowExecutionFailureInfo = z.infer<
  typeof ChildWorkflowExecutionFailureInfoSchema
>

export const NexusOperationFailureInfoSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({ description: 'The NexusOperationScheduled event ID.' })
      .exactOptional(),
    endpoint: z.string().meta({ description: 'Endpoint name.' }).exactOptional(),
    service: z.string().meta({ description: 'Service name.' }).exactOptional(),
    operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
    operationId: z
      .string()
      .meta({
        description:
          'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
      })
      .exactOptional(),
    operationToken: z
      .string()
      .meta({
        description: 'Operation token - may be empty if the operation completed synchronously.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
  })

export type NexusOperationFailureInfo = z.infer<typeof NexusOperationFailureInfoSchema>

export const NexusHandlerFailureInfoSchema = z.object({
  type: z
    .string()
    .meta({
      description:
        'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
    })
    .exactOptional(),
  retryBehavior: z
    .enum([
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED',
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE',
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE',
    ])
    .meta({
      description:
        'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
    })
    .exactOptional(),
})

export type NexusHandlerFailureInfo = z.infer<typeof NexusHandlerFailureInfoSchema>

type FailureType = {
  message?: string
  source?: string
  stackTrace?: string
  encodedAttributes?: z.infer<typeof PayloadSchema>
  cause?: FailureType
  applicationFailureInfo?: z.infer<typeof ApplicationFailureInfoSchema>
  timeoutFailureInfo?: z.infer<typeof TimeoutFailureInfoSchema>
  canceledFailureInfo?: z.infer<typeof CanceledFailureInfoSchema>
  terminatedFailureInfo?: z.infer<typeof TerminatedFailureInfoSchema>
  serverFailureInfo?: z.infer<typeof ServerFailureInfoSchema>
  resetWorkflowFailureInfo?: z.infer<typeof ResetWorkflowFailureInfoSchema>
  activityFailureInfo?: z.infer<typeof ActivityFailureInfoSchema>
  childWorkflowExecutionFailureInfo?: z.infer<typeof ChildWorkflowExecutionFailureInfoSchema>
  nexusOperationExecutionFailureInfo?: z.infer<typeof NexusOperationFailureInfoSchema>
  nexusHandlerFailureInfo?: z.infer<typeof NexusHandlerFailureInfoSchema>
}

export const FailureSchema: z.ZodType<FailureType> = z.object({
  message: z.string().exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
    })
    .exactOptional(),
  stackTrace: z.string().exactOptional(),
  encodedAttributes: PayloadSchema.meta({
    description:
      'Alternative way to supply `message` and `stack_trace` and possibly other attributes, used for encryption of\n errors originating in user code which might contain sensitive information.\n The `encoded_attributes` Payload could represent any serializable object, e.g. JSON object or a `Failure` proto\n message.\n\n SDK authors:\n - The SDK should provide a default `encodeFailureAttributes` and `decodeFailureAttributes` implementation that:\n   - Uses a JSON object to represent `{ message, stack_trace }`.\n   - Overwrites the original message with "Encoded failure" to indicate that more information could be extracted.\n   - Overwrites the original stack_trace with an empty string.\n   - The resulting JSON object is converted to Payload using the default PayloadConverter and should be processed\n     by the user-provided PayloadCodec\n\n - If there\'s demand, we could allow overriding the default SDK implementation to encode other opaque Failure attributes.',
  }).exactOptional(),
  cause: z.lazy(() => FailureSchema).exactOptional(),
  applicationFailureInfo: ApplicationFailureInfoSchema.exactOptional(),
  timeoutFailureInfo: TimeoutFailureInfoSchema.exactOptional(),
  canceledFailureInfo: CanceledFailureInfoSchema.exactOptional(),
  terminatedFailureInfo: TerminatedFailureInfoSchema.exactOptional(),
  serverFailureInfo: ServerFailureInfoSchema.exactOptional(),
  resetWorkflowFailureInfo: ResetWorkflowFailureInfoSchema.exactOptional(),
  activityFailureInfo: ActivityFailureInfoSchema.exactOptional(),
  childWorkflowExecutionFailureInfo: ChildWorkflowExecutionFailureInfoSchema.exactOptional(),
  nexusOperationExecutionFailureInfo: NexusOperationFailureInfoSchema.exactOptional(),
  nexusHandlerFailureInfo: NexusHandlerFailureInfoSchema.exactOptional(),
})

export type Failure = z.infer<typeof FailureSchema>

export const WorkerDeploymentVersionSchema = z
  .object({
    buildId: z
      .string()
      .meta({
        description:
          'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
      })
      .exactOptional(),
    deploymentName: z
      .string()
      .meta({ description: 'Identifies the Worker Deployment this Version is part of.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
  })

export type WorkerDeploymentVersion = z.infer<typeof WorkerDeploymentVersionSchema>

export const PrioritySchema = z
  .object({
    priorityKey: z
      .int32()
      .meta({
        description:
          'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
      })
      .exactOptional(),
    fairnessKey: z
      .string()
      .meta({
        description:
          'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
      })
      .exactOptional(),
    fairnessWeight: z
      .float32()
      .meta({
        description:
          'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
  })

export type Priority = z.infer<typeof PrioritySchema>

export const SearchAttributesSchema = z
  .object({ indexedFields: z.record(z.string(), PayloadSchema).exactOptional() })
  .meta({
    description:
      'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
  })

export type SearchAttributes = z.infer<typeof SearchAttributesSchema>

export const HeaderSchema = z
  .object({ fields: z.record(z.string(), PayloadSchema).exactOptional() })
  .meta({
    description:
      'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
  })

export type Header = z.infer<typeof HeaderSchema>

export const UserMetadataSchema = z
  .object({
    summary: PayloadSchema.meta({
      description:
        'Short-form text that provides a summary. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may not\n apply to this text when used in "title" situations. The payload data section is limited to 400\n bytes by default.',
    }).exactOptional(),
    details: PayloadSchema.meta({
      description:
        'Long-form text that provides details. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may apply to\n this text in common use. The payload data section is limited to 20000 bytes by default.',
    }).exactOptional(),
  })
  .meta({ description: 'Information a user can set, often for use by user interfaces.' })

export type UserMetadata = z.infer<typeof UserMetadataSchema>

export const WorkflowEventEventReferenceSchema = z
  .object({
    eventId: z.string().exactOptional(),
    eventType: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_SCHEDULED',
        'EVENT_TYPE_WORKFLOW_TASK_STARTED',
        'EVENT_TYPE_WORKFLOW_TASK_COMPLETED',
        'EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_SCHEDULED',
        'EVENT_TYPE_ACTIVITY_TASK_STARTED',
        'EVENT_TYPE_ACTIVITY_TASK_COMPLETED',
        'EVENT_TYPE_ACTIVITY_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT',
        'EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED',
        'EVENT_TYPE_ACTIVITY_TASK_CANCELED',
        'EVENT_TYPE_TIMER_STARTED',
        'EVENT_TYPE_TIMER_FIRED',
        'EVENT_TYPE_TIMER_CANCELED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_MARKER_RECORDED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED',
        'EVENT_TYPE_NEXUS_OPERATION_SCHEDULED',
        'EVENT_TYPE_NEXUS_OPERATION_STARTED',
        'EVENT_TYPE_NEXUS_OPERATION_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_FAILED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCELED',
        'EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED',
      ])
      .exactOptional(),
  })
  .meta({
    description: 'EventReference is a direct reference to a history event through the event ID.',
  })

export type WorkflowEventEventReference = z.infer<typeof WorkflowEventEventReferenceSchema>

export const WorkflowEventRequestIdReferenceSchema = z
  .object({
    requestId: z.string().exactOptional(),
    eventType: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_SCHEDULED',
        'EVENT_TYPE_WORKFLOW_TASK_STARTED',
        'EVENT_TYPE_WORKFLOW_TASK_COMPLETED',
        'EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_SCHEDULED',
        'EVENT_TYPE_ACTIVITY_TASK_STARTED',
        'EVENT_TYPE_ACTIVITY_TASK_COMPLETED',
        'EVENT_TYPE_ACTIVITY_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT',
        'EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED',
        'EVENT_TYPE_ACTIVITY_TASK_CANCELED',
        'EVENT_TYPE_TIMER_STARTED',
        'EVENT_TYPE_TIMER_FIRED',
        'EVENT_TYPE_TIMER_CANCELED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_MARKER_RECORDED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED',
        'EVENT_TYPE_NEXUS_OPERATION_SCHEDULED',
        'EVENT_TYPE_NEXUS_OPERATION_STARTED',
        'EVENT_TYPE_NEXUS_OPERATION_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_FAILED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCELED',
        'EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED',
      ])
      .exactOptional(),
  })
  .meta({
    description:
      'RequestIdReference is a indirect reference to a history event through the request ID.',
  })

export type WorkflowEventRequestIdReference = z.infer<typeof WorkflowEventRequestIdReferenceSchema>

export const LinkWorkflowEventSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  runId: z.string().exactOptional(),
  eventRef: WorkflowEventEventReferenceSchema.exactOptional(),
  requestIdRef: WorkflowEventRequestIdReferenceSchema.exactOptional(),
})

export type LinkWorkflowEvent = z.infer<typeof LinkWorkflowEventSchema>

export const LinkBatchJobSchema = z
  .object({ jobId: z.string().exactOptional() })
  .meta({
    description:
      'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
  })

export type LinkBatchJob = z.infer<typeof LinkBatchJobSchema>

export const LinkActivitySchema = z
  .object({
    namespace: z.string().exactOptional(),
    activityId: z.string().exactOptional(),
    runId: z.string().exactOptional(),
  })
  .meta({ description: 'A link to an activity.' })

export type LinkActivity = z.infer<typeof LinkActivitySchema>

export const LinkNexusOperationSchema = z
  .object({
    namespace: z.string().exactOptional(),
    operationId: z.string().exactOptional(),
    runId: z.string().exactOptional(),
  })
  .meta({ description: 'A link to a standalone Nexus operation.' })

export type LinkNexusOperation = z.infer<typeof LinkNexusOperationSchema>

export const LinkSchema = z
  .object({
    workflowEvent: LinkWorkflowEventSchema.exactOptional(),
    batchJob: LinkBatchJobSchema.exactOptional(),
    activity: LinkActivitySchema.exactOptional(),
    nexusOperation: LinkNexusOperationSchema.exactOptional(),
  })
  .meta({
    description:
      'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
  })

export type Link = z.infer<typeof LinkSchema>

export const ActivityExecutionInfoSchema = z
  .object({
    activityId: z
      .string()
      .meta({
        description:
          'Unique identifier of this activity within its namespace along with run ID (below).',
      })
      .exactOptional(),
    runId: z.string().exactOptional(),
    activityType: ActivityTypeSchema.meta({
      description:
        'The type of the activity, a string that maps to a registered activity on a worker.',
    }).exactOptional(),
    status: z
      .enum([
        'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
        'ACTIVITY_EXECUTION_STATUS_RUNNING',
        'ACTIVITY_EXECUTION_STATUS_COMPLETED',
        'ACTIVITY_EXECUTION_STATUS_FAILED',
        'ACTIVITY_EXECUTION_STATUS_CANCELED',
        'ACTIVITY_EXECUTION_STATUS_TERMINATED',
        'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
      ])
      .meta({
        description:
          'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
      })
      .exactOptional(),
    runState: z
      .enum([
        'PENDING_ACTIVITY_STATE_UNSPECIFIED',
        'PENDING_ACTIVITY_STATE_SCHEDULED',
        'PENDING_ACTIVITY_STATE_STARTED',
        'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
        'PENDING_ACTIVITY_STATE_PAUSED',
        'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
      ])
      .meta({ description: 'More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.' })
      .exactOptional(),
    taskQueue: z.string().exactOptional(),
    scheduleToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    scheduleToStartTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    startToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    heartbeatTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Maximum permitted time between successful worker heartbeats.' })
      .exactOptional(),
    retryPolicy: RetryPolicySchema.meta({
      description:
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
    }).exactOptional(),
    heartbeatDetails: PayloadsSchema.meta({
      description: 'Details provided in the last recorded activity heartbeat.',
    }).exactOptional(),
    lastHeartbeatTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the last heartbeat was recorded.' })
      .exactOptional(),
    lastStartedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time the last attempt was started.' })
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
      })
      .exactOptional(),
    executionDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'How long this activity has been running for, including all attempts and backoff between attempts.',
      })
      .exactOptional(),
    scheduleTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      })
      .exactOptional(),
    expirationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Scheduled time + schedule to close timeout.' })
      .exactOptional(),
    closeTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the activity transitioned to a closed state.' })
      .exactOptional(),
    lastFailure: FailureSchema.meta({
      description: 'Failure details from the last failed attempt.',
    }).exactOptional(),
    lastWorkerIdentity: z.string().exactOptional(),
    currentRetryInterval: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
      })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
      })
      .exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
      })
      .exactOptional(),
    lastDeploymentVersion: WorkerDeploymentVersionSchema.meta({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
    }).exactOptional(),
    priority: PrioritySchema.meta({ description: 'Priority metadata.' }).exactOptional(),
    stateTransitionCount: z
      .string()
      .meta({
        description: "Incremented each time the activity's state is mutated in persistence.",
      })
      .exactOptional(),
    stateSizeBytes: z
      .string()
      .meta({ description: 'Updated once on scheduled and once on terminal status.' })
      .exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    header: HeaderSchema.exactOptional(),
    userMetadata: UserMetadataSchema.meta({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
    }).exactOptional(),
    canceledReason: z
      .string()
      .meta({ description: 'Set if activity cancelation was requested.' })
      .exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({
        description: 'Links to related entities, such as the entity that started this activity.',
      })
      .exactOptional(),
    totalHeartbeatCount: z
      .string()
      .meta({
        description:
          'Total number of heartbeats recorded across all attempts of this activity, including retries.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information about a standalone activity.' })

export type ActivityExecutionInfo = z.infer<typeof ActivityExecutionInfoSchema>

export const ActivityExecutionListInfoSchema = z
  .object({
    activityId: z
      .string()
      .meta({
        description:
          'A unique identifier of this activity within its namespace along with run ID (below).',
      })
      .exactOptional(),
    runId: z
      .string()
      .meta({ description: 'The run ID of the standalone activity.' })
      .exactOptional(),
    activityType: ActivityTypeSchema.meta({
      description:
        'The type of the activity, a string that maps to a registered activity on a worker.',
    }).exactOptional(),
    scheduleTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Time the activity was originally scheduled via a StartActivityExecution request.',
      })
      .exactOptional(),
    closeTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
      })
      .exactOptional(),
    status: z
      .enum([
        'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
        'ACTIVITY_EXECUTION_STATUS_RUNNING',
        'ACTIVITY_EXECUTION_STATUS_COMPLETED',
        'ACTIVITY_EXECUTION_STATUS_FAILED',
        'ACTIVITY_EXECUTION_STATUS_CANCELED',
        'ACTIVITY_EXECUTION_STATUS_TERMINATED',
        'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
      ])
      .meta({
        description:
          'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
      })
      .exactOptional(),
    searchAttributes: SearchAttributesSchema.meta({
      description: 'Search attributes from the start request.',
    }).exactOptional(),
    taskQueue: z
      .string()
      .meta({
        description:
          'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
      })
      .exactOptional(),
    stateTransitionCount: z
      .string()
      .meta({ description: 'Updated on terminal status.' })
      .exactOptional(),
    stateSizeBytes: z
      .string()
      .meta({ description: 'Updated once on scheduled and once on terminal status.' })
      .exactOptional(),
    executionDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
  })

export type ActivityExecutionListInfo = z.infer<typeof ActivityExecutionListInfoSchema>

export const ActivityExecutionOutcomeSchema = z
  .object({
    result: PayloadsSchema.meta({
      description: 'The result if the activity completed successfully.',
    }).exactOptional(),
    failure: FailureSchema.meta({
      description: 'The failure if the activity completed unsuccessfully.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The outcome of a completed activity execution: either a successful result or a failure.',
  })

export type ActivityExecutionOutcome = z.infer<typeof ActivityExecutionOutcomeSchema>

export const TaskQueueSchema = z
  .object({
    name: z.string().exactOptional(),
    kind: z
      .enum([
        'TASK_QUEUE_KIND_UNSPECIFIED',
        'TASK_QUEUE_KIND_NORMAL',
        'TASK_QUEUE_KIND_STICKY',
        'TASK_QUEUE_KIND_WORKER_COMMANDS',
      ])
      .meta({ description: 'Default: TASK_QUEUE_KIND_NORMAL.' })
      .exactOptional(),
    normalName: z
      .string()
      .meta({
        description:
          'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
      })
      .exactOptional(),
  })
  .meta({ description: 'See https://docs.temporal.io/docs/concepts/task-queues/' })

export type TaskQueue = z.infer<typeof TaskQueueSchema>

export const ActivityOptionsSchema = z.object({
  taskQueue: TaskQueueSchema.exactOptional(),
  scheduleToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  scheduleToStartTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  startToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  heartbeatTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Maximum permitted time between successful worker heartbeats.' })
    .exactOptional(),
  retryPolicy: RetryPolicySchema.meta({
    description:
      'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
  }).exactOptional(),
  priority: PrioritySchema.meta({
    description:
      'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  }).exactOptional(),
})

export type ActivityOptions = z.infer<typeof ActivityOptionsSchema>

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
    })
    .exactOptional(),
  newRetryPolicy: RetryPolicySchema.meta({
    description:
      'If set, update the retry policy of the activity, replacing it with the specified one.\n The number of attempts at the activity is preserved.',
  }).exactOptional(),
})

export type ActivityPropertiesModifiedExternallyEventAttributes = z.infer<
  typeof ActivityPropertiesModifiedExternallyEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
    })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
})

export type ActivityTaskCancelRequestedEventAttributes = z.infer<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const WorkerVersionStampSchema = z
  .object({
    buildId: z
      .string()
      .meta({
        description:
          'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
      })
      .exactOptional(),
    useVersioning: z
      .boolean()
      .meta({
        description:
          'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
  })

export type WorkerVersionStamp = z.infer<typeof WorkerVersionStampSchema>

export const ActivityTaskCanceledEventAttributesSchema = z.object({
  details: PayloadsSchema.meta({
    description: 'Additional information that the activity reported upon confirming cancellation',
  }).exactOptional(),
  latestCancelRequestedEventId: z
    .string()
    .meta({
      description:
        'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
    })
    .exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker who canceled this activity' })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
})

export type ActivityTaskCanceledEventAttributes = z.infer<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = z.object({
  result: PayloadsSchema.meta({
    description:
      'Serialized results of the activity. IE: The return value of the activity function',
  }).exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker that completed this task' })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
})

export type ActivityTaskCompletedEventAttributes = z.infer<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = z.object({
  failure: FailureSchema.meta({ description: 'Failure details' }).exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker that failed this task' })
    .exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
})

export type ActivityTaskFailedEventAttributes = z.infer<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskScheduledEventAttributesSchema = z.object({
  activityId: z
    .string()
    .meta({ description: 'The worker/user assigned identifier for the activity' })
    .exactOptional(),
  activityType: ActivityTypeSchema.exactOptional(),
  taskQueue: TaskQueueSchema.exactOptional(),
  header: HeaderSchema.exactOptional(),
  input: PayloadsSchema.exactOptional(),
  scheduleToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  scheduleToStartTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  startToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  heartbeatTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Maximum permitted time between successful worker heartbeats.' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  retryPolicy: RetryPolicySchema.meta({
    description:
      "Activities are assigned a default retry policy controlled by the service's dynamic\n configuration. Retries will happen up to `schedule_to_close_timeout`. To disable retries set\n retry_policy.maximum_attempts to 1.",
  }).exactOptional(),
  useWorkflowBuildId: z
    .boolean()
    .meta({
      description:
        "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
    })
    .exactOptional(),
  priority: PrioritySchema.meta({
    description:
      'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  }).exactOptional(),
})

export type ActivityTaskScheduledEventAttributes = z.infer<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({ description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker that picked up this task' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    })
    .exactOptional(),
  attempt: z
    .int32()
    .meta({ description: 'Starting at 1, the number of times this task has been attempted' })
    .exactOptional(),
  lastFailure: FailureSchema.meta({
    description:
      'Will be set to the most recent failure details, if this task has previously failed and then\n been retried.',
  }).exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
  buildIdRedirectCounter: z
    .string()
    .meta({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    })
    .exactOptional(),
})

export type ActivityTaskStartedEventAttributes = z.infer<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskTimedOutEventAttributesSchema = z.object({
  failure: FailureSchema.meta({
    description:
      'If this activity had failed, was retried, and then timed out, that failure is stored as the\n `cause` in here.',
  }).exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to',
    })
    .exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
})

export type ActivityTaskTimedOutEventAttributes = z.infer<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const AlertSchema = z
  .object({
    message: z.string().exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'SEVERITY_HIGH', 'SEVERITY_MEDIUM', 'SEVERITY_LOW'])
      .exactOptional(),
  })
  .meta({ description: 'Alert contains notification and severity.' })

export type Alert = z.infer<typeof AlertSchema>

export const BackfillRequestSchema = z.object({
  startTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
    })
    .exactOptional(),
  endTime: z.iso.datetime({ offset: true }).exactOptional(),
  overlapPolicy: z
    .enum([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ])
    .meta({ description: 'If set, override overlap policy for this request.' })
    .exactOptional(),
})

export type BackfillRequest = z.infer<typeof BackfillRequestSchema>

export const BadBinaryInfoSchema = z.object({
  reason: z.string().exactOptional(),
  operator: z.string().exactOptional(),
  createTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type BadBinaryInfo = z.infer<typeof BadBinaryInfoSchema>

export const BadBinariesSchema = z.object({
  binaries: z.record(z.string(), BadBinaryInfoSchema).exactOptional(),
})

export type BadBinaries = z.infer<typeof BadBinariesSchema>

export const BatchOperationCancellationSchema = z
  .object({
    identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  })
  .meta({
    description:
      'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  })

export type BatchOperationCancellation = z.infer<typeof BatchOperationCancellationSchema>

export const BatchOperationDeletionSchema = z
  .object({
    identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  })
  .meta({
    description:
      'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
  })

export type BatchOperationDeletion = z.infer<typeof BatchOperationDeletionSchema>

export const BatchOperationInfoSchema = z.object({
  jobId: z.string().meta({ description: 'Batch job ID' }).exactOptional(),
  state: z
    .enum([
      'BATCH_OPERATION_STATE_UNSPECIFIED',
      'BATCH_OPERATION_STATE_RUNNING',
      'BATCH_OPERATION_STATE_COMPLETED',
      'BATCH_OPERATION_STATE_FAILED',
    ])
    .meta({ description: 'Batch operation state' })
    .exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Batch operation start time' })
    .exactOptional(),
  closeTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Batch operation close time' })
    .exactOptional(),
})

export type BatchOperationInfo = z.infer<typeof BatchOperationInfoSchema>

export const ResetOptionsSchema = z
  .object({
    workflowTaskId: z
      .string()
      .meta({
        description:
          "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
      })
      .exactOptional(),
    buildId: z
      .string()
      .meta({
        description:
          "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
      })
      .exactOptional(),
    resetReapplyType: z
      .enum([
        'RESET_REAPPLY_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_TYPE_SIGNAL',
        'RESET_REAPPLY_TYPE_NONE',
        'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
      ])
      .meta({ description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' })
      .exactOptional(),
    currentRunOnly: z
      .boolean()
      .meta({
        description:
          'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
      })
      .exactOptional(),
    resetReapplyExcludeTypes: z
      .array(
        z.enum([
          'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
          'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
          'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
          'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
        ]),
      )
      .meta({ description: 'Event types not to be reapplied' })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
  })

export type ResetOptions = z.infer<typeof ResetOptionsSchema>

export const PostResetOperationSignalWorkflowSchema = z
  .object({
    signalName: z
      .string()
      .meta({
        description: 'The workflow author-defined name of the signal to send to the workflow.',
      })
      .exactOptional(),
    input: PayloadsSchema.meta({
      description: 'Serialized value(s) to provide with the signal.',
    }).exactOptional(),
    header: HeaderSchema.meta({
      description: 'Headers that are passed with the signal to the processing workflow.',
    }).exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({ description: 'Links to be associated with the WorkflowExecutionSignaled event.' })
      .exactOptional(),
  })
  .meta({
    description:
      'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  })

export type PostResetOperationSignalWorkflow = z.infer<
  typeof PostResetOperationSignalWorkflowSchema
>

export const VersioningOverridePinnedOverrideSchema = z.object({
  behavior: z
    .enum(['PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED', 'PINNED_OVERRIDE_BEHAVIOR_PINNED'])
    .meta({
      description:
        'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
    })
    .exactOptional(),
  version: WorkerDeploymentVersionSchema.meta({
    description:
      'Specifies the Worker Deployment Version to pin this workflow to.\n Required if the target workflow is not already pinned to a version.\n\n If omitted and the target workflow is already pinned, the effective\n pinned version will be the existing pinned version.\n\n If omitted and the target workflow is not pinned, the override request\n will be rejected with a PreconditionFailed error.',
  }).exactOptional(),
})

export type VersioningOverridePinnedOverride = z.infer<
  typeof VersioningOverridePinnedOverrideSchema
>

export const DeploymentSchema = z
  .object({
    seriesName: z
      .string()
      .meta({
        description:
          'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
      })
      .exactOptional(),
    buildId: z
      .string()
      .meta({
        description:
          'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
  })

export type Deployment = z.infer<typeof DeploymentSchema>

export const VersioningOverrideSchema = z
  .object({
    pinned: VersioningOverridePinnedOverrideSchema.meta({
      description: 'Override the workflow to have Pinned behavior.',
    }).exactOptional(),
    autoUpgrade: z
      .boolean()
      .meta({ description: 'Override the workflow to have AutoUpgrade behavior.' })
      .exactOptional(),
    behavior: z
      .enum([
        'VERSIONING_BEHAVIOR_UNSPECIFIED',
        'VERSIONING_BEHAVIOR_PINNED',
        'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      ])
      .meta({ description: 'Required.\n Deprecated. Use `override`.' })
      .exactOptional(),
    deployment: DeploymentSchema.meta({
      description:
        'Required if behavior is `PINNED`. Must be null if behavior is `AUTO_UPGRADE`.\n Identifies the worker deployment to pin the workflow to.\n Deprecated. Use `override.pinned.version`.',
    }).exactOptional(),
    pinnedVersion: z
      .string()
      .meta({
        description:
          'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
  })

export type VersioningOverride = z.infer<typeof VersioningOverrideSchema>

export const TimeSkippingConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Enables or disables time skipping for this workflow execution.' })
      .exactOptional(),
    maxSkippedDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Maximum total virtual time that can be skipped.' })
      .exactOptional(),
    maxElapsedDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
  })

export type TimeSkippingConfig = z.infer<typeof TimeSkippingConfigSchema>

export const WorkflowExecutionOptionsSchema = z.object({
  versioningOverride: VersioningOverrideSchema.meta({
    description:
      'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.',
  }).exactOptional(),
  priority: PrioritySchema.meta({
    description: "If set, overrides the workflow's priority sent by the SDK.",
  }).exactOptional(),
  timeSkippingConfig: TimeSkippingConfigSchema.meta({
    description:
      'Time-skipping configuration for this workflow execution.\n If not set, the time-skipping configuration is not updated by this request;\n the existing configuration is preserved.',
  }).exactOptional(),
})

export type WorkflowExecutionOptions = z.infer<typeof WorkflowExecutionOptionsSchema>

export const PostResetOperationUpdateWorkflowOptionsSchema = z
  .object({
    workflowExecutionOptions: WorkflowExecutionOptionsSchema.meta({
      description:
        'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  })

export type PostResetOperationUpdateWorkflowOptions = z.infer<
  typeof PostResetOperationUpdateWorkflowOptionsSchema
>

export const PostResetOperationSchema = z
  .object({
    signalWorkflow: PostResetOperationSignalWorkflowSchema.exactOptional(),
    updateWorkflowOptions: PostResetOperationUpdateWorkflowOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
  })

export type PostResetOperation = z.infer<typeof PostResetOperationSchema>

export const BatchOperationResetSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the worker/client.' })
      .exactOptional(),
    options: ResetOptionsSchema.meta({
      description:
        'Describes what to reset to and how. If set, `reset_type` and `reset_reapply_type` are ignored.',
    }).exactOptional(),
    resetType: z
      .enum([
        'RESET_TYPE_UNSPECIFIED',
        'RESET_TYPE_FIRST_WORKFLOW_TASK',
        'RESET_TYPE_LAST_WORKFLOW_TASK',
      ])
      .meta({ description: 'Deprecated. Use `options`.' })
      .exactOptional(),
    resetReapplyType: z
      .enum([
        'RESET_REAPPLY_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_TYPE_SIGNAL',
        'RESET_REAPPLY_TYPE_NONE',
        'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
      ])
      .meta({ description: 'Deprecated. Use `options`.' })
      .exactOptional(),
    postResetOperations: z
      .array(PostResetOperationSchema)
      .meta({
        description:
          'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
  })

export type BatchOperationReset = z.infer<typeof BatchOperationResetSchema>

export const BatchOperationResetActivitiesSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the worker/client.' })
      .exactOptional(),
    type: z.string().exactOptional(),
    matchAll: z.boolean().exactOptional(),
    resetAttempts: z
      .boolean()
      .meta({ description: 'Setting this flag will also reset the number of attempts.' })
      .exactOptional(),
    resetHeartbeat: z
      .boolean()
      .meta({ description: 'Setting this flag will also reset the heartbeat details.' })
      .exactOptional(),
    keepPaused: z
      .boolean()
      .meta({ description: 'If activity is paused, it will remain paused after reset' })
      .exactOptional(),
    jitter: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      })
      .exactOptional(),
    restoreOriginalOptions: z
      .boolean()
      .meta({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
  })

export type BatchOperationResetActivities = z.infer<typeof BatchOperationResetActivitiesSchema>

export const BatchOperationSignalSchema = z
  .object({
    signal: z
      .string()
      .meta({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      })
      .exactOptional(),
    input: PayloadsSchema.meta({
      description: 'Serialized value(s) to provide with the signal',
    }).exactOptional(),
    header: HeaderSchema.meta({
      description:
        'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
    }).exactOptional(),
    identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  })
  .meta({
    description:
      'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  })

export type BatchOperationSignal = z.infer<typeof BatchOperationSignalSchema>

export const BatchOperationTerminationSchema = z
  .object({
    details: PayloadsSchema.meta({
      description: 'Serialized value(s) to provide to the termination event',
    }).exactOptional(),
    identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  })
  .meta({
    description:
      'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  })

export type BatchOperationTermination = z.infer<typeof BatchOperationTerminationSchema>

export const BatchOperationUnpauseActivitiesSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the worker/client.' })
      .exactOptional(),
    type: z.string().exactOptional(),
    matchAll: z.boolean().exactOptional(),
    resetAttempts: z
      .boolean()
      .meta({ description: 'Setting this flag will also reset the number of attempts.' })
      .exactOptional(),
    resetHeartbeat: z
      .boolean()
      .meta({ description: 'Setting this flag will also reset the heartbeat details.' })
      .exactOptional(),
    jitter: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'BatchOperationUnpauseActivities sends unpause requests to batch workflows.',
  })

export type BatchOperationUnpauseActivities = z.infer<typeof BatchOperationUnpauseActivitiesSchema>

export const BatchOperationUpdateActivityOptionsSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the worker/client.' })
      .exactOptional(),
    type: z.string().exactOptional(),
    matchAll: z.boolean().exactOptional(),
    activityOptions: ActivityOptionsSchema.meta({
      description:
        'Update Activity options. Partial updates are accepted and controlled by update_mask.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Controls which fields from `activity_options` will be applied' })
      .exactOptional(),
    restoreOriginal: z
      .boolean()
      .meta({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
  })

export type BatchOperationUpdateActivityOptions = z.infer<
  typeof BatchOperationUpdateActivityOptionsSchema
>

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the worker/client.' })
      .exactOptional(),
    workflowExecutionOptions: WorkflowExecutionOptionsSchema.meta({
      description:
        'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  })

export type BatchOperationUpdateWorkflowExecutionOptions = z.infer<
  typeof BatchOperationUpdateWorkflowExecutionOptionsSchema
>

export const RampByPercentageSchema = z.object({
  rampPercentage: z.float32().meta({ description: 'Acceptable range is [0,100).' }).exactOptional(),
})

export type RampByPercentage = z.infer<typeof RampByPercentageSchema>

export const BuildIdAssignmentRuleSchema = z
  .object({
    targetBuildId: z.string().exactOptional(),
    percentageRamp: RampByPercentageSchema.meta({
      description:
        'This ramp is useful for gradual Blue/Green deployments (and similar)\n where you want to send a certain portion of the traffic to the target\n Build ID.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
  })

export type BuildIdAssignmentRule = z.infer<typeof BuildIdAssignmentRuleSchema>

export const TaskQueueReachabilitySchema = z
  .object({
    taskQueue: z.string().exactOptional(),
    reachability: z
      .array(
        z.enum([
          'TASK_REACHABILITY_UNSPECIFIED',
          'TASK_REACHABILITY_NEW_WORKFLOWS',
          'TASK_REACHABILITY_EXISTING_WORKFLOWS',
          'TASK_REACHABILITY_OPEN_WORKFLOWS',
          'TASK_REACHABILITY_CLOSED_WORKFLOWS',
        ]),
      )
      .meta({
        description:
          'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reachability of tasks for a worker on a single task queue.' })

export type TaskQueueReachability = z.infer<typeof TaskQueueReachabilitySchema>

export const BuildIdReachabilitySchema = z
  .object({
    buildId: z
      .string()
      .meta({ description: 'A build id or empty if unversioned.' })
      .exactOptional(),
    taskQueueReachability: z
      .array(TaskQueueReachabilitySchema)
      .meta({ description: 'Reachability per task queue.' })
      .exactOptional(),
  })
  .meta({
    description: 'Reachability of tasks for a worker by build id, in one or more task queues.',
  })

export type BuildIdReachability = z.infer<typeof BuildIdReachabilitySchema>

export const CalendarSpecSchema = z
  .object({
    second: z
      .string()
      .meta({ description: 'Expression to match seconds. Default: 0' })
      .exactOptional(),
    minute: z
      .string()
      .meta({ description: 'Expression to match minutes. Default: 0' })
      .exactOptional(),
    hour: z.string().meta({ description: 'Expression to match hours. Default: 0' }).exactOptional(),
    dayOfMonth: z
      .string()
      .meta({
        description:
          'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      })
      .exactOptional(),
    month: z
      .string()
      .meta({ description: 'Expression to match months. Default: *' })
      .exactOptional(),
    year: z.string().meta({ description: 'Expression to match years. Default: *' }).exactOptional(),
    dayOfWeek: z
      .string()
      .meta({ description: 'Expression to match days of the week. Default: *' })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Free-form comment describing the intention of this spec.' })
      .exactOptional(),
  })
  .meta({
    description:
      'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
  })

export type CalendarSpec = z.infer<typeof CalendarSpecSchema>

export const CallbackNexusSchema = z.object({
  url: z.string().meta({ description: 'Callback URL.' }).exactOptional(),
  header: z
    .record(z.string(), z.string())
    .meta({ description: 'Header to attach to callback request.' })
    .exactOptional(),
})

export type CallbackNexus = z.infer<typeof CallbackNexusSchema>

export const CallbackInternalSchema = z
  .object({ data: z.string().meta({ description: 'Opaque internal data.' }).exactOptional() })
  .meta({
    description:
      'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
  })

export type CallbackInternal = z.infer<typeof CallbackInternalSchema>

export const CallbackSchema = z
  .object({
    nexus: CallbackNexusSchema.exactOptional(),
    internal: CallbackInternalSchema.exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({
        description:
          'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Callback to attach to various events in the system, e.g. workflow run completion.',
  })

export type Callback = z.infer<typeof CallbackSchema>

export const CallbackInfoSchema = z
  .object({
    callback: CallbackSchema.meta({
      description: 'Information on how this callback should be invoked (e.g. its URL and type).',
    }).exactOptional(),
    registrationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the callback was registered.' })
      .exactOptional(),
    state: z
      .enum([
        'CALLBACK_STATE_UNSPECIFIED',
        'CALLBACK_STATE_STANDBY',
        'CALLBACK_STATE_SCHEDULED',
        'CALLBACK_STATE_BACKING_OFF',
        'CALLBACK_STATE_FAILED',
        'CALLBACK_STATE_SUCCEEDED',
        'CALLBACK_STATE_BLOCKED',
      ])
      .meta({ description: 'The current state of the callback.' })
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
      })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the last attempt completed.' })
      .exactOptional(),
    lastAttemptFailure: FailureSchema.meta({
      description: "The last attempt's failure, if any.",
    }).exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the next attempt is scheduled.' })
      .exactOptional(),
    blockedReason: z
      .string()
      .meta({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
  })

export type CallbackInfo = z.infer<typeof CallbackInfoSchema>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = z.object({
  details: PayloadsSchema.exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    })
    .exactOptional(),
})

export type ChildWorkflowExecutionCanceledEventAttributes = z.infer<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = z.object({
  result: PayloadsSchema.exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    })
    .exactOptional(),
})

export type ChildWorkflowExecutionCompletedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = z.object({
  failure: FailureSchema.exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    })
    .exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
})

export type ChildWorkflowExecutionFailedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = z.object({
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  header: HeaderSchema.exactOptional(),
})

export type ChildWorkflowExecutionStartedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = z.object({
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    })
    .exactOptional(),
})

export type ChildWorkflowExecutionTerminatedEventAttributes = z.infer<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = z.object({
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    })
    .exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
})

export type ChildWorkflowExecutionTimedOutEventAttributes = z.infer<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ClusterReplicationConfigSchema = z.object({ clusterName: z.string().exactOptional() })

export type ClusterReplicationConfig = z.infer<typeof ClusterReplicationConfigSchema>

export const CompatibleBuildIdRedirectRuleSchema = z
  .object({
    sourceBuildId: z.string().exactOptional(),
    targetBuildId: z
      .string()
      .meta({
        description:
          'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
  })

export type CompatibleBuildIdRedirectRule = z.infer<typeof CompatibleBuildIdRedirectRuleSchema>

export const CompatibleVersionSetSchema = z
  .object({
    buildIds: z
      .array(z.string())
      .meta({
        description:
          'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
  })

export type CompatibleVersionSet = z.infer<typeof CompatibleVersionSetSchema>

export const ComputeProviderSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
      })
      .exactOptional(),
    details: PayloadSchema.meta({
      description:
        "Contains provider-specific instructions and configuration.\n For server-implemented providers, use the SDK's default content\n converter to ensure the server can understand it.\n For remote-implemented providers, you might use your own content\n converters according to what the remote endpoints understand.",
    }).exactOptional(),
    nexusEndpoint: z
      .string()
      .meta({
        description:
          'Optional. If the compute provider is a Nexus service, this should point\n there.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
  })

export type ComputeProvider = z.infer<typeof ComputeProviderSchema>

export const ComputeScalerSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
      })
      .exactOptional(),
    details: PayloadSchema.meta({
      description:
        "Contains scaler-specific instructions and configuration.\n For server-implemented scalers, use the SDK's default data\n converter to ensure the server can understand it.\n For remote-implemented scalers, you might use your own data\n converters according to what the remote endpoints understand.",
    }).exactOptional(),
  })
  .meta({
    description:
      'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
  })

export type ComputeScaler = z.infer<typeof ComputeScalerSchema>

export const ComputeConfigScalingGroupSchema = z.object({
  taskQueueTypes: z
    .array(
      z.enum([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
    )
    .meta({
      description:
        'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
    })
    .exactOptional(),
  provider: ComputeProviderSchema.meta({
    description:
      'Stores instructions for a worker control plane controller how to respond\n to worker lifeycle events.',
  }).exactOptional(),
  scaler: ComputeScalerSchema.meta({
    description:
      'Informs a worker lifecycle controller *when* and *how often* to perform\n certain worker lifecycle actions like starting a serverless worker.',
  }).exactOptional(),
})

export type ComputeConfigScalingGroup = z.infer<typeof ComputeConfigScalingGroupSchema>

export const ComputeConfigSchema = z
  .object({
    scalingGroups: z
      .record(z.string(), ComputeConfigScalingGroupSchema)
      .meta({
        description:
          'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
  })

export type ComputeConfig = z.infer<typeof ComputeConfigSchema>

export const ComputeConfigScalingGroupSummarySchema = z.object({
  taskQueueTypes: z
    .array(
      z.enum([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
    )
    .exactOptional(),
  providerType: z.string().exactOptional(),
})

export type ComputeConfigScalingGroupSummary = z.infer<
  typeof ComputeConfigScalingGroupSummarySchema
>

export const ComputeConfigScalingGroupUpdateSchema = z.object({
  scalingGroup: ComputeConfigScalingGroupSchema.exactOptional(),
  updateMask: z
    .string()
    .meta({
      description:
        'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
    })
    .exactOptional(),
})

export type ComputeConfigScalingGroupUpdate = z.infer<typeof ComputeConfigScalingGroupUpdateSchema>

export const ComputeConfigSummarySchema = z
  .object({
    scalingGroups: z.record(z.string(), ComputeConfigScalingGroupSummarySchema).exactOptional(),
  })
  .meta({ description: 'A subset of information in ComputeConfig optimized for list views.' })

export type ComputeConfigSummary = z.infer<typeof ComputeConfigSummarySchema>

export const ConfigMetadataSchema = z.object({
  reason: z.string().meta({ description: 'Reason for why the config was set.' }).exactOptional(),
  updateIdentity: z
    .string()
    .meta({ description: "Identity of the last updater.\n Set by the request's identity field." })
    .exactOptional(),
  updateTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time of the last update.' })
    .exactOptional(),
})

export type ConfigMetadata = z.infer<typeof ConfigMetadataSchema>

export const CountActivityExecutionsResponseAggregationGroupSchema = z.object({
  groupValues: z.array(PayloadSchema).exactOptional(),
  count: z.string().exactOptional(),
})

export type CountActivityExecutionsResponseAggregationGroup = z.infer<
  typeof CountActivityExecutionsResponseAggregationGroupSchema
>

export const CountActivityExecutionsResponseSchema = z.object({
  count: z
    .string()
    .meta({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
    })
    .exactOptional(),
  groups: z
    .array(CountActivityExecutionsResponseAggregationGroupSchema)
    .meta({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    })
    .exactOptional(),
})

export type CountActivityExecutionsResponse = z.infer<typeof CountActivityExecutionsResponseSchema>

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = z.object({
  groupValues: z.array(PayloadSchema).exactOptional(),
  count: z.string().exactOptional(),
})

export type CountNexusOperationExecutionsResponseAggregationGroup = z.infer<
  typeof CountNexusOperationExecutionsResponseAggregationGroupSchema
>

export const CountNexusOperationExecutionsResponseSchema = z.object({
  count: z
    .string()
    .meta({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
    })
    .exactOptional(),
  groups: z
    .array(CountNexusOperationExecutionsResponseAggregationGroupSchema)
    .meta({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    })
    .exactOptional(),
})

export type CountNexusOperationExecutionsResponse = z.infer<
  typeof CountNexusOperationExecutionsResponseSchema
>

export const CountSchedulesResponseAggregationGroupSchema = z.object({
  groupValues: z.array(PayloadSchema).exactOptional(),
  count: z.string().exactOptional(),
})

export type CountSchedulesResponseAggregationGroup = z.infer<
  typeof CountSchedulesResponseAggregationGroupSchema
>

export const CountSchedulesResponseSchema = z.object({
  count: z
    .string()
    .meta({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
    })
    .exactOptional(),
  groups: z
    .array(CountSchedulesResponseAggregationGroupSchema)
    .meta({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    })
    .exactOptional(),
})

export type CountSchedulesResponse = z.infer<typeof CountSchedulesResponseSchema>

export const CountWorkflowExecutionsResponseAggregationGroupSchema = z.object({
  groupValues: z.array(PayloadSchema).exactOptional(),
  count: z.string().exactOptional(),
})

export type CountWorkflowExecutionsResponseAggregationGroup = z.infer<
  typeof CountWorkflowExecutionsResponseAggregationGroupSchema
>

export const CountWorkflowExecutionsResponseSchema = z.object({
  count: z
    .string()
    .meta({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
    })
    .exactOptional(),
  groups: z
    .array(CountWorkflowExecutionsResponseAggregationGroupSchema)
    .meta({
      description:
        '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    })
    .exactOptional(),
})

export type CountWorkflowExecutionsResponse = z.infer<typeof CountWorkflowExecutionsResponseSchema>

export const EndpointTargetWorkerSchema = z
  .object({
    namespace: z.string().meta({ description: 'Namespace to route requests to.' }).exactOptional(),
    taskQueue: z
      .string()
      .meta({ description: 'Nexus task queue to route requests to.' })
      .exactOptional(),
  })
  .meta({ description: 'Target a worker polling on a Nexus task queue in a specific namespace.' })

export type EndpointTargetWorker = z.infer<typeof EndpointTargetWorkerSchema>

export const EndpointTargetExternalSchema = z
  .object({ url: z.string().meta({ description: 'URL to call.' }).exactOptional() })
  .meta({
    description:
      'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
  })

export type EndpointTargetExternal = z.infer<typeof EndpointTargetExternalSchema>

export const EndpointTargetSchema = z
  .object({
    worker: EndpointTargetWorkerSchema.exactOptional(),
    external: EndpointTargetExternalSchema.exactOptional(),
  })
  .meta({ description: 'Target to route requests to.' })

export type EndpointTarget = z.infer<typeof EndpointTargetSchema>

export const EndpointSpecSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
      })
      .exactOptional(),
    description: PayloadSchema.meta({
      description:
        'Markdown description serialized as a single JSON string.\n If the Payload is encrypted, the UI and CLI may decrypt with the configured codec server endpoint.\n By default, the server enforces a limit of 20,000 bytes for this entire payload.',
    }).exactOptional(),
    target: EndpointTargetSchema.meta({
      description: 'Target to route requests to.',
    }).exactOptional(),
  })
  .meta({ description: 'Contains mutable fields for an Endpoint.' })

export type EndpointSpec = z.infer<typeof EndpointSpecSchema>

export const CreateNexusEndpointRequestSchema = z.object({
  spec: EndpointSpecSchema.meta({ description: 'Endpoint definition to create.' }).exactOptional(),
})

export type CreateNexusEndpointRequest = z.infer<typeof CreateNexusEndpointRequestSchema>

export const EndpointSchema = z
  .object({
    version: z
      .string()
      .meta({
        description:
          'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique server-generated endpoint ID.' }).exactOptional(),
    spec: EndpointSpecSchema.meta({ description: 'Spec for the endpoint.' }).exactOptional(),
    createdTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      })
      .exactOptional(),
    lastModifiedTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
      })
      .exactOptional(),
    urlPrefix: z
      .string()
      .meta({
        description:
          "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
  })

export type Endpoint = z.infer<typeof EndpointSchema>

export const CreateNexusEndpointResponseSchema = z.object({
  endpoint: EndpointSchema.meta({
    description: 'Data post acceptance. Can be used to issue additional updates to this record.',
  }).exactOptional(),
})

export type CreateNexusEndpointResponse = z.infer<typeof CreateNexusEndpointResponseSchema>

export const RangeSchema = z
  .object({
    start: z.int32().meta({ description: 'Start of range (inclusive).' }).exactOptional(),
    end: z.int32().meta({ description: 'End of range (inclusive).' }).exactOptional(),
    step: z.int32().meta({ description: 'Step (optional, default 1).' }).exactOptional(),
  })
  .meta({
    description:
      'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
  })

export type Range = z.infer<typeof RangeSchema>

export const StructuredCalendarSpecSchema = z
  .object({
    second: z.array(RangeSchema).meta({ description: 'Match seconds (0-59)' }).exactOptional(),
    minute: z.array(RangeSchema).meta({ description: 'Match minutes (0-59)' }).exactOptional(),
    hour: z.array(RangeSchema).meta({ description: 'Match hours (0-23)' }).exactOptional(),
    dayOfMonth: z
      .array(RangeSchema)
      .meta({
        description:
          'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
      })
      .exactOptional(),
    month: z.array(RangeSchema).meta({ description: 'Match months (1-12)' }).exactOptional(),
    year: z.array(RangeSchema).meta({ description: 'Match years.' }).exactOptional(),
    dayOfWeek: z
      .array(RangeSchema)
      .meta({ description: 'Match days of the week (0-6; 0 is Sunday).' })
      .exactOptional(),
    comment: z
      .string()
      .meta({ description: 'Free-form comment describing the intention of this spec.' })
      .exactOptional(),
  })
  .meta({
    description:
      'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
  })

export type StructuredCalendarSpec = z.infer<typeof StructuredCalendarSpecSchema>

export const IntervalSpecSchema = z
  .object({
    interval: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .exactOptional(),
    phase: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .exactOptional(),
  })
  .meta({
    description:
      'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
  })

export type IntervalSpec = z.infer<typeof IntervalSpecSchema>

export const ScheduleSpecSchema = z
  .object({
    structuredCalendar: z
      .array(StructuredCalendarSpecSchema)
      .meta({ description: 'Calendar-based specifications of times.' })
      .exactOptional(),
    cronString: z
      .array(z.string())
      .meta({
        description:
          'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
      })
      .exactOptional(),
    calendar: z
      .array(CalendarSpecSchema)
      .meta({ description: 'Calendar-based specifications of times.' })
      .exactOptional(),
    interval: z
      .array(IntervalSpecSchema)
      .meta({ description: 'Interval-based specifications of times.' })
      .exactOptional(),
    excludeCalendar: z
      .array(CalendarSpecSchema)
      .meta({
        description:
          'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
      })
      .exactOptional(),
    excludeStructuredCalendar: z.array(StructuredCalendarSpecSchema).exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
      })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'If end_time is set, any timestamps after end_time will be skipped.' })
      .exactOptional(),
    jitter: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
      })
      .exactOptional(),
    timezoneName: z
      .string()
      .meta({
        description:
          'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
      })
      .exactOptional(),
    timezoneData: z.string().exactOptional(),
  })
  .meta({
    description:
      "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
  })

export type ScheduleSpec = z.infer<typeof ScheduleSpecSchema>

export const MemoSchema = z
  .object({ fields: z.record(z.string(), PayloadSchema).exactOptional() })
  .meta({
    description:
      'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
  })

export type Memo = z.infer<typeof MemoSchema>

export const NewWorkflowExecutionInfoSchema = z
  .object({
    workflowId: z.string().exactOptional(),
    workflowType: WorkflowTypeSchema.exactOptional(),
    taskQueue: TaskQueueSchema.exactOptional(),
    input: PayloadsSchema.meta({
      description: 'Serialized arguments to the workflow.',
    }).exactOptional(),
    workflowExecutionTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description: 'Total workflow execution timeout including retries and continue as new.',
      })
      .exactOptional(),
    workflowRunTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Timeout of a single workflow run.' })
      .exactOptional(),
    workflowTaskTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Timeout of a single workflow task.' })
      .exactOptional(),
    workflowIdReusePolicy: z
      .enum([
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ])
      .meta({ description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' })
      .exactOptional(),
    retryPolicy: RetryPolicySchema.meta({
      description:
        'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
    }).exactOptional(),
    cronSchedule: z
      .string()
      .meta({
        description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
      })
      .exactOptional(),
    memo: MemoSchema.exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    header: HeaderSchema.exactOptional(),
    userMetadata: UserMetadataSchema.meta({
      description:
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionConfig\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
    }).exactOptional(),
    versioningOverride: VersioningOverrideSchema.meta({
      description:
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
    }).exactOptional(),
    priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
  })
  .meta({
    description:
      'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
  })

export type NewWorkflowExecutionInfo = z.infer<typeof NewWorkflowExecutionInfoSchema>

export const ScheduleActionSchema = z.object({
  startWorkflow: NewWorkflowExecutionInfoSchema.meta({
    description:
      'All fields of NewWorkflowExecutionInfo are valid except for:\n - workflow_id_reuse_policy\n - cron_schedule\n The workflow id of the started workflow may not match this exactly,\n it may have a timestamp appended for uniqueness.',
  }).exactOptional(),
})

export type ScheduleAction = z.infer<typeof ScheduleActionSchema>

export const SchedulePoliciesSchema = z.object({
  overlapPolicy: z
    .enum([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ])
    .meta({
      description:
        'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
    })
    .exactOptional(),
  catchupWindow: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
    })
    .exactOptional(),
  pauseOnFailure: z
    .boolean()
    .meta({
      description:
        'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
    })
    .exactOptional(),
  keepOriginalWorkflowId: z
    .boolean()
    .meta({
      description:
        'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
    })
    .exactOptional(),
})

export type SchedulePolicies = z.infer<typeof SchedulePoliciesSchema>

export const ScheduleStateSchema = z.object({
  notes: z
    .string()
    .meta({
      description:
        'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
    })
    .exactOptional(),
  paused: z
    .boolean()
    .meta({ description: 'If true, do not take any actions based on the schedule spec.' })
    .exactOptional(),
  limitedActions: z
    .boolean()
    .meta({
      description:
        'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
    })
    .exactOptional(),
  remainingActions: z.string().exactOptional(),
})

export type ScheduleState = z.infer<typeof ScheduleStateSchema>

export const ScheduleSchema = z.object({
  spec: ScheduleSpecSchema.exactOptional(),
  action: ScheduleActionSchema.exactOptional(),
  policies: SchedulePoliciesSchema.exactOptional(),
  state: ScheduleStateSchema.exactOptional(),
})

export type Schedule = z.infer<typeof ScheduleSchema>

export const TriggerImmediatelyRequestSchema = z.object({
  overlapPolicy: z
    .enum([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ])
    .meta({ description: 'If set, override overlap policy for this one request.' })
    .exactOptional(),
  scheduledTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
    })
    .exactOptional(),
})

export type TriggerImmediatelyRequest = z.infer<typeof TriggerImmediatelyRequestSchema>

export const SchedulePatchSchema = z.object({
  triggerImmediately: TriggerImmediatelyRequestSchema.meta({
    description: 'If set, trigger one action immediately.',
  }).exactOptional(),
  backfillRequest: z
    .array(BackfillRequestSchema)
    .meta({
      description:
        'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
    })
    .exactOptional(),
  pause: z
    .string()
    .meta({
      description:
        'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
    })
    .exactOptional(),
  unpause: z.string().exactOptional(),
})

export type SchedulePatch = z.infer<typeof SchedulePatchSchema>

export const CreateScheduleRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'The namespace the schedule should be created in.' })
      .exactOptional(),
    scheduleId: z.string().meta({ description: 'The id of the new schedule.' }).exactOptional(),
    schedule: ScheduleSchema.meta({
      description: 'The schedule spec, policies, action, and initial state.',
    }).exactOptional(),
    initialPatch: SchedulePatchSchema.meta({
      description: 'Optional initial patch (e.g. to run the action once immediately).',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      })
      .exactOptional(),
    memo: MemoSchema.meta({
      description: 'Memo and search attributes to attach to the schedule itself.',
    }).exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
  })
  .meta({
    description:
      '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
  })

export type CreateScheduleRequest = z.infer<typeof CreateScheduleRequestSchema>

export const CreateScheduleResponseSchema = z.object({ conflictToken: z.string().exactOptional() })

export type CreateScheduleResponse = z.infer<typeof CreateScheduleResponseSchema>

export const CreateWorkerDeploymentRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentName: z
      .string()
      .meta({
        description:
          'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates a new WorkerDeployment.' })

export type CreateWorkerDeploymentRequest = z.infer<typeof CreateWorkerDeploymentRequestSchema>

export const CreateWorkerDeploymentResponseSchema = z.object({
  conflictToken: z
    .string()
    .meta({
      description:
        'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
    })
    .exactOptional(),
})

export type CreateWorkerDeploymentResponse = z.infer<typeof CreateWorkerDeploymentResponseSchema>

export const CreateWorkerDeploymentVersionRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'Required.',
    }).exactOptional(),
    computeConfig: ComputeConfigSchema.meta({
      description:
        'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Creates a new WorkerDeploymentVersion.' })

export type CreateWorkerDeploymentVersionRequest = z.infer<
  typeof CreateWorkerDeploymentVersionRequestSchema
>

export const CreateWorkerDeploymentVersionResponseSchema = z.object({})

export type CreateWorkerDeploymentVersionResponse = z.infer<
  typeof CreateWorkerDeploymentVersionResponseSchema
>

export const WorkflowRuleSpecActivityStartingTriggerSchema = z
  .object({
    predicate: z
      .string()
      .meta({
        description:
          'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
      })
      .exactOptional(),
  })
  .meta({ description: 'Activity trigger will be triggered when an activity is about to start.' })

export type WorkflowRuleSpecActivityStartingTrigger = z.infer<
  typeof WorkflowRuleSpecActivityStartingTriggerSchema
>

export const WorkflowRuleActionActionActivityPauseSchema = z.object({})

export type WorkflowRuleActionActionActivityPause = z.infer<
  typeof WorkflowRuleActionActionActivityPauseSchema
>

export const WorkflowRuleActionSchema = z.object({
  activityPause: WorkflowRuleActionActionActivityPauseSchema.exactOptional(),
})

export type WorkflowRuleAction = z.infer<typeof WorkflowRuleActionSchema>

export const WorkflowRuleSpecSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
    })
    .exactOptional(),
  activityStart: WorkflowRuleSpecActivityStartingTriggerSchema.exactOptional(),
  visibilityQuery: z
    .string()
    .meta({
      description:
        'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
    })
    .exactOptional(),
  actions: z
    .array(WorkflowRuleActionSchema)
    .meta({
      description:
        'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
    })
    .exactOptional(),
  expirationTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
    })
    .exactOptional(),
})

export type WorkflowRuleSpec = z.infer<typeof WorkflowRuleSpecSchema>

export const CreateWorkflowRuleRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  spec: WorkflowRuleSpecSchema.meta({ description: 'The rule specification .' }).exactOptional(),
  forceScan: z
    .boolean()
    .meta({
      description:
        'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
    })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe requests. Typically should be UUID.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({
      description: 'Identity of the actor who created the rule. Will be stored with the rule.',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'Rule description.Will be stored with the rule.' })
    .exactOptional(),
})

export type CreateWorkflowRuleRequest = z.infer<typeof CreateWorkflowRuleRequestSchema>

export const WorkflowRuleSchema = z
  .object({
    createTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Rule creation time.' })
      .exactOptional(),
    spec: WorkflowRuleSpecSchema.meta({ description: 'Rule specification' }).exactOptional(),
    createdByIdentity: z
      .string()
      .meta({
        description:
          'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Rule description.' }).exactOptional(),
  })
  .meta({
    description:
      'WorkflowRule describes a rule that can be applied to any workflow in this namespace.',
  })

export type WorkflowRule = z.infer<typeof WorkflowRuleSchema>

export const CreateWorkflowRuleResponseSchema = z.object({
  rule: WorkflowRuleSchema.meta({ description: 'Created rule.' }).exactOptional(),
  jobId: z
    .string()
    .meta({ description: 'Batch Job ID if force-scan flag was provided. Otherwise empty.' })
    .exactOptional(),
})

export type CreateWorkflowRuleResponse = z.infer<typeof CreateWorkflowRuleResponseSchema>

export const DataBlobSchema = z.object({
  encodingType: z
    .enum(['ENCODING_TYPE_UNSPECIFIED', 'ENCODING_TYPE_PROTO3', 'ENCODING_TYPE_JSON'])
    .exactOptional(),
  data: z.string().exactOptional(),
})

export type DataBlob = z.infer<typeof DataBlobSchema>

export const DeclinedTargetVersionUpgradeSchema = z
  .object({
    deploymentVersion: WorkerDeploymentVersionSchema.exactOptional(),
    revisionNumber: z
      .string()
      .meta({
        description:
          "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
  })

export type DeclinedTargetVersionUpgrade = z.infer<typeof DeclinedTargetVersionUpgradeSchema>

export const DeleteNexusEndpointResponseSchema = z.object({})

export type DeleteNexusEndpointResponse = z.infer<typeof DeleteNexusEndpointResponseSchema>

export const DeleteScheduleResponseSchema = z.object({})

export type DeleteScheduleResponse = z.infer<typeof DeleteScheduleResponseSchema>

export const DeleteWorkerDeploymentResponseSchema = z.object({})

export type DeleteWorkerDeploymentResponse = z.infer<typeof DeleteWorkerDeploymentResponseSchema>

export const DeleteWorkerDeploymentVersionResponseSchema = z.object({})

export type DeleteWorkerDeploymentVersionResponse = z.infer<
  typeof DeleteWorkerDeploymentVersionResponseSchema
>

export const DeleteWorkflowRuleResponseSchema = z.object({})

export type DeleteWorkflowRuleResponse = z.infer<typeof DeleteWorkflowRuleResponseSchema>

export const DeploymentInfoTaskQueueInfoSchema = z.object({
  name: z.string().exactOptional(),
  type: z
    .enum([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ])
    .exactOptional(),
  firstPollerTime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'When server saw the first poller for this task queue in this deployment.',
    })
    .exactOptional(),
})

export type DeploymentInfoTaskQueueInfo = z.infer<typeof DeploymentInfoTaskQueueInfoSchema>

export const DeploymentInfoSchema = z
  .object({
    deployment: DeploymentSchema.exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    taskQueueInfos: z.array(DeploymentInfoTaskQueueInfoSchema).exactOptional(),
    metadata: z
      .record(z.string(), PayloadSchema)
      .meta({
        description:
          'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
      })
      .exactOptional(),
    isCurrent: z
      .boolean()
      .meta({
        description: 'If this deployment is the current deployment of its deployment series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
  })

export type DeploymentInfo = z.infer<typeof DeploymentInfoSchema>

export const DeploymentListInfoSchema = z
  .object({
    deployment: DeploymentSchema.exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    isCurrent: z
      .boolean()
      .meta({
        description: 'If this deployment is the current deployment of its deployment series.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
  })

export type DeploymentListInfo = z.infer<typeof DeploymentListInfoSchema>

export const DeploymentTransitionSchema = z
  .object({
    deployment: DeploymentSchema.meta({
      description:
        'The target deployment of the transition. Null means a so-far-versioned workflow is\n transitioning to unversioned workers.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
  })

export type DeploymentTransition = z.infer<typeof DeploymentTransitionSchema>

export const DeploymentVersionTransitionSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'Deprecated. Use `deployment_version`.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description:
        'The target Version of the transition.\n If nil, a so-far-versioned workflow is transitioning to unversioned workers.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
  })

export type DeploymentVersionTransition = z.infer<typeof DeploymentVersionTransitionSchema>

export const DescribeActivityExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    })
    .exactOptional(),
  info: ActivityExecutionInfoSchema.meta({
    description: 'Information about the activity execution.',
  }).exactOptional(),
  input: PayloadsSchema.meta({
    description:
      'Serialized activity input, passed as arguments to the activity function.\n Only set if include_input was true in the request.',
  }).exactOptional(),
  outcome: ActivityExecutionOutcomeSchema.meta({
    description:
      'Only set if the activity is completed and include_outcome was true in the request.',
  }).exactOptional(),
  longPollToken: z
    .string()
    .meta({
      description:
        'Token for follow-on long-poll requests. Absent only if the activity is complete.',
    })
    .exactOptional(),
  callbacks: z
    .array(CallbackInfoSchema)
    .meta({ description: 'Callbacks attached to this activity execution and their current state.' })
    .exactOptional(),
})

export type DescribeActivityExecutionResponse = z.infer<
  typeof DescribeActivityExecutionResponseSchema
>

export const DescribeBatchOperationResponseSchema = z.object({
  operationType: z
    .enum([
      'BATCH_OPERATION_TYPE_UNSPECIFIED',
      'BATCH_OPERATION_TYPE_TERMINATE',
      'BATCH_OPERATION_TYPE_CANCEL',
      'BATCH_OPERATION_TYPE_SIGNAL',
      'BATCH_OPERATION_TYPE_DELETE',
      'BATCH_OPERATION_TYPE_RESET',
      'BATCH_OPERATION_TYPE_UPDATE_EXECUTION_OPTIONS',
      'BATCH_OPERATION_TYPE_UNPAUSE_ACTIVITY',
      'BATCH_OPERATION_TYPE_UPDATE_ACTIVITY_OPTIONS',
      'BATCH_OPERATION_TYPE_RESET_ACTIVITY',
    ])
    .meta({ description: 'Batch operation type' })
    .exactOptional(),
  jobId: z.string().meta({ description: 'Batch job ID' }).exactOptional(),
  state: z
    .enum([
      'BATCH_OPERATION_STATE_UNSPECIFIED',
      'BATCH_OPERATION_STATE_RUNNING',
      'BATCH_OPERATION_STATE_COMPLETED',
      'BATCH_OPERATION_STATE_FAILED',
    ])
    .meta({ description: 'Batch operation state' })
    .exactOptional(),
  startTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Batch operation start time' })
    .exactOptional(),
  closeTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Batch operation close time' })
    .exactOptional(),
  totalOperationCount: z.string().meta({ description: 'Total operation count' }).exactOptional(),
  completeOperationCount: z
    .string()
    .meta({ description: 'Complete operation count' })
    .exactOptional(),
  failureOperationCount: z
    .string()
    .meta({ description: 'Failure operation count' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'Identity indicates the operator identity' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason indicates the reason to stop a operation' })
    .exactOptional(),
})

export type DescribeBatchOperationResponse = z.infer<typeof DescribeBatchOperationResponseSchema>

export const DescribeDeploymentResponseSchema = z
  .object({ deploymentInfo: DeploymentInfoSchema.exactOptional() })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type DescribeDeploymentResponse = z.infer<typeof DescribeDeploymentResponseSchema>

export const NamespaceInfoCapabilitiesSchema = z
  .object({
    eagerWorkflowStart: z
      .boolean()
      .meta({ description: 'True if the namespace supports eager workflow start.' })
      .exactOptional(),
    syncUpdate: z
      .boolean()
      .meta({ description: 'True if the namespace supports sync update' })
      .exactOptional(),
    asyncUpdate: z
      .boolean()
      .meta({ description: 'True if the namespace supports async update' })
      .exactOptional(),
    workerHeartbeats: z
      .boolean()
      .meta({ description: 'True if the namespace supports worker heartbeats' })
      .exactOptional(),
    reportedProblemsSearchAttribute: z
      .boolean()
      .meta({ description: 'True if the namespace supports reported problems search attribute' })
      .exactOptional(),
    workflowPause: z
      .boolean()
      .meta({ description: 'True if the namespace supports pausing workflows' })
      .exactOptional(),
    standaloneActivities: z
      .boolean()
      .meta({ description: 'True if the namespace supports standalone activities' })
      .exactOptional(),
    workerPollCompleteOnShutdown: z
      .boolean()
      .meta({
        description:
          'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
      })
      .exactOptional(),
    pollerAutoscaling: z
      .boolean()
      .meta({ description: 'True if the namespace supports poller autoscaling' })
      .exactOptional(),
    workerCommands: z
      .boolean()
      .meta({
        description:
          'True if the namespace supports worker commands (server-to-worker communication via control queues).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Namespace capability details. Should contain what features are enabled in a namespace.',
  })

export type NamespaceInfoCapabilities = z.infer<typeof NamespaceInfoCapabilitiesSchema>

export const NamespaceInfoLimitsSchema = z.object({
  blobSizeLimitError: z
    .string()
    .meta({
      description:
        'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
    })
    .exactOptional(),
  memoSizeLimitError: z
    .string()
    .meta({ description: 'Maximum total memo size in bytes per workflow execution.' })
    .exactOptional(),
})

export type NamespaceInfoLimits = z.infer<typeof NamespaceInfoLimitsSchema>

export const NamespaceInfoSchema = z.object({
  name: z.string().exactOptional(),
  state: z
    .enum([
      'NAMESPACE_STATE_UNSPECIFIED',
      'NAMESPACE_STATE_REGISTERED',
      'NAMESPACE_STATE_DEPRECATED',
      'NAMESPACE_STATE_DELETED',
    ])
    .exactOptional(),
  description: z.string().exactOptional(),
  ownerEmail: z.string().exactOptional(),
  data: z
    .record(z.string(), z.string())
    .meta({ description: 'A key-value map for any customized purpose.' })
    .exactOptional(),
  id: z.string().exactOptional(),
  capabilities: NamespaceInfoCapabilitiesSchema.meta({
    description: 'All capabilities the namespace supports.',
  }).exactOptional(),
  limits: NamespaceInfoLimitsSchema.meta({
    description: 'Namespace configured limits',
  }).exactOptional(),
  supportsSchedules: z
    .boolean()
    .meta({
      description:
        'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
    })
    .exactOptional(),
})

export type NamespaceInfo = z.infer<typeof NamespaceInfoSchema>

export const NamespaceConfigSchema = z.object({
  workflowExecutionRetentionTtl: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .exactOptional(),
  badBinaries: BadBinariesSchema.exactOptional(),
  historyArchivalState: z
    .enum(['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'])
    .meta({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    })
    .exactOptional(),
  historyArchivalUri: z.string().exactOptional(),
  visibilityArchivalState: z
    .enum(['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'])
    .meta({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    })
    .exactOptional(),
  visibilityArchivalUri: z.string().exactOptional(),
  customSearchAttributeAliases: z
    .record(z.string(), z.string())
    .meta({ description: 'Map from field name to alias.' })
    .exactOptional(),
})

export type NamespaceConfig = z.infer<typeof NamespaceConfigSchema>

export const NamespaceReplicationConfigSchema = z.object({
  activeClusterName: z.string().exactOptional(),
  clusters: z.array(ClusterReplicationConfigSchema).exactOptional(),
  state: z
    .enum([
      'REPLICATION_STATE_UNSPECIFIED',
      'REPLICATION_STATE_NORMAL',
      'REPLICATION_STATE_HANDOVER',
    ])
    .exactOptional(),
})

export type NamespaceReplicationConfig = z.infer<typeof NamespaceReplicationConfigSchema>

export const FailoverStatusSchema = z
  .object({
    failoverTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the Cluster switched to the following failover_version',
      })
      .exactOptional(),
    failoverVersion: z.string().exactOptional(),
  })
  .meta({ description: 'Represents a historical replication status of a Namespace' })

export type FailoverStatus = z.infer<typeof FailoverStatusSchema>

export const DescribeNamespaceResponseSchema = z.object({
  namespaceInfo: NamespaceInfoSchema.exactOptional(),
  config: NamespaceConfigSchema.exactOptional(),
  replicationConfig: NamespaceReplicationConfigSchema.exactOptional(),
  failoverVersion: z.string().exactOptional(),
  isGlobalNamespace: z.boolean().exactOptional(),
  failoverHistory: z
    .array(FailoverStatusSchema)
    .meta({
      description:
        'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
    })
    .exactOptional(),
})

export type DescribeNamespaceResponse = z.infer<typeof DescribeNamespaceResponseSchema>

export const NexusOperationExecutionCancellationInfoSchema = z
  .object({
    requestedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when cancellation was requested.' })
      .exactOptional(),
    state: z
      .enum([
        'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
        'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
        'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
        'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
        'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
        'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
        'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
      ])
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the last attempt completed.' })
      .exactOptional(),
    lastAttemptFailure: FailureSchema.meta({
      description: "The last attempt's failure, if any.",
    }).exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the next attempt is scheduled.' })
      .exactOptional(),
    blockedReason: z
      .string()
      .meta({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'A reason that may be specified in the CancelNexusOperationRequest.' })
      .exactOptional(),
  })
  .meta({
    description:
      'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
  })

export type NexusOperationExecutionCancellationInfo = z.infer<
  typeof NexusOperationExecutionCancellationInfoSchema
>

export const NexusOperationExecutionInfoSchema = z
  .object({
    operationId: z
      .string()
      .meta({
        description:
          'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
      })
      .exactOptional(),
    runId: z.string().exactOptional(),
    endpoint: z
      .string()
      .meta({
        description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
      })
      .exactOptional(),
    service: z.string().meta({ description: 'Service name.' }).exactOptional(),
    operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
    status: z
      .enum([
        'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
        'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
        'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
        'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
        'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
        'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
        'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
      ])
      .meta({
        description:
          'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
      })
      .exactOptional(),
    state: z
      .enum([
        'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
        'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
        'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
        'PENDING_NEXUS_OPERATION_STATE_STARTED',
        'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
      ])
      .meta({ description: 'More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.' })
      .exactOptional(),
    scheduleToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    scheduleToStartTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    startToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      })
      .exactOptional(),
    scheduleTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      })
      .exactOptional(),
    expirationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Scheduled time + schedule to close timeout.' })
      .exactOptional(),
    closeTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Time when the operation transitioned to a closed state.' })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the last attempt completed.' })
      .exactOptional(),
    lastAttemptFailure: FailureSchema.meta({
      description: "The last attempt's failure, if any.",
    }).exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the next attempt is scheduled.' })
      .exactOptional(),
    executionDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
      })
      .exactOptional(),
    cancellationInfo: NexusOperationExecutionCancellationInfoSchema.exactOptional(),
    blockedReason: z
      .string()
      .meta({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
      })
      .exactOptional(),
    operationToken: z
      .string()
      .meta({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      })
      .exactOptional(),
    stateTransitionCount: z
      .string()
      .meta({
        description: "Incremented each time the operation's state is mutated in persistence.",
      })
      .exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    nexusHeader: z
      .record(z.string(), z.string())
      .meta({ description: 'Header for context propagation and tracing purposes.' })
      .exactOptional(),
    userMetadata: UserMetadataSchema.meta({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
    }).exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({
        description: 'Links attached by the handler of this operation on start or completion.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who started this operation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Full current state of a standalone Nexus operation, as of the time of the request.',
  })

export type NexusOperationExecutionInfo = z.infer<typeof NexusOperationExecutionInfoSchema>

export const DescribeNexusOperationExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    })
    .exactOptional(),
  info: NexusOperationExecutionInfoSchema.meta({
    description: 'Information about the operation.',
  }).exactOptional(),
  input: PayloadSchema.meta({
    description:
      'Serialized operation input, passed as the request payload.\n Only set if include_input was true in the request.',
  }).exactOptional(),
  result: PayloadSchema.meta({
    description: 'The result if the operation completed successfully.',
  }).exactOptional(),
  failure: FailureSchema.meta({
    description: 'The failure if the operation completed unsuccessfully.',
  }).exactOptional(),
  longPollToken: z
    .string()
    .meta({
      description:
        'Token for follow-on long-poll requests. Absent only if the operation is complete.',
    })
    .exactOptional(),
})

export type DescribeNexusOperationExecutionResponse = z.infer<
  typeof DescribeNexusOperationExecutionResponseSchema
>

export const ScheduleActionResultSchema = z.object({
  scheduleTime: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Time that the action was taken (according to the schedule, including jitter).',
    })
    .exactOptional(),
  actualTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Time that the action was taken (real time).' })
    .exactOptional(),
  startWorkflowResult: WorkflowExecutionSchema.meta({
    description: 'If action was start_workflow:',
  }).exactOptional(),
  startWorkflowStatus: z
    .enum([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ])
    .meta({
      description:
        "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
    })
    .exactOptional(),
})

export type ScheduleActionResult = z.infer<typeof ScheduleActionResultSchema>

export const ScheduleInfoSchema = z.object({
  actionCount: z.string().meta({ description: 'Number of actions taken so far.' }).exactOptional(),
  missedCatchupWindow: z
    .string()
    .meta({
      description:
        'Number of times a scheduled action was skipped due to missing the catchup window.',
    })
    .exactOptional(),
  overlapSkipped: z
    .string()
    .meta({ description: 'Number of skipped actions due to overlap.' })
    .exactOptional(),
  bufferDropped: z
    .string()
    .meta({ description: 'Number of dropped actions due to buffer limit.' })
    .exactOptional(),
  bufferSize: z
    .string()
    .meta({
      description:
        'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
    })
    .exactOptional(),
  runningWorkflows: z
    .array(WorkflowExecutionSchema)
    .meta({
      description:
        'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
    })
    .exactOptional(),
  recentActions: z
    .array(ScheduleActionResultSchema)
    .meta({ description: 'Most recent ten actual action times (including manual triggers).' })
    .exactOptional(),
  futureActionTimes: z
    .array(z.iso.datetime({ offset: true }))
    .meta({ description: 'Next ten scheduled action times.' })
    .exactOptional(),
  createTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamps of schedule creation and last update.' })
    .exactOptional(),
  updateTime: z.iso.datetime({ offset: true }).exactOptional(),
  invalidScheduleError: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type ScheduleInfo = z.infer<typeof ScheduleInfoSchema>

export const DescribeScheduleResponseSchema = z.object({
  schedule: ScheduleSchema.meta({
    description:
      'The complete current schedule details. This may not match the schedule as\n created because:\n - some types of schedule specs may get compiled into others (e.g.\n   CronString into StructuredCalendarSpec)\n - some unspecified fields may be replaced by defaults\n - some fields in the state are modified automatically\n - the schedule may have been modified by UpdateSchedule or PatchSchedule',
  }).exactOptional(),
  info: ScheduleInfoSchema.meta({ description: 'Extra schedule state info.' }).exactOptional(),
  memo: MemoSchema.meta({
    description: 'The memo and search attributes that the schedule was created with.',
  }).exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
  conflictToken: z
    .string()
    .meta({
      description:
        'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
    })
    .exactOptional(),
})

export type DescribeScheduleResponse = z.infer<typeof DescribeScheduleResponseSchema>

export const WorkerVersionCapabilitiesSchema = z
  .object({
    buildId: z.string().meta({ description: 'An opaque whole-worker identifier' }).exactOptional(),
    useVersioning: z
      .boolean()
      .meta({
        description:
          'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
      })
      .exactOptional(),
    deploymentSeriesName: z
      .string()
      .meta({
        description: 'Must be sent if user has set a deployment series name (versioning-3).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
  })

export type WorkerVersionCapabilities = z.infer<typeof WorkerVersionCapabilitiesSchema>

export const WorkerDeploymentOptionsSchema = z
  .object({
    deploymentName: z
      .string()
      .meta({ description: 'Required when `worker_versioning_mode==VERSIONED`.' })
      .exactOptional(),
    buildId: z
      .string()
      .meta({
        description:
          'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
      })
      .exactOptional(),
    workerVersioningMode: z
      .enum([
        'WORKER_VERSIONING_MODE_UNSPECIFIED',
        'WORKER_VERSIONING_MODE_UNVERSIONED',
        'WORKER_VERSIONING_MODE_VERSIONED',
      ])
      .meta({
        description:
          'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Worker Deployment options set in SDK that need to be sent to server in every poll.',
  })

export type WorkerDeploymentOptions = z.infer<typeof WorkerDeploymentOptionsSchema>

export const PollerInfoSchema = z.object({
  lastAccessTime: z.iso.datetime({ offset: true }).exactOptional(),
  identity: z.string().exactOptional(),
  ratePerSecond: z.number().exactOptional(),
  workerVersionCapabilities: WorkerVersionCapabilitiesSchema.meta({
    description:
      'If a worker has opted into the worker versioning feature while polling, its capabilities will\n appear here.\n Deprecated. Replaced by deployment_options.',
  }).exactOptional(),
  deploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description: 'Worker deployment options that SDK sent to server.',
  }).exactOptional(),
})

export type PollerInfo = z.infer<typeof PollerInfoSchema>

export const TaskQueueStatsSchema = z
  .object({
    approximateBacklogCount: z
      .string()
      .meta({
        description:
          'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
      })
      .exactOptional(),
    approximateBacklogAge: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
      })
      .exactOptional(),
    tasksAddRate: z
      .float32()
      .meta({
        description:
          'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      })
      .exactOptional(),
    tasksDispatchRate: z
      .float32()
      .meta({
        description:
          'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
  })

export type TaskQueueStats = z.infer<typeof TaskQueueStatsSchema>

export const TaskQueueVersioningInfoSchema = z.object({
  currentDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
  }).exactOptional(),
  currentVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `current_deployment_version`.' })
    .exactOptional(),
  rampingDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
  }).exactOptional(),
  rampingVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `ramping_deployment_version`.' })
    .exactOptional(),
  rampingVersionPercentage: z
    .float32()
    .meta({
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    })
    .exactOptional(),
  updateTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last time versioning information of this Task Queue changed.' })
    .exactOptional(),
})

export type TaskQueueVersioningInfo = z.infer<typeof TaskQueueVersioningInfoSchema>

export const RateLimitSchema = z.object({
  requestsPerSecond: z
    .float32()
    .meta({ description: 'Zero is a valid rate limit.' })
    .exactOptional(),
})

export type RateLimit = z.infer<typeof RateLimitSchema>

export const RateLimitConfigSchema = z.object({
  rateLimit: RateLimitSchema.exactOptional(),
  metadata: ConfigMetadataSchema.exactOptional(),
})

export type RateLimitConfig = z.infer<typeof RateLimitConfigSchema>

export const TaskQueueConfigSchema = z.object({
  queueRateLimit: RateLimitConfigSchema.meta({
    description: 'Unless modified, this is the system-defined rate limit.',
  }).exactOptional(),
  fairnessKeysRateLimitDefault: RateLimitConfigSchema.meta({
    description:
      'If set, each individual fairness key will be limited to this rate, scaled by the weight of the fairness key.',
  }).exactOptional(),
  fairnessWeightOverrides: z
    .record(z.string(), z.float32())
    .meta({
      description: 'If set, overrides the fairness weights for the corresponding fairness keys.',
    })
    .exactOptional(),
})

export type TaskQueueConfig = z.infer<typeof TaskQueueConfigSchema>

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = z.object({
  requestsPerSecond: z
    .float32()
    .meta({ description: 'The effective rate limit for the task queue.' })
    .exactOptional(),
  rateLimitSource: z
    .enum([
      'RATE_LIMIT_SOURCE_UNSPECIFIED',
      'RATE_LIMIT_SOURCE_API',
      'RATE_LIMIT_SOURCE_WORKER',
      'RATE_LIMIT_SOURCE_SYSTEM',
    ])
    .meta({
      description:
        'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
    })
    .exactOptional(),
})

export type DescribeTaskQueueResponseEffectiveRateLimit = z.infer<
  typeof DescribeTaskQueueResponseEffectiveRateLimitSchema
>

export const TaskIdBlockSchema = z.object({
  startId: z.string().exactOptional(),
  endId: z.string().exactOptional(),
})

export type TaskIdBlock = z.infer<typeof TaskIdBlockSchema>

export const TaskQueueStatusSchema = z
  .object({
    backlogCountHint: z.string().exactOptional(),
    readLevel: z.string().exactOptional(),
    ackLevel: z.string().exactOptional(),
    ratePerSecond: z.number().exactOptional(),
    taskIdBlock: TaskIdBlockSchema.exactOptional(),
  })
  .meta({
    description:
      'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
  })

export type TaskQueueStatus = z.infer<typeof TaskQueueStatusSchema>

export const TaskQueueTypeInfoSchema = z.object({
  pollers: z
    .array(PollerInfoSchema)
    .meta({
      description:
        'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
    })
    .exactOptional(),
  stats: TaskQueueStatsSchema.exactOptional(),
})

export type TaskQueueTypeInfo = z.infer<typeof TaskQueueTypeInfoSchema>

export const TaskQueueVersionInfoSchema = z.object({
  typesInfo: z
    .record(z.string(), TaskQueueTypeInfoSchema)
    .meta({
      description:
        'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
    })
    .exactOptional(),
  taskReachability: z
    .enum([
      'BUILD_ID_TASK_REACHABILITY_UNSPECIFIED',
      'BUILD_ID_TASK_REACHABILITY_REACHABLE',
      'BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
      'BUILD_ID_TASK_REACHABILITY_UNREACHABLE',
    ])
    .meta({
      description:
        "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
    })
    .exactOptional(),
})

export type TaskQueueVersionInfo = z.infer<typeof TaskQueueVersionInfoSchema>

export const DescribeTaskQueueResponseSchema = z.object({
  pollers: z.array(PollerInfoSchema).exactOptional(),
  stats: TaskQueueStatsSchema.meta({
    description:
      'Statistics for the task queue.\n Only set if `report_stats` is set on the request.',
  }).exactOptional(),
  statsByPriorityKey: z
    .record(z.string(), TaskQueueStatsSchema)
    .meta({
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
    })
    .exactOptional(),
  versioningInfo: TaskQueueVersioningInfoSchema.meta({
    description:
      "Specifies which Worker Deployment Version(s) Server routes this Task Queue's tasks to.\n When not present, it means the tasks are routed to Unversioned workers (workers with\n UNVERSIONED or unspecified WorkerVersioningMode.)\n Task Queue Versioning info is updated indirectly by calling SetWorkerDeploymentCurrentVersion\n and SetWorkerDeploymentRampingVersion on Worker Deployments.\n Note: This information is not relevant to Pinned workflow executions and their activities as\n they are always routed to their Pinned Deployment Version. However, new workflow executions\n are typically not Pinned until they complete their first task (unless they are started with\n a Pinned VersioningOverride or are Child Workflows of a Pinned parent).",
  }).exactOptional(),
  config: TaskQueueConfigSchema.meta({
    description: 'Only populated if report_task_queue_config is set to true.',
  }).exactOptional(),
  effectiveRateLimit: DescribeTaskQueueResponseEffectiveRateLimitSchema.exactOptional(),
  taskQueueStatus: TaskQueueStatusSchema.meta({
    description:
      'Deprecated.\n Status of the task queue. Only populated when `include_task_queue_status` is set to true in the request.',
  }).exactOptional(),
  versionsInfo: z
    .record(z.string(), TaskQueueVersionInfoSchema)
    .meta({
      description:
        'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
    })
    .exactOptional(),
})

export type DescribeTaskQueueResponse = z.infer<typeof DescribeTaskQueueResponseSchema>

export const VersionDrainageInfoSchema = z
  .object({
    status: z
      .enum([
        'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
        'VERSION_DRAINAGE_STATUS_DRAINING',
        'VERSION_DRAINAGE_STATUS_DRAINED',
      ])
      .meta({
        description:
          'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
      })
      .exactOptional(),
    lastChangedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time the drainage status changed.' })
      .exactOptional(),
    lastCheckedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last time the system checked for drainage of this version.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
  })

export type VersionDrainageInfo = z.infer<typeof VersionDrainageInfoSchema>

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = z.object({
  version: z
    .string()
    .meta({ description: 'Deprecated. Use `deployment_version`.' })
    .exactOptional(),
  status: z
    .enum([
      'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
      'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
    ])
    .meta({ description: 'The status of the Worker Deployment Version.' })
    .exactOptional(),
  deploymentVersion: WorkerDeploymentVersionSchema.meta({
    description: 'Required.',
  }).exactOptional(),
  createTime: z.iso.datetime({ offset: true }).exactOptional(),
  drainageStatus: z
    .enum([
      'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
      'VERSION_DRAINAGE_STATUS_DRAINING',
      'VERSION_DRAINAGE_STATUS_DRAINED',
    ])
    .meta({ description: 'Deprecated. Use `drainage_info` instead.' })
    .exactOptional(),
  drainageInfo: VersionDrainageInfoSchema.meta({
    description:
      'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping',
  }).exactOptional(),
  currentSinceTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    })
    .exactOptional(),
  rampingSinceTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    })
    .exactOptional(),
  routingUpdateTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
    })
    .exactOptional(),
  firstActivationTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Timestamp when this version first became current or ramping.' })
    .exactOptional(),
  lastCurrentTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
    })
    .exactOptional(),
  lastDeactivationTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
    })
    .exactOptional(),
  computeConfig: ComputeConfigSummarySchema.exactOptional(),
})

export type WorkerDeploymentInfoWorkerDeploymentVersionSummary = z.infer<
  typeof WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema
>

export const RoutingConfigSchema = z.object({
  currentDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value means no Version in this Deployment (except Ramping Version, if present) receives traffic other than tasks of previously Pinned workflows. In absence of a Current Version, remaining traffic after any ramp (if set)  goes to unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.).\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
  }).exactOptional(),
  currentVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `current_deployment_version`.' })
    .exactOptional(),
  rampingDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
  }).exactOptional(),
  rampingVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `ramping_deployment_version`.' })
    .exactOptional(),
  rampingVersionPercentage: z
    .float32()
    .meta({
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    })
    .exactOptional(),
  currentVersionChangedTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Last time current version was changed.' })
    .exactOptional(),
  rampingVersionChangedTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
    })
    .exactOptional(),
  rampingVersionPercentageChangedTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
    })
    .exactOptional(),
  revisionNumber: z
    .string()
    .meta({
      description:
        'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
    })
    .exactOptional(),
})

export type RoutingConfig = z.infer<typeof RoutingConfigSchema>

export const WorkerDeploymentInfoSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Identifies a Worker Deployment. Must be unique within the namespace.' })
      .exactOptional(),
    versionSummaries: z
      .array(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema)
      .meta({
        description:
          'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
      })
      .exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    routingConfig: RoutingConfigSchema.exactOptional(),
    lastModifierIdentity: z
      .string()
      .meta({
        description:
          'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
      })
      .exactOptional(),
    managerIdentity: z
      .string()
      .meta({
        description:
          'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
      })
      .exactOptional(),
    routingConfigUpdateState: z
      .enum([
        'ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED',
        'ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS',
        'ROUTING_CONFIG_UPDATE_STATE_COMPLETED',
      ])
      .meta({
        description:
          'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
  })

export type WorkerDeploymentInfo = z.infer<typeof WorkerDeploymentInfoSchema>

export const DescribeWorkerDeploymentResponseSchema = z.object({
  conflictToken: z
    .string()
    .meta({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
    })
    .exactOptional(),
  workerDeploymentInfo: WorkerDeploymentInfoSchema.exactOptional(),
})

export type DescribeWorkerDeploymentResponse = z.infer<
  typeof DescribeWorkerDeploymentResponseSchema
>

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = z.object({
  name: z.string().exactOptional(),
  type: z
    .enum([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ])
    .exactOptional(),
})

export type WorkerDeploymentVersionInfoVersionTaskQueueInfo = z.infer<
  typeof WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema
>

export const VersionMetadataSchema = z.object({
  entries: z
    .record(z.string(), PayloadSchema)
    .meta({ description: 'Arbitrary key-values.' })
    .exactOptional(),
})

export type VersionMetadata = z.infer<typeof VersionMetadataSchema>

export const WorkerDeploymentVersionInfoSchema = z
  .object({
    version: z
      .string()
      .meta({ description: 'Deprecated. Use `deployment_version`.' })
      .exactOptional(),
    status: z
      .enum([
        'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
        'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
      ])
      .meta({ description: 'The status of the Worker Deployment Version.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'Required.',
    }).exactOptional(),
    deploymentName: z
      .string()
      .meta({ description: 'Deprecated. User deployment_version.deployment_name.' })
      .exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    routingChangedTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
      })
      .exactOptional(),
    currentSinceTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
      })
      .exactOptional(),
    rampingSinceTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
      })
      .exactOptional(),
    firstActivationTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when this version first became current or ramping.' })
      .exactOptional(),
    lastCurrentTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
      })
      .exactOptional(),
    lastDeactivationTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
      })
      .exactOptional(),
    rampPercentage: z
      .float32()
      .meta({
        description:
          'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
      })
      .exactOptional(),
    taskQueueInfos: z
      .array(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema)
      .meta({
        description:
          'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
      })
      .exactOptional(),
    drainageInfo: VersionDrainageInfoSchema.meta({
      description:
        'Helps user determine when it is safe to decommission the workers of this\n Version. Not present when version is current or ramping.\n Current limitations:\n - Not supported for Unversioned mode.\n - Periodically refreshed, may have delays up to few minutes (consult the\n   last_checked_time value).\n - Refreshed only when version is not current or ramping AND the status is not\n   "drained" yet.\n - Once the status is changed to "drained", it is not changed until the Version\n   becomes Current or Ramping again, at which time the drainage info is cleared.\n   This means if the Version is "drained" but new workflows are sent to it via\n   Pinned Versioning Override, the status does not account for those Pinned-override\n   executions and remains "drained".',
    }).exactOptional(),
    metadata: VersionMetadataSchema.meta({
      description: 'Arbitrary user-provided metadata attached to this version.',
    }).exactOptional(),
    computeConfig: ComputeConfigSchema.meta({
      description:
        'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
    }).exactOptional(),
    lastModifierIdentity: z
      .string()
      .meta({
        description:
          'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
  })

export type WorkerDeploymentVersionInfo = z.infer<typeof WorkerDeploymentVersionInfoSchema>

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = z.object({
  name: z.string().exactOptional(),
  type: z
    .enum([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ])
    .exactOptional(),
  stats: TaskQueueStatsSchema.meta({
    description: 'Only set if `report_task_queue_stats` is set on the request.',
  }).exactOptional(),
  statsByPriorityKey: z
    .record(z.string(), TaskQueueStatsSchema)
    .meta({
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
    })
    .exactOptional(),
})

export type DescribeWorkerDeploymentVersionResponseVersionTaskQueue = z.infer<
  typeof DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema
>

export const DescribeWorkerDeploymentVersionResponseSchema = z.object({
  workerDeploymentVersionInfo: WorkerDeploymentVersionInfoSchema.exactOptional(),
  versionTaskQueues: z
    .array(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema)
    .meta({
      description: 'All the Task Queues that have ever polled from this Deployment version.',
    })
    .exactOptional(),
})

export type DescribeWorkerDeploymentVersionResponse = z.infer<
  typeof DescribeWorkerDeploymentVersionResponseSchema
>

export const WorkerHostInfoSchema = z
  .object({
    hostName: z.string().meta({ description: 'Worker host identifier.' }).exactOptional(),
    workerGroupingKey: z
      .string()
      .meta({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      })
      .exactOptional(),
    processId: z
      .string()
      .meta({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      })
      .exactOptional(),
    currentHostCpuUsage: z
      .float32()
      .meta({
        description:
          'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
      })
      .exactOptional(),
    currentHostMemUsage: z
      .float32()
      .meta({
        description:
          'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Holds everything needed to identify the worker host/process context' })

export type WorkerHostInfo = z.infer<typeof WorkerHostInfoSchema>

export const WorkerSlotsInfoSchema = z.object({
  currentAvailableSlots: z
    .int32()
    .meta({
      description:
        'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
    })
    .exactOptional(),
  currentUsedSlots: z
    .int32()
    .meta({ description: 'Number of slots used by the worker for specific tasks.' })
    .exactOptional(),
  slotSupplierKind: z
    .string()
    .meta({
      description:
        'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
    })
    .exactOptional(),
  totalProcessedTasks: z
    .int32()
    .meta({
      description:
        'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
    })
    .exactOptional(),
  totalFailedTasks: z
    .int32()
    .meta({ description: 'Total number of failed tasks processed by the worker so far.' })
    .exactOptional(),
  lastIntervalProcessedTasks: z
    .int32()
    .meta({
      description:
        'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
    })
    .exactOptional(),
  lastIntervalFailureTasks: z
    .int32()
    .meta({
      description: 'Number of failed tasks processed since the last heartbeat from the worker.',
    })
    .exactOptional(),
})

export type WorkerSlotsInfo = z.infer<typeof WorkerSlotsInfoSchema>

export const WorkerPollerInfoSchema = z.object({
  currentPollers: z
    .int32()
    .meta({ description: 'Number of polling RPCs that are currently in flight.' })
    .exactOptional(),
  lastSuccessfulPollTime: z.iso.datetime({ offset: true }).exactOptional(),
  isAutoscaling: z
    .boolean()
    .meta({ description: 'Set true if the number of concurrent pollers is auto-scaled' })
    .exactOptional(),
})

export type WorkerPollerInfo = z.infer<typeof WorkerPollerInfoSchema>

export const PluginInfoSchema = z.object({
  name: z.string().meta({ description: 'The name of the plugin, required.' }).exactOptional(),
  version: z
    .string()
    .meta({ description: 'The version of the plugin, may be empty.' })
    .exactOptional(),
})

export type PluginInfo = z.infer<typeof PluginInfoSchema>

export const StorageDriverInfoSchema = z.object({
  type: z.string().meta({ description: 'The type of the driver, required.' }).exactOptional(),
})

export type StorageDriverInfo = z.infer<typeof StorageDriverInfoSchema>

export const WorkerHeartbeatSchema = z
  .object({
    workerInstanceKey: z
      .string()
      .meta({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      })
      .exactOptional(),
    workerIdentity: z
      .string()
      .meta({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      })
      .exactOptional(),
    hostInfo: WorkerHostInfoSchema.meta({
      description: 'Worker host information.',
    }).exactOptional(),
    taskQueue: z
      .string()
      .meta({ description: 'Task queue this worker is polling for tasks.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.exactOptional(),
    sdkName: z.string().exactOptional(),
    sdkVersion: z.string().exactOptional(),
    status: z
      .enum([
        'WORKER_STATUS_UNSPECIFIED',
        'WORKER_STATUS_RUNNING',
        'WORKER_STATUS_SHUTTING_DOWN',
        'WORKER_STATUS_SHUTDOWN',
      ])
      .meta({ description: 'Worker status. Defined by SDK.' })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      })
      .exactOptional(),
    heartbeatTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
      })
      .exactOptional(),
    elapsedSinceLastHeartbeat: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Elapsed time since the last heartbeat from the worker.' })
      .exactOptional(),
    workflowTaskSlotsInfo: WorkerSlotsInfoSchema.exactOptional(),
    activityTaskSlotsInfo: WorkerSlotsInfoSchema.exactOptional(),
    nexusTaskSlotsInfo: WorkerSlotsInfoSchema.exactOptional(),
    localActivitySlotsInfo: WorkerSlotsInfoSchema.exactOptional(),
    workflowPollerInfo: WorkerPollerInfoSchema.exactOptional(),
    workflowStickyPollerInfo: WorkerPollerInfoSchema.exactOptional(),
    activityPollerInfo: WorkerPollerInfoSchema.exactOptional(),
    nexusPollerInfo: WorkerPollerInfoSchema.exactOptional(),
    totalStickyCacheHit: z
      .int32()
      .meta({ description: 'A Workflow Task found a cached Workflow Execution to run against.' })
      .exactOptional(),
    totalStickyCacheMiss: z
      .int32()
      .meta({
        description: 'A Workflow Task did not find a cached Workflow execution to run against.',
      })
      .exactOptional(),
    currentStickyCacheSize: z
      .int32()
      .meta({ description: 'Current cache size, expressed in number of Workflow Executions.' })
      .exactOptional(),
    plugins: z
      .array(PluginInfoSchema)
      .meta({ description: 'Plugins currently in use by this SDK.' })
      .exactOptional(),
    drivers: z
      .array(StorageDriverInfoSchema)
      .meta({ description: 'Storage drivers in use by this SDK.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
  })

export type WorkerHeartbeat = z.infer<typeof WorkerHeartbeatSchema>

export const WorkerInfoSchema = z
  .object({ workerHeartbeat: WorkerHeartbeatSchema.exactOptional() })
  .meta({ description: 'Detailed worker information.' })

export type WorkerInfo = z.infer<typeof WorkerInfoSchema>

export const DescribeWorkerResponseSchema = z.object({
  workerInfo: WorkerInfoSchema.exactOptional(),
})

export type DescribeWorkerResponse = z.infer<typeof DescribeWorkerResponseSchema>

export const WorkflowExecutionConfigSchema = z.object({
  taskQueue: TaskQueueSchema.exactOptional(),
  workflowExecutionTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .exactOptional(),
  workflowRunTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .exactOptional(),
  defaultWorkflowTaskTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .exactOptional(),
  userMetadata: UserMetadataSchema.meta({
    description: 'User metadata provided on start workflow.',
  }).exactOptional(),
})

export type WorkflowExecutionConfig = z.infer<typeof WorkflowExecutionConfigSchema>

export const ResetPointInfoSchema = z
  .object({
    buildId: z.string().meta({ description: 'Worker build id.' }).exactOptional(),
    binaryChecksum: z
      .string()
      .meta({ description: 'Deprecated. A worker binary version identifier.' })
      .exactOptional(),
    runId: z
      .string()
      .meta({
        description:
          'The first run ID in the execution chain that was touched by this worker build.',
      })
      .exactOptional(),
    firstWorkflowTaskCompletedId: z
      .string()
      .meta({
        description:
          'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
      })
      .exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    expireTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
      })
      .exactOptional(),
    resettable: z
      .boolean()
      .meta({
        description: 'false if the reset point has pending childWFs/reqCancels/signalExternals.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
  })

export type ResetPointInfo = z.infer<typeof ResetPointInfoSchema>

export const ResetPointsSchema = z.object({ points: z.array(ResetPointInfoSchema).exactOptional() })

export type ResetPoints = z.infer<typeof ResetPointsSchema>

export const WorkflowExecutionVersioningInfoSchema = z
  .object({
    behavior: z
      .enum([
        'VERSIONING_BEHAVIOR_UNSPECIFIED',
        'VERSIONING_BEHAVIOR_PINNED',
        'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      ])
      .meta({
        description:
          "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
      })
      .exactOptional(),
    deployment: DeploymentSchema.meta({
      description:
        'The worker deployment that completed the last workflow task of this workflow execution. Must\n be present if `behavior` is set. Absent value means no workflow task is completed, or the\n last workflow task was completed by an unversioned worker. Unversioned workers may still send\n a deployment value which will be stored here, so the right way to check if an execution is\n versioned if an execution is versioned or not is via the `behavior` field.\n Note that `deployment` is overridden by `versioning_override` if the latter is present.\n Deprecated. Use `deployment_version`.',
    }).exactOptional(),
    version: z
      .string()
      .meta({ description: 'Deprecated. Use `deployment_version`.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description:
        "The Worker Deployment Version that completed the last workflow task of this workflow execution.\n An absent value means no workflow task is completed, or the workflow is unversioned.\n If present, and `behavior` is UNSPECIFIED, the last task of this workflow execution was completed\n by a worker that is not using versioning but _is_ passing Deployment Name and Build ID.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n\n Note that if `versioning_override.behavior` is PINNED then `versioning_override.pinned_version`\n will override this value.",
    }).exactOptional(),
    versioningOverride: VersioningOverrideSchema.meta({
      description:
        'Present if user has set an execution-specific versioning override. This override takes\n precedence over SDK-sent `behavior` (and `version` when override is PINNED). An\n override can be set when starting a new execution, as well as afterwards by calling the\n `UpdateWorkflowExecutionOptions` API.\n Pinned overrides are automatically inherited by child workflows, continue-as-new workflows,\n workflow retries, and cron workflows.',
    }).exactOptional(),
    deploymentTransition: DeploymentTransitionSchema.meta({
      description:
        "When present, indicates the workflow is transitioning to a different deployment. Can\n indicate one of the following transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current deployment if the task queue's current\n deployment is different from the workflow's deployment.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current deployment. As soon as a poller from\n that deployment is available to receive the task, the workflow will automatically start a\n transition to that deployment and continue execution there.\n A deployment transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target deployment, the\n transition completes and the workflow's `deployment` and `behavior` fields are updated per\n the worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new deployment.\n Deprecated. Use version_transition.",
    }).exactOptional(),
    versionTransition: DeploymentVersionTransitionSchema.meta({
      description:
        "When present, indicates the workflow is transitioning to a different deployment version\n (which may belong to the same deployment name or another). Can indicate one of the following\n transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment version, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current version if the task queue's current version is\n different from the workflow's current deployment version.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current version. As soon as a poller from\n that deployment version is available to receive the task, the workflow will automatically\n start a transition to that version and continue execution there.\n A version transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target version, the\n transition completes and the workflow's `behavior`, and `deployment_version` fields are updated per the\n worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new version.",
    }).exactOptional(),
    revisionNumber: z
      .string()
      .meta({
        description:
          'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
      })
      .exactOptional(),
    continueAsNewInitialVersioningBehavior: z
      .enum([
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
      ])
      .meta({
        description:
          'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
  })

export type WorkflowExecutionVersioningInfo = z.infer<typeof WorkflowExecutionVersioningInfoSchema>

export const WorkflowExecutionInfoSchema = z
  .object({
    execution: WorkflowExecutionSchema.exactOptional(),
    type: WorkflowTypeSchema.exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    closeTime: z.iso.datetime({ offset: true }).exactOptional(),
    status: z
      .enum([
        'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
        'WORKFLOW_EXECUTION_STATUS_RUNNING',
        'WORKFLOW_EXECUTION_STATUS_COMPLETED',
        'WORKFLOW_EXECUTION_STATUS_FAILED',
        'WORKFLOW_EXECUTION_STATUS_CANCELED',
        'WORKFLOW_EXECUTION_STATUS_TERMINATED',
        'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
        'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
        'WORKFLOW_EXECUTION_STATUS_PAUSED',
      ])
      .exactOptional(),
    historyLength: z.string().exactOptional(),
    parentNamespaceId: z.string().exactOptional(),
    parentExecution: WorkflowExecutionSchema.exactOptional(),
    executionTime: z.iso.datetime({ offset: true }).exactOptional(),
    memo: MemoSchema.exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    autoResetPoints: ResetPointsSchema.exactOptional(),
    taskQueue: z.string().exactOptional(),
    stateTransitionCount: z.string().exactOptional(),
    historySizeBytes: z.string().exactOptional(),
    mostRecentWorkerVersionStamp: WorkerVersionStampSchema.meta({
      description:
        'If set, the most recent worker version stamp that appeared in a workflow task completion\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }).exactOptional(),
    executionDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
      })
      .exactOptional(),
    rootExecution: WorkflowExecutionSchema.meta({
      description:
        'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n 1. A workflow without parent workflow is its own root workflow.\n 2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.',
    }).exactOptional(),
    assignedBuildId: z
      .string()
      .meta({
        description:
          'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      })
      .exactOptional(),
    inheritedBuildId: z
      .string()
      .meta({
        description:
          'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      })
      .exactOptional(),
    firstRunId: z
      .string()
      .meta({
        description:
          'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
      })
      .exactOptional(),
    versioningInfo: WorkflowExecutionVersioningInfoSchema.meta({
      description:
        'Absent value means the workflow execution is not versioned. When present, the execution might\n be versioned or unversioned, depending on `versioning_info.behavior` and `versioning_info.versioning_override`.\n Experimental. Versioning info is experimental and might change in the future.',
    }).exactOptional(),
    workerDeploymentName: z
      .string()
      .meta({
        description: 'The name of Worker Deployment that completed the most recent workflow task.',
      })
      .exactOptional(),
    priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
    externalPayloadSizeBytes: z
      .string()
      .meta({
        description: 'Total size in bytes of all external payloads referenced in workflow history.',
      })
      .exactOptional(),
    externalPayloadCount: z
      .string()
      .meta({ description: 'Count of external payloads referenced in workflow history.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
  })

export type WorkflowExecutionInfo = z.infer<typeof WorkflowExecutionInfoSchema>

export const PauseInfoManualSchema = z.object({
  identity: z
    .string()
    .meta({ description: 'The identity of the actor that paused the activity.' })
    .exactOptional(),
  reason: z.string().meta({ description: 'Reason for pausing the activity.' }).exactOptional(),
})

export type PauseInfoManual = z.infer<typeof PauseInfoManualSchema>

export const PauseInfoRuleSchema = z.object({
  ruleId: z.string().meta({ description: 'The rule that paused the activity.' }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the actor that created the rule.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason why rule was created. Populated from rule description.' })
    .exactOptional(),
})

export type PauseInfoRule = z.infer<typeof PauseInfoRuleSchema>

export const PendingActivityInfoPauseInfoSchema = z.object({
  pauseTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time when the activity was paused.' })
    .exactOptional(),
  manual: PauseInfoManualSchema.meta({
    description: 'activity was paused by the manual intervention',
  }).exactOptional(),
  rule: PauseInfoRuleSchema.meta({
    description: 'activity was paused by the rule',
  }).exactOptional(),
})

export type PendingActivityInfoPauseInfo = z.infer<typeof PendingActivityInfoPauseInfoSchema>

export const PendingActivityInfoSchema = z.object({
  activityId: z.string().exactOptional(),
  activityType: ActivityTypeSchema.exactOptional(),
  state: z
    .enum([
      'PENDING_ACTIVITY_STATE_UNSPECIFIED',
      'PENDING_ACTIVITY_STATE_SCHEDULED',
      'PENDING_ACTIVITY_STATE_STARTED',
      'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
      'PENDING_ACTIVITY_STATE_PAUSED',
      'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
    ])
    .exactOptional(),
  heartbeatDetails: PayloadsSchema.exactOptional(),
  lastHeartbeatTime: z.iso.datetime({ offset: true }).exactOptional(),
  lastStartedTime: z.iso.datetime({ offset: true }).exactOptional(),
  attempt: z.int32().exactOptional(),
  maximumAttempts: z.int32().exactOptional(),
  scheduledTime: z.iso.datetime({ offset: true }).exactOptional(),
  expirationTime: z.iso.datetime({ offset: true }).exactOptional(),
  lastFailure: FailureSchema.exactOptional(),
  lastWorkerIdentity: z.string().exactOptional(),
  lastIndependentlyAssignedBuildId: z
    .string()
    .meta({
      description:
        'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
    })
    .exactOptional(),
  lastWorkerVersionStamp: WorkerVersionStampSchema.meta({
    description:
      'Deprecated. The version stamp of the worker to whom this activity was most recently dispatched\n This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
  currentRetryInterval: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
    })
    .exactOptional(),
  lastAttemptCompleteTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
    })
    .exactOptional(),
  nextAttemptScheduleTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
    })
    .exactOptional(),
  paused: z.boolean().meta({ description: 'Indicates if activity is paused.' }).exactOptional(),
  lastDeployment: DeploymentSchema.meta({
    description:
      'The deployment this activity was dispatched to most recently. Present only if the activity\n was dispatched to a versioned worker.\n Deprecated. Use `last_deployment_version`.',
  }).exactOptional(),
  lastWorkerDeploymentVersion: z
    .string()
    .meta({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
    })
    .exactOptional(),
  lastDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
  }).exactOptional(),
  priority: PrioritySchema.meta({
    description:
      'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
  }).exactOptional(),
  pauseInfo: PendingActivityInfoPauseInfoSchema.exactOptional(),
  activityOptions: ActivityOptionsSchema.meta({
    description:
      'Current activity options. May be different from the one used to start the activity.',
  }).exactOptional(),
})

export type PendingActivityInfo = z.infer<typeof PendingActivityInfoSchema>

export const PendingChildExecutionInfoSchema = z.object({
  workflowId: z.string().exactOptional(),
  runId: z.string().exactOptional(),
  workflowTypeName: z.string().exactOptional(),
  initiatedId: z.string().exactOptional(),
  parentClosePolicy: z
    .enum([
      'PARENT_CLOSE_POLICY_UNSPECIFIED',
      'PARENT_CLOSE_POLICY_TERMINATE',
      'PARENT_CLOSE_POLICY_ABANDON',
      'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
    ])
    .meta({ description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' })
    .exactOptional(),
})

export type PendingChildExecutionInfo = z.infer<typeof PendingChildExecutionInfoSchema>

export const PendingWorkflowTaskInfoSchema = z.object({
  state: z
    .enum([
      'PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED',
      'PENDING_WORKFLOW_TASK_STATE_SCHEDULED',
      'PENDING_WORKFLOW_TASK_STATE_STARTED',
    ])
    .exactOptional(),
  scheduledTime: z.iso.datetime({ offset: true }).exactOptional(),
  originalScheduledTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
    })
    .exactOptional(),
  startedTime: z.iso.datetime({ offset: true }).exactOptional(),
  attempt: z.int32().exactOptional(),
})

export type PendingWorkflowTaskInfo = z.infer<typeof PendingWorkflowTaskInfoSchema>

export const NexusOperationCancellationInfoSchema = z
  .object({
    requestedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when cancellation was requested.' })
      .exactOptional(),
    state: z
      .enum([
        'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
        'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
        'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
        'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
        'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
        'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
        'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
      ])
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
      })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the last attempt completed.' })
      .exactOptional(),
    lastAttemptFailure: FailureSchema.meta({
      description: "The last attempt's failure, if any.",
    }).exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the next attempt is scheduled.' })
      .exactOptional(),
    blockedReason: z
      .string()
      .meta({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NexusOperationCancellationInfo contains the state of a nexus operation cancellation.',
  })

export type NexusOperationCancellationInfo = z.infer<typeof NexusOperationCancellationInfoSchema>

export const PendingNexusOperationInfoSchema = z
  .object({
    endpoint: z
      .string()
      .meta({
        description: "Endpoint name.\n Resolved to a URL via the cluster's endpoint registry.",
      })
      .exactOptional(),
    service: z.string().meta({ description: 'Service name.' }).exactOptional(),
    operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
    operationId: z
      .string()
      .meta({
        description:
          'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
      })
      .exactOptional(),
    scheduleToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    scheduledTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the operation was scheduled.' })
      .exactOptional(),
    state: z
      .enum([
        'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
        'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
        'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
        'PENDING_NEXUS_OPERATION_STATE_STARTED',
        'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
      ])
      .exactOptional(),
    attempt: z
      .int32()
      .meta({
        description:
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
      })
      .exactOptional(),
    lastAttemptCompleteTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the last attempt completed.' })
      .exactOptional(),
    lastAttemptFailure: FailureSchema.meta({
      description: "The last attempt's failure, if any.",
    }).exactOptional(),
    nextAttemptScheduleTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the next attempt is scheduled.' })
      .exactOptional(),
    cancellationInfo: NexusOperationCancellationInfoSchema.exactOptional(),
    scheduledEventId: z
      .string()
      .meta({
        description:
          'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
      })
      .exactOptional(),
    blockedReason: z
      .string()
      .meta({
        description: 'If the state is BLOCKED, blocked reason provides additional information.',
      })
      .exactOptional(),
    operationToken: z
      .string()
      .meta({
        description:
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
      })
      .exactOptional(),
    scheduleToStartTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    startToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
  })
  .meta({
    description: 'PendingNexusOperationInfo contains the state of a pending Nexus operation.',
  })

export type PendingNexusOperationInfo = z.infer<typeof PendingNexusOperationInfoSchema>

export const RequestIdInfoSchema = z
  .object({
    eventType: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_SCHEDULED',
        'EVENT_TYPE_WORKFLOW_TASK_STARTED',
        'EVENT_TYPE_WORKFLOW_TASK_COMPLETED',
        'EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_SCHEDULED',
        'EVENT_TYPE_ACTIVITY_TASK_STARTED',
        'EVENT_TYPE_ACTIVITY_TASK_COMPLETED',
        'EVENT_TYPE_ACTIVITY_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT',
        'EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED',
        'EVENT_TYPE_ACTIVITY_TASK_CANCELED',
        'EVENT_TYPE_TIMER_STARTED',
        'EVENT_TYPE_TIMER_FIRED',
        'EVENT_TYPE_TIMER_CANCELED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_MARKER_RECORDED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED',
        'EVENT_TYPE_NEXUS_OPERATION_SCHEDULED',
        'EVENT_TYPE_NEXUS_OPERATION_STARTED',
        'EVENT_TYPE_NEXUS_OPERATION_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_FAILED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCELED',
        'EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED',
      ])
      .meta({ description: 'The event type of the history event generated by the request.' })
      .exactOptional(),
    eventId: z
      .string()
      .meta({
        description:
          "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
      })
      .exactOptional(),
    buffered: z
      .boolean()
      .meta({
        description:
          'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
      })
      .exactOptional(),
  })
  .meta({ description: 'RequestIdInfo contains details of a request ID.' })

export type RequestIdInfo = z.infer<typeof RequestIdInfoSchema>

export const WorkflowExecutionPauseInfoSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the client who paused the workflow execution.' })
      .exactOptional(),
    pausedTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time when the workflow execution was paused.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason for pausing the workflow execution.' })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkflowExecutionPauseInfo contains the information about a workflow execution pause.',
  })

export type WorkflowExecutionPauseInfo = z.infer<typeof WorkflowExecutionPauseInfoSchema>

export const WorkflowExecutionExtendedInfoSchema = z
  .object({
    executionExpirationTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
      })
      .exactOptional(),
    runExpirationTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
      })
      .exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({ description: 'indicates if the workflow received a cancel request' })
      .exactOptional(),
    lastResetTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Last workflow reset time. Nil if the workflow was never reset.' })
      .exactOptional(),
    originalStartTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Original workflow start time.' })
      .exactOptional(),
    resetRunId: z
      .string()
      .meta({
        description:
          'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
      })
      .exactOptional(),
    requestIdInfos: z
      .record(z.string(), RequestIdInfoSchema)
      .meta({
        description:
          'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
      })
      .exactOptional(),
    pauseInfo: WorkflowExecutionPauseInfoSchema.meta({
      description: 'Information about the workflow execution pause operation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Holds all the extra information about workflow execution that is not part of Visibility.',
  })

export type WorkflowExecutionExtendedInfo = z.infer<typeof WorkflowExecutionExtendedInfoSchema>

export const DescribeWorkflowExecutionResponseSchema = z.object({
  executionConfig: WorkflowExecutionConfigSchema.exactOptional(),
  workflowExecutionInfo: WorkflowExecutionInfoSchema.exactOptional(),
  pendingActivities: z.array(PendingActivityInfoSchema).exactOptional(),
  pendingChildren: z.array(PendingChildExecutionInfoSchema).exactOptional(),
  pendingWorkflowTask: PendingWorkflowTaskInfoSchema.exactOptional(),
  callbacks: z.array(CallbackInfoSchema).exactOptional(),
  pendingNexusOperations: z.array(PendingNexusOperationInfoSchema).exactOptional(),
  workflowExtendedInfo: WorkflowExecutionExtendedInfoSchema.exactOptional(),
})

export type DescribeWorkflowExecutionResponse = z.infer<
  typeof DescribeWorkflowExecutionResponseSchema
>

export const DescribeWorkflowRuleResponseSchema = z.object({
  rule: WorkflowRuleSchema.meta({ description: 'The rule that was read.' }).exactOptional(),
})

export type DescribeWorkflowRuleResponse = z.infer<typeof DescribeWorkflowRuleResponseSchema>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = z.object({
  initiatedEventId: z
    .string()
    .meta({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
})

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = z.infer<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = z.object({
  initiatedEventId: z
    .string()
    .meta({
      description:
        'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type ExternalWorkflowExecutionSignaledEventAttributes = z.infer<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const WorkerSelectorSchema = z
  .object({
    workerInstanceKey: z
      .string()
      .meta({ description: 'Worker instance key to which the command should be sent.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
  })

export type WorkerSelector = z.infer<typeof WorkerSelectorSchema>

export const FetchWorkerConfigRequestSchema = z.object({
  namespace: z.string().meta({ description: 'Namespace this worker belongs to.' }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason for sending worker command, can be used for audit purpose.' })
    .exactOptional(),
  selector: WorkerSelectorSchema.meta({
    description:
      'Defines which workers should receive this command.\n only single worker is supported at this time.',
  }).exactOptional(),
  resourceId: z
    .string()
    .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
    .exactOptional(),
})

export type FetchWorkerConfigRequest = z.infer<typeof FetchWorkerConfigRequestSchema>

export const WorkerConfigSimplePollerBehaviorSchema = z.object({
  maxPollers: z.int32().exactOptional(),
})

export type WorkerConfigSimplePollerBehavior = z.infer<
  typeof WorkerConfigSimplePollerBehaviorSchema
>

export const WorkerConfigAutoscalingPollerBehaviorSchema = z.object({
  minPollers: z
    .int32()
    .meta({
      description:
        'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
    })
    .exactOptional(),
  maxPollers: z
    .int32()
    .meta({
      description: 'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
    })
    .exactOptional(),
  initialPollers: z
    .int32()
    .meta({
      description:
        'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
    })
    .exactOptional(),
})

export type WorkerConfigAutoscalingPollerBehavior = z.infer<
  typeof WorkerConfigAutoscalingPollerBehaviorSchema
>

export const WorkerConfigSchema = z.object({
  workflowCacheSize: z.int32().exactOptional(),
  simplePollerBehavior: WorkerConfigSimplePollerBehaviorSchema.exactOptional(),
  autoscalingPollerBehavior: WorkerConfigAutoscalingPollerBehaviorSchema.exactOptional(),
})

export type WorkerConfig = z.infer<typeof WorkerConfigSchema>

export const FetchWorkerConfigResponseSchema = z.object({
  workerConfig: WorkerConfigSchema.meta({
    description: 'The worker configuration.',
  }).exactOptional(),
})

export type FetchWorkerConfigResponse = z.infer<typeof FetchWorkerConfigResponseSchema>

export const ReleaseInfoSchema = z
  .object({
    version: z.string().exactOptional(),
    releaseTime: z.iso.datetime({ offset: true }).exactOptional(),
    notes: z.string().exactOptional(),
  })
  .meta({ description: 'ReleaseInfo contains information about specific version of temporal.' })

export type ReleaseInfo = z.infer<typeof ReleaseInfoSchema>

export const VersionInfoSchema = z
  .object({
    current: ReleaseInfoSchema.exactOptional(),
    recommended: ReleaseInfoSchema.exactOptional(),
    instructions: z.string().exactOptional(),
    alerts: z.array(AlertSchema).exactOptional(),
    lastUpdateTime: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description:
      'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
  })

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const GetClusterInfoResponseSchema = z
  .object({
    supportedClients: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
      })
      .exactOptional(),
    serverVersion: z.string().exactOptional(),
    clusterId: z.string().exactOptional(),
    versionInfo: VersionInfoSchema.exactOptional(),
    clusterName: z.string().exactOptional(),
    historyShardCount: z.int32().exactOptional(),
    persistenceStore: z.string().exactOptional(),
    visibilityStore: z.string().exactOptional(),
    initialFailoverVersion: z.string().exactOptional(),
    failoverVersionIncrement: z.string().exactOptional(),
  })
  .meta({ description: 'GetClusterInfoResponse contains information about Temporal cluster.' })

export type GetClusterInfoResponse = z.infer<typeof GetClusterInfoResponseSchema>

export const GetCurrentDeploymentResponseSchema = z
  .object({ currentDeploymentInfo: DeploymentInfoSchema.exactOptional() })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type GetCurrentDeploymentResponse = z.infer<typeof GetCurrentDeploymentResponseSchema>

export const GetDeploymentReachabilityResponseSchema = z
  .object({
    deploymentInfo: DeploymentInfoSchema.exactOptional(),
    reachability: z
      .enum([
        'DEPLOYMENT_REACHABILITY_UNSPECIFIED',
        'DEPLOYMENT_REACHABILITY_REACHABLE',
        'DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
        'DEPLOYMENT_REACHABILITY_UNREACHABLE',
      ])
      .exactOptional(),
    lastUpdateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
      })
      .exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type GetDeploymentReachabilityResponse = z.infer<
  typeof GetDeploymentReachabilityResponseSchema
>

export const GetNexusEndpointResponseSchema = z.object({ endpoint: EndpointSchema.exactOptional() })

export type GetNexusEndpointResponse = z.infer<typeof GetNexusEndpointResponseSchema>

export const GetSystemInfoResponseCapabilitiesSchema = z
  .object({
    signalAndQueryHeader: z
      .boolean()
      .meta({ description: 'True if signal and query headers are supported.' })
      .exactOptional(),
    internalErrorDifferentiation: z
      .boolean()
      .meta({
        description:
          'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
      })
      .exactOptional(),
    activityFailureIncludeHeartbeat: z
      .boolean()
      .meta({
        description: 'True if RespondActivityTaskFailed API supports including heartbeat details',
      })
      .exactOptional(),
    supportsSchedules: z
      .boolean()
      .meta({ description: 'Supports scheduled workflow features.' })
      .exactOptional(),
    encodedFailureAttributes: z
      .boolean()
      .meta({
        description:
          'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
      })
      .exactOptional(),
    buildIdBasedVersioning: z
      .boolean()
      .meta({
        description:
          "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
      })
      .exactOptional(),
    upsertMemo: z
      .boolean()
      .meta({ description: 'True if server supports upserting workflow memo' })
      .exactOptional(),
    eagerWorkflowStart: z
      .boolean()
      .meta({
        description:
          'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
      })
      .exactOptional(),
    sdkMetadata: z
      .boolean()
      .meta({
        description:
          'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
      })
      .exactOptional(),
    countGroupByExecutionStatus: z
      .boolean()
      .meta({ description: 'True if the server supports count group by execution status' })
      .exactOptional(),
    nexus: z
      .boolean()
      .meta({
        description:
          'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
      })
      .exactOptional(),
    serverScaledDeployments: z
      .boolean()
      .meta({
        description:
          'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'System capability details.' })

export type GetSystemInfoResponseCapabilities = z.infer<
  typeof GetSystemInfoResponseCapabilitiesSchema
>

export const GetSystemInfoResponseSchema = z.object({
  serverVersion: z.string().meta({ description: 'Version of the server.' }).exactOptional(),
  capabilities: GetSystemInfoResponseCapabilitiesSchema.meta({
    description: 'All capabilities the system supports.',
  }).exactOptional(),
})

export type GetSystemInfoResponse = z.infer<typeof GetSystemInfoResponseSchema>

export const GetWorkerBuildIdCompatibilityResponseSchema = z
  .object({
    majorVersionSets: z
      .array(CompatibleVersionSetSchema)
      .meta({
        description:
          'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
      })
      .exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release]' })

export type GetWorkerBuildIdCompatibilityResponse = z.infer<
  typeof GetWorkerBuildIdCompatibilityResponseSchema
>

export const GetWorkerTaskReachabilityResponseSchema = z
  .object({
    buildIdReachability: z
      .array(BuildIdReachabilitySchema)
      .meta({
        description:
          "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
      })
      .exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.' })

export type GetWorkerTaskReachabilityResponse = z.infer<
  typeof GetWorkerTaskReachabilityResponseSchema
>

export const TimestampedBuildIdAssignmentRuleSchema = z.object({
  rule: BuildIdAssignmentRuleSchema.exactOptional(),
  createTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TimestampedBuildIdAssignmentRule = z.infer<
  typeof TimestampedBuildIdAssignmentRuleSchema
>

export const TimestampedCompatibleBuildIdRedirectRuleSchema = z.object({
  rule: CompatibleBuildIdRedirectRuleSchema.exactOptional(),
  createTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type TimestampedCompatibleBuildIdRedirectRule = z.infer<
  typeof TimestampedCompatibleBuildIdRedirectRuleSchema
>

export const GetWorkerVersioningRulesResponseSchema = z
  .object({
    assignmentRules: z.array(TimestampedBuildIdAssignmentRuleSchema).exactOptional(),
    compatibleRedirectRules: z
      .array(TimestampedCompatibleBuildIdRedirectRuleSchema)
      .exactOptional(),
    conflictToken: z
      .string()
      .meta({
        description:
          'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
      })
      .exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release]' })

export type GetWorkerVersioningRulesResponse = z.infer<
  typeof GetWorkerVersioningRulesResponseSchema
>

export const PrincipalSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Low-cardinality category of the principal (e.g., "jwt", "users").' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Identifier within that category (e.g., sub JWT claim, email address).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
  })

export type Principal = z.infer<typeof PrincipalSchema>

export const InheritedAutoUpgradeInfoSchema = z
  .object({
    sourceDeploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'The source deployment version of the parent/previous workflow.',
    }).exactOptional(),
    sourceDeploymentRevisionNumber: z
      .string()
      .meta({
        description:
          'The revision number of the source deployment version of the parent/previous workflow.',
      })
      .exactOptional(),
    continueAsNewInitialVersioningBehavior: z
      .enum([
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
      ])
      .meta({
        description:
          'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
  })

export type InheritedAutoUpgradeInfo = z.infer<typeof InheritedAutoUpgradeInfoSchema>

export const WorkflowExecutionStartedEventAttributesSchema = z
  .object({
    workflowType: WorkflowTypeSchema.exactOptional(),
    parentWorkflowNamespace: z
      .string()
      .meta({
        description:
          'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
      })
      .exactOptional(),
    parentWorkflowNamespaceId: z.string().exactOptional(),
    parentWorkflowExecution: WorkflowExecutionSchema.meta({
      description:
        'Contains information about parent workflow execution that initiated the child workflow these attributes belong to.\n If the workflow these attributes belong to is not a child workflow of any other execution, this field will not be populated.',
    }).exactOptional(),
    parentInitiatedEventId: z
      .string()
      .meta({ description: 'EventID of the child execution initiated event in parent workflow' })
      .exactOptional(),
    taskQueue: TaskQueueSchema.exactOptional(),
    input: PayloadsSchema.meta({
      description: 'SDK will deserialize this and provide it as arguments to the workflow function',
    }).exactOptional(),
    workflowExecutionTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description: 'Total workflow execution timeout including retries and continue as new.',
      })
      .exactOptional(),
    workflowRunTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Timeout of a single workflow run.' })
      .exactOptional(),
    workflowTaskTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Timeout of a single workflow task.' })
      .exactOptional(),
    continuedExecutionRunId: z
      .string()
      .meta({
        description:
          'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
      })
      .exactOptional(),
    initiator: z
      .enum([
        'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
        'CONTINUE_AS_NEW_INITIATOR_RETRY',
        'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
      ])
      .exactOptional(),
    continuedFailure: FailureSchema.exactOptional(),
    lastCompletionResult: PayloadsSchema.exactOptional(),
    originalExecutionRunId: z
      .string()
      .meta({
        description:
          'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Identity of the client who requested this execution' })
      .exactOptional(),
    firstExecutionRunId: z
      .string()
      .meta({
        description:
          'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
      })
      .exactOptional(),
    retryPolicy: RetryPolicySchema.exactOptional(),
    attempt: z
      .int32()
      .meta({
        description: 'Starting at 1, the number of times we have tried to execute this workflow',
      })
      .exactOptional(),
    workflowExecutionExpirationTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
      })
      .exactOptional(),
    cronSchedule: z
      .string()
      .meta({ description: 'If this workflow runs on a cron schedule, it will appear here' })
      .exactOptional(),
    firstWorkflowTaskBackoff: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
      })
      .exactOptional(),
    memo: MemoSchema.exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    prevAutoResetPoints: ResetPointsSchema.exactOptional(),
    header: HeaderSchema.exactOptional(),
    parentInitiatedEventVersion: z
      .string()
      .meta({
        description:
          'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
      })
      .exactOptional(),
    workflowId: z.string().meta({ description: 'This field is new in 1.21.' }).exactOptional(),
    sourceVersionStamp: WorkerVersionStampSchema.meta({
      description:
        'If this workflow intends to use anything other than the current overall default version for\n the queue, then we include it here.\n Deprecated. [cleanup-experimental-wv]',
    }).exactOptional(),
    completionCallbacks: z
      .array(CallbackSchema)
      .meta({ description: 'Completion callbacks attached when this workflow was started.' })
      .exactOptional(),
    rootWorkflowExecution: WorkflowExecutionSchema.meta({
      description:
        'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n   1. A workflow without parent workflow is its own root workflow.\n   2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n When the workflow is its own root workflow, then root_workflow_execution is nil.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.',
    }).exactOptional(),
    inheritedBuildId: z
      .string()
      .meta({
        description:
          'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      })
      .exactOptional(),
    versioningOverride: VersioningOverrideSchema.meta({
      description:
        "Versioning override applied to this workflow when it was started.\n Children, crons, retries, and continue-as-new will inherit source run's override if pinned\n and if the new workflow's Task Queue belongs to the override version.",
    }).exactOptional(),
    parentPinnedWorkerDeploymentVersion: z
      .string()
      .meta({
        description:
          'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
      })
      .exactOptional(),
    priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
    inheritedPinnedVersion: WorkerDeploymentVersionSchema.meta({
      description:
        "If present, the new workflow should start on this version with pinned base behavior.\n Child of pinned parent will inherit the parent's version if the Child's Task Queue belongs to that version.\n\n A new run initiated by workflow ContinueAsNew of pinned run, will inherit the previous run's version if the\n new run's Task Queue belongs to that version.\n\n A new run initiated by workflow Cron will never inherit.\n\n A new run initiated by workflow Retry will only inherit if the retried run is effectively pinned at the time\n of retry, and the retried run inherited a pinned version when it started (ie. it is a child of a pinned\n parent, or a CaN of a pinned run, and is running on a Task Queue in the inherited version).\n\n Pinned override is inherited if Task Queue of new run is compatible with the override version.\n Override is inherited separately and takes precedence over inherited base version.\n\n Note: This field is mutually exclusive with inherited_auto_upgrade_info.\n Additionaly, versioning_override, if present, overrides this field during routing decisions.",
    }).exactOptional(),
    inheritedAutoUpgradeInfo: InheritedAutoUpgradeInfoSchema.meta({
      description:
        "If present, the new workflow begins with AutoUpgrade behavior. Before dispatching the\n first workflow task, this field is set to the deployment version on which the parent/\n previous run was operating. This inheritance only happens when the task queues belong to\n the same deployment version. The first workflow task will then be dispatched to either\n this inherited deployment version, or the current deployment version of the task queue's\n Deployment. After the first workflow task, the effective behavior depends on worker-sent\n values in subsequent workflow tasks.\n\n Inheritance rules:\n   - ContinueAsNew and child workflows: inherit AutoUpgrade behavior and deployment version\n   - Cron: never inherits\n   - Retry: inherits only if the retried run is effectively AutoUpgrade at the time of\n     retry, and inherited AutoUpgrade behavior when it started (i.e. it is a child of an\n     AutoUpgrade parent or ContinueAsNew of an AutoUpgrade run, running on the same\n     deployment as the parent/previous run)\n\n Additional notes:\n - This field is mutually exclusive with `inherited_pinned_version`.\n - `versioning_override`, if present, overrides this field during routing decisions.\n - SDK implementations do not interact with this field and is only used internally by\n   the server to ensure task routing correctness.",
    }).exactOptional(),
    eagerExecutionAccepted: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
      })
      .exactOptional(),
    declinedTargetVersionUpgrade: DeclinedTargetVersionUpgradeSchema.meta({
      description:
        'During a previous run of this workflow, the server may have notified the SDK\n that the Target Worker Deployment Version changed, but the SDK declined to\n upgrade (e.g., by continuing-as-new with PINNED behavior). This field records\n the target version that was declined.\n\n This is a wrapper message to distinguish "never declined" (nil wrapper) from\n "declined an unversioned target" (non-nil wrapper with nil deployment_version).\n\n Used internally by the server during continue-as-new and retry.\n Should not be read or interpreted by SDKs.',
    }).exactOptional(),
    timeSkippingConfig: TimeSkippingConfigSchema.meta({
      description:
        'Initial time-skipping configuration for this workflow execution, recorded at start time.\n This may have been set explicitly via the start workflow request, or propagated from a\n parent/previous execution.\n\n The configuration may be updated after start via UpdateWorkflowExecutionOptions, which\n will be reflected in the WorkflowExecutionOptionsUpdatedEvent.',
    }).exactOptional(),
    initialSkippedDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Always the first event in workflow history' })

export type WorkflowExecutionStartedEventAttributes = z.infer<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = z.object({
  result: PayloadsSchema.meta({
    description:
      'Serialized result of workflow completion (ie: The return value of the workflow function)',
  }).exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  newExecutionRunId: z
    .string()
    .meta({ description: 'If another run is started by cron, this contains the new run id.' })
    .exactOptional(),
})

export type WorkflowExecutionCompletedEventAttributes = z.infer<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const WorkflowExecutionFailedEventAttributesSchema = z.object({
  failure: FailureSchema.meta({
    description:
      'Serialized result of workflow failure (ex: An exception thrown, or error returned)',
  }).exactOptional(),
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  newExecutionRunId: z
    .string()
    .meta({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    })
    .exactOptional(),
})

export type WorkflowExecutionFailedEventAttributes = z.infer<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimedOutEventAttributesSchema = z.object({
  retryState: z
    .enum([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ])
    .exactOptional(),
  newExecutionRunId: z
    .string()
    .meta({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    })
    .exactOptional(),
})

export type WorkflowExecutionTimedOutEventAttributes = z.infer<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowTaskScheduledEventAttributesSchema = z.object({
  taskQueue: TaskQueueSchema.meta({
    description:
      'The task queue this workflow task was enqueued in, which could be a normal or sticky queue',
  }).exactOptional(),
  startToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  attempt: z
    .int32()
    .meta({ description: 'Starting at 1, how many attempts there have been to complete this task' })
    .exactOptional(),
})

export type WorkflowTaskScheduledEventAttributes = z.infer<
  typeof WorkflowTaskScheduledEventAttributesSchema
>

export const WorkflowTaskStartedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'Identity of the worker who picked up this task' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    })
    .exactOptional(),
  suggestContinueAsNew: z
    .boolean()
    .meta({
      description:
        'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
    })
    .exactOptional(),
  suggestContinueAsNewReasons: z
    .array(
      z.enum([
        'SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED',
        'SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE',
        'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS',
        'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES',
      ]),
    )
    .meta({
      description:
        'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
    })
    .exactOptional(),
  targetWorkerDeploymentVersionChanged: z
    .boolean()
    .meta({
      description:
        "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
    })
    .exactOptional(),
  historySizeBytes: z
    .string()
    .meta({
      description:
        "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
    })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
  buildIdRedirectCounter: z
    .string()
    .meta({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    })
    .exactOptional(),
})

export type WorkflowTaskStartedEventAttributes = z.infer<
  typeof WorkflowTaskStartedEventAttributesSchema
>

export const WorkflowTaskCompletedMetadataSchema = z.object({
  coreUsedFlags: z
    .array(z.uint32())
    .meta({
      description:
        "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    })
    .exactOptional(),
  langUsedFlags: z
    .array(z.uint32())
    .meta({
      description:
        "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    })
    .exactOptional(),
  sdkName: z
    .string()
    .meta({
      description:
        'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
    })
    .exactOptional(),
  sdkVersion: z
    .string()
    .meta({
      description:
        'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
    })
    .exactOptional(),
})

export type WorkflowTaskCompletedMetadata = z.infer<typeof WorkflowTaskCompletedMetadataSchema>

export const MeteringMetadataSchema = z
  .object({
    nonfirstLocalActivityExecutionAttempts: z
      .uint32()
      .meta({
        description:
          'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata relevant for metering purposes' })

export type MeteringMetadata = z.infer<typeof MeteringMetadataSchema>

export const WorkflowTaskCompletedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to' })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'Identity of the worker who completed this task' })
    .exactOptional(),
  binaryChecksum: z
    .string()
    .meta({
      description:
        'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
    })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. Use `deployment_version` and `versioning_behavior` instead.',
  }).exactOptional(),
  sdkMetadata: WorkflowTaskCompletedMetadataSchema.meta({
    description:
      'Data the SDK wishes to record for itself, but server need not interpret, and does not\n directly impact workflow state.',
  }).exactOptional(),
  meteringMetadata: MeteringMetadataSchema.meta({
    description:
      'Local usage data sent during workflow task completion and recorded here for posterity',
  }).exactOptional(),
  deployment: DeploymentSchema.meta({
    description:
      "The deployment that completed this task. May or may not be set for unversioned workers,\n depending on whether a value is sent by the SDK. This value updates workflow execution's\n `versioning_info.deployment`.\n Deprecated. Replaced with `deployment_version`.",
  }).exactOptional(),
  versioningBehavior: z
    .enum([
      'VERSIONING_BEHAVIOR_UNSPECIFIED',
      'VERSIONING_BEHAVIOR_PINNED',
      'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
    ])
    .meta({
      description:
        "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
    })
    .exactOptional(),
  workerDeploymentVersion: z
    .string()
    .meta({
      description:
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
    })
    .exactOptional(),
  workerDeploymentName: z
    .string()
    .meta({
      description:
        "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
    })
    .exactOptional(),
  deploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.deployment_version`.",
  }).exactOptional(),
})

export type WorkflowTaskCompletedEventAttributes = z.infer<
  typeof WorkflowTaskCompletedEventAttributesSchema
>

export const WorkflowTaskTimedOutEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to' })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to' })
    .exactOptional(),
  timeoutType: z
    .enum([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ])
    .exactOptional(),
})

export type WorkflowTaskTimedOutEventAttributes = z.infer<
  typeof WorkflowTaskTimedOutEventAttributesSchema
>

export const WorkflowTaskFailedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to' })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({ description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to' })
    .exactOptional(),
  cause: z
    .enum([
      'WORKFLOW_TASK_FAILED_CAUSE_UNSPECIFIED',
      'WORKFLOW_TASK_FAILED_CAUSE_UNHANDLED_COMMAND',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_SCHEDULE_ACTIVITY_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_ACTIVITY_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_START_TIMER_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_CANCEL_TIMER_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_RECORD_MARKER_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_COMPLETE_WORKFLOW_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_FAIL_WORKFLOW_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_CANCEL_WORKFLOW_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_CONTINUE_AS_NEW_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_START_TIMER_DUPLICATE_ID',
      'WORKFLOW_TASK_FAILED_CAUSE_RESET_STICKY_TASK_QUEUE',
      'WORKFLOW_TASK_FAILED_CAUSE_WORKFLOW_WORKER_UNHANDLED_FAILURE',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_SIGNAL_WORKFLOW_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_START_CHILD_EXECUTION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_FORCE_CLOSE_COMMAND',
      'WORKFLOW_TASK_FAILED_CAUSE_FAILOVER_CLOSE_COMMAND',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_SIGNAL_INPUT_SIZE',
      'WORKFLOW_TASK_FAILED_CAUSE_RESET_WORKFLOW',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_BINARY',
      'WORKFLOW_TASK_FAILED_CAUSE_SCHEDULE_ACTIVITY_DUPLICATE_ID',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_SEARCH_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_NON_DETERMINISTIC_ERROR',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_MODIFY_WORKFLOW_PROPERTIES_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_PENDING_CHILD_WORKFLOWS_LIMIT_EXCEEDED',
      'WORKFLOW_TASK_FAILED_CAUSE_PENDING_ACTIVITIES_LIMIT_EXCEEDED',
      'WORKFLOW_TASK_FAILED_CAUSE_PENDING_SIGNALS_LIMIT_EXCEEDED',
      'WORKFLOW_TASK_FAILED_CAUSE_PENDING_REQUEST_CANCEL_LIMIT_EXCEEDED',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_UPDATE_WORKFLOW_EXECUTION_MESSAGE',
      'WORKFLOW_TASK_FAILED_CAUSE_UNHANDLED_UPDATE',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_SCHEDULE_NEXUS_OPERATION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_PENDING_NEXUS_OPERATIONS_LIMIT_EXCEEDED',
      'WORKFLOW_TASK_FAILED_CAUSE_BAD_REQUEST_CANCEL_NEXUS_OPERATION_ATTRIBUTES',
      'WORKFLOW_TASK_FAILED_CAUSE_FEATURE_DISABLED',
      'WORKFLOW_TASK_FAILED_CAUSE_GRPC_MESSAGE_TOO_LARGE',
      'WORKFLOW_TASK_FAILED_CAUSE_PAYLOADS_TOO_LARGE',
    ])
    .exactOptional(),
  failure: FailureSchema.meta({ description: 'The failure details' }).exactOptional(),
  identity: z
    .string()
    .meta({
      description:
        "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
    })
    .exactOptional(),
  baseRunId: z
    .string()
    .meta({ description: 'The original run id of the workflow. For reset workflow.' })
    .exactOptional(),
  newRunId: z
    .string()
    .meta({ description: 'If the workflow is being reset, the new run id.' })
    .exactOptional(),
  forkEventVersion: z
    .string()
    .meta({
      description:
        'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
    })
    .exactOptional(),
  binaryChecksum: z
    .string()
    .meta({
      description:
        'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
    })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
  }).exactOptional(),
})

export type WorkflowTaskFailedEventAttributes = z.infer<
  typeof WorkflowTaskFailedEventAttributesSchema
>

export const TimerStartedEventAttributesSchema = z.object({
  timerId: z
    .string()
    .meta({ description: 'The worker/user assigned id for this timer' })
    .exactOptional(),
  startToFireTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
})

export type TimerStartedEventAttributes = z.infer<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = z.object({
  timerId: z
    .string()
    .meta({ description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer' })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({ description: 'The id of the `TIMER_STARTED` event itself' })
    .exactOptional(),
})

export type TimerFiredEventAttributes = z.infer<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = z.object({
  timerId: z
    .string()
    .meta({ description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer' })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({ description: 'The id of the `TIMER_STARTED` event itself' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The id of the worker who requested this cancel' })
    .exactOptional(),
})

export type TimerCanceledEventAttributes = z.infer<typeof TimerCanceledEventAttributesSchema>

export const MarkerRecordedEventAttributesSchema = z.object({
  markerName: z
    .string()
    .meta({
      description:
        'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
    })
    .exactOptional(),
  details: z
    .record(z.string(), PayloadsSchema)
    .meta({ description: 'Serialized information recorded in the marker' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  header: HeaderSchema.exactOptional(),
  failure: FailureSchema.meta({
    description:
      'Some uses of markers, like a local activity, could "fail". If they did that is recorded here.',
  }).exactOptional(),
})

export type MarkerRecordedEventAttributes = z.infer<typeof MarkerRecordedEventAttributesSchema>

export const WorkflowExecutionSignaledEventAttributesSchema = z.object({
  signalName: z
    .string()
    .meta({ description: 'The name/type of the signal to fire' })
    .exactOptional(),
  input: PayloadsSchema.meta({
    description: 'Will be deserialized and provided as argument(s) to the signal handler',
  }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker/client who sent this signal' })
    .exactOptional(),
  header: HeaderSchema.meta({
    description:
      'Headers that were passed by the sender of the signal and copied by temporal\n server into the workflow task.',
  }).exactOptional(),
  skipGenerateWorkflowTask: z
    .boolean()
    .meta({
      description: 'Deprecated. This field is never respected and should always be set to false.',
    })
    .exactOptional(),
  externalWorkflowExecution: WorkflowExecutionSchema.meta({
    description: 'When signal origin is a workflow execution, this field is set.',
  }).exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
    })
    .exactOptional(),
})

export type WorkflowExecutionSignaledEventAttributes = z.infer<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = z.object({
  reason: z
    .string()
    .meta({ description: 'User/client provided reason for termination' })
    .exactOptional(),
  details: PayloadsSchema.exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the client who requested termination' })
    .exactOptional(),
})

export type WorkflowExecutionTerminatedEventAttributes = z.infer<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = z.object({
  cause: z
    .string()
    .meta({ description: 'User provided reason for requesting cancellation' })
    .exactOptional(),
  externalInitiatedEventId: z
    .string()
    .meta({
      description:
        'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
    })
    .exactOptional(),
  externalWorkflowExecution: WorkflowExecutionSchema.exactOptional(),
  identity: z
    .string()
    .meta({ description: 'id of the worker or client who requested this cancel' })
    .exactOptional(),
})

export type WorkflowExecutionCancelRequestedEventAttributes = z.infer<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = z.object({
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  details: PayloadsSchema.exactOptional(),
})

export type WorkflowExecutionCanceledEventAttributes = z.infer<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = z.object({
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  childWorkflowOnly: z
    .boolean()
    .meta({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason for requesting the cancellation' })
    .exactOptional(),
})

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = z.object({
  cause: z
    .enum([
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ])
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
    })
    .exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = z.infer<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = z.object({
  newExecutionRunId: z
    .string()
    .meta({ description: 'The run ID of the new workflow started by this continue-as-new' })
    .exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  taskQueue: TaskQueueSchema.exactOptional(),
  input: PayloadsSchema.exactOptional(),
  workflowRunTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow run.' })
    .exactOptional(),
  workflowTaskTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow task.' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  backoffStartInterval: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
    })
    .exactOptional(),
  initiator: z
    .enum([
      'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
      'CONTINUE_AS_NEW_INITIATOR_RETRY',
      'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
    ])
    .exactOptional(),
  failure: FailureSchema.meta({
    description:
      "Deprecated. If a workflow's retry policy would cause a new run to start when the current one\n has failed, this field would be populated with that failure. Now (when supported by server\n and sdk) the final event will be `WORKFLOW_EXECUTION_FAILED` with `new_execution_run_id` set.",
  }).exactOptional(),
  lastCompletionResult: PayloadsSchema.meta({
    description:
      'The result from the most recent completed run of this workflow. The SDK surfaces this to the\n new run via APIs such as `GetLastCompletionResult`.',
  }).exactOptional(),
  header: HeaderSchema.exactOptional(),
  memo: MemoSchema.exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
  inheritBuildId: z
    .boolean()
    .meta({
      description:
        'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
    })
    .exactOptional(),
  initialVersioningBehavior: z
    .enum([
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
    ])
    .meta({
      description:
        'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
    })
    .exactOptional(),
})

export type WorkflowExecutionContinuedAsNewEventAttributes = z.infer<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = z.object({
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  taskQueue: TaskQueueSchema.exactOptional(),
  input: PayloadsSchema.exactOptional(),
  workflowExecutionTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description: 'Total workflow execution timeout including retries and continue as new.',
    })
    .exactOptional(),
  workflowRunTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow run.' })
    .exactOptional(),
  workflowTaskTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow task.' })
    .exactOptional(),
  parentClosePolicy: z
    .enum([
      'PARENT_CLOSE_POLICY_UNSPECIFIED',
      'PARENT_CLOSE_POLICY_TERMINATE',
      'PARENT_CLOSE_POLICY_ABANDON',
      'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
    ])
    .meta({ description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' })
    .exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  workflowIdReusePolicy: z
    .enum([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ])
    .meta({ description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' })
    .exactOptional(),
  retryPolicy: RetryPolicySchema.exactOptional(),
  cronSchedule: z
    .string()
    .meta({ description: 'If this child runs on a cron schedule, it will appear here' })
    .exactOptional(),
  header: HeaderSchema.exactOptional(),
  memo: MemoSchema.exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
  inheritBuildId: z
    .boolean()
    .meta({
      description:
        "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
    })
    .exactOptional(),
  priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
  timeSkippingConfig: TimeSkippingConfigSchema.meta({
    description: 'The propagated time-skipping configuration for the child workflow.',
  }).exactOptional(),
  initialSkippedDuration: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Propagate the duration skipped to the child workflow.' })
    .exactOptional(),
})

export type StartChildWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = z.object({
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  cause: z
    .enum([
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ])
    .exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  initiatedEventId: z
    .string()
    .meta({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
})

export type StartChildWorkflowExecutionFailedEventAttributes = z.infer<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = z.object({
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  signalName: z
    .string()
    .meta({ description: 'name/type of the signal to fire in the external workflow' })
    .exactOptional(),
  input: PayloadsSchema.meta({
    description: 'Serialized arguments to provide to the signal handler',
  }).exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  childWorkflowOnly: z
    .boolean()
    .meta({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    })
    .exactOptional(),
  header: HeaderSchema.exactOptional(),
})

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = z.infer<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = z.object({
  cause: z
    .enum([
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED',
    ])
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  namespace: z
    .string()
    .meta({
      description:
        'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    })
    .exactOptional(),
  namespaceId: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  initiatedEventId: z.string().exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
})

export type SignalExternalWorkflowExecutionFailedEventAttributes = z.infer<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const UpsertWorkflowSearchAttributesEventAttributesSchema = z.object({
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
})

export type UpsertWorkflowSearchAttributesEventAttributes = z.infer<
  typeof UpsertWorkflowSearchAttributesEventAttributesSchema
>

export const MetaSchema = z
  .object({
    updateId: z
      .string()
      .meta({ description: 'An ID with workflow-scoped uniqueness for this Update.' })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'A string identifying the agent that requested this Update.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata about a Workflow Update.' })

export type Meta = z.infer<typeof MetaSchema>

export const InputSchema = z.object({
  header: HeaderSchema.meta({
    description:
      'Headers that are passed with the Update from the requesting entity.\n These can include things like auth or tracing tokens.',
  }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the Update handler to invoke on the target Workflow.' })
    .exactOptional(),
  args: PayloadsSchema.meta({
    description: 'The arguments to pass to the named Update handler.',
  }).exactOptional(),
})

export type Input = z.infer<typeof InputSchema>

export const RequestSchema = z
  .object({ meta: MetaSchema.exactOptional(), input: InputSchema.exactOptional() })
  .meta({ description: 'The client request that triggers a Workflow Update.' })

export type Request = z.infer<typeof RequestSchema>

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = z.object({
  protocolInstanceId: z
    .string()
    .meta({ description: 'The instance ID of the update protocol that generated this event.' })
    .exactOptional(),
  acceptedRequestMessageId: z
    .string()
    .meta({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    })
    .exactOptional(),
  acceptedRequestSequencingEventId: z
    .string()
    .meta({ description: 'The event ID used to sequence the original request message.' })
    .exactOptional(),
  acceptedRequest: RequestSchema.meta({
    description:
      'The message payload of the original request message that initiated this\n update.',
  }).exactOptional(),
})

export type WorkflowExecutionUpdateAcceptedEventAttributes = z.infer<
  typeof WorkflowExecutionUpdateAcceptedEventAttributesSchema
>

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = z.object({
  protocolInstanceId: z
    .string()
    .meta({ description: 'The instance ID of the update protocol that generated this event.' })
    .exactOptional(),
  rejectedRequestMessageId: z
    .string()
    .meta({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    })
    .exactOptional(),
  rejectedRequestSequencingEventId: z
    .string()
    .meta({ description: 'The event ID used to sequence the original request message.' })
    .exactOptional(),
  rejectedRequest: RequestSchema.meta({
    description:
      'The message payload of the original request message that initiated this\n update.',
  }).exactOptional(),
  failure: FailureSchema.meta({ description: 'The cause of rejection.' }).exactOptional(),
})

export type WorkflowExecutionUpdateRejectedEventAttributes = z.infer<
  typeof WorkflowExecutionUpdateRejectedEventAttributesSchema
>

export const OutcomeSchema = z
  .object({ success: PayloadsSchema.exactOptional(), failure: FailureSchema.exactOptional() })
  .meta({ description: 'The outcome of a Workflow Update: success or failure.' })

export type Outcome = z.infer<typeof OutcomeSchema>

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = z.object({
  meta: MetaSchema.meta({ description: 'The metadata about this update.' }).exactOptional(),
  acceptedEventId: z
    .string()
    .meta({ description: 'The event ID indicating the acceptance of this update.' })
    .exactOptional(),
  outcome: OutcomeSchema.meta({
    description: 'The outcome of executing the workflow update function.',
  }).exactOptional(),
})

export type WorkflowExecutionUpdateCompletedEventAttributes = z.infer<
  typeof WorkflowExecutionUpdateCompletedEventAttributesSchema
>

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = z
  .object({
    newTaskQueue: z.string().meta({ description: 'Not used.' }).exactOptional(),
    newWorkflowTaskTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Not used.' })
      .exactOptional(),
    newWorkflowRunTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Not used.' })
      .exactOptional(),
    newWorkflowExecutionTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({ description: 'Not used.' })
      .exactOptional(),
    upsertedMemo: MemoSchema.meta({ description: 'Not used.' }).exactOptional(),
  })
  .meta({
    description:
      'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
  })

export type WorkflowPropertiesModifiedExternallyEventAttributes = z.infer<
  typeof WorkflowPropertiesModifiedExternallyEventAttributesSchema
>

export const WorkflowPropertiesModifiedEventAttributesSchema = z.object({
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    })
    .exactOptional(),
  upsertedMemo: MemoSchema.meta({
    description:
      'If set, update the workflow memo with the provided values. The values will be merged with\n the existing memo. If the user wants to delete values, a default/empty Payload should be\n used as the value for the key being deleted.',
  }).exactOptional(),
})

export type WorkflowPropertiesModifiedEventAttributes = z.infer<
  typeof WorkflowPropertiesModifiedEventAttributesSchema
>

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = z.object({
  request: RequestSchema.meta({
    description: 'The update request associated with this event.',
  }).exactOptional(),
  origin: z
    .enum(['UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED', 'UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY'])
    .meta({ description: 'An explanation of why this event was written to history.' })
    .exactOptional(),
})

export type WorkflowExecutionUpdateAdmittedEventAttributes = z.infer<
  typeof WorkflowExecutionUpdateAdmittedEventAttributesSchema
>

export const NexusOperationScheduledEventAttributesSchema = z
  .object({
    endpoint: z
      .string()
      .meta({ description: 'Endpoint name, must exist in the endpoint registry.' })
      .exactOptional(),
    service: z.string().meta({ description: 'Service name.' }).exactOptional(),
    operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
    input: PayloadSchema.meta({
      description:
        'Input for the operation. The server converts this into Nexus request content and the appropriate content headers\n internally when sending the StartOperation request. On the handler side, if it is also backed by Temporal, the\n content is transformed back to the original Payload stored in this event.',
    }).exactOptional(),
    scheduleToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
      })
      .exactOptional(),
    nexusHeader: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
      })
      .exactOptional(),
    workflowTaskCompletedEventId: z
      .string()
      .meta({
        description:
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
      })
      .exactOptional(),
    endpointId: z
      .string()
      .meta({
        description:
          'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
      })
      .exactOptional(),
    scheduleToStartTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
    startToCloseTimeout: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
  })

export type NexusOperationScheduledEventAttributes = z.infer<
  typeof NexusOperationScheduledEventAttributesSchema
>

export const NexusOperationStartedEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({
        description: 'The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.',
      })
      .exactOptional(),
    operationId: z
      .string()
      .meta({
        description:
          'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
      })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID allocated at schedule time.' })
      .exactOptional(),
    operationToken: z
      .string()
      .meta({
        description:
          'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
  })

export type NexusOperationStartedEventAttributes = z.infer<
  typeof NexusOperationStartedEventAttributesSchema
>

export const NexusOperationCompletedEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      })
      .exactOptional(),
    result: PayloadSchema.meta({
      description:
        'Serialized result of the Nexus operation. The response of the Nexus handler.\n Delivered either via a completion callback or as a response to a synchronous operation.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID allocated at schedule time.' })
      .exactOptional(),
  })
  .meta({ description: 'Nexus operation completed successfully.' })

export type NexusOperationCompletedEventAttributes = z.infer<
  typeof NexusOperationCompletedEventAttributesSchema
>

export const NexusOperationFailedEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      })
      .exactOptional(),
    failure: FailureSchema.meta({
      description:
        'Failure details. A NexusOperationFailureInfo wrapping an ApplicationFailureInfo.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID allocated at schedule time.' })
      .exactOptional(),
  })
  .meta({ description: 'Nexus operation failed.' })

export type NexusOperationFailedEventAttributes = z.infer<
  typeof NexusOperationFailedEventAttributesSchema
>

export const NexusOperationCanceledEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      })
      .exactOptional(),
    failure: FailureSchema.meta({ description: 'Cancellation details.' }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID allocated at schedule time.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
  })

export type NexusOperationCanceledEventAttributes = z.infer<
  typeof NexusOperationCanceledEventAttributesSchema
>

export const NexusOperationTimedOutEventAttributesSchema = z
  .object({
    scheduledEventId: z
      .string()
      .meta({
        description:
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
      })
      .exactOptional(),
    failure: FailureSchema.meta({
      description: 'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID allocated at schedule time.' })
      .exactOptional(),
  })
  .meta({ description: 'Nexus operation timed out.' })

export type NexusOperationTimedOutEventAttributes = z.infer<
  typeof NexusOperationTimedOutEventAttributesSchema
>

export const NexusOperationCancelRequestedEventAttributesSchema = z.object({
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    })
    .exactOptional(),
})

export type NexusOperationCancelRequestedEventAttributes = z.infer<
  typeof NexusOperationCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = z.object({
  versioningOverride: VersioningOverrideSchema.meta({
    description:
      'Versioning override upserted in this event.\n Ignored if nil or if unset_versioning_override is true.',
  }).exactOptional(),
  unsetVersioningOverride: z
    .boolean()
    .meta({ description: 'Versioning override removed in this event.' })
    .exactOptional(),
  attachedRequestId: z
    .string()
    .meta({
      description:
        'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
    })
    .exactOptional(),
  attachedCompletionCallbacks: z
    .array(CallbackSchema)
    .meta({ description: 'Completion callbacks attached to the running workflow execution.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({
      description:
        'Optional. The identity of the client who initiated the request that created this event.',
    })
    .exactOptional(),
  priority: PrioritySchema.meta({
    description:
      'Priority override upserted in this event. Represents the full priority; not just partial fields.\n Ignored if nil.',
  }).exactOptional(),
  timeSkippingConfig: TimeSkippingConfigSchema.meta({
    description:
      'If set, the time-skipping configuration was changed. Contains the full updated configuration.',
  }).exactOptional(),
})

export type WorkflowExecutionOptionsUpdatedEventAttributes = z.infer<
  typeof WorkflowExecutionOptionsUpdatedEventAttributesSchema
>

export const NexusOperationCancelRequestCompletedEventAttributesSchema = z.object({
  requestedEventId: z
    .string()
    .meta({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    })
    .exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    })
    .exactOptional(),
})

export type NexusOperationCancelRequestCompletedEventAttributes = z.infer<
  typeof NexusOperationCancelRequestCompletedEventAttributesSchema
>

export const NexusOperationCancelRequestFailedEventAttributesSchema = z.object({
  requestedEventId: z
    .string()
    .meta({ description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.' })
    .exactOptional(),
  workflowTaskCompletedEventId: z
    .string()
    .meta({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    })
    .exactOptional(),
  failure: FailureSchema.meta({
    description: 'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
  }).exactOptional(),
  scheduledEventId: z
    .string()
    .meta({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    })
    .exactOptional(),
})

export type NexusOperationCancelRequestFailedEventAttributes = z.infer<
  typeof NexusOperationCancelRequestFailedEventAttributesSchema
>

export const WorkflowExecutionPausedEventAttributesSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the client who paused the workflow execution.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason for pausing the workflow execution.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID of the request that paused the workflow execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for an event marking that a workflow execution was paused.' })

export type WorkflowExecutionPausedEventAttributes = z.infer<
  typeof WorkflowExecutionPausedEventAttributesSchema
>

export const WorkflowExecutionUnpausedEventAttributesSchema = z
  .object({
    identity: z
      .string()
      .meta({ description: 'The identity of the client who unpaused the workflow execution.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'The reason for unpausing the workflow execution.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The request ID of the request that unpaused the workflow execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Attributes for an event marking that a workflow execution was unpaused.' })

export type WorkflowExecutionUnpausedEventAttributes = z.infer<
  typeof WorkflowExecutionUnpausedEventAttributesSchema
>

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = z
  .object({
    targetTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The virtual time after time skipping was applied.' })
      .exactOptional(),
    disabledAfterBound: z
      .boolean()
      .meta({
        description:
          'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
      })
      .exactOptional(),
    wallClockTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The wall-clock time when the time-skipping state changed event was generated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
  })

export type WorkflowExecutionTimeSkippingTransitionedEventAttributes = z.infer<
  typeof WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema
>

export const HistoryEventSchema = z
  .object({
    eventId: z
      .string()
      .meta({ description: 'Monotonically increasing event number, starts at 1.' })
      .exactOptional(),
    eventTime: z.iso.datetime({ offset: true }).exactOptional(),
    eventType: z
      .enum([
        'EVENT_TYPE_UNSPECIFIED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_SCHEDULED',
        'EVENT_TYPE_WORKFLOW_TASK_STARTED',
        'EVENT_TYPE_WORKFLOW_TASK_COMPLETED',
        'EVENT_TYPE_WORKFLOW_TASK_TIMED_OUT',
        'EVENT_TYPE_WORKFLOW_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_SCHEDULED',
        'EVENT_TYPE_ACTIVITY_TASK_STARTED',
        'EVENT_TYPE_ACTIVITY_TASK_COMPLETED',
        'EVENT_TYPE_ACTIVITY_TASK_FAILED',
        'EVENT_TYPE_ACTIVITY_TASK_TIMED_OUT',
        'EVENT_TYPE_ACTIVITY_TASK_CANCEL_REQUESTED',
        'EVENT_TYPE_ACTIVITY_TASK_CANCELED',
        'EVENT_TYPE_TIMER_STARTED',
        'EVENT_TYPE_TIMER_FIRED',
        'EVENT_TYPE_TIMER_CANCELED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_CANCEL_REQUESTED',
        'EVENT_TYPE_MARKER_RECORDED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_CONTINUED_AS_NEW',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_START_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_STARTED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_COMPLETED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_CANCELED',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TIMED_OUT',
        'EVENT_TYPE_CHILD_WORKFLOW_EXECUTION_TERMINATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED',
        'EVENT_TYPE_SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED',
        'EVENT_TYPE_EXTERNAL_WORKFLOW_EXECUTION_SIGNALED',
        'EVENT_TYPE_UPSERT_WORKFLOW_SEARCH_ATTRIBUTES',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ADMITTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_ACCEPTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_REJECTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UPDATE_COMPLETED',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_ACTIVITY_PROPERTIES_MODIFIED_EXTERNALLY',
        'EVENT_TYPE_WORKFLOW_PROPERTIES_MODIFIED',
        'EVENT_TYPE_NEXUS_OPERATION_SCHEDULED',
        'EVENT_TYPE_NEXUS_OPERATION_STARTED',
        'EVENT_TYPE_NEXUS_OPERATION_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_FAILED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCELED',
        'EVENT_TYPE_NEXUS_OPERATION_TIMED_OUT',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUESTED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_OPTIONS_UPDATED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_COMPLETED',
        'EVENT_TYPE_NEXUS_OPERATION_CANCEL_REQUEST_FAILED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_PAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_UNPAUSED',
        'EVENT_TYPE_WORKFLOW_EXECUTION_TIME_SKIPPING_TRANSITIONED',
      ])
      .exactOptional(),
    version: z
      .string()
      .meta({
        description:
          'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
      })
      .exactOptional(),
    taskId: z
      .string()
      .meta({
        description:
          'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
      })
      .exactOptional(),
    workerMayIgnore: z
      .boolean()
      .meta({
        description:
          "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
      })
      .exactOptional(),
    userMetadata: UserMetadataSchema.meta({
      description:
        "Metadata on the event. This is often carried over from commands and client calls. Most events\n won't have this information, and how this information is used is dependent upon the interface\n that reads it.\n\n Current well-known uses:\n  * workflow_execution_started_event_attributes - summary and details from start workflow.\n  * timer_started_event_attributes - summary represents an identifier for the timer for use by\n    user interfaces.",
    }).exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({
        description:
          "Links to related entities, such as the entity that started this event's workflow.",
      })
      .exactOptional(),
    principal: PrincipalSchema.meta({
      description: 'Server-computed authenticated caller identity associated with this event.',
    }).exactOptional(),
    workflowExecutionStartedEventAttributes:
      WorkflowExecutionStartedEventAttributesSchema.exactOptional(),
    workflowExecutionCompletedEventAttributes:
      WorkflowExecutionCompletedEventAttributesSchema.exactOptional(),
    workflowExecutionFailedEventAttributes:
      WorkflowExecutionFailedEventAttributesSchema.exactOptional(),
    workflowExecutionTimedOutEventAttributes:
      WorkflowExecutionTimedOutEventAttributesSchema.exactOptional(),
    workflowTaskScheduledEventAttributes:
      WorkflowTaskScheduledEventAttributesSchema.exactOptional(),
    workflowTaskStartedEventAttributes: WorkflowTaskStartedEventAttributesSchema.exactOptional(),
    workflowTaskCompletedEventAttributes:
      WorkflowTaskCompletedEventAttributesSchema.exactOptional(),
    workflowTaskTimedOutEventAttributes: WorkflowTaskTimedOutEventAttributesSchema.exactOptional(),
    workflowTaskFailedEventAttributes: WorkflowTaskFailedEventAttributesSchema.exactOptional(),
    activityTaskScheduledEventAttributes:
      ActivityTaskScheduledEventAttributesSchema.exactOptional(),
    activityTaskStartedEventAttributes: ActivityTaskStartedEventAttributesSchema.exactOptional(),
    activityTaskCompletedEventAttributes:
      ActivityTaskCompletedEventAttributesSchema.exactOptional(),
    activityTaskFailedEventAttributes: ActivityTaskFailedEventAttributesSchema.exactOptional(),
    activityTaskTimedOutEventAttributes: ActivityTaskTimedOutEventAttributesSchema.exactOptional(),
    timerStartedEventAttributes: TimerStartedEventAttributesSchema.exactOptional(),
    timerFiredEventAttributes: TimerFiredEventAttributesSchema.exactOptional(),
    activityTaskCancelRequestedEventAttributes:
      ActivityTaskCancelRequestedEventAttributesSchema.exactOptional(),
    activityTaskCanceledEventAttributes: ActivityTaskCanceledEventAttributesSchema.exactOptional(),
    timerCanceledEventAttributes: TimerCanceledEventAttributesSchema.exactOptional(),
    markerRecordedEventAttributes: MarkerRecordedEventAttributesSchema.exactOptional(),
    workflowExecutionSignaledEventAttributes:
      WorkflowExecutionSignaledEventAttributesSchema.exactOptional(),
    workflowExecutionTerminatedEventAttributes:
      WorkflowExecutionTerminatedEventAttributesSchema.exactOptional(),
    workflowExecutionCancelRequestedEventAttributes:
      WorkflowExecutionCancelRequestedEventAttributesSchema.exactOptional(),
    workflowExecutionCanceledEventAttributes:
      WorkflowExecutionCanceledEventAttributesSchema.exactOptional(),
    requestCancelExternalWorkflowExecutionInitiatedEventAttributes:
      RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema.exactOptional(),
    requestCancelExternalWorkflowExecutionFailedEventAttributes:
      RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema.exactOptional(),
    externalWorkflowExecutionCancelRequestedEventAttributes:
      ExternalWorkflowExecutionCancelRequestedEventAttributesSchema.exactOptional(),
    workflowExecutionContinuedAsNewEventAttributes:
      WorkflowExecutionContinuedAsNewEventAttributesSchema.exactOptional(),
    startChildWorkflowExecutionInitiatedEventAttributes:
      StartChildWorkflowExecutionInitiatedEventAttributesSchema.exactOptional(),
    startChildWorkflowExecutionFailedEventAttributes:
      StartChildWorkflowExecutionFailedEventAttributesSchema.exactOptional(),
    childWorkflowExecutionStartedEventAttributes:
      ChildWorkflowExecutionStartedEventAttributesSchema.exactOptional(),
    childWorkflowExecutionCompletedEventAttributes:
      ChildWorkflowExecutionCompletedEventAttributesSchema.exactOptional(),
    childWorkflowExecutionFailedEventAttributes:
      ChildWorkflowExecutionFailedEventAttributesSchema.exactOptional(),
    childWorkflowExecutionCanceledEventAttributes:
      ChildWorkflowExecutionCanceledEventAttributesSchema.exactOptional(),
    childWorkflowExecutionTimedOutEventAttributes:
      ChildWorkflowExecutionTimedOutEventAttributesSchema.exactOptional(),
    childWorkflowExecutionTerminatedEventAttributes:
      ChildWorkflowExecutionTerminatedEventAttributesSchema.exactOptional(),
    signalExternalWorkflowExecutionInitiatedEventAttributes:
      SignalExternalWorkflowExecutionInitiatedEventAttributesSchema.exactOptional(),
    signalExternalWorkflowExecutionFailedEventAttributes:
      SignalExternalWorkflowExecutionFailedEventAttributesSchema.exactOptional(),
    externalWorkflowExecutionSignaledEventAttributes:
      ExternalWorkflowExecutionSignaledEventAttributesSchema.exactOptional(),
    upsertWorkflowSearchAttributesEventAttributes:
      UpsertWorkflowSearchAttributesEventAttributesSchema.exactOptional(),
    workflowExecutionUpdateAcceptedEventAttributes:
      WorkflowExecutionUpdateAcceptedEventAttributesSchema.exactOptional(),
    workflowExecutionUpdateRejectedEventAttributes:
      WorkflowExecutionUpdateRejectedEventAttributesSchema.exactOptional(),
    workflowExecutionUpdateCompletedEventAttributes:
      WorkflowExecutionUpdateCompletedEventAttributesSchema.exactOptional(),
    workflowPropertiesModifiedExternallyEventAttributes:
      WorkflowPropertiesModifiedExternallyEventAttributesSchema.exactOptional(),
    activityPropertiesModifiedExternallyEventAttributes:
      ActivityPropertiesModifiedExternallyEventAttributesSchema.exactOptional(),
    workflowPropertiesModifiedEventAttributes:
      WorkflowPropertiesModifiedEventAttributesSchema.exactOptional(),
    workflowExecutionUpdateAdmittedEventAttributes:
      WorkflowExecutionUpdateAdmittedEventAttributesSchema.exactOptional(),
    nexusOperationScheduledEventAttributes:
      NexusOperationScheduledEventAttributesSchema.exactOptional(),
    nexusOperationStartedEventAttributes:
      NexusOperationStartedEventAttributesSchema.exactOptional(),
    nexusOperationCompletedEventAttributes:
      NexusOperationCompletedEventAttributesSchema.exactOptional(),
    nexusOperationFailedEventAttributes: NexusOperationFailedEventAttributesSchema.exactOptional(),
    nexusOperationCanceledEventAttributes:
      NexusOperationCanceledEventAttributesSchema.exactOptional(),
    nexusOperationTimedOutEventAttributes:
      NexusOperationTimedOutEventAttributesSchema.exactOptional(),
    nexusOperationCancelRequestedEventAttributes:
      NexusOperationCancelRequestedEventAttributesSchema.exactOptional(),
    workflowExecutionOptionsUpdatedEventAttributes:
      WorkflowExecutionOptionsUpdatedEventAttributesSchema.exactOptional(),
    nexusOperationCancelRequestCompletedEventAttributes:
      NexusOperationCancelRequestCompletedEventAttributesSchema.exactOptional(),
    nexusOperationCancelRequestFailedEventAttributes:
      NexusOperationCancelRequestFailedEventAttributesSchema.exactOptional(),
    workflowExecutionPausedEventAttributes:
      WorkflowExecutionPausedEventAttributesSchema.exactOptional(),
    workflowExecutionUnpausedEventAttributes:
      WorkflowExecutionUnpausedEventAttributesSchema.exactOptional(),
    workflowExecutionTimeSkippingTransitionedEventAttributes:
      WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema.exactOptional(),
  })
  .meta({
    description:
      'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
  })

export type HistoryEvent = z.infer<typeof HistoryEventSchema>

export const HistorySchema = z.object({ events: z.array(HistoryEventSchema).exactOptional() })

export type History = z.infer<typeof HistorySchema>

export const GetWorkflowExecutionHistoryResponseSchema = z.object({
  history: HistorySchema.exactOptional(),
  rawHistory: z
    .array(DataBlobSchema)
    .meta({
      description:
        'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
    })
    .exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Will be set if there are more history events than were included in this response',
    })
    .exactOptional(),
  archived: z.boolean().exactOptional(),
})

export type GetWorkflowExecutionHistoryResponse = z.infer<
  typeof GetWorkflowExecutionHistoryResponseSchema
>

export const GetWorkflowExecutionHistoryReverseResponseSchema = z.object({
  history: HistorySchema.exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Will be set if there are more history events than were included in this response',
    })
    .exactOptional(),
})

export type GetWorkflowExecutionHistoryReverseResponse = z.infer<
  typeof GetWorkflowExecutionHistoryReverseResponseSchema
>

export const GoogleProtobufAnySchema = z
  .looseObject({
    '@type': z
      .string()
      .meta({ description: 'The type of the serialized message.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  })

export type GoogleProtobufAny = z.infer<typeof GoogleProtobufAnySchema>

export const ListActivityExecutionsResponseSchema = z.object({
  executions: z.array(ActivityExecutionListInfoSchema).exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token to use to fetch the next page. If empty, there is no next page.' })
    .exactOptional(),
})

export type ListActivityExecutionsResponse = z.infer<typeof ListActivityExecutionsResponseSchema>

export const ListArchivedWorkflowExecutionsResponseSchema = z.object({
  executions: z.array(WorkflowExecutionInfoSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListArchivedWorkflowExecutionsResponse = z.infer<
  typeof ListArchivedWorkflowExecutionsResponseSchema
>

export const ListBatchOperationsResponseSchema = z.object({
  operationInfo: z
    .array(BatchOperationInfoSchema)
    .meta({ description: 'BatchOperationInfo contains the basic info about batch operation' })
    .exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListBatchOperationsResponse = z.infer<typeof ListBatchOperationsResponseSchema>

export const ListDeploymentsResponseSchema = z
  .object({
    nextPageToken: z.string().exactOptional(),
    deployments: z.array(DeploymentListInfoSchema).exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type ListDeploymentsResponse = z.infer<typeof ListDeploymentsResponseSchema>

export const ListNamespacesResponseSchema = z.object({
  namespaces: z.array(DescribeNamespaceResponseSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListNamespacesResponse = z.infer<typeof ListNamespacesResponseSchema>

export const ListNexusEndpointsResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'Token for getting the next page.' })
    .exactOptional(),
  endpoints: z.array(EndpointSchema).exactOptional(),
})

export type ListNexusEndpointsResponse = z.infer<typeof ListNexusEndpointsResponseSchema>

export const NexusOperationExecutionListInfoSchema = z
  .object({
    operationId: z
      .string()
      .meta({
        description:
          'A unique identifier of this operation within its namespace along with run ID (below).',
      })
      .exactOptional(),
    runId: z
      .string()
      .meta({ description: 'The run ID of the standalone Nexus operation.' })
      .exactOptional(),
    endpoint: z.string().meta({ description: 'Endpoint name.' }).exactOptional(),
    service: z.string().meta({ description: 'Service name.' }).exactOptional(),
    operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
    scheduleTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Time the operation was originally scheduled via a StartNexusOperation request.',
      })
      .exactOptional(),
    closeTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
      })
      .exactOptional(),
    status: z
      .enum([
        'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
        'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
        'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
        'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
        'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
        'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
        'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
      ])
      .meta({
        description:
          'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
      })
      .exactOptional(),
    searchAttributes: SearchAttributesSchema.meta({
      description: 'Search attributes from the start request.',
    }).exactOptional(),
    stateTransitionCount: z
      .string()
      .meta({ description: 'Updated on terminal status.' })
      .exactOptional(),
    executionDuration: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
  })

export type NexusOperationExecutionListInfo = z.infer<typeof NexusOperationExecutionListInfoSchema>

export const ListNexusOperationExecutionsResponseSchema = z.object({
  operations: z.array(NexusOperationExecutionListInfoSchema).exactOptional(),
  nextPageToken: z
    .string()
    .meta({ description: 'Token to use to fetch the next page. If empty, there is no next page.' })
    .exactOptional(),
})

export type ListNexusOperationExecutionsResponse = z.infer<
  typeof ListNexusOperationExecutionsResponseSchema
>

export const ListScheduleMatchingTimesResponseSchema = z.object({
  startTime: z.array(z.iso.datetime({ offset: true })).exactOptional(),
})

export type ListScheduleMatchingTimesResponse = z.infer<
  typeof ListScheduleMatchingTimesResponseSchema
>

export const ScheduleListInfoSchema = z
  .object({
    spec: ScheduleSpecSchema.meta({
      description: 'From spec:\n Some fields are dropped from this copy of spec: timezone_data',
    }).exactOptional(),
    workflowType: WorkflowTypeSchema.meta({
      description:
        "From action:\n Action is a oneof field, but we need to encode this in JSON and oneof fields don't work\n well with JSON. If action is start_workflow, this is set:",
    }).exactOptional(),
    notes: z.string().meta({ description: 'From state:' }).exactOptional(),
    paused: z.boolean().exactOptional(),
    recentActions: z
      .array(ScheduleActionResultSchema)
      .meta({ description: 'From info (maybe fewer entries):' })
      .exactOptional(),
    futureActionTimes: z.array(z.iso.datetime({ offset: true })).exactOptional(),
  })
  .meta({
    description:
      "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
  })

export type ScheduleListInfo = z.infer<typeof ScheduleListInfoSchema>

export const ScheduleListEntrySchema = z
  .object({
    scheduleId: z.string().exactOptional(),
    memo: MemoSchema.exactOptional(),
    searchAttributes: SearchAttributesSchema.exactOptional(),
    info: ScheduleListInfoSchema.exactOptional(),
  })
  .meta({ description: 'ScheduleListEntry is returned by ListSchedules.' })

export type ScheduleListEntry = z.infer<typeof ScheduleListEntrySchema>

export const ListSchedulesResponseSchema = z.object({
  schedules: z.array(ScheduleListEntrySchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListSchedulesResponse = z.infer<typeof ListSchedulesResponseSchema>

export const ListSearchAttributesResponseSchema = z.object({
  customAttributes: z
    .record(
      z.string(),
      z.enum([
        'INDEXED_VALUE_TYPE_UNSPECIFIED',
        'INDEXED_VALUE_TYPE_TEXT',
        'INDEXED_VALUE_TYPE_KEYWORD',
        'INDEXED_VALUE_TYPE_INT',
        'INDEXED_VALUE_TYPE_DOUBLE',
        'INDEXED_VALUE_TYPE_BOOL',
        'INDEXED_VALUE_TYPE_DATETIME',
        'INDEXED_VALUE_TYPE_KEYWORD_LIST',
      ]),
    )
    .meta({
      description:
        'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
    })
    .exactOptional(),
  systemAttributes: z
    .record(
      z.string(),
      z.enum([
        'INDEXED_VALUE_TYPE_UNSPECIFIED',
        'INDEXED_VALUE_TYPE_TEXT',
        'INDEXED_VALUE_TYPE_KEYWORD',
        'INDEXED_VALUE_TYPE_INT',
        'INDEXED_VALUE_TYPE_DOUBLE',
        'INDEXED_VALUE_TYPE_BOOL',
        'INDEXED_VALUE_TYPE_DATETIME',
        'INDEXED_VALUE_TYPE_KEYWORD_LIST',
      ]),
    )
    .meta({
      description:
        'Mapping between system (predefined) search attribute name to its IndexedValueType.',
    })
    .exactOptional(),
  storageSchema: z
    .record(z.string(), z.string())
    .meta({ description: 'Mapping from the attribute name to the visibility storage native type.' })
    .exactOptional(),
})

export type ListSearchAttributesResponse = z.infer<typeof ListSearchAttributesResponseSchema>

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = z
  .object({
    name: z.string().exactOptional(),
    createTime: z.iso.datetime({ offset: true }).exactOptional(),
    routingConfig: RoutingConfigSchema.exactOptional(),
    latestVersionSummary: WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.meta({
      description: 'Summary of the version that was added most recently in the Worker Deployment.',
    }).exactOptional(),
    currentVersionSummary: WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.meta({
      description: 'Summary of the current version of the Worker Deployment.',
    }).exactOptional(),
    rampingVersionSummary: WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.meta({
      description: 'Summary of the ramping version of the Worker Deployment.',
    }).exactOptional(),
  })
  .meta({ description: 'A subset of WorkerDeploymentInfo' })

export type ListWorkerDeploymentsResponseWorkerDeploymentSummary = z.infer<
  typeof ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema
>

export const ListWorkerDeploymentsResponseSchema = z.object({
  nextPageToken: z.string().exactOptional(),
  workerDeployments: z
    .array(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema)
    .meta({ description: 'The list of worker deployments.' })
    .exactOptional(),
})

export type ListWorkerDeploymentsResponse = z.infer<typeof ListWorkerDeploymentsResponseSchema>

export const WorkerListInfoSchema = z
  .object({
    workerInstanceKey: z
      .string()
      .meta({
        description:
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
      })
      .exactOptional(),
    workerIdentity: z
      .string()
      .meta({
        description:
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
      })
      .exactOptional(),
    taskQueue: z
      .string()
      .meta({ description: 'Task queue this worker is polling for tasks.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.exactOptional(),
    sdkName: z.string().exactOptional(),
    sdkVersion: z.string().exactOptional(),
    status: z
      .enum([
        'WORKER_STATUS_UNSPECIFIED',
        'WORKER_STATUS_RUNNING',
        'WORKER_STATUS_SHUTTING_DOWN',
        'WORKER_STATUS_SHUTDOWN',
      ])
      .meta({ description: 'Worker status. Defined by SDK.' })
      .exactOptional(),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
      })
      .exactOptional(),
    hostName: z.string().meta({ description: 'Worker host identifier.' }).exactOptional(),
    workerGroupingKey: z
      .string()
      .meta({
        description:
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
      })
      .exactOptional(),
    processId: z
      .string()
      .meta({
        description:
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
      })
      .exactOptional(),
    plugins: z
      .array(PluginInfoSchema)
      .meta({ description: 'Plugins currently in use by this SDK.' })
      .exactOptional(),
    drivers: z
      .array(StorageDriverInfoSchema)
      .meta({ description: 'Storage drivers in use by this SDK.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
  })

export type WorkerListInfo = z.infer<typeof WorkerListInfoSchema>

export const ListWorkersResponseSchema = z.object({
  workersInfo: z
    .array(WorkerInfoSchema)
    .meta({
      description:
        'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
    })
    .exactOptional(),
  workers: z
    .array(WorkerListInfoSchema)
    .meta({ description: 'Limited worker information.' })
    .exactOptional(),
  nextPageToken: z.string().meta({ description: 'Next page token' }).exactOptional(),
})

export type ListWorkersResponse = z.infer<typeof ListWorkersResponseSchema>

export const ListWorkflowExecutionsResponseSchema = z.object({
  executions: z.array(WorkflowExecutionInfoSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListWorkflowExecutionsResponse = z.infer<typeof ListWorkflowExecutionsResponseSchema>

export const ListWorkflowRulesResponseSchema = z.object({
  rules: z.array(WorkflowRuleSchema).exactOptional(),
  nextPageToken: z.string().exactOptional(),
})

export type ListWorkflowRulesResponse = z.infer<typeof ListWorkflowRulesResponseSchema>

export const MessageSchema = z
  .object({
    id: z.string().meta({ description: 'An ID for this specific message.' }).exactOptional(),
    protocolInstanceId: z
      .string()
      .meta({
        description:
          'Identifies the specific instance of a protocol to which this message\n belongs.',
      })
      .exactOptional(),
    eventId: z.string().exactOptional(),
    commandIndex: z.string().exactOptional(),
    body: GoogleProtobufAnySchema.meta({
      description:
        'The opaque data carried by this message. The protocol type can be\n extracted from the package name of the message carried inside the Any.',
    }).exactOptional(),
  })
  .meta({
    description:
      '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
  })

export type Message = z.infer<typeof MessageSchema>

export const OnConflictOptionsSchema = z
  .object({
    attachRequestId: z
      .boolean()
      .meta({ description: 'Attaches the request ID to the running execution.' })
      .exactOptional(),
    attachCompletionCallbacks: z
      .boolean()
      .meta({ description: 'Attaches the completion callbacks to the running execution.' })
      .exactOptional(),
    attachLinks: z
      .boolean()
      .meta({ description: 'Attaches the links to the running execution.' })
      .exactOptional(),
  })
  .meta({
    description:
      'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
  })

export type OnConflictOptions = z.infer<typeof OnConflictOptionsSchema>

export const PatchScheduleRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'The namespace of the schedule to patch.' })
    .exactOptional(),
  scheduleId: z.string().meta({ description: 'The id of the schedule to patch.' }).exactOptional(),
  patch: SchedulePatchSchema.exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    })
    .exactOptional(),
})

export type PatchScheduleRequest = z.infer<typeof PatchScheduleRequestSchema>

export const PatchScheduleResponseSchema = z.object({})

export type PatchScheduleResponse = z.infer<typeof PatchScheduleResponseSchema>

export const PauseActivityExecutionRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'The ID of the activity to target.' }).exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Run ID of the workflow or standalone activity.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  reason: z.string().meta({ description: 'Reason to pause the activity.' }).exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    })
    .exactOptional(),
  requestId: z.string().meta({ description: 'Used to de-dupe pause requests.' }).exactOptional(),
})

export type PauseActivityExecutionRequest = z.infer<typeof PauseActivityExecutionRequestSchema>

export const PauseActivityExecutionResponseSchema = z.object({})

export type PauseActivityExecutionResponse = z.infer<typeof PauseActivityExecutionResponseSchema>

export const PauseActivityRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
      .exactOptional(),
    execution: WorkflowExecutionSchema.meta({
      description: 'Execution info of the workflow which scheduled this activity',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Only the activity with this ID will be paused.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
      })
      .exactOptional(),
    reason: z.string().meta({ description: 'Reason to pause the activity.' }).exactOptional(),
    requestId: z.string().meta({ description: 'Used to de-dupe pause requests.' }).exactOptional(),
  })
  .meta({ description: 'Deprecated. Use `PauseActivityExecutionRequest`.' })

export type PauseActivityRequest = z.infer<typeof PauseActivityRequestSchema>

export const PauseActivityResponseSchema = z
  .object({})
  .meta({ description: 'Deprecated. Use `PauseActivityExecutionResponse`.' })

export type PauseActivityResponse = z.infer<typeof PauseActivityResponseSchema>

export const PauseWorkflowExecutionRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace of the workflow to pause.' })
      .exactOptional(),
    workflowId: z
      .string()
      .meta({ description: 'ID of the workflow execution to be paused. Required.' })
      .exactOptional(),
    runId: z
      .string()
      .meta({
        description:
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Reason to pause the workflow execution.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to pause a workflow execution.' })

export type PauseWorkflowExecutionRequest = z.infer<typeof PauseWorkflowExecutionRequestSchema>

export const PauseWorkflowExecutionResponseSchema = z
  .object({})
  .meta({ description: 'Response to a successful PauseWorkflowExecution request.' })

export type PauseWorkflowExecutionResponse = z.infer<typeof PauseWorkflowExecutionResponseSchema>

export const PayloadExternalPayloadDetailsSchema = z
  .object({
    sizeBytes: z
      .string()
      .meta({ description: 'Size in bytes of the externally stored payload' })
      .exactOptional(),
  })
  .meta({ description: 'Describes an externally stored object referenced by this payload.' })

export type PayloadExternalPayloadDetails = z.infer<typeof PayloadExternalPayloadDetailsSchema>

export const PollActivityExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    })
    .exactOptional(),
  outcome: ActivityExecutionOutcomeSchema.exactOptional(),
})

export type PollActivityExecutionResponse = z.infer<typeof PollActivityExecutionResponseSchema>

export const PollNexusOperationExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    })
    .exactOptional(),
  waitStage: z
    .enum([
      'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
      'NEXUS_OPERATION_WAIT_STAGE_STARTED',
      'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
    ])
    .meta({
      description:
        'The current stage of the operation. May be more advanced than the stage requested in the poll.',
    })
    .exactOptional(),
  operationToken: z
    .string()
    .meta({
      description:
        'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
    })
    .exactOptional(),
  result: PayloadSchema.meta({
    description: 'The result if the operation completed successfully.',
  }).exactOptional(),
  failure: FailureSchema.meta({
    description: 'The failure if the operation completed unsuccessfully.',
  }).exactOptional(),
})

export type PollNexusOperationExecutionResponse = z.infer<
  typeof PollNexusOperationExecutionResponseSchema
>

export const WorkflowQuerySchema = z
  .object({
    queryType: z
      .string()
      .meta({
        description:
          'The workflow-author-defined identifier of the query. Typically a function name.',
      })
      .exactOptional(),
    queryArgs: PayloadsSchema.meta({
      description: 'Serialized arguments that will be provided to the query handler.',
    }).exactOptional(),
    header: HeaderSchema.meta({
      description:
        'Headers that were passed by the caller of the query and copied by temporal\n server into the workflow task.',
    }).exactOptional(),
  })
  .meta({ description: 'See https://docs.temporal.io/docs/concepts/queries/' })

export type WorkflowQuery = z.infer<typeof WorkflowQuerySchema>

export const PollerScalingDecisionSchema = z
  .object({
    pollRequestDeltaSuggestion: z
      .int32()
      .meta({
        description:
          'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
  })

export type PollerScalingDecision = z.infer<typeof PollerScalingDecisionSchema>

export const PollerGroupInfoSchema = z.object({
  id: z.string().exactOptional(),
  weight: z.float32().exactOptional(),
})

export type PollerGroupInfo = z.infer<typeof PollerGroupInfoSchema>

export const PollWorkflowTaskQueueResponseSchema = z.object({
  taskToken: z.string().meta({ description: 'A unique identifier for this task' }).exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  previousStartedEventId: z
    .string()
    .meta({
      description:
        'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
    })
    .exactOptional(),
  startedEventId: z
    .string()
    .meta({
      description:
        'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
    })
    .exactOptional(),
  attempt: z
    .int32()
    .meta({
      description: 'Starting at 1, the number of attempts to complete this task by any worker.',
    })
    .exactOptional(),
  backlogCountHint: z
    .string()
    .meta({
      description:
        'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
    })
    .exactOptional(),
  history: HistorySchema.meta({
    description:
      'The history for this workflow, which will either be complete or partial. Partial histories\n are sent to workers who have signaled that they are using a sticky queue when completing\n a workflow task.',
  }).exactOptional(),
  nextPageToken: z
    .string()
    .meta({
      description:
        'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
    })
    .exactOptional(),
  query: WorkflowQuerySchema.meta({
    description:
      'Legacy queries appear in this field. The query must be responded to via\n `RespondQueryTaskCompleted`. If the workflow is already closed (queries are permitted on\n closed workflows) then the `history` field will be populated with the entire history. It\n may also be populated if this task originates on a non-sticky queue.',
  }).exactOptional(),
  workflowExecutionTaskQueue: TaskQueueSchema.meta({
    description:
      'The task queue this task originated from, which will always be the original non-sticky name\n for the queue, even if this response came from polling a sticky queue.',
  }).exactOptional(),
  scheduledTime: z.iso
    .datetime({ offset: true })
    .meta({ description: 'When this task was scheduled by the server' })
    .exactOptional(),
  startedTime: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'When the current workflow task started event was generated, meaning the current attempt.',
    })
    .exactOptional(),
  queries: z
    .record(z.string(), WorkflowQuerySchema)
    .meta({
      description:
        'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
    })
    .exactOptional(),
  messages: z
    .array(MessageSchema)
    .meta({ description: 'Protocol messages piggybacking on a WFT as a transport' })
    .exactOptional(),
  pollerScalingDecision: PollerScalingDecisionSchema.meta({
    description: 'Server-advised information the SDK may use to adjust its poller count.',
  }).exactOptional(),
  pollerGroupId: z
    .string()
    .meta({
      description:
        'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
    })
    .exactOptional(),
  pollerGroupInfos: z
    .array(PollerGroupInfoSchema)
    .meta({
      description:
        'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
    })
    .exactOptional(),
})

export type PollWorkflowTaskQueueResponse = z.infer<typeof PollWorkflowTaskQueueResponseSchema>

export const QueryRejectedSchema = z.object({
  status: z
    .enum([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ])
    .exactOptional(),
})

export type QueryRejected = z.infer<typeof QueryRejectedSchema>

export const QueryWorkflowRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  execution: WorkflowExecutionSchema.exactOptional(),
  query: WorkflowQuerySchema.exactOptional(),
  queryRejectCondition: z
    .enum([
      'QUERY_REJECT_CONDITION_UNSPECIFIED',
      'QUERY_REJECT_CONDITION_NONE',
      'QUERY_REJECT_CONDITION_NOT_OPEN',
      'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
    ])
    .meta({
      description:
        'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
    })
    .exactOptional(),
})

export type QueryWorkflowRequest = z.infer<typeof QueryWorkflowRequestSchema>

export const QueryWorkflowResponseSchema = z.object({
  queryResult: PayloadsSchema.exactOptional(),
  queryRejected: QueryRejectedSchema.exactOptional(),
})

export type QueryWorkflowResponse = z.infer<typeof QueryWorkflowResponseSchema>

export const RecordActivityTaskHeartbeatByIdRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    })
    .exactOptional(),
  runId: z
    .string()
    .meta({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    })
    .exactOptional(),
  activityId: z
    .string()
    .meta({ description: "Id of the activity we're heartbeating" })
    .exactOptional(),
  details: PayloadsSchema.meta({
    description:
      'Arbitrary data, of which the most recent call is kept, to store for this activity',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    })
    .exactOptional(),
})

export type RecordActivityTaskHeartbeatByIdRequest = z.infer<
  typeof RecordActivityTaskHeartbeatByIdRequestSchema
>

export const RecordActivityTaskHeartbeatByIdResponseSchema = z.object({
  cancelRequested: z
    .boolean()
    .meta({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    })
    .exactOptional(),
  activityPaused: z
    .boolean()
    .meta({ description: 'Will be set to true if the activity is paused.' })
    .exactOptional(),
  activityReset: z
    .boolean()
    .meta({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    })
    .exactOptional(),
})

export type RecordActivityTaskHeartbeatByIdResponse = z.infer<
  typeof RecordActivityTaskHeartbeatByIdResponseSchema
>

export const RecordActivityTaskHeartbeatRequestSchema = z.object({
  taskToken: z
    .string()
    .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
    .exactOptional(),
  details: PayloadsSchema.meta({
    description:
      'Arbitrary data, of which the most recent call is kept, to store for this activity',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  namespace: z.string().exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    })
    .exactOptional(),
})

export type RecordActivityTaskHeartbeatRequest = z.infer<
  typeof RecordActivityTaskHeartbeatRequestSchema
>

export const RecordActivityTaskHeartbeatResponseSchema = z.object({
  cancelRequested: z
    .boolean()
    .meta({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    })
    .exactOptional(),
  activityPaused: z
    .boolean()
    .meta({ description: 'Will be set to true if the activity is paused.' })
    .exactOptional(),
  activityReset: z
    .boolean()
    .meta({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    })
    .exactOptional(),
})

export type RecordActivityTaskHeartbeatResponse = z.infer<
  typeof RecordActivityTaskHeartbeatResponseSchema
>

export const RecordWorkerHeartbeatRequestSchema = z.object({
  namespace: z.string().meta({ description: 'Namespace this worker belongs to.' }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  workerHeartbeat: z.array(WorkerHeartbeatSchema).exactOptional(),
  resourceId: z
    .string()
    .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
    .exactOptional(),
})

export type RecordWorkerHeartbeatRequest = z.infer<typeof RecordWorkerHeartbeatRequestSchema>

export const RecordWorkerHeartbeatResponseSchema = z.object({})

export type RecordWorkerHeartbeatResponse = z.infer<typeof RecordWorkerHeartbeatResponseSchema>

export const RegisterNamespaceRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  description: z.string().exactOptional(),
  ownerEmail: z.string().exactOptional(),
  workflowExecutionRetentionPeriod: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .exactOptional(),
  clusters: z.array(ClusterReplicationConfigSchema).exactOptional(),
  activeClusterName: z.string().exactOptional(),
  data: z
    .record(z.string(), z.string())
    .meta({ description: 'A key-value map for any customized purpose.' })
    .exactOptional(),
  securityToken: z.string().exactOptional(),
  isGlobalNamespace: z.boolean().exactOptional(),
  historyArchivalState: z
    .enum(['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'])
    .meta({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    })
    .exactOptional(),
  historyArchivalUri: z.string().exactOptional(),
  visibilityArchivalState: z
    .enum(['ARCHIVAL_STATE_UNSPECIFIED', 'ARCHIVAL_STATE_DISABLED', 'ARCHIVAL_STATE_ENABLED'])
    .meta({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    })
    .exactOptional(),
  visibilityArchivalUri: z.string().exactOptional(),
})

export type RegisterNamespaceRequest = z.infer<typeof RegisterNamespaceRequestSchema>

export const RegisterNamespaceResponseSchema = z.object({})

export type RegisterNamespaceResponse = z.infer<typeof RegisterNamespaceResponseSchema>

export const RequestCancelActivityExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  activityId: z.string().exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Activity run ID, targets the latest run if run_id is empty.' })
    .exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client.' }).exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe cancellation requests.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
    })
    .exactOptional(),
})

export type RequestCancelActivityExecutionRequest = z.infer<
  typeof RequestCancelActivityExecutionRequestSchema
>

export const RequestCancelActivityExecutionResponseSchema = z.object({})

export type RequestCancelActivityExecutionResponse = z.infer<
  typeof RequestCancelActivityExecutionResponseSchema
>

export const RequestCancelNexusOperationExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  operationId: z.string().exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Operation run ID, targets the latest run if empty.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe cancellation requests.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
    })
    .exactOptional(),
})

export type RequestCancelNexusOperationExecutionRequest = z.infer<
  typeof RequestCancelNexusOperationExecutionRequestSchema
>

export const RequestCancelNexusOperationExecutionResponseSchema = z.object({})

export type RequestCancelNexusOperationExecutionResponse = z.infer<
  typeof RequestCancelNexusOperationExecutionResponseSchema
>

export const RequestCancelWorkflowExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe cancellation requests' })
    .exactOptional(),
  firstExecutionRunId: z
    .string()
    .meta({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason for requesting the cancellation' })
    .exactOptional(),
  links: z
    .array(LinkSchema)
    .meta({ description: 'Links to be associated with the WorkflowExecutionCanceled event.' })
    .exactOptional(),
})

export type RequestCancelWorkflowExecutionRequest = z.infer<
  typeof RequestCancelWorkflowExecutionRequestSchema
>

export const RequestCancelWorkflowExecutionResponseSchema = z.object({})

export type RequestCancelWorkflowExecutionResponse = z.infer<
  typeof RequestCancelWorkflowExecutionResponseSchema
>

export const ResetActivityExecutionRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'The ID of the activity to target.' }).exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Run ID of the workflow or standalone activity.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  resetHeartbeat: z
    .boolean()
    .meta({
      description:
        'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
    })
    .exactOptional(),
  keepPaused: z
    .boolean()
    .meta({ description: 'If activity is paused, it will remain paused after reset' })
    .exactOptional(),
  jitter: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    })
    .exactOptional(),
  restoreOriginalOptions: z
    .boolean()
    .meta({
      description:
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
    })
    .exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    })
    .exactOptional(),
})

export type ResetActivityExecutionRequest = z.infer<typeof ResetActivityExecutionRequestSchema>

export const ResetActivityExecutionResponseSchema = z.object({})

export type ResetActivityExecutionResponse = z.infer<typeof ResetActivityExecutionResponseSchema>

export const ResetActivityRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
      .exactOptional(),
    execution: WorkflowExecutionSchema.meta({
      description: 'Execution info of the workflow which scheduled this activity',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Only activity with this ID will be reset.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Reset all running activities with of this type.' })
      .exactOptional(),
    matchAll: z.boolean().meta({ description: 'Reset all running activities.' }).exactOptional(),
    resetHeartbeat: z
      .boolean()
      .meta({
        description:
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
      })
      .exactOptional(),
    keepPaused: z
      .boolean()
      .meta({ description: 'If activity is paused, it will remain paused after reset' })
      .exactOptional(),
    jitter: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
      })
      .exactOptional(),
    restoreOriginalOptions: z
      .boolean()
      .meta({
        description:
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
  })

export type ResetActivityRequest = z.infer<typeof ResetActivityRequestSchema>

export const ResetActivityResponseSchema = z
  .object({})
  .meta({ description: 'Deprecated. Use `ResetActivityExecutionRequest`.' })

export type ResetActivityResponse = z.infer<typeof ResetActivityResponseSchema>

export const ResetWorkflowExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.meta({
    description:
      'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
  }).exactOptional(),
  reason: z.string().exactOptional(),
  workflowTaskFinishEventId: z
    .string()
    .meta({
      description:
        'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
    })
    .exactOptional(),
  requestId: z.string().meta({ description: 'Used to de-dupe reset requests' }).exactOptional(),
  resetReapplyType: z
    .enum([
      'RESET_REAPPLY_TYPE_UNSPECIFIED',
      'RESET_REAPPLY_TYPE_SIGNAL',
      'RESET_REAPPLY_TYPE_NONE',
      'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
    ])
    .meta({ description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' })
    .exactOptional(),
  resetReapplyExcludeTypes: z
    .array(
      z.enum([
        'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
        'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
        'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
        'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
      ]),
    )
    .meta({ description: 'Event types not to be reapplied' })
    .exactOptional(),
  postResetOperations: z
    .array(PostResetOperationSchema)
    .meta({
      description:
        'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    })
    .exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
})

export type ResetWorkflowExecutionRequest = z.infer<typeof ResetWorkflowExecutionRequestSchema>

export const ResetWorkflowExecutionResponseSchema = z.object({ runId: z.string().exactOptional() })

export type ResetWorkflowExecutionResponse = z.infer<typeof ResetWorkflowExecutionResponseSchema>

export const RespondActivityTaskCanceledByIdRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    })
    .exactOptional(),
  runId: z
    .string()
    .meta({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    })
    .exactOptional(),
  activityId: z
    .string()
    .meta({ description: 'Id of the activity to confirm is cancelled' })
    .exactOptional(),
  details: PayloadsSchema.meta({
    description: 'Serialized additional information to attach to the cancellation',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  deploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description: 'Worker deployment options that user has set in the worker.',
  }).exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    })
    .exactOptional(),
})

export type RespondActivityTaskCanceledByIdRequest = z.infer<
  typeof RespondActivityTaskCanceledByIdRequestSchema
>

export const RespondActivityTaskCanceledByIdResponseSchema = z.object({})

export type RespondActivityTaskCanceledByIdResponse = z.infer<
  typeof RespondActivityTaskCanceledByIdResponseSchema
>

export const RespondActivityTaskCanceledRequestSchema = z.object({
  taskToken: z
    .string()
    .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
    .exactOptional(),
  details: PayloadsSchema.meta({
    description: 'Serialized additional information to attach to the cancellation',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  namespace: z.string().exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  }).exactOptional(),
  deployment: DeploymentSchema.meta({
    description:
      'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  }).exactOptional(),
  deploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description: 'Worker deployment options that user has set in the worker.',
  }).exactOptional(),
})

export type RespondActivityTaskCanceledRequest = z.infer<
  typeof RespondActivityTaskCanceledRequestSchema
>

export const RespondActivityTaskCanceledResponseSchema = z.object({})

export type RespondActivityTaskCanceledResponse = z.infer<
  typeof RespondActivityTaskCanceledResponseSchema
>

export const RespondActivityTaskCompletedByIdRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    })
    .exactOptional(),
  runId: z
    .string()
    .meta({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'Id of the activity to complete' }).exactOptional(),
  result: PayloadsSchema.meta({
    description: 'The serialized result of activity execution',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    })
    .exactOptional(),
})

export type RespondActivityTaskCompletedByIdRequest = z.infer<
  typeof RespondActivityTaskCompletedByIdRequestSchema
>

export const RespondActivityTaskCompletedByIdResponseSchema = z.object({})

export type RespondActivityTaskCompletedByIdResponse = z.infer<
  typeof RespondActivityTaskCompletedByIdResponseSchema
>

export const RespondActivityTaskCompletedRequestSchema = z.object({
  taskToken: z
    .string()
    .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
    .exactOptional(),
  result: PayloadsSchema.meta({
    description: 'The result of successfully executing the activity',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  namespace: z.string().exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    })
    .exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  }).exactOptional(),
  deployment: DeploymentSchema.meta({
    description:
      'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  }).exactOptional(),
  deploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description: 'Worker deployment options that user has set in the worker.',
  }).exactOptional(),
})

export type RespondActivityTaskCompletedRequest = z.infer<
  typeof RespondActivityTaskCompletedRequestSchema
>

export const RespondActivityTaskCompletedResponseSchema = z.object({})

export type RespondActivityTaskCompletedResponse = z.infer<
  typeof RespondActivityTaskCompletedResponseSchema
>

export const RespondActivityTaskFailedByIdRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    })
    .exactOptional(),
  runId: z
    .string()
    .meta({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'Id of the activity to fail' }).exactOptional(),
  failure: FailureSchema.meta({ description: 'Detailed failure information' }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  lastHeartbeatDetails: PayloadsSchema.meta({
    description: 'Additional details to be stored as last activity heartbeat',
  }).exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    })
    .exactOptional(),
})

export type RespondActivityTaskFailedByIdRequest = z.infer<
  typeof RespondActivityTaskFailedByIdRequestSchema
>

export const RespondActivityTaskFailedByIdResponseSchema = z.object({
  failures: z
    .array(FailureSchema)
    .meta({
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    })
    .exactOptional(),
})

export type RespondActivityTaskFailedByIdResponse = z.infer<
  typeof RespondActivityTaskFailedByIdResponseSchema
>

export const RespondActivityTaskFailedRequestSchema = z.object({
  taskToken: z
    .string()
    .meta({ description: 'The task token as received in `PollActivityTaskQueueResponse`' })
    .exactOptional(),
  failure: FailureSchema.meta({ description: 'Detailed failure information' }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  namespace: z.string().exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    })
    .exactOptional(),
  lastHeartbeatDetails: PayloadsSchema.meta({
    description: 'Additional details to be stored as last activity heartbeat',
  }).exactOptional(),
  workerVersion: WorkerVersionStampSchema.meta({
    description:
      "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
  }).exactOptional(),
  deployment: DeploymentSchema.meta({
    description:
      'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
  }).exactOptional(),
  deploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description: 'Worker deployment options that user has set in the worker.',
  }).exactOptional(),
})

export type RespondActivityTaskFailedRequest = z.infer<
  typeof RespondActivityTaskFailedRequestSchema
>

export const RespondActivityTaskFailedResponseSchema = z.object({
  failures: z
    .array(FailureSchema)
    .meta({
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    })
    .exactOptional(),
})

export type RespondActivityTaskFailedResponse = z.infer<
  typeof RespondActivityTaskFailedResponseSchema
>

export const UpdateDeploymentMetadataSchema = z
  .object({
    upsertEntries: z.record(z.string(), PayloadSchema).exactOptional(),
    removeEntries: z
      .array(z.string())
      .meta({ description: 'List of keys to remove from the metadata.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
  })

export type UpdateDeploymentMetadata = z.infer<typeof UpdateDeploymentMetadataSchema>

export const SetCurrentDeploymentRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deployment: DeploymentSchema.exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    updateMetadata: UpdateDeploymentMetadataSchema.meta({
      description:
        'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
    }).exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type SetCurrentDeploymentRequest = z.infer<typeof SetCurrentDeploymentRequestSchema>

export const SetCurrentDeploymentResponseSchema = z
  .object({
    currentDeploymentInfo: DeploymentInfoSchema.exactOptional(),
    previousDeploymentInfo: DeploymentInfoSchema.meta({
      description: 'Info of the deployment that was current before executing this operation.',
    }).exactOptional(),
  })
  .meta({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type SetCurrentDeploymentResponse = z.infer<typeof SetCurrentDeploymentResponseSchema>

export const SetWorkerDeploymentCurrentVersionRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentName: z.string().exactOptional(),
    version: z.string().meta({ description: 'Deprecated. Use `build_id`.' }).exactOptional(),
    buildId: z
      .string()
      .meta({
        description:
          'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      })
      .exactOptional(),
    conflictToken: z
      .string()
      .meta({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    ignoreMissingTaskQueues: z
      .boolean()
      .meta({
        description:
          'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
      })
      .exactOptional(),
    allowNoPollers: z
      .boolean()
      .meta({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set/unset the Current Version of a Worker Deployment.' })

export type SetWorkerDeploymentCurrentVersionRequest = z.infer<
  typeof SetWorkerDeploymentCurrentVersionRequestSchema
>

export const SetWorkerDeploymentCurrentVersionResponseSchema = z.object({
  conflictToken: z
    .string()
    .meta({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    })
    .exactOptional(),
  previousVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `previous_deployment_version`.' })
    .exactOptional(),
  previousDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'The version that was current before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Current version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
  }).exactOptional(),
})

export type SetWorkerDeploymentCurrentVersionResponse = z.infer<
  typeof SetWorkerDeploymentCurrentVersionResponseSchema
>

export const SetWorkerDeploymentManagerRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentName: z.string().exactOptional(),
    managerIdentity: z
      .string()
      .meta({
        description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
      })
      .exactOptional(),
    self: z
      .boolean()
      .meta({ description: 'True will set `manager_identity` to `identity`.' })
      .exactOptional(),
    conflictToken: z
      .string()
      .meta({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Required. The identity of the client who initiated this request.' })
      .exactOptional(),
  })
  .meta({ description: 'Update the ManagerIdentity of a Worker Deployment.' })

export type SetWorkerDeploymentManagerRequest = z.infer<
  typeof SetWorkerDeploymentManagerRequestSchema
>

export const SetWorkerDeploymentManagerResponseSchema = z.object({
  conflictToken: z
    .string()
    .meta({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    })
    .exactOptional(),
  previousManagerIdentity: z
    .string()
    .meta({
      description:
        'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    })
    .exactOptional(),
})

export type SetWorkerDeploymentManagerResponse = z.infer<
  typeof SetWorkerDeploymentManagerResponseSchema
>

export const SetWorkerDeploymentRampingVersionRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentName: z.string().exactOptional(),
    version: z.string().meta({ description: 'Deprecated. Use `build_id`.' }).exactOptional(),
    buildId: z
      .string()
      .meta({
        description:
          'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
      })
      .exactOptional(),
    percentage: z
      .float32()
      .meta({ description: 'Ramp percentage to set. Valid range: [0,100].' })
      .exactOptional(),
    conflictToken: z
      .string()
      .meta({
        description:
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    ignoreMissingTaskQueues: z
      .boolean()
      .meta({
        description:
          "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
      })
      .exactOptional(),
    allowNoPollers: z
      .boolean()
      .meta({
        description:
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.',
  })

export type SetWorkerDeploymentRampingVersionRequest = z.infer<
  typeof SetWorkerDeploymentRampingVersionRequestSchema
>

export const SetWorkerDeploymentRampingVersionResponseSchema = z.object({
  conflictToken: z
    .string()
    .meta({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    })
    .exactOptional(),
  previousVersion: z
    .string()
    .meta({ description: 'Deprecated. Use `previous_deployment_version`.' })
    .exactOptional(),
  previousDeploymentVersion: WorkerDeploymentVersionSchema.meta({
    description:
      'The version that was ramping before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
  }).exactOptional(),
  previousPercentage: z
    .float32()
    .meta({
      description:
        'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    })
    .exactOptional(),
})

export type SetWorkerDeploymentRampingVersionResponse = z.infer<
  typeof SetWorkerDeploymentRampingVersionResponseSchema
>

export const SignalWithStartWorkflowExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  taskQueue: TaskQueueSchema.meta({
    description: 'The task queue to start this workflow on, if it will be started',
  }).exactOptional(),
  input: PayloadsSchema.meta({
    description:
      'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
  }).exactOptional(),
  workflowExecutionTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Total workflow execution timeout including retries and continue as new' })
    .exactOptional(),
  workflowRunTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow run' })
    .exactOptional(),
  workflowTaskTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow task' })
    .exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe signal w/ start requests' })
    .exactOptional(),
  workflowIdReusePolicy: z
    .enum([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ])
    .meta({
      description:
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
    })
    .exactOptional(),
  workflowIdConflictPolicy: z
    .enum([
      'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
      'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
      'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
    ])
    .meta({
      description:
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
    })
    .exactOptional(),
  signalName: z
    .string()
    .meta({ description: 'The workflow author-defined name of the signal to send to the workflow' })
    .exactOptional(),
  signalInput: PayloadsSchema.meta({
    description: 'Serialized value(s) to provide with the signal',
  }).exactOptional(),
  control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
  retryPolicy: RetryPolicySchema.meta({
    description: 'Retry policy for the workflow',
  }).exactOptional(),
  cronSchedule: z
    .string()
    .meta({ description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/' })
    .exactOptional(),
  memo: MemoSchema.exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
  header: HeaderSchema.exactOptional(),
  workflowStartDelay: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
    })
    .exactOptional(),
  userMetadata: UserMetadataSchema.meta({
    description:
      'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
  }).exactOptional(),
  links: z
    .array(LinkSchema)
    .meta({
      description:
        'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
    })
    .exactOptional(),
  versioningOverride: VersioningOverrideSchema.meta({
    description:
      'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
  }).exactOptional(),
  priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
  timeSkippingConfig: TimeSkippingConfigSchema.meta({
    description: 'Time-skipping configuration. If not set, time skipping is disabled.',
  }).exactOptional(),
})

export type SignalWithStartWorkflowExecutionRequest = z.infer<
  typeof SignalWithStartWorkflowExecutionRequestSchema
>

export const SignalWithStartWorkflowExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run id of the workflow that was started - or just signaled, if it was already running.',
    })
    .exactOptional(),
  started: z
    .boolean()
    .meta({ description: 'If true, a new workflow was started.' })
    .exactOptional(),
  signalLink: LinkSchema.meta({
    description:
      'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
  }).exactOptional(),
})

export type SignalWithStartWorkflowExecutionResponse = z.infer<
  typeof SignalWithStartWorkflowExecutionResponseSchema
>

export const SignalWorkflowExecutionRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    workflowExecution: WorkflowExecutionSchema.exactOptional(),
    signalName: z
      .string()
      .meta({
        description: 'The workflow author-defined name of the signal to send to the workflow',
      })
      .exactOptional(),
    input: PayloadsSchema.meta({
      description: 'Serialized value(s) to provide with the signal',
    }).exactOptional(),
    identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
    requestId: z.string().meta({ description: 'Used to de-dupe sent signals' }).exactOptional(),
    control: z.string().meta({ description: 'Deprecated.' }).exactOptional(),
    header: HeaderSchema.meta({
      description:
        'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
    }).exactOptional(),
    links: z
      .array(LinkSchema)
      .meta({ description: 'Links to be associated with the WorkflowExecutionSignaled event.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
  })

export type SignalWorkflowExecutionRequest = z.infer<typeof SignalWorkflowExecutionRequestSchema>

export const SignalWorkflowExecutionResponseSchema = z.object({
  link: LinkSchema.meta({
    description:
      'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
  }).exactOptional(),
})

export type SignalWorkflowExecutionResponse = z.infer<typeof SignalWorkflowExecutionResponseSchema>

export const StartActivityExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'A unique identifier for this start request. Typically UUIDv4.' })
    .exactOptional(),
  activityId: z
    .string()
    .meta({
      description:
        "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
    })
    .exactOptional(),
  activityType: ActivityTypeSchema.meta({
    description:
      'The type of the activity, a string that corresponds to a registered activity on a worker.',
  }).exactOptional(),
  taskQueue: TaskQueueSchema.meta({
    description: 'Task queue to schedule this activity on.',
  }).exactOptional(),
  scheduleToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  scheduleToStartTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  startToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  heartbeatTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Maximum permitted time between successful worker heartbeats.' })
    .exactOptional(),
  retryPolicy: RetryPolicySchema.meta({
    description:
      'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
  }).exactOptional(),
  input: PayloadsSchema.meta({
    description:
      'Serialized arguments to the activity. These are passed as arguments to the activity function.',
  }).exactOptional(),
  idReusePolicy: z
    .enum([
      'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
      'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
    ])
    .meta({
      description:
        'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
    })
    .exactOptional(),
  idConflictPolicy: z
    .enum([
      'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
      'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
      'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
    ])
    .meta({
      description:
        'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
    })
    .exactOptional(),
  searchAttributes: SearchAttributesSchema.meta({
    description: 'Search attributes for indexing.',
  }).exactOptional(),
  header: HeaderSchema.meta({
    description: 'Header for context propagation and tracing purposes.',
  }).exactOptional(),
  userMetadata: UserMetadataSchema.meta({
    description:
      'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
  }).exactOptional(),
  priority: PrioritySchema.meta({ description: 'Priority metadata.' }).exactOptional(),
  completionCallbacks: z
    .array(CallbackSchema)
    .meta({
      description:
        "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    })
    .exactOptional(),
  links: z
    .array(LinkSchema)
    .meta({
      description:
        'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
    })
    .exactOptional(),
  onConflictOptions: OnConflictOptionsSchema.meta({
    description:
      'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
  }).exactOptional(),
  startDelay: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
    })
    .exactOptional(),
})

export type StartActivityExecutionRequest = z.infer<typeof StartActivityExecutionRequestSchema>

export const StartActivityExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
    })
    .exactOptional(),
  started: z
    .boolean()
    .meta({ description: 'If true, a new activity was started.' })
    .exactOptional(),
  link: LinkSchema.meta({ description: 'Link to the started activity.' }).exactOptional(),
})

export type StartActivityExecutionResponse = z.infer<typeof StartActivityExecutionResponseSchema>

export const StartBatchOperationRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace that contains the batch operation' })
    .exactOptional(),
  visibilityQuery: z
    .string()
    .meta({
      description:
        'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
    })
    .exactOptional(),
  jobId: z
    .string()
    .meta({ description: 'Job ID defines the unique ID for the batch job' })
    .exactOptional(),
  reason: z.string().meta({ description: 'Reason to perform the batch operation' }).exactOptional(),
  executions: z
    .array(WorkflowExecutionSchema)
    .meta({
      description:
        'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
    })
    .exactOptional(),
  maxOperationsPerSecond: z
    .float32()
    .meta({
      description:
        "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
    })
    .exactOptional(),
  terminationOperation: BatchOperationTerminationSchema.exactOptional(),
  signalOperation: BatchOperationSignalSchema.exactOptional(),
  cancellationOperation: BatchOperationCancellationSchema.exactOptional(),
  deletionOperation: BatchOperationDeletionSchema.exactOptional(),
  resetOperation: BatchOperationResetSchema.exactOptional(),
  updateWorkflowOptionsOperation:
    BatchOperationUpdateWorkflowExecutionOptionsSchema.exactOptional(),
  unpauseActivitiesOperation: BatchOperationUnpauseActivitiesSchema.exactOptional(),
  resetActivitiesOperation: BatchOperationResetActivitiesSchema.exactOptional(),
  updateActivityOptionsOperation: BatchOperationUpdateActivityOptionsSchema.exactOptional(),
})

export type StartBatchOperationRequest = z.infer<typeof StartBatchOperationRequestSchema>

export const StartBatchOperationResponseSchema = z.object({})

export type StartBatchOperationResponse = z.infer<typeof StartBatchOperationResponseSchema>

export const StartNexusOperationExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
    })
    .exactOptional(),
  operationId: z
    .string()
    .meta({
      description:
        'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
    })
    .exactOptional(),
  endpoint: z
    .string()
    .meta({ description: "Endpoint name, resolved to a URL via the cluster's endpoint registry." })
    .exactOptional(),
  service: z.string().meta({ description: 'Service name.' }).exactOptional(),
  operation: z.string().meta({ description: 'Operation name.' }).exactOptional(),
  scheduleToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  scheduleToStartTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  startToCloseTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    })
    .exactOptional(),
  input: PayloadSchema.meta({
    description: 'Serialized input to the operation. Passed as the request payload.',
  }).exactOptional(),
  idReusePolicy: z
    .enum([
      'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
      'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
    ])
    .meta({
      description:
        'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
    })
    .exactOptional(),
  idConflictPolicy: z
    .enum([
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
    ])
    .meta({
      description:
        'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
    })
    .exactOptional(),
  searchAttributes: SearchAttributesSchema.meta({
    description: 'Search attributes for indexing.',
  }).exactOptional(),
  nexusHeader: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
    })
    .exactOptional(),
  userMetadata: UserMetadataSchema.meta({
    description:
      'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
  }).exactOptional(),
})

export type StartNexusOperationExecutionRequest = z.infer<
  typeof StartNexusOperationExecutionRequestSchema
>

export const StartNexusOperationExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
    })
    .exactOptional(),
  started: z
    .boolean()
    .meta({ description: 'If true, a new operation was started.' })
    .exactOptional(),
})

export type StartNexusOperationExecutionResponse = z.infer<
  typeof StartNexusOperationExecutionResponseSchema
>

export const StartWorkflowExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowId: z.string().exactOptional(),
  workflowType: WorkflowTypeSchema.exactOptional(),
  taskQueue: TaskQueueSchema.exactOptional(),
  input: PayloadsSchema.meta({
    description:
      'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
  }).exactOptional(),
  workflowExecutionTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description: 'Total workflow execution timeout including retries and continue as new.',
    })
    .exactOptional(),
  workflowRunTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow run.' })
    .exactOptional(),
  workflowTaskTimeout: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({ description: 'Timeout of a single workflow task.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'A unique identifier for this start request. Typically UUIDv4.' })
    .exactOptional(),
  workflowIdReusePolicy: z
    .enum([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ])
    .meta({
      description:
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
    })
    .exactOptional(),
  workflowIdConflictPolicy: z
    .enum([
      'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
      'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
      'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
    ])
    .meta({
      description:
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
    })
    .exactOptional(),
  retryPolicy: RetryPolicySchema.meta({
    description:
      'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
  }).exactOptional(),
  cronSchedule: z
    .string()
    .meta({ description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/' })
    .exactOptional(),
  memo: MemoSchema.exactOptional(),
  searchAttributes: SearchAttributesSchema.exactOptional(),
  header: HeaderSchema.exactOptional(),
  requestEagerExecution: z
    .boolean()
    .meta({
      description:
        'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
    })
    .exactOptional(),
  continuedFailure: FailureSchema.meta({
    description:
      'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
  }).exactOptional(),
  lastCompletionResult: PayloadsSchema.exactOptional(),
  workflowStartDelay: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
    })
    .exactOptional(),
  completionCallbacks: z
    .array(CallbackSchema)
    .meta({
      description:
        "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    })
    .exactOptional(),
  userMetadata: UserMetadataSchema.meta({
    description:
      'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
  }).exactOptional(),
  links: z
    .array(LinkSchema)
    .meta({ description: 'Links to be associated with the workflow.' })
    .exactOptional(),
  versioningOverride: VersioningOverrideSchema.meta({
    description:
      'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
  }).exactOptional(),
  onConflictOptions: OnConflictOptionsSchema.meta({
    description:
      "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
  }).exactOptional(),
  priority: PrioritySchema.meta({ description: 'Priority metadata' }).exactOptional(),
  eagerWorkerDeploymentOptions: WorkerDeploymentOptionsSchema.meta({
    description:
      'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
  }).exactOptional(),
  timeSkippingConfig: TimeSkippingConfigSchema.meta({
    description: 'Time-skipping configuration. If not set, time skipping is disabled.',
  }).exactOptional(),
})

export type StartWorkflowExecutionRequest = z.infer<typeof StartWorkflowExecutionRequestSchema>

export const StartWorkflowExecutionResponseSchema = z.object({
  runId: z
    .string()
    .meta({
      description:
        'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
    })
    .exactOptional(),
  started: z
    .boolean()
    .meta({ description: 'If true, a new workflow was started.' })
    .exactOptional(),
  status: z
    .enum([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ])
    .meta({
      description:
        'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
    })
    .exactOptional(),
  eagerWorkflowTask: PollWorkflowTaskQueueResponseSchema.meta({
    description:
      'When `request_eager_execution` is set on the `StartWorkflowExecutionRequest`, the server - if supported - will\n return the first workflow task to be eagerly executed.\n The caller is expected to have a worker available to process the task.',
  }).exactOptional(),
  link: LinkSchema.meta({ description: 'Link to the workflow event.' }).exactOptional(),
})

export type StartWorkflowExecutionResponse = z.infer<typeof StartWorkflowExecutionResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(GoogleProtobufAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const StopBatchOperationRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace that contains the batch operation' })
    .exactOptional(),
  jobId: z.string().meta({ description: 'Batch job id' }).exactOptional(),
  reason: z.string().meta({ description: 'Reason to stop a batch operation' }).exactOptional(),
  identity: z.string().meta({ description: 'Identity of the operator' }).exactOptional(),
})

export type StopBatchOperationRequest = z.infer<typeof StopBatchOperationRequestSchema>

export const StopBatchOperationResponseSchema = z.object({})

export type StopBatchOperationResponse = z.infer<typeof StopBatchOperationResponseSchema>

export const TerminateActivityExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  activityId: z.string().exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Activity run ID, targets the latest run if run_id is empty.' })
    .exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client.' }).exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe termination requests.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
    })
    .exactOptional(),
})

export type TerminateActivityExecutionRequest = z.infer<
  typeof TerminateActivityExecutionRequestSchema
>

export const TerminateActivityExecutionResponseSchema = z.object({})

export type TerminateActivityExecutionResponse = z.infer<
  typeof TerminateActivityExecutionResponseSchema
>

export const TerminateNexusOperationExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  operationId: z.string().exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Operation run ID, targets the latest run if empty.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({ description: 'Used to de-dupe termination requests.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({
      description:
        "Reason for requesting the termination, recorded in the operation's result failure outcome.",
    })
    .exactOptional(),
})

export type TerminateNexusOperationExecutionRequest = z.infer<
  typeof TerminateNexusOperationExecutionRequestSchema
>

export const TerminateNexusOperationExecutionResponseSchema = z.object({})

export type TerminateNexusOperationExecutionResponse = z.infer<
  typeof TerminateNexusOperationExecutionResponseSchema
>

export const TerminateWorkflowExecutionRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  workflowExecution: WorkflowExecutionSchema.exactOptional(),
  reason: z.string().exactOptional(),
  details: PayloadsSchema.meta({
    description: 'Serialized additional information to attach to the termination event',
  }).exactOptional(),
  identity: z.string().meta({ description: 'The identity of the worker/client' }).exactOptional(),
  firstExecutionRunId: z
    .string()
    .meta({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    })
    .exactOptional(),
  links: z
    .array(LinkSchema)
    .meta({ description: 'Links to be associated with the WorkflowExecutionTerminated event.' })
    .exactOptional(),
})

export type TerminateWorkflowExecutionRequest = z.infer<
  typeof TerminateWorkflowExecutionRequestSchema
>

export const TerminateWorkflowExecutionResponseSchema = z.object({})

export type TerminateWorkflowExecutionResponse = z.infer<
  typeof TerminateWorkflowExecutionResponseSchema
>

export const TriggerWorkflowRuleRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  execution: WorkflowExecutionSchema.meta({
    description: 'Execution info of the workflow which scheduled this activity',
  }).exactOptional(),
  id: z.string().exactOptional(),
  spec: WorkflowRuleSpecSchema.meta({
    description: 'Note: Rule ID and expiration date are not used in the trigger request.',
  }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request' })
    .exactOptional(),
})

export type TriggerWorkflowRuleRequest = z.infer<typeof TriggerWorkflowRuleRequestSchema>

export const TriggerWorkflowRuleResponseSchema = z.object({
  applied: z
    .boolean()
    .meta({
      description:
        'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
    })
    .exactOptional(),
})

export type TriggerWorkflowRuleResponse = z.infer<typeof TriggerWorkflowRuleResponseSchema>

export const UnpauseActivityExecutionRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'The ID of the activity to target.' }).exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Run ID of the workflow or standalone activity.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  resetAttempts: z
    .boolean()
    .meta({ description: 'Providing this flag will also reset the number of attempts.' })
    .exactOptional(),
  resetHeartbeat: z
    .boolean()
    .meta({ description: 'Providing this flag will also reset the heartbeat details.' })
    .exactOptional(),
  reason: z.string().meta({ description: 'Reason to unpause the activity.' }).exactOptional(),
  jitter: z
    .string()
    .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
    .meta({
      description:
        'If set, the activity will start at a random time within the specified jitter duration.',
    })
    .exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    })
    .exactOptional(),
})

export type UnpauseActivityExecutionRequest = z.infer<typeof UnpauseActivityExecutionRequestSchema>

export const UnpauseActivityExecutionResponseSchema = z.object({})

export type UnpauseActivityExecutionResponse = z.infer<
  typeof UnpauseActivityExecutionResponseSchema
>

export const UnpauseActivityRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace of the workflow which scheduled this activity.' })
      .exactOptional(),
    execution: WorkflowExecutionSchema.meta({
      description: 'Execution info of the workflow which scheduled this activity',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request.' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Only the activity with this ID will be unpaused.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Unpause all running activities with of this type.' })
      .exactOptional(),
    unpauseAll: z
      .boolean()
      .meta({ description: 'Unpause all running activities.' })
      .exactOptional(),
    resetAttempts: z
      .boolean()
      .meta({ description: 'Providing this flag will also reset the number of attempts.' })
      .exactOptional(),
    resetHeartbeat: z
      .boolean()
      .meta({ description: 'Providing this flag will also reset the heartbeat details.' })
      .exactOptional(),
    jitter: z
      .string()
      .regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)
      .meta({
        description:
          'If set, the activity will start at a random time within the specified jitter duration.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Deprecated. Use `UnpauseActivityExecutionRequest`.' })

export type UnpauseActivityRequest = z.infer<typeof UnpauseActivityRequestSchema>

export const UnpauseActivityResponseSchema = z
  .object({})
  .meta({ description: 'Deprecated. Use `UnpauseActivityExecutionResponse`.' })

export type UnpauseActivityResponse = z.infer<typeof UnpauseActivityResponseSchema>

export const UnpauseWorkflowExecutionRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow to unpause.' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({ description: 'ID of the workflow execution to be paused. Required.' })
    .exactOptional(),
  runId: z
    .string()
    .meta({
      description:
        'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason to unpause the workflow execution.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description:
        'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
    })
    .exactOptional(),
})

export type UnpauseWorkflowExecutionRequest = z.infer<typeof UnpauseWorkflowExecutionRequestSchema>

export const UnpauseWorkflowExecutionResponseSchema = z
  .object({})
  .meta({ description: 'Response to a successful UnpauseWorkflowExecution request.' })

export type UnpauseWorkflowExecutionResponse = z.infer<
  typeof UnpauseWorkflowExecutionResponseSchema
>

export const UpdateActivityExecutionOptionsRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'Namespace of the workflow which scheduled this activity' })
    .exactOptional(),
  workflowId: z
    .string()
    .meta({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    })
    .exactOptional(),
  activityId: z.string().meta({ description: 'The ID of the activity to target.' }).exactOptional(),
  runId: z
    .string()
    .meta({ description: 'Run ID of the workflow or standalone activity.' })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request' })
    .exactOptional(),
  activityOptions: ActivityOptionsSchema.meta({
    description: 'Activity options. Partial updates are accepted and controlled by update_mask',
  }).exactOptional(),
  updateMask: z
    .string()
    .meta({ description: 'Controls which fields from `activity_options` will be applied' })
    .exactOptional(),
  restoreOriginal: z
    .boolean()
    .meta({
      description:
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
    })
    .exactOptional(),
  resourceId: z
    .string()
    .meta({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    })
    .exactOptional(),
})

export type UpdateActivityExecutionOptionsRequest = z.infer<
  typeof UpdateActivityExecutionOptionsRequestSchema
>

export const UpdateActivityExecutionOptionsResponseSchema = z.object({
  activityOptions: ActivityOptionsSchema.meta({
    description: 'Activity options after an update',
  }).exactOptional(),
})

export type UpdateActivityExecutionOptionsResponse = z.infer<
  typeof UpdateActivityExecutionOptionsResponseSchema
>

export const UpdateActivityOptionsRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'Namespace of the workflow which scheduled this activity' })
      .exactOptional(),
    execution: WorkflowExecutionSchema.meta({
      description: 'Execution info of the workflow which scheduled this activity',
    }).exactOptional(),
    identity: z
      .string()
      .meta({ description: 'The identity of the client who initiated this request' })
      .exactOptional(),
    activityOptions: ActivityOptionsSchema.meta({
      description: 'Activity options. Partial updates are accepted and controlled by update_mask',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({ description: 'Controls which fields from `activity_options` will be applied' })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Only activity with this ID will be updated.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'Update all running activities of this type.' })
      .exactOptional(),
    matchAll: z.boolean().meta({ description: 'Update all running activities.' }).exactOptional(),
    restoreOriginal: z
      .boolean()
      .meta({
        description:
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
  })

export type UpdateActivityOptionsRequest = z.infer<typeof UpdateActivityOptionsRequestSchema>

export const UpdateActivityOptionsResponseSchema = z
  .object({
    activityOptions: ActivityOptionsSchema.meta({
      description: 'Activity options after an update',
    }).exactOptional(),
  })
  .meta({ description: 'Deprecated. Use `UpdateActivityExecutionOptionsResponse`.' })

export type UpdateActivityOptionsResponse = z.infer<typeof UpdateActivityOptionsResponseSchema>

export const UpdateNamespaceInfoSchema = z.object({
  description: z.string().exactOptional(),
  ownerEmail: z.string().exactOptional(),
  data: z
    .record(z.string(), z.string())
    .meta({
      description:
        'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
    })
    .exactOptional(),
  state: z
    .enum([
      'NAMESPACE_STATE_UNSPECIFIED',
      'NAMESPACE_STATE_REGISTERED',
      'NAMESPACE_STATE_DEPRECATED',
      'NAMESPACE_STATE_DELETED',
    ])
    .meta({
      description:
        'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
    })
    .exactOptional(),
})

export type UpdateNamespaceInfo = z.infer<typeof UpdateNamespaceInfoSchema>

export const UpdateNamespaceRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  updateInfo: UpdateNamespaceInfoSchema.exactOptional(),
  config: NamespaceConfigSchema.exactOptional(),
  replicationConfig: NamespaceReplicationConfigSchema.exactOptional(),
  securityToken: z.string().exactOptional(),
  deleteBadBinary: z.string().exactOptional(),
  promoteNamespace: z
    .boolean()
    .meta({
      description:
        'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
    })
    .exactOptional(),
})

export type UpdateNamespaceRequest = z.infer<typeof UpdateNamespaceRequestSchema>

export const UpdateNamespaceResponseSchema = z.object({
  namespaceInfo: NamespaceInfoSchema.exactOptional(),
  config: NamespaceConfigSchema.exactOptional(),
  replicationConfig: NamespaceReplicationConfigSchema.exactOptional(),
  failoverVersion: z.string().exactOptional(),
  isGlobalNamespace: z.boolean().exactOptional(),
})

export type UpdateNamespaceResponse = z.infer<typeof UpdateNamespaceResponseSchema>

export const UpdateNexusEndpointRequestSchema = z.object({
  id: z.string().meta({ description: 'Server-generated unique endpoint ID.' }).exactOptional(),
  version: z
    .string()
    .meta({ description: 'Data version for this endpoint. Must match current version.' })
    .exactOptional(),
  spec: EndpointSpecSchema.exactOptional(),
})

export type UpdateNexusEndpointRequest = z.infer<typeof UpdateNexusEndpointRequestSchema>

export const UpdateNexusEndpointResponseSchema = z.object({
  endpoint: EndpointSchema.meta({
    description: 'Data post acceptance. Can be used to issue additional updates to this record.',
  }).exactOptional(),
})

export type UpdateNexusEndpointResponse = z.infer<typeof UpdateNexusEndpointResponseSchema>

export const UpdateRefSchema = z
  .object({
    workflowExecution: WorkflowExecutionSchema.exactOptional(),
    updateId: z.string().exactOptional(),
  })
  .meta({
    description: 'The data needed by a client to refer to a previously invoked Workflow Update.',
  })

export type UpdateRef = z.infer<typeof UpdateRefSchema>

export const UpdateScheduleRequestSchema = z.object({
  namespace: z
    .string()
    .meta({ description: 'The namespace of the schedule to update.' })
    .exactOptional(),
  scheduleId: z.string().meta({ description: 'The id of the schedule to update.' }).exactOptional(),
  schedule: ScheduleSchema.meta({
    description:
      'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
  }).exactOptional(),
  conflictToken: z
    .string()
    .meta({
      description:
        'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
    })
    .exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  requestId: z
    .string()
    .meta({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    })
    .exactOptional(),
  searchAttributes: SearchAttributesSchema.meta({
    description:
      'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
  }).exactOptional(),
  memo: MemoSchema.meta({
    description:
      'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
  }).exactOptional(),
})

export type UpdateScheduleRequest = z.infer<typeof UpdateScheduleRequestSchema>

export const UpdateScheduleResponseSchema = z.object({})

export type UpdateScheduleResponse = z.infer<typeof UpdateScheduleResponseSchema>

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = z.object({
  rateLimit: RateLimitSchema.meta({ description: 'Rate Limit to be updated' }).exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason for why the rate limit was set.' })
    .exactOptional(),
})

export type UpdateTaskQueueConfigRequestRateLimitUpdate = z.infer<
  typeof UpdateTaskQueueConfigRequestRateLimitUpdateSchema
>

export const UpdateTaskQueueConfigRequestSchema = z.object({
  namespace: z.string().exactOptional(),
  identity: z.string().exactOptional(),
  taskQueue: z.string().meta({ description: 'Selects the task queue to update.' }).exactOptional(),
  taskQueueType: z
    .enum([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ])
    .exactOptional(),
  updateQueueRateLimit: UpdateTaskQueueConfigRequestRateLimitUpdateSchema.meta({
    description:
      'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
  }).exactOptional(),
  updateFairnessKeyRateLimitDefault: UpdateTaskQueueConfigRequestRateLimitUpdateSchema.meta({
    description:
      'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
  }).exactOptional(),
  setFairnessWeightOverrides: z
    .record(z.string(), z.float32())
    .meta({
      description:
        'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
    })
    .exactOptional(),
  unsetFairnessWeightOverrides: z
    .array(z.string())
    .meta({
      description:
        'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
    })
    .exactOptional(),
})

export type UpdateTaskQueueConfigRequest = z.infer<typeof UpdateTaskQueueConfigRequestSchema>

export const UpdateTaskQueueConfigResponseSchema = z.object({
  config: TaskQueueConfigSchema.exactOptional(),
})

export type UpdateTaskQueueConfigResponse = z.infer<typeof UpdateTaskQueueConfigResponseSchema>

export const UpdateWorkerConfigRequestSchema = z.object({
  namespace: z.string().meta({ description: 'Namespace this worker belongs to.' }).exactOptional(),
  identity: z
    .string()
    .meta({ description: 'The identity of the client who initiated this request.' })
    .exactOptional(),
  reason: z
    .string()
    .meta({ description: 'Reason for sending worker command, can be used for audit purpose.' })
    .exactOptional(),
  workerConfig: WorkerConfigSchema.meta({
    description:
      'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
  }).exactOptional(),
  updateMask: z
    .string()
    .meta({ description: 'Controls which fields from `worker_config` will be applied' })
    .exactOptional(),
  selector: WorkerSelectorSchema.meta({
    description: 'Defines which workers should receive this command.',
  }).exactOptional(),
  resourceId: z
    .string()
    .meta({ description: 'Resource ID for routing. Contains the worker grouping key.' })
    .exactOptional(),
})

export type UpdateWorkerConfigRequest = z.infer<typeof UpdateWorkerConfigRequestSchema>

export const UpdateWorkerConfigResponseSchema = z.object({
  workerConfig: WorkerConfigSchema.meta({
    description:
      'The worker configuration. Will be returned if the command was sent to a single worker.',
  }).exactOptional(),
})

export type UpdateWorkerConfigResponse = z.infer<typeof UpdateWorkerConfigResponseSchema>

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'Required.',
    }).exactOptional(),
    computeConfigScalingGroups: z
      .record(z.string(), ComputeConfigScalingGroupUpdateSchema)
      .meta({
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      })
      .exactOptional(),
    removeComputeConfigScalingGroups: z
      .array(z.string())
      .meta({
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Used to update the compute config of a Worker Deployment Version.' })

export type UpdateWorkerDeploymentVersionComputeConfigRequest = z.infer<
  typeof UpdateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = z.object({})

export type UpdateWorkerDeploymentVersionComputeConfigResponse = z.infer<
  typeof UpdateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    version: z
      .string()
      .meta({ description: 'Deprecated. Use `deployment_version`.' })
      .exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'Required.',
    }).exactOptional(),
    upsertEntries: z.record(z.string(), PayloadSchema).exactOptional(),
    removeEntries: z
      .array(z.string())
      .meta({ description: 'List of keys to remove from the metadata.' })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
  })
  .meta({ description: 'Used to update the user-defined metadata of a Worker Deployment Version.' })

export type UpdateWorkerDeploymentVersionMetadataRequest = z.infer<
  typeof UpdateWorkerDeploymentVersionMetadataRequestSchema
>

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = z.object({
  metadata: VersionMetadataSchema.meta({
    description: 'Full metadata after performing the update.',
  }).exactOptional(),
})

export type UpdateWorkerDeploymentVersionMetadataResponse = z.infer<
  typeof UpdateWorkerDeploymentVersionMetadataResponseSchema
>

export const UpdateWorkflowExecutionOptionsRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'The namespace name of the target Workflow.' })
      .exactOptional(),
    workflowExecution: WorkflowExecutionSchema.meta({
      description:
        'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
    }).exactOptional(),
    workflowExecutionOptions: WorkflowExecutionOptionsSchema.meta({
      description:
        'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
  })

export type UpdateWorkflowExecutionOptionsRequest = z.infer<
  typeof UpdateWorkflowExecutionOptionsRequestSchema
>

export const UpdateWorkflowExecutionOptionsResponseSchema = z.object({
  workflowExecutionOptions: WorkflowExecutionOptionsSchema.meta({
    description: 'Workflow Execution options after update.',
  }).exactOptional(),
})

export type UpdateWorkflowExecutionOptionsResponse = z.infer<
  typeof UpdateWorkflowExecutionOptionsResponseSchema
>

export const WaitPolicySchema = z
  .object({
    lifecycleStage: z
      .enum([
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
      ])
      .meta({
        description:
          'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
      })
      .exactOptional(),
  })
  .meta({ description: "Specifies client's intent to wait for Update results." })

export type WaitPolicy = z.infer<typeof WaitPolicySchema>

export const UpdateWorkflowExecutionRequestSchema = z
  .object({
    namespace: z
      .string()
      .meta({ description: 'The namespace name of the target Workflow.' })
      .exactOptional(),
    workflowExecution: WorkflowExecutionSchema.meta({
      description:
        'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
    }).exactOptional(),
    firstExecutionRunId: z
      .string()
      .meta({
        description:
          'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
      })
      .exactOptional(),
    waitPolicy: WaitPolicySchema.meta({
      description:
        "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
    }).exactOptional(),
    request: RequestSchema.meta({
      description:
        'The request information that will be delivered all the way down to the\n Workflow Execution.',
    }).exactOptional(),
  })
  .meta({
    description:
      "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
  })

export type UpdateWorkflowExecutionRequest = z.infer<typeof UpdateWorkflowExecutionRequestSchema>

export const UpdateWorkflowExecutionResponseSchema = z.object({
  updateRef: UpdateRefSchema.meta({
    description: 'Enough information for subsequent poll calls if needed. Never null.',
  }).exactOptional(),
  outcome: OutcomeSchema.meta({
    description:
      'The outcome of the Update if and only if the Workflow Update\n has completed. If this response is being returned before the Update has\n completed then this field will not be set.',
  }).exactOptional(),
  stage: z
    .enum([
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
    ])
    .meta({
      description:
        "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
    })
    .exactOptional(),
})

export type UpdateWorkflowExecutionResponse = z.infer<typeof UpdateWorkflowExecutionResponseSchema>

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = z
  .object({
    namespace: z.string().exactOptional(),
    deploymentVersion: WorkerDeploymentVersionSchema.meta({
      description: 'Required.',
    }).exactOptional(),
    computeConfigScalingGroups: z
      .record(z.string(), ComputeConfigScalingGroupUpdateSchema)
      .meta({
        description:
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
      })
      .exactOptional(),
    removeComputeConfigScalingGroups: z
      .array(z.string())
      .meta({
        description:
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
      })
      .exactOptional(),
    identity: z
      .string()
      .meta({ description: 'Optional. The identity of the client who initiated this request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Used to validate the compute config without attaching it to a Worker Deployment Version.',
  })

export type ValidateWorkerDeploymentVersionComputeConfigRequest = z.infer<
  typeof ValidateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = z.object({})

export type ValidateWorkerDeploymentVersionComputeConfigResponse = z.infer<
  typeof ValidateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const getApiV1ClusterInfoHandler = defineHandler({ response: GetClusterInfoResponseSchema })

export const getApiV1NamespacesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    'namespaceFilter.includeDeleted': z.stringbool().exactOptional(),
  }),
  response: ListNamespacesResponseSchema,
})

export const postApiV1NamespacesHandler = defineHandler({
  json: RegisterNamespaceRequestSchema,
  response: RegisterNamespaceResponseSchema,
})

export const getApiV1NamespacesNamespaceHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    id: z.string().exactOptional(),
    weakConsistency: z.stringbool().exactOptional(),
  }),
  response: DescribeNamespaceResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListActivityExecutionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: PauseActivityRequestSchema,
  response: PauseActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: ResetActivityRequestSchema,
  response: ResetActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UnpauseActivityRequestSchema,
  response: UnpauseActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateActivityOptionsRequestSchema,
  response: UpdateActivityOptionsResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    includeInput: z.stringbool().exactOptional(),
    includeOutcome: z.stringbool().exactOptional(),
    longPollToken: z.string().exactOptional(),
  }),
  response: DescribeActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: StartActivityExecutionRequestSchema,
  response: StartActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RequestCancelActivityExecutionRequestSchema,
  response: RequestCancelActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RespondActivityTaskCompletedByIdRequestSchema,
  response: RespondActivityTaskCompletedByIdResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RespondActivityTaskFailedByIdRequestSchema,
  response: RespondActivityTaskFailedByIdResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RecordActivityTaskHeartbeatByIdRequestSchema,
  response: RecordActivityTaskHeartbeatByIdResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  query: z.object({ runId: z.string().exactOptional() }),
  response: PollActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: PauseActivityExecutionRequestSchema,
  response: PauseActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: ResetActivityExecutionRequestSchema,
  response: ResetActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), activityId: z.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: TerminateActivityExecutionRequestSchema,
  response: TerminateActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: UnpauseActivityExecutionRequestSchema,
  response: UnpauseActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: UpdateActivityExecutionOptionsRequestSchema,
  response: UpdateActivityExecutionOptionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskCompletedRequestSchema,
  response: RespondActivityTaskCompletedResponseSchema,
})

export const getApiV1NamespacesNamespaceActivityCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountActivityExecutionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityFailHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskFailedRequestSchema,
  response: RespondActivityTaskFailedResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RecordActivityTaskHeartbeatRequestSchema,
  response: RecordActivityTaskHeartbeatResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskCanceledRequestSchema,
  response: RespondActivityTaskCanceledResponseSchema,
})

export const getApiV1NamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListArchivedWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  response: ListBatchOperationsResponseSchema,
})

export const getApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  response: DescribeBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  json: StartBatchOperationRequestSchema,
  response: StartBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  json: StopBatchOperationRequestSchema,
  response: StopBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'deployment.series_name': z.string() }),
    json: SetCurrentDeploymentRequestSchema,
    response: SetCurrentDeploymentResponseSchema,
  })

export const getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), seriesName: z.string() }),
  response: GetCurrentDeploymentResponseSchema,
})

export const getApiV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    seriesName: z.string().exactOptional(),
  }),
  response: ListDeploymentsResponseSchema,
})

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment.series_name': z.string(),
      'deployment.build_id': z.string(),
    }),
    query: z.object({
      'deployment.seriesName': z.string().exactOptional(),
      'deployment.buildId': z.string().exactOptional(),
    }),
    response: DescribeDeploymentResponseSchema,
  })

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment.series_name': z.string(),
      'deployment.build_id': z.string(),
    }),
    query: z.object({
      'deployment.seriesName': z.string().exactOptional(),
      'deployment.buildId': z.string().exactOptional(),
    }),
    response: GetDeploymentReachabilityResponseSchema,
  })

export const getApiV1NamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountNexusOperationExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListNexusOperationExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    includeInput: z.stringbool().exactOptional(),
    includeOutcome: z.stringbool().exactOptional(),
    longPollToken: z.string().exactOptional(),
  }),
  response: DescribeNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  json: StartNexusOperationExecutionRequestSchema,
  response: StartNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  json: RequestCancelNexusOperationExecutionRequestSchema,
  response: RequestCancelNexusOperationExecutionResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    waitStage: z
      .enum([
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ])
      .exactOptional(),
  }),
  response: PollNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler(
  {
    param: z.object({ namespace: z.string(), operationId: z.string() }),
    json: TerminateNexusOperationExecutionRequestSchema,
    response: TerminateNexusOperationExecutionResponseSchema,
  },
)

export const getApiV1NamespacesNamespaceScheduleCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountSchedulesResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    maximumPageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListSchedulesResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  response: DescribeScheduleResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: CreateScheduleRequestSchema,
  response: CreateScheduleResponseSchema,
})

export const deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  query: z.object({ identity: z.string().exactOptional() }),
  response: DeleteScheduleResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  query: z.object({
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ListScheduleMatchingTimesResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: PatchScheduleRequestSchema,
  response: PatchScheduleResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: UpdateScheduleRequestSchema,
  response: UpdateScheduleResponseSchema,
})

export const getApiV1NamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  response: ListSearchAttributesResponseSchema,
})

export const postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: z.object({ namespace: z.string(), taskQueue: z.string() }),
  json: UpdateTaskQueueConfigRequestSchema,
  response: UpdateTaskQueueConfigResponseSchema,
})

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), taskQueue: z.string() }),
    query: z.object({
      maxSets: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: GetWorkerBuildIdCompatibilityResponseSchema,
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), taskQueue: z.string() }),
    response: GetWorkerVersioningRulesResponseSchema,
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'task_queue.name': z.string() }),
  query: z.object({
    'taskQueue.name': z.string().exactOptional(),
    'taskQueue.kind': z
      .enum([
        'TASK_QUEUE_KIND_UNSPECIFIED',
        'TASK_QUEUE_KIND_NORMAL',
        'TASK_QUEUE_KIND_STICKY',
        'TASK_QUEUE_KIND_WORKER_COMMANDS',
      ])
      .exactOptional(),
    'taskQueue.normalName': z.string().exactOptional(),
    taskQueueType: z
      .enum([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ])
      .exactOptional(),
    reportStats: z.stringbool().exactOptional(),
    reportConfig: z.stringbool().exactOptional(),
    includeTaskQueueStatus: z.stringbool().exactOptional(),
    apiMode: z
      .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
      .exactOptional(),
    'versions.buildIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'versions.unversioned': z.stringbool().exactOptional(),
    'versions.allActive': z.stringbool().exactOptional(),
    taskQueueTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
      )
      .exactOptional(),
    reportPollers: z.stringbool().exactOptional(),
    reportTaskReachability: z.stringbool().exactOptional(),
  }),
  response: DescribeTaskQueueResponseSchema,
})

export const postApiV1NamespacesNamespaceUpdateHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateNamespaceRequestSchema,
  response: UpdateNamespaceResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'deployment_version.deployment_name': z.string() }),
    json: CreateWorkerDeploymentVersionRequestSchema,
    response: CreateWorkerDeploymentVersionResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    query: z.object({
      version: z.string().exactOptional(),
      'deploymentVersion.buildId': z.string().exactOptional(),
      'deploymentVersion.deploymentName': z.string().exactOptional(),
      reportTaskQueueStats: z.stringbool().exactOptional(),
    }),
    response: DescribeWorkerDeploymentVersionResponseSchema,
  })

export const deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    query: z.object({
      version: z.string().exactOptional(),
      'deploymentVersion.buildId': z.string().exactOptional(),
      'deploymentVersion.deploymentName': z.string().exactOptional(),
      skipDrainage: z.stringbool().exactOptional(),
      identity: z.string().exactOptional(),
    }),
    response: DeleteWorkerDeploymentVersionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: UpdateWorkerDeploymentVersionMetadataRequestSchema,
    response: UpdateWorkerDeploymentVersionMetadataResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  response: ListWorkerDeploymentsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  response: DescribeWorkerDeploymentResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  json: CreateWorkerDeploymentRequestSchema,
  response: CreateWorkerDeploymentResponseSchema,
})

export const deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  query: z.object({ identity: z.string().exactOptional() }),
  response: DeleteWorkerDeploymentResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentCurrentVersionRequestSchema,
    response: SetWorkerDeploymentCurrentVersionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentManagerRequestSchema,
    response: SetWorkerDeploymentManagerResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentRampingVersionRequestSchema,
    response: SetWorkerDeploymentRampingVersionResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    buildIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taskQueues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    reachability: z
      .enum([
        'TASK_REACHABILITY_UNSPECIFIED',
        'TASK_REACHABILITY_NEW_WORKFLOWS',
        'TASK_REACHABILITY_EXISTING_WORKFLOWS',
        'TASK_REACHABILITY_OPEN_WORKFLOWS',
        'TASK_REACHABILITY_CLOSED_WORKFLOWS',
      ])
      .exactOptional(),
  }),
  response: GetWorkerTaskReachabilityResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkersHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
    includeSystemWorkers: z.stringbool().exactOptional(),
  }),
  response: ListWorkersResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: z.object({ namespace: z.string(), workerInstanceKey: z.string() }),
  response: DescribeWorkerResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: FetchWorkerConfigRequestSchema,
  response: FetchWorkerConfigResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RecordWorkerHeartbeatRequestSchema,
  response: RecordWorkerHeartbeatResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateWorkerConfigRequestSchema,
  response: UpdateWorkerConfigResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ nextPageToken: z.string().exactOptional() }),
  response: ListWorkflowRulesResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: CreateWorkflowRuleRequestSchema,
  response: CreateWorkflowRuleResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), ruleId: z.string() }),
  response: DescribeWorkflowRuleResponseSchema,
})

export const deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), ruleId: z.string() }),
  response: DeleteWorkflowRuleResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
  query: z.object({
    'execution.workflowId': z.string().exactOptional(),
    'execution.runId': z.string().exactOptional(),
  }),
  response: DescribeWorkflowExecutionResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
  query: z.object({
    'execution.workflowId': z.string().exactOptional(),
    'execution.runId': z.string().exactOptional(),
    maximumPageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    waitNewEvent: z.stringbool().exactOptional(),
    historyEventFilterType: z
      .enum([
        'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
        'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
        'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
      ])
      .exactOptional(),
    skipArchival: z.stringbool().exactOptional(),
  }),
  response: GetWorkflowExecutionHistoryResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
    query: z.object({
      'execution.workflowId': z.string().exactOptional(),
      'execution.runId': z.string().exactOptional(),
      maximumPageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      nextPageToken: z.string().exactOptional(),
    }),
    response: GetWorkflowExecutionHistoryReverseResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'execution.workflow_id': z.string(),
      'query.query_type': z.string(),
    }),
    json: QueryWorkflowRequestSchema,
    response: QueryWorkflowResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
    json: TriggerWorkflowRuleRequestSchema,
    response: TriggerWorkflowRuleResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: StartWorkflowExecutionRequestSchema,
  response: StartWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskCompletedByIdRequestSchema,
    response: RespondActivityTaskCompletedByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskFailedByIdRequestSchema,
    response: RespondActivityTaskFailedByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RecordActivityTaskHeartbeatByIdRequestSchema,
    response: RecordActivityTaskHeartbeatByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: PauseActivityExecutionRequestSchema,
    response: PauseActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: ResetActivityExecutionRequestSchema,
    response: ResetActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: UnpauseActivityExecutionRequestSchema,
    response: UnpauseActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: UpdateActivityExecutionOptionsRequestSchema,
    response: UpdateActivityExecutionOptionsResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: PauseWorkflowExecutionRequestSchema,
  response: PauseWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), signalName: z.string() }),
    json: SignalWithStartWorkflowExecutionRequestSchema,
    response: SignalWithStartWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: UnpauseWorkflowExecutionRequestSchema,
  response: UnpauseWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: RequestCancelWorkflowExecutionRequestSchema,
    response: RequestCancelWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: ResetWorkflowExecutionRequestSchema,
    response: ResetWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'workflow_execution.workflow_id': z.string(),
      signalName: z.string(),
    }),
    json: SignalWorkflowExecutionRequestSchema,
    response: SignalWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: TerminateWorkflowExecutionRequestSchema,
    response: TerminateWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: UpdateWorkflowExecutionOptionsRequestSchema,
    response: UpdateWorkflowExecutionOptionsResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'workflow_execution.workflow_id': z.string(),
      'request.input.name': z.string(),
    }),
    json: UpdateWorkflowExecutionRequestSchema,
    response: UpdateWorkflowExecutionResponseSchema,
  })

export const getApiV1NexusEndpointsHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: ListNexusEndpointsResponseSchema,
})

export const postApiV1NexusEndpointsHandler = defineHandler({
  json: CreateNexusEndpointRequestSchema,
  response: CreateNexusEndpointResponseSchema,
})

export const getApiV1NexusEndpointsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetNexusEndpointResponseSchema,
})

export const deleteApiV1NexusEndpointsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  response: DeleteNexusEndpointResponseSchema,
})

export const postApiV1NexusEndpointsIdUpdateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateNexusEndpointRequestSchema,
  response: UpdateNexusEndpointResponseSchema,
})

export const getApiV1SystemInfoHandler = defineHandler({ response: GetSystemInfoResponseSchema })

export const getClusterHandler = defineHandler({ response: GetClusterInfoResponseSchema })

export const getClusterNamespacesHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    'namespaceFilter.includeDeleted': z.stringbool().exactOptional(),
  }),
  response: ListNamespacesResponseSchema,
})

export const postClusterNamespacesHandler = defineHandler({
  json: RegisterNamespaceRequestSchema,
  response: RegisterNamespaceResponseSchema,
})

export const getClusterNamespacesNamespaceHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    id: z.string().exactOptional(),
    weakConsistency: z.stringbool().exactOptional(),
  }),
  response: DescribeNamespaceResponseSchema,
})

export const getClusterNamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  response: ListSearchAttributesResponseSchema,
})

export const postClusterNamespacesNamespaceUpdateHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateNamespaceRequestSchema,
  response: UpdateNamespaceResponseSchema,
})

export const getClusterNexusEndpointsHandler = defineHandler({
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: ListNexusEndpointsResponseSchema,
})

export const postClusterNexusEndpointsHandler = defineHandler({
  json: CreateNexusEndpointRequestSchema,
  response: CreateNexusEndpointResponseSchema,
})

export const getClusterNexusEndpointsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GetNexusEndpointResponseSchema,
})

export const deleteClusterNexusEndpointsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  response: DeleteNexusEndpointResponseSchema,
})

export const postClusterNexusEndpointsIdUpdateHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateNexusEndpointRequestSchema,
  response: UpdateNexusEndpointResponseSchema,
})

export const getNamespacesNamespaceActivitiesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListActivityExecutionsResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: PauseActivityRequestSchema,
  response: PauseActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: ResetActivityRequestSchema,
  response: ResetActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UnpauseActivityRequestSchema,
  response: UnpauseActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateActivityOptionsRequestSchema,
  response: UpdateActivityOptionsResponseSchema,
})

export const getNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    includeInput: z.stringbool().exactOptional(),
    includeOutcome: z.stringbool().exactOptional(),
    longPollToken: z.string().exactOptional(),
  }),
  response: DescribeActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: StartActivityExecutionRequestSchema,
  response: StartActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RequestCancelActivityExecutionRequestSchema,
  response: RequestCancelActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RespondActivityTaskCompletedByIdRequestSchema,
  response: RespondActivityTaskCompletedByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RespondActivityTaskFailedByIdRequestSchema,
  response: RespondActivityTaskFailedByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RecordActivityTaskHeartbeatByIdRequestSchema,
  response: RecordActivityTaskHeartbeatByIdResponseSchema,
})

export const getNamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  query: z.object({ runId: z.string().exactOptional() }),
  response: PollActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: PauseActivityExecutionRequestSchema,
  response: PauseActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: ResetActivityExecutionRequestSchema,
  response: ResetActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: RespondActivityTaskCanceledByIdRequestSchema,
  response: RespondActivityTaskCanceledByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: TerminateActivityExecutionRequestSchema,
  response: TerminateActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: UnpauseActivityExecutionRequestSchema,
  response: UnpauseActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: z.object({ namespace: z.string(), activityId: z.string() }),
  json: UpdateActivityExecutionOptionsRequestSchema,
  response: UpdateActivityExecutionOptionsResponseSchema,
})

export const postNamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskCompletedRequestSchema,
  response: RespondActivityTaskCompletedResponseSchema,
})

export const getNamespacesNamespaceActivityCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountActivityExecutionsResponseSchema,
})

export const postNamespacesNamespaceActivityFailHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskFailedRequestSchema,
  response: RespondActivityTaskFailedResponseSchema,
})

export const postNamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RecordActivityTaskHeartbeatRequestSchema,
  response: RecordActivityTaskHeartbeatResponseSchema,
})

export const postNamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RespondActivityTaskCanceledRequestSchema,
  response: RespondActivityTaskCanceledResponseSchema,
})

export const getNamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListArchivedWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  response: ListBatchOperationsResponseSchema,
})

export const getNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  response: DescribeBatchOperationResponseSchema,
})

export const postNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  json: StartBatchOperationRequestSchema,
  response: StartBatchOperationResponseSchema,
})

export const postNamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: z.object({ namespace: z.string(), jobId: z.string() }),
  json: StopBatchOperationRequestSchema,
  response: StopBatchOperationResponseSchema,
})

export const postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'deployment.series_name': z.string() }),
  json: SetCurrentDeploymentRequestSchema,
  response: SetCurrentDeploymentResponseSchema,
})

export const getNamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), seriesName: z.string() }),
  response: GetCurrentDeploymentResponseSchema,
})

export const getNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    seriesName: z.string().exactOptional(),
  }),
  response: ListDeploymentsResponseSchema,
})

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment.series_name': z.string(),
      'deployment.build_id': z.string(),
    }),
    query: z.object({
      'deployment.seriesName': z.string().exactOptional(),
      'deployment.buildId': z.string().exactOptional(),
    }),
    response: DescribeDeploymentResponseSchema,
  })

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment.series_name': z.string(),
      'deployment.build_id': z.string(),
    }),
    query: z.object({
      'deployment.seriesName': z.string().exactOptional(),
      'deployment.buildId': z.string().exactOptional(),
    }),
    response: GetDeploymentReachabilityResponseSchema,
  })

export const getNamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountNexusOperationExecutionsResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListNexusOperationExecutionsResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    includeInput: z.stringbool().exactOptional(),
    includeOutcome: z.stringbool().exactOptional(),
    longPollToken: z.string().exactOptional(),
  }),
  response: DescribeNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  json: StartNexusOperationExecutionRequestSchema,
  response: StartNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  json: RequestCancelNexusOperationExecutionRequestSchema,
  response: RequestCancelNexusOperationExecutionResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  query: z.object({
    runId: z.string().exactOptional(),
    waitStage: z
      .enum([
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ])
      .exactOptional(),
  }),
  response: PollNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler({
  param: z.object({ namespace: z.string(), operationId: z.string() }),
  json: TerminateNexusOperationExecutionRequestSchema,
  response: TerminateNexusOperationExecutionResponseSchema,
})

export const getNamespacesNamespaceScheduleCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountSchedulesResponseSchema,
})

export const getNamespacesNamespaceSchedulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    maximumPageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListSchedulesResponseSchema,
})

export const getNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  response: DescribeScheduleResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: CreateScheduleRequestSchema,
  response: CreateScheduleResponseSchema,
})

export const deleteNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  query: z.object({ identity: z.string().exactOptional() }),
  response: DeleteScheduleResponseSchema,
})

export const getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  query: z.object({
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ListScheduleMatchingTimesResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: PatchScheduleRequestSchema,
  response: PatchScheduleResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: z.object({ namespace: z.string(), scheduleId: z.string() }),
  json: UpdateScheduleRequestSchema,
  response: UpdateScheduleResponseSchema,
})

export const postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: z.object({ namespace: z.string(), taskQueue: z.string() }),
  json: UpdateTaskQueueConfigRequestSchema,
  response: UpdateTaskQueueConfigResponseSchema,
})

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), taskQueue: z.string() }),
    query: z.object({
      maxSets: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
    response: GetWorkerBuildIdCompatibilityResponseSchema,
  })

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler = defineHandler({
  param: z.object({ namespace: z.string(), taskQueue: z.string() }),
  response: GetWorkerVersioningRulesResponseSchema,
})

export const getNamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'task_queue.name': z.string() }),
  query: z.object({
    'taskQueue.name': z.string().exactOptional(),
    'taskQueue.kind': z
      .enum([
        'TASK_QUEUE_KIND_UNSPECIFIED',
        'TASK_QUEUE_KIND_NORMAL',
        'TASK_QUEUE_KIND_STICKY',
        'TASK_QUEUE_KIND_WORKER_COMMANDS',
      ])
      .exactOptional(),
    'taskQueue.normalName': z.string().exactOptional(),
    taskQueueType: z
      .enum([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ])
      .exactOptional(),
    reportStats: z.stringbool().exactOptional(),
    reportConfig: z.stringbool().exactOptional(),
    includeTaskQueueStatus: z.stringbool().exactOptional(),
    apiMode: z
      .enum(['DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED', 'DESCRIBE_TASK_QUEUE_MODE_ENHANCED'])
      .exactOptional(),
    'versions.buildIds': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'versions.unversioned': z.stringbool().exactOptional(),
    'versions.allActive': z.stringbool().exactOptional(),
    taskQueueTypes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
      )
      .exactOptional(),
    reportPollers: z.stringbool().exactOptional(),
    reportTaskReachability: z.stringbool().exactOptional(),
  }),
  response: DescribeTaskQueueResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'deployment_version.deployment_name': z.string() }),
    json: CreateWorkerDeploymentVersionRequestSchema,
    response: CreateWorkerDeploymentVersionResponseSchema,
  })

export const getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    query: z.object({
      version: z.string().exactOptional(),
      'deploymentVersion.buildId': z.string().exactOptional(),
      'deploymentVersion.deploymentName': z.string().exactOptional(),
      reportTaskQueueStats: z.stringbool().exactOptional(),
    }),
    response: DescribeWorkerDeploymentVersionResponseSchema,
  })

export const deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    query: z.object({
      version: z.string().exactOptional(),
      'deploymentVersion.buildId': z.string().exactOptional(),
      'deploymentVersion.deploymentName': z.string().exactOptional(),
      skipDrainage: z.stringbool().exactOptional(),
      identity: z.string().exactOptional(),
    }),
    response: DeleteWorkerDeploymentVersionResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: UpdateWorkerDeploymentVersionMetadataRequestSchema,
    response: UpdateWorkerDeploymentVersionMetadataResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'deployment_version.deployment_name': z.string(),
      'deployment_version.build_id': z.string(),
    }),
    json: ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const getNamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
  }),
  response: ListWorkerDeploymentsResponseSchema,
})

export const getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  response: DescribeWorkerDeploymentResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  json: CreateWorkerDeploymentRequestSchema,
  response: CreateWorkerDeploymentResponseSchema,
})

export const deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: z.object({ namespace: z.string(), deploymentName: z.string() }),
  query: z.object({ identity: z.string().exactOptional() }),
  response: DeleteWorkerDeploymentResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentCurrentVersionRequestSchema,
    response: SetWorkerDeploymentCurrentVersionResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentManagerRequestSchema,
    response: SetWorkerDeploymentManagerResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), deploymentName: z.string() }),
    json: SetWorkerDeploymentRampingVersionRequestSchema,
    response: SetWorkerDeploymentRampingVersionResponseSchema,
  })

export const getNamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    buildIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    taskQueues: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    reachability: z
      .enum([
        'TASK_REACHABILITY_UNSPECIFIED',
        'TASK_REACHABILITY_NEW_WORKFLOWS',
        'TASK_REACHABILITY_EXISTING_WORKFLOWS',
        'TASK_REACHABILITY_OPEN_WORKFLOWS',
        'TASK_REACHABILITY_CLOSED_WORKFLOWS',
      ])
      .exactOptional(),
  }),
  response: GetWorkerTaskReachabilityResponseSchema,
})

export const getNamespacesNamespaceWorkersHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
    includeSystemWorkers: z.stringbool().exactOptional(),
  }),
  response: ListWorkersResponseSchema,
})

export const getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: z.object({ namespace: z.string(), workerInstanceKey: z.string() }),
  response: DescribeWorkerResponseSchema,
})

export const postNamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: FetchWorkerConfigRequestSchema,
  response: FetchWorkerConfigResponseSchema,
})

export const postNamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: RecordWorkerHeartbeatRequestSchema,
  response: RecordWorkerHeartbeatResponseSchema,
})

export const postNamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: UpdateWorkerConfigRequestSchema,
  response: UpdateWorkerConfigResponseSchema,
})

export const getNamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ query: z.string().exactOptional() }),
  response: CountWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({ nextPageToken: z.string().exactOptional() }),
  response: ListWorkflowRulesResponseSchema,
})

export const postNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  json: CreateWorkflowRuleRequestSchema,
  response: CreateWorkflowRuleResponseSchema,
})

export const getNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), ruleId: z.string() }),
  response: DescribeWorkflowRuleResponseSchema,
})

export const deleteNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), ruleId: z.string() }),
  response: DeleteWorkflowRuleResponseSchema,
})

export const getNamespacesNamespaceWorkflowsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    query: z.string().exactOptional(),
  }),
  response: ListWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
  query: z.object({
    'execution.workflowId': z.string().exactOptional(),
    'execution.runId': z.string().exactOptional(),
  }),
  response: DescribeWorkflowExecutionResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
  query: z.object({
    'execution.workflowId': z.string().exactOptional(),
    'execution.runId': z.string().exactOptional(),
    maximumPageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    nextPageToken: z.string().exactOptional(),
    waitNewEvent: z.stringbool().exactOptional(),
    historyEventFilterType: z
      .enum([
        'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
        'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
        'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
      ])
      .exactOptional(),
    skipArchival: z.stringbool().exactOptional(),
  }),
  response: GetWorkflowExecutionHistoryResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
    query: z.object({
      'execution.workflowId': z.string().exactOptional(),
      'execution.runId': z.string().exactOptional(),
      maximumPageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      nextPageToken: z.string().exactOptional(),
    }),
    response: GetWorkflowExecutionHistoryReverseResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'execution.workflow_id': z.string(),
      'query.query_type': z.string(),
    }),
    json: QueryWorkflowRequestSchema,
    response: QueryWorkflowResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler = defineHandler({
  param: z.object({ namespace: z.string(), 'execution.workflow_id': z.string() }),
  json: TriggerWorkflowRuleRequestSchema,
  response: TriggerWorkflowRuleResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: StartWorkflowExecutionRequestSchema,
  response: StartWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskCompletedByIdRequestSchema,
    response: RespondActivityTaskCompletedByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskFailedByIdRequestSchema,
    response: RespondActivityTaskFailedByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RecordActivityTaskHeartbeatByIdRequestSchema,
    response: RecordActivityTaskHeartbeatByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: PauseActivityExecutionRequestSchema,
    response: PauseActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: ResetActivityExecutionRequestSchema,
    response: ResetActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: UnpauseActivityExecutionRequestSchema,
    response: UnpauseActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), activityId: z.string() }),
    json: UpdateActivityExecutionOptionsRequestSchema,
    response: UpdateActivityExecutionOptionsResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: PauseWorkflowExecutionRequestSchema,
  response: PauseWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), workflowId: z.string(), signalName: z.string() }),
    json: SignalWithStartWorkflowExecutionRequestSchema,
    response: SignalWithStartWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: z.object({ namespace: z.string(), workflowId: z.string() }),
  json: UnpauseWorkflowExecutionRequestSchema,
  response: UnpauseWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: RequestCancelWorkflowExecutionRequestSchema,
    response: RequestCancelWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: ResetWorkflowExecutionRequestSchema,
    response: ResetWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'workflow_execution.workflow_id': z.string(),
      signalName: z.string(),
    }),
    json: SignalWorkflowExecutionRequestSchema,
    response: SignalWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: TerminateWorkflowExecutionRequestSchema,
    response: TerminateWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: z.object({ namespace: z.string(), 'workflow_execution.workflow_id': z.string() }),
    json: UpdateWorkflowExecutionOptionsRequestSchema,
    response: UpdateWorkflowExecutionOptionsResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: z.object({
      namespace: z.string(),
      'workflow_execution.workflow_id': z.string(),
      'request.input.name': z.string(),
    }),
    json: UpdateWorkflowExecutionRequestSchema,
    response: UpdateWorkflowExecutionResponseSchema,
  })

export const getSystemInfoHandler = defineHandler({ response: GetSystemInfoResponseSchema })
