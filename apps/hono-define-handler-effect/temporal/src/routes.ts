import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActivityTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
})

export type ActivityType = Schema.Schema.Type<typeof ActivityTypeSchema>

export const RetryPolicySchema = Schema.Struct({
  initialInterval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
    }),
  ),
  backoffCoefficient: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
    }),
  ),
  maximumInterval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
    }),
  ),
  maximumAttempts: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
    }),
  ),
  nonRetryableErrorTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
    }),
  ),
}).annotate({
  description: 'How retries ought to be handled, usable by both workflows and activities',
})

export type RetryPolicy = Schema.Schema.Type<typeof RetryPolicySchema>

export const PayloadSchema = Schema.Unknown.annotate({
  description:
    'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with\n metadata which describes this binary data (format, encoding, encryption, etc). Serialization\n of the data may be user-defined.',
})

export type Payload = Schema.Schema.Type<typeof PayloadSchema>

export const PayloadsSchema = Schema.Struct({
  payloads: Schema.optionalKey(Schema.Array(PayloadSchema)),
}).annotate({ description: 'See `Payload`' })

export type Payloads = Schema.Schema.Type<typeof PayloadsSchema>

export const ApplicationFailureInfoSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  nonRetryable: Schema.optionalKey(Schema.Boolean),
  details: Schema.optionalKey(PayloadsSchema),
  nextRetryDelay: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'APPLICATION_ERROR_CATEGORY_UNSPECIFIED',
      'APPLICATION_ERROR_CATEGORY_BENIGN',
    ]),
  ),
})

export type ApplicationFailureInfo = Schema.Schema.Type<typeof ApplicationFailureInfoSchema>

export const TimeoutFailureInfoSchema = Schema.Struct({
  timeoutType: Schema.optionalKey(
    Schema.Literals([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ]),
  ),
  lastHeartbeatDetails: Schema.optionalKey(PayloadsSchema),
})

export type TimeoutFailureInfo = Schema.Schema.Type<typeof TimeoutFailureInfoSchema>

export const CanceledFailureInfoSchema = Schema.Struct({
  details: Schema.optionalKey(PayloadsSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the worker or client that requested the cancellation.',
    }),
  ),
})

export type CanceledFailureInfo = Schema.Schema.Type<typeof CanceledFailureInfoSchema>

export const TerminatedFailureInfoSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the worker or client that requested the termination.',
    }),
  ),
})

export type TerminatedFailureInfo = Schema.Schema.Type<typeof TerminatedFailureInfoSchema>

export const ServerFailureInfoSchema = Schema.Struct({
  nonRetryable: Schema.optionalKey(Schema.Boolean),
})

export type ServerFailureInfo = Schema.Schema.Type<typeof ServerFailureInfoSchema>

export const ResetWorkflowFailureInfoSchema = Schema.Struct({
  lastHeartbeatDetails: Schema.optionalKey(PayloadsSchema),
})

export type ResetWorkflowFailureInfo = Schema.Schema.Type<typeof ResetWorkflowFailureInfoSchema>

export const ActivityFailureInfoSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(Schema.String),
  startedEventId: Schema.optionalKey(Schema.String),
  identity: Schema.optionalKey(Schema.String),
  activityType: Schema.optionalKey(ActivityTypeSchema),
  activityId: Schema.optionalKey(Schema.String),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
})

export type ActivityFailureInfo = Schema.Schema.Type<typeof ActivityFailureInfoSchema>

export const WorkflowExecutionSchema = Schema.Struct({
  workflowId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
})

export type WorkflowExecution = Schema.Schema.Type<typeof WorkflowExecutionSchema>

export const WorkflowTypeSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
})

export type WorkflowType = Schema.Schema.Type<typeof WorkflowTypeSchema>

export const ChildWorkflowExecutionFailureInfoSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(Schema.String),
  startedEventId: Schema.optionalKey(Schema.String),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
})

export type ChildWorkflowExecutionFailureInfo = Schema.Schema.Type<
  typeof ChildWorkflowExecutionFailureInfoSchema
>

export const NexusOperationFailureInfoSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The NexusOperationScheduled event ID.' }),
  ),
  endpoint: Schema.optionalKey(Schema.String.annotate({ description: 'Endpoint name.' })),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
    }),
  ),
  operationToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operation token - may be empty if the operation completed synchronously.',
    }),
  ),
}).annotate({
  description:
    'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
})

export type NexusOperationFailureInfo = Schema.Schema.Type<typeof NexusOperationFailureInfoSchema>

export const NexusHandlerFailureInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
    }),
  ),
  retryBehavior: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED',
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE',
      'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE',
    ]).annotate({
      description:
        'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
    }),
  ),
})

export type NexusHandlerFailureInfo = Schema.Schema.Type<typeof NexusHandlerFailureInfoSchema>

type FailureType = {
  message?: string
  source?: string
  stackTrace?: string
  encodedAttributes?: Schema.Schema.Type<typeof PayloadSchema>
  cause?: FailureType
  applicationFailureInfo?: Schema.Schema.Type<typeof ApplicationFailureInfoSchema>
  timeoutFailureInfo?: Schema.Schema.Type<typeof TimeoutFailureInfoSchema>
  canceledFailureInfo?: Schema.Schema.Type<typeof CanceledFailureInfoSchema>
  terminatedFailureInfo?: Schema.Schema.Type<typeof TerminatedFailureInfoSchema>
  serverFailureInfo?: Schema.Schema.Type<typeof ServerFailureInfoSchema>
  resetWorkflowFailureInfo?: Schema.Schema.Type<typeof ResetWorkflowFailureInfoSchema>
  activityFailureInfo?: Schema.Schema.Type<typeof ActivityFailureInfoSchema>
  childWorkflowExecutionFailureInfo?: Schema.Schema.Type<
    typeof ChildWorkflowExecutionFailureInfoSchema
  >
  nexusOperationExecutionFailureInfo?: Schema.Schema.Type<typeof NexusOperationFailureInfoSchema>
  nexusHandlerFailureInfo?: Schema.Schema.Type<typeof NexusHandlerFailureInfoSchema>
}

export const FailureSchema: Schema.Codec<FailureType, unknown> = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
    }),
  ),
  stackTrace: Schema.optionalKey(Schema.String),
  encodedAttributes: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Alternative way to supply `message` and `stack_trace` and possibly other attributes, used for encryption of\n errors originating in user code which might contain sensitive information.\n The `encoded_attributes` Payload could represent any serializable object, e.g. JSON object or a `Failure` proto\n message.\n\n SDK authors:\n - The SDK should provide a default `encodeFailureAttributes` and `decodeFailureAttributes` implementation that:\n   - Uses a JSON object to represent `{ message, stack_trace }`.\n   - Overwrites the original message with "Encoded failure" to indicate that more information could be extracted.\n   - Overwrites the original stack_trace with an empty string.\n   - The resulting JSON object is converted to Payload using the default PayloadConverter and should be processed\n     by the user-provided PayloadCodec\n\n - If there\'s demand, we could allow overriding the default SDK implementation to encode other opaque Failure attributes.',
    }),
  ),
  cause: Schema.optionalKey(Schema.suspend(() => FailureSchema)),
  applicationFailureInfo: Schema.optionalKey(ApplicationFailureInfoSchema),
  timeoutFailureInfo: Schema.optionalKey(TimeoutFailureInfoSchema),
  canceledFailureInfo: Schema.optionalKey(CanceledFailureInfoSchema),
  terminatedFailureInfo: Schema.optionalKey(TerminatedFailureInfoSchema),
  serverFailureInfo: Schema.optionalKey(ServerFailureInfoSchema),
  resetWorkflowFailureInfo: Schema.optionalKey(ResetWorkflowFailureInfoSchema),
  activityFailureInfo: Schema.optionalKey(ActivityFailureInfoSchema),
  childWorkflowExecutionFailureInfo: Schema.optionalKey(ChildWorkflowExecutionFailureInfoSchema),
  nexusOperationExecutionFailureInfo: Schema.optionalKey(NexusOperationFailureInfoSchema),
  nexusHandlerFailureInfo: Schema.optionalKey(NexusHandlerFailureInfoSchema),
})

export type Failure = Schema.Schema.Type<typeof FailureSchema>

export const WorkerDeploymentVersionSchema = Schema.Struct({
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
    }),
  ),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the Worker Deployment this Version is part of.',
    }),
  ),
}).annotate({
  description:
    'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
})

export type WorkerDeploymentVersion = Schema.Schema.Type<typeof WorkerDeploymentVersionSchema>

export const PrioritySchema = Schema.Struct({
  priorityKey: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
    }),
  ),
  fairnessKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
    }),
  ),
  fairnessWeight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
    }),
  ),
}).annotate({
  description:
    'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
})

export type Priority = Schema.Schema.Type<typeof PrioritySchema>

export const SearchAttributesSchema = Schema.Struct({
  indexedFields: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
}).annotate({
  description:
    'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
})

export type SearchAttributes = Schema.Schema.Type<typeof SearchAttributesSchema>

export const HeaderSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
}).annotate({
  description:
    'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
})

export type Header = Schema.Schema.Type<typeof HeaderSchema>

export const UserMetadataSchema = Schema.Struct({
  summary: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Short-form text that provides a summary. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may not\n apply to this text when used in "title" situations. The payload data section is limited to 400\n bytes by default.',
    }),
  ),
  details: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Long-form text that provides details. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may apply to\n this text in common use. The payload data section is limited to 20000 bytes by default.',
    }),
  ),
}).annotate({ description: 'Information a user can set, often for use by user interfaces.' })

export type UserMetadata = Schema.Schema.Type<typeof UserMetadataSchema>

export const WorkflowEventEventReferenceSchema = Schema.Struct({
  eventId: Schema.optionalKey(Schema.String),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
}).annotate({
  description: 'EventReference is a direct reference to a history event through the event ID.',
})

export type WorkflowEventEventReference = Schema.Schema.Type<
  typeof WorkflowEventEventReferenceSchema
>

export const WorkflowEventRequestIdReferenceSchema = Schema.Struct({
  requestId: Schema.optionalKey(Schema.String),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
}).annotate({
  description:
    'RequestIdReference is a indirect reference to a history event through the request ID.',
})

export type WorkflowEventRequestIdReference = Schema.Schema.Type<
  typeof WorkflowEventRequestIdReferenceSchema
>

export const LinkWorkflowEventSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(Schema.String),
  eventRef: Schema.optionalKey(WorkflowEventEventReferenceSchema),
  requestIdRef: Schema.optionalKey(WorkflowEventRequestIdReferenceSchema),
})

export type LinkWorkflowEvent = Schema.Schema.Type<typeof LinkWorkflowEventSchema>

export const LinkBatchJobSchema = Schema.Struct({
  jobId: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
})

export type LinkBatchJob = Schema.Schema.Type<typeof LinkBatchJobSchema>

export const LinkActivitySchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  activityId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A link to an activity.' })

export type LinkActivity = Schema.Schema.Type<typeof LinkActivitySchema>

export const LinkNexusOperationSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  operationId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'A link to a standalone Nexus operation.' })

export type LinkNexusOperation = Schema.Schema.Type<typeof LinkNexusOperationSchema>

export const LinkSchema = Schema.Struct({
  workflowEvent: Schema.optionalKey(LinkWorkflowEventSchema),
  batchJob: Schema.optionalKey(LinkBatchJobSchema),
  activity: Schema.optionalKey(LinkActivitySchema),
  nexusOperation: Schema.optionalKey(LinkNexusOperationSchema),
}).annotate({
  description:
    'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
})

export type Link = Schema.Schema.Type<typeof LinkSchema>

export const ActivityExecutionInfoSchema = Schema.Struct({
  activityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this activity within its namespace along with run ID (below).',
    }),
  ),
  runId: Schema.optionalKey(Schema.String),
  activityType: Schema.optionalKey(
    ActivityTypeSchema.annotate({
      description:
        'The type of the activity, a string that maps to a registered activity on a worker.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
      'ACTIVITY_EXECUTION_STATUS_RUNNING',
      'ACTIVITY_EXECUTION_STATUS_COMPLETED',
      'ACTIVITY_EXECUTION_STATUS_FAILED',
      'ACTIVITY_EXECUTION_STATUS_CANCELED',
      'ACTIVITY_EXECUTION_STATUS_TERMINATED',
      'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
    ]).annotate({
      description:
        'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
    }),
  ),
  runState: Schema.optionalKey(
    Schema.Literals([
      'PENDING_ACTIVITY_STATE_UNSPECIFIED',
      'PENDING_ACTIVITY_STATE_SCHEDULED',
      'PENDING_ACTIVITY_STATE_STARTED',
      'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
      'PENDING_ACTIVITY_STATE_PAUSED',
      'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
    ]).annotate({ description: 'More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.' }),
  ),
  taskQueue: Schema.optionalKey(Schema.String),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
    }),
  ),
  heartbeatDetails: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Details provided in the last recorded activity heartbeat.',
    }),
  ),
  lastHeartbeatTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the last heartbeat was recorded.' }),
  ),
  lastStartedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the last attempt was started.' }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
    }),
  ),
  executionDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'How long this activity has been running for, including all attempts and backoff between attempts.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time the activity was originally scheduled via a StartActivityExecution request.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Scheduled time + schedule to close timeout.' }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the activity transitioned to a closed state.' }),
  ),
  lastFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: 'Failure details from the last failed attempt.' }),
  ),
  lastWorkerIdentity: Schema.optionalKey(Schema.String),
  currentRetryInterval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
    }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
    }),
  ),
  lastDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata.' })),
  stateTransitionCount: Schema.optionalKey(
    Schema.String.annotate({
      description: "Incremented each time the activity's state is mutated in persistence.",
    }),
  ),
  stateSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Updated once on scheduled and once on terminal status.',
    }),
  ),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  header: Schema.optionalKey(HeaderSchema),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
    }),
  ),
  canceledReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Set if activity cancelation was requested.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links to related entities, such as the entity that started this activity.',
    }),
  ),
  totalHeartbeatCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Total number of heartbeats recorded across all attempts of this activity, including retries.',
    }),
  ),
}).annotate({ description: 'Information about a standalone activity.' })

export type ActivityExecutionInfo = Schema.Schema.Type<typeof ActivityExecutionInfoSchema>

export const ActivityExecutionListInfoSchema = Schema.Struct({
  activityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier of this activity within its namespace along with run ID (below).',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The run ID of the standalone activity.' }),
  ),
  activityType: Schema.optionalKey(
    ActivityTypeSchema.annotate({
      description:
        'The type of the activity, a string that maps to a registered activity on a worker.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time the activity was originally scheduled via a StartActivityExecution request.',
    }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
      'ACTIVITY_EXECUTION_STATUS_RUNNING',
      'ACTIVITY_EXECUTION_STATUS_COMPLETED',
      'ACTIVITY_EXECUTION_STATUS_FAILED',
      'ACTIVITY_EXECUTION_STATUS_CANCELED',
      'ACTIVITY_EXECUTION_STATUS_TERMINATED',
      'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
    ]).annotate({
      description:
        'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
    }),
  ),
  searchAttributes: Schema.optionalKey(
    SearchAttributesSchema.annotate({ description: 'Search attributes from the start request.' }),
  ),
  taskQueue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
    }),
  ),
  stateTransitionCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Updated on terminal status.' }),
  ),
  stateSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Updated once on scheduled and once on terminal status.',
    }),
  ),
  executionDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
    }),
  ),
}).annotate({
  description:
    'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
})

export type ActivityExecutionListInfo = Schema.Schema.Type<typeof ActivityExecutionListInfoSchema>

export const ActivityExecutionOutcomeSchema = Schema.Struct({
  result: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'The result if the activity completed successfully.' }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description: 'The failure if the activity completed unsuccessfully.',
    }),
  ),
}).annotate({
  description:
    'The outcome of a completed activity execution: either a successful result or a failure.',
})

export type ActivityExecutionOutcome = Schema.Schema.Type<typeof ActivityExecutionOutcomeSchema>

export const TaskQueueSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(
    Schema.Literals([
      'TASK_QUEUE_KIND_UNSPECIFIED',
      'TASK_QUEUE_KIND_NORMAL',
      'TASK_QUEUE_KIND_STICKY',
      'TASK_QUEUE_KIND_WORKER_COMMANDS',
    ]).annotate({ description: 'Default: TASK_QUEUE_KIND_NORMAL.' }),
  ),
  normalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
    }),
  ),
}).annotate({ description: 'See https://docs.temporal.io/docs/concepts/task-queues/' })

export type TaskQueue = Schema.Schema.Type<typeof TaskQueueSchema>

export const ActivityOptionsSchema = Schema.Struct({
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
    }),
  ),
  priority: Schema.optionalKey(
    PrioritySchema.annotate({
      description:
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
    }),
  ),
})

export type ActivityOptions = Schema.Schema.Type<typeof ActivityOptionsSchema>

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
    }),
  ),
  newRetryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'If set, update the retry policy of the activity, replacing it with the specified one.\n The number of attempts at the activity is preserved.',
    }),
  ),
})

export type ActivityPropertiesModifiedExternallyEventAttributes = Schema.Schema.Type<
  typeof ActivityPropertiesModifiedExternallyEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export type ActivityTaskCancelRequestedEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const WorkerVersionStampSchema = Schema.Struct({
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
    }),
  ),
  useVersioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
    }),
  ),
}).annotate({
  description:
    'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
})

export type WorkerVersionStamp = Schema.Schema.Type<typeof WorkerVersionStampSchema>

export const ActivityTaskCanceledEventAttributesSchema = Schema.Struct({
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Additional information that the activity reported upon confirming cancellation',
    }),
  ),
  latestCancelRequestedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
    }),
  ),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker who canceled this activity' }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type ActivityTaskCanceledEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = Schema.Struct({
  result: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized results of the activity. IE: The return value of the activity function',
    }),
  ),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker that completed this task' }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type ActivityTaskCompletedEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = Schema.Struct({
  failure: Schema.optionalKey(FailureSchema.annotate({ description: 'Failure details' })),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker that failed this task' }),
  ),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type ActivityTaskFailedEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskScheduledEventAttributesSchema = Schema.Struct({
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The worker/user assigned identifier for the activity' }),
  ),
  activityType: Schema.optionalKey(ActivityTypeSchema),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  header: Schema.optionalKey(HeaderSchema),
  input: Schema.optionalKey(PayloadsSchema),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        "Activities are assigned a default retry policy controlled by the service's dynamic\n configuration. Retries will happen up to `schedule_to_close_timeout`. To disable retries set\n retry_policy.maximum_attempts to 1.",
    }),
  ),
  useWorkflowBuildId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
    }),
  ),
  priority: Schema.optionalKey(
    PrioritySchema.annotate({
      description:
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
    }),
  ),
})

export type ActivityTaskScheduledEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker that picked up this task' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Starting at 1, the number of times this task has been attempted',
    }),
  ),
  lastFailure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'Will be set to the most recent failure details, if this task has previously failed and then\n been retried.',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  buildIdRedirectCounter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type ActivityTaskStartedEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskTimedOutEventAttributesSchema = Schema.Struct({
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'If this activity had failed, was retried, and then timed out, that failure is stored as the\n `cause` in here.',
    }),
  ),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to',
    }),
  ),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
})

export type ActivityTaskTimedOutEventAttributes = Schema.Schema.Type<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const AlertSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'SEVERITY_HIGH', 'SEVERITY_MEDIUM', 'SEVERITY_LOW']),
  ),
}).annotate({ description: 'Alert contains notification and severity.' })

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const BackfillRequestSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  overlapPolicy: Schema.optionalKey(
    Schema.Literals([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ]).annotate({ description: 'If set, override overlap policy for this request.' }),
  ),
})

export type BackfillRequest = Schema.Schema.Type<typeof BackfillRequestSchema>

export const BadBinaryInfoSchema = Schema.Struct({
  reason: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(Schema.String),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type BadBinaryInfo = Schema.Schema.Type<typeof BadBinaryInfoSchema>

export const BadBinariesSchema = Schema.Struct({
  binaries: Schema.optionalKey(Schema.Record(Schema.String, BadBinaryInfoSchema)),
})

export type BadBinaries = Schema.Schema.Type<typeof BadBinariesSchema>

export const BatchOperationCancellationSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
}).annotate({
  description:
    'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
})

export type BatchOperationCancellation = Schema.Schema.Type<typeof BatchOperationCancellationSchema>

export const BatchOperationDeletionSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
}).annotate({
  description:
    'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
})

export type BatchOperationDeletion = Schema.Schema.Type<typeof BatchOperationDeletionSchema>

export const BatchOperationInfoSchema = Schema.Struct({
  jobId: Schema.optionalKey(Schema.String.annotate({ description: 'Batch job ID' })),
  state: Schema.optionalKey(
    Schema.Literals([
      'BATCH_OPERATION_STATE_UNSPECIFIED',
      'BATCH_OPERATION_STATE_RUNNING',
      'BATCH_OPERATION_STATE_COMPLETED',
      'BATCH_OPERATION_STATE_FAILED',
    ]).annotate({ description: 'Batch operation state' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Batch operation start time' }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Batch operation close time' }),
  ),
})

export type BatchOperationInfo = Schema.Schema.Type<typeof BatchOperationInfoSchema>

export const ResetOptionsSchema = Schema.Struct({
  workflowTaskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
    }),
  ),
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
    }),
  ),
  resetReapplyType: Schema.optionalKey(
    Schema.Literals([
      'RESET_REAPPLY_TYPE_UNSPECIFIED',
      'RESET_REAPPLY_TYPE_SIGNAL',
      'RESET_REAPPLY_TYPE_NONE',
      'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
    ]).annotate({ description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' }),
  ),
  currentRunOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
    }),
  ),
  resetReapplyExcludeTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
        'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
        'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
        'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
      ]),
    ).annotate({ description: 'Event types not to be reapplied' }),
  ),
}).annotate({
  description:
    'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
})

export type ResetOptions = Schema.Schema.Type<typeof ResetOptionsSchema>

export const PostResetOperationSignalWorkflowSchema = Schema.Struct({
  signalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workflow author-defined name of the signal to send to the workflow.',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'Serialized value(s) to provide with the signal.' }),
  ),
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description: 'Headers that are passed with the signal to the processing workflow.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links to be associated with the WorkflowExecutionSignaled event.',
    }),
  ),
}).annotate({
  description:
    'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
})

export type PostResetOperationSignalWorkflow = Schema.Schema.Type<
  typeof PostResetOperationSignalWorkflowSchema
>

export const VersioningOverridePinnedOverrideSchema = Schema.Struct({
  behavior: Schema.optionalKey(
    Schema.Literals([
      'PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED',
      'PINNED_OVERRIDE_BEHAVIOR_PINNED',
    ]).annotate({
      description:
        'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
    }),
  ),
  version: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'Specifies the Worker Deployment Version to pin this workflow to.\n Required if the target workflow is not already pinned to a version.\n\n If omitted and the target workflow is already pinned, the effective\n pinned version will be the existing pinned version.\n\n If omitted and the target workflow is not pinned, the override request\n will be rejected with a PreconditionFailed error.',
    }),
  ),
})

export type VersioningOverridePinnedOverride = Schema.Schema.Type<
  typeof VersioningOverridePinnedOverrideSchema
>

export const DeploymentSchema = Schema.Struct({
  seriesName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
    }),
  ),
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
    }),
  ),
}).annotate({
  description:
    '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const VersioningOverrideSchema = Schema.Struct({
  pinned: Schema.optionalKey(
    VersioningOverridePinnedOverrideSchema.annotate({
      description: 'Override the workflow to have Pinned behavior.',
    }),
  ),
  autoUpgrade: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Override the workflow to have AutoUpgrade behavior.' }),
  ),
  behavior: Schema.optionalKey(
    Schema.Literals([
      'VERSIONING_BEHAVIOR_UNSPECIFIED',
      'VERSIONING_BEHAVIOR_PINNED',
      'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
    ]).annotate({ description: 'Required.\n Deprecated. Use `override`.' }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'Required if behavior is `PINNED`. Must be null if behavior is `AUTO_UPGRADE`.\n Identifies the worker deployment to pin the workflow to.\n Deprecated. Use `override.pinned.version`.',
    }),
  ),
  pinnedVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
    }),
  ),
}).annotate({
  description:
    'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
})

export type VersioningOverride = Schema.Schema.Type<typeof VersioningOverrideSchema>

export const TimeSkippingConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enables or disables time skipping for this workflow execution.',
    }),
  ),
  maxSkippedDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Maximum total virtual time that can be skipped.',
    }),
  ),
  maxElapsedDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
    }),
  ),
}).annotate({
  description:
    'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
})

export type TimeSkippingConfig = Schema.Schema.Type<typeof TimeSkippingConfigSchema>

export const WorkflowExecutionOptionsSchema = Schema.Struct({
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.',
    }),
  ),
  priority: Schema.optionalKey(
    PrioritySchema.annotate({
      description: "If set, overrides the workflow's priority sent by the SDK.",
    }),
  ),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description:
        'Time-skipping configuration for this workflow execution.\n If not set, the time-skipping configuration is not updated by this request;\n the existing configuration is preserved.',
    }),
  ),
})

export type WorkflowExecutionOptions = Schema.Schema.Type<typeof WorkflowExecutionOptionsSchema>

export const PostResetOperationUpdateWorkflowOptionsSchema = Schema.Struct({
  workflowExecutionOptions: Schema.optionalKey(
    WorkflowExecutionOptionsSchema.annotate({
      description:
        'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
    }),
  ),
}).annotate({
  description:
    'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
})

export type PostResetOperationUpdateWorkflowOptions = Schema.Schema.Type<
  typeof PostResetOperationUpdateWorkflowOptionsSchema
>

export const PostResetOperationSchema = Schema.Struct({
  signalWorkflow: Schema.optionalKey(PostResetOperationSignalWorkflowSchema),
  updateWorkflowOptions: Schema.optionalKey(PostResetOperationUpdateWorkflowOptionsSchema),
}).annotate({
  description:
    'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
})

export type PostResetOperation = Schema.Schema.Type<typeof PostResetOperationSchema>

export const BatchOperationResetSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  options: Schema.optionalKey(
    ResetOptionsSchema.annotate({
      description:
        'Describes what to reset to and how. If set, `reset_type` and `reset_reapply_type` are ignored.',
    }),
  ),
  resetType: Schema.optionalKey(
    Schema.Literals([
      'RESET_TYPE_UNSPECIFIED',
      'RESET_TYPE_FIRST_WORKFLOW_TASK',
      'RESET_TYPE_LAST_WORKFLOW_TASK',
    ]).annotate({ description: 'Deprecated. Use `options`.' }),
  ),
  resetReapplyType: Schema.optionalKey(
    Schema.Literals([
      'RESET_REAPPLY_TYPE_UNSPECIFIED',
      'RESET_REAPPLY_TYPE_SIGNAL',
      'RESET_REAPPLY_TYPE_NONE',
      'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
    ]).annotate({ description: 'Deprecated. Use `options`.' }),
  ),
  postResetOperations: Schema.optionalKey(
    Schema.Array(PostResetOperationSchema).annotate({
      description:
        'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    }),
  ),
}).annotate({
  description:
    'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
})

export type BatchOperationReset = Schema.Schema.Type<typeof BatchOperationResetSchema>

export const BatchOperationResetActivitiesSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  type: Schema.optionalKey(Schema.String),
  matchAll: Schema.optionalKey(Schema.Boolean),
  resetAttempts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Setting this flag will also reset the number of attempts.',
    }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Setting this flag will also reset the heartbeat details.',
    }),
  ),
  keepPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If activity is paused, it will remain paused after reset',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
    }),
  ),
  restoreOriginalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
    }),
  ),
}).annotate({
  description:
    'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
})

export type BatchOperationResetActivities = Schema.Schema.Type<
  typeof BatchOperationResetActivitiesSchema
>

export const BatchOperationSignalSchema = Schema.Struct({
  signal: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workflow author-defined name of the signal to send to the workflow',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'Serialized value(s) to provide with the signal' }),
  ),
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description:
        'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
}).annotate({
  description:
    'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
})

export type BatchOperationSignal = Schema.Schema.Type<typeof BatchOperationSignalSchema>

export const BatchOperationTerminationSchema = Schema.Struct({
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized value(s) to provide to the termination event',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
}).annotate({
  description:
    'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
})

export type BatchOperationTermination = Schema.Schema.Type<typeof BatchOperationTerminationSchema>

export const BatchOperationUnpauseActivitiesSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  type: Schema.optionalKey(Schema.String),
  matchAll: Schema.optionalKey(Schema.Boolean),
  resetAttempts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Setting this flag will also reset the number of attempts.',
    }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Setting this flag will also reset the heartbeat details.',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
    }),
  ),
}).annotate({
  description: 'BatchOperationUnpauseActivities sends unpause requests to batch workflows.',
})

export type BatchOperationUnpauseActivities = Schema.Schema.Type<
  typeof BatchOperationUnpauseActivitiesSchema
>

export const BatchOperationUpdateActivityOptionsSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  type: Schema.optionalKey(Schema.String),
  matchAll: Schema.optionalKey(Schema.Boolean),
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({
      description:
        'Update Activity options. Partial updates are accepted and controlled by update_mask.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Controls which fields from `activity_options` will be applied',
    }),
  ),
  restoreOriginal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
    }),
  ),
}).annotate({
  description:
    'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
})

export type BatchOperationUpdateActivityOptions = Schema.Schema.Type<
  typeof BatchOperationUpdateActivityOptionsSchema
>

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  workflowExecutionOptions: Schema.optionalKey(
    WorkflowExecutionOptionsSchema.annotate({
      description:
        'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
    }),
  ),
}).annotate({
  description:
    'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
})

export type BatchOperationUpdateWorkflowExecutionOptions = Schema.Schema.Type<
  typeof BatchOperationUpdateWorkflowExecutionOptionsSchema
>

export const RampByPercentageSchema = Schema.Struct({
  rampPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Acceptable range is [0,100).' }),
  ),
})

export type RampByPercentage = Schema.Schema.Type<typeof RampByPercentageSchema>

export const BuildIdAssignmentRuleSchema = Schema.Struct({
  targetBuildId: Schema.optionalKey(Schema.String),
  percentageRamp: Schema.optionalKey(
    RampByPercentageSchema.annotate({
      description:
        'This ramp is useful for gradual Blue/Green deployments (and similar)\n where you want to send a certain portion of the traffic to the target\n Build ID.',
    }),
  ),
}).annotate({
  description:
    'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
})

export type BuildIdAssignmentRule = Schema.Schema.Type<typeof BuildIdAssignmentRuleSchema>

export const TaskQueueReachabilitySchema = Schema.Struct({
  taskQueue: Schema.optionalKey(Schema.String),
  reachability: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'TASK_REACHABILITY_UNSPECIFIED',
        'TASK_REACHABILITY_NEW_WORKFLOWS',
        'TASK_REACHABILITY_EXISTING_WORKFLOWS',
        'TASK_REACHABILITY_OPEN_WORKFLOWS',
        'TASK_REACHABILITY_CLOSED_WORKFLOWS',
      ]),
    ).annotate({
      description:
        'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
    }),
  ),
}).annotate({ description: 'Reachability of tasks for a worker on a single task queue.' })

export type TaskQueueReachability = Schema.Schema.Type<typeof TaskQueueReachabilitySchema>

export const BuildIdReachabilitySchema = Schema.Struct({
  buildId: Schema.optionalKey(
    Schema.String.annotate({ description: 'A build id or empty if unversioned.' }),
  ),
  taskQueueReachability: Schema.optionalKey(
    Schema.Array(TaskQueueReachabilitySchema).annotate({
      description: 'Reachability per task queue.',
    }),
  ),
}).annotate({
  description: 'Reachability of tasks for a worker by build id, in one or more task queues.',
})

export type BuildIdReachability = Schema.Schema.Type<typeof BuildIdReachabilitySchema>

export const CalendarSpecSchema = Schema.Struct({
  second: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match seconds. Default: 0' }),
  ),
  minute: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match minutes. Default: 0' }),
  ),
  hour: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match hours. Default: 0' }),
  ),
  dayOfMonth: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
    }),
  ),
  month: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match months. Default: *' }),
  ),
  year: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match years. Default: *' }),
  ),
  dayOfWeek: Schema.optionalKey(
    Schema.String.annotate({ description: 'Expression to match days of the week. Default: *' }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free-form comment describing the intention of this spec.',
    }),
  ),
}).annotate({
  description:
    'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
})

export type CalendarSpec = Schema.Schema.Type<typeof CalendarSpecSchema>

export const CallbackNexusSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Callback URL.' })),
  header: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Header to attach to callback request.',
    }),
  ),
})

export type CallbackNexus = Schema.Schema.Type<typeof CallbackNexusSchema>

export const CallbackInternalSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String.annotate({ description: 'Opaque internal data.' })),
}).annotate({
  description:
    'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
})

export type CallbackInternal = Schema.Schema.Type<typeof CallbackInternalSchema>

export const CallbackSchema = Schema.Struct({
  nexus: Schema.optionalKey(CallbackNexusSchema),
  internal: Schema.optionalKey(CallbackInternalSchema),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description:
        'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
    }),
  ),
}).annotate({
  description: 'Callback to attach to various events in the system, e.g. workflow run completion.',
})

export type Callback = Schema.Schema.Type<typeof CallbackSchema>

export const CallbackInfoSchema = Schema.Struct({
  callback: Schema.optionalKey(
    CallbackSchema.annotate({
      description: 'Information on how this callback should be invoked (e.g. its URL and type).',
    }),
  ),
  registrationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the callback was registered.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'CALLBACK_STATE_UNSPECIFIED',
      'CALLBACK_STATE_STANDBY',
      'CALLBACK_STATE_SCHEDULED',
      'CALLBACK_STATE_BACKING_OFF',
      'CALLBACK_STATE_FAILED',
      'CALLBACK_STATE_SUCCEEDED',
      'CALLBACK_STATE_BLOCKED',
    ]).annotate({ description: 'The current state of the callback.' }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the last attempt completed.' }),
  ),
  lastAttemptFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: "The last attempt's failure, if any." }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the next attempt is scheduled.' }),
  ),
  blockedReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the state is BLOCKED, blocked reason provides additional information.',
    }),
  ),
}).annotate({
  description:
    'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
})

export type CallbackInfo = Schema.Schema.Type<typeof CallbackInfoSchema>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = Schema.Struct({
  details: Schema.optionalKey(PayloadsSchema),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export type ChildWorkflowExecutionCanceledEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = Schema.Struct({
  result: Schema.optionalKey(PayloadsSchema),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export type ChildWorkflowExecutionCompletedEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = Schema.Struct({
  failure: Schema.optionalKey(FailureSchema),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
})

export type ChildWorkflowExecutionFailedEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  header: Schema.optionalKey(HeaderSchema),
})

export type ChildWorkflowExecutionStartedEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
})

export type ChildWorkflowExecutionTerminatedEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
    }),
  ),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
})

export type ChildWorkflowExecutionTimedOutEventAttributes = Schema.Schema.Type<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ClusterReplicationConfigSchema = Schema.Struct({
  clusterName: Schema.optionalKey(Schema.String),
})

export type ClusterReplicationConfig = Schema.Schema.Type<typeof ClusterReplicationConfigSchema>

export const CompatibleBuildIdRedirectRuleSchema = Schema.Struct({
  sourceBuildId: Schema.optionalKey(Schema.String),
  targetBuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
    }),
  ),
}).annotate({
  description:
    "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
})

export type CompatibleBuildIdRedirectRule = Schema.Schema.Type<
  typeof CompatibleBuildIdRedirectRuleSchema
>

export const CompatibleVersionSetSchema = Schema.Struct({
  buildIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
    }),
  ),
}).annotate({
  description:
    'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
})

export type CompatibleVersionSet = Schema.Schema.Type<typeof CompatibleVersionSetSchema>

export const ComputeProviderSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
    }),
  ),
  details: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        "Contains provider-specific instructions and configuration.\n For server-implemented providers, use the SDK's default content\n converter to ensure the server can understand it.\n For remote-implemented providers, you might use your own content\n converters according to what the remote endpoints understand.",
    }),
  ),
  nexusEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If the compute provider is a Nexus service, this should point\n there.',
    }),
  ),
}).annotate({
  description:
    "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
})

export type ComputeProvider = Schema.Schema.Type<typeof ComputeProviderSchema>

export const ComputeScalerSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
    }),
  ),
  details: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        "Contains scaler-specific instructions and configuration.\n For server-implemented scalers, use the SDK's default data\n converter to ensure the server can understand it.\n For remote-implemented scalers, you might use your own data\n converters according to what the remote endpoints understand.",
    }),
  ),
}).annotate({
  description:
    'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
})

export type ComputeScaler = Schema.Schema.Type<typeof ComputeScalerSchema>

export const ComputeConfigScalingGroupSchema = Schema.Struct({
  taskQueueTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
    ).annotate({
      description:
        'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
    }),
  ),
  provider: Schema.optionalKey(
    ComputeProviderSchema.annotate({
      description:
        'Stores instructions for a worker control plane controller how to respond\n to worker lifeycle events.',
    }),
  ),
  scaler: Schema.optionalKey(
    ComputeScalerSchema.annotate({
      description:
        'Informs a worker lifecycle controller *when* and *how often* to perform\n certain worker lifecycle actions like starting a serverless worker.',
    }),
  ),
})

export type ComputeConfigScalingGroup = Schema.Schema.Type<typeof ComputeConfigScalingGroupSchema>

export const ComputeConfigSchema = Schema.Struct({
  scalingGroups: Schema.optionalKey(
    Schema.Record(Schema.String, ComputeConfigScalingGroupSchema).annotate({
      description:
        'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
    }),
  ),
}).annotate({
  description:
    'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
})

export type ComputeConfig = Schema.Schema.Type<typeof ComputeConfigSchema>

export const ComputeConfigScalingGroupSummarySchema = Schema.Struct({
  taskQueueTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
    ),
  ),
  providerType: Schema.optionalKey(Schema.String),
})

export type ComputeConfigScalingGroupSummary = Schema.Schema.Type<
  typeof ComputeConfigScalingGroupSummarySchema
>

export const ComputeConfigScalingGroupUpdateSchema = Schema.Struct({
  scalingGroup: Schema.optionalKey(ComputeConfigScalingGroupSchema),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
    }),
  ),
})

export type ComputeConfigScalingGroupUpdate = Schema.Schema.Type<
  typeof ComputeConfigScalingGroupUpdateSchema
>

export const ComputeConfigSummarySchema = Schema.Struct({
  scalingGroups: Schema.optionalKey(
    Schema.Record(Schema.String, ComputeConfigScalingGroupSummarySchema),
  ),
}).annotate({ description: 'A subset of information in ComputeConfig optimized for list views.' })

export type ComputeConfigSummary = Schema.Schema.Type<typeof ComputeConfigSummarySchema>

export const ConfigMetadataSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for why the config was set.' }),
  ),
  updateIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identity of the last updater.\n Set by the request's identity field.",
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time of the last update.' }),
  ),
})

export type ConfigMetadata = Schema.Schema.Type<typeof ConfigMetadataSchema>

export const CountActivityExecutionsResponseAggregationGroupSchema = Schema.Struct({
  groupValues: Schema.optionalKey(Schema.Array(PayloadSchema)),
  count: Schema.optionalKey(Schema.String),
})

export type CountActivityExecutionsResponseAggregationGroup = Schema.Schema.Type<
  typeof CountActivityExecutionsResponseAggregationGroupSchema
>

export const CountActivityExecutionsResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(CountActivityExecutionsResponseAggregationGroupSchema).annotate({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export type CountActivityExecutionsResponse = Schema.Schema.Type<
  typeof CountActivityExecutionsResponseSchema
>

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = Schema.Struct({
  groupValues: Schema.optionalKey(Schema.Array(PayloadSchema)),
  count: Schema.optionalKey(Schema.String),
})

export type CountNexusOperationExecutionsResponseAggregationGroup = Schema.Schema.Type<
  typeof CountNexusOperationExecutionsResponseAggregationGroupSchema
>

export const CountNexusOperationExecutionsResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(CountNexusOperationExecutionsResponseAggregationGroupSchema).annotate({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export type CountNexusOperationExecutionsResponse = Schema.Schema.Type<
  typeof CountNexusOperationExecutionsResponseSchema
>

export const CountSchedulesResponseAggregationGroupSchema = Schema.Struct({
  groupValues: Schema.optionalKey(Schema.Array(PayloadSchema)),
  count: Schema.optionalKey(Schema.String),
})

export type CountSchedulesResponseAggregationGroup = Schema.Schema.Type<
  typeof CountSchedulesResponseAggregationGroupSchema
>

export const CountSchedulesResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(CountSchedulesResponseAggregationGroupSchema).annotate({
      description:
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export type CountSchedulesResponse = Schema.Schema.Type<typeof CountSchedulesResponseSchema>

export const CountWorkflowExecutionsResponseAggregationGroupSchema = Schema.Struct({
  groupValues: Schema.optionalKey(Schema.Array(PayloadSchema)),
  count: Schema.optionalKey(Schema.String),
})

export type CountWorkflowExecutionsResponseAggregationGroup = Schema.Schema.Type<
  typeof CountWorkflowExecutionsResponseAggregationGroupSchema
>

export const CountWorkflowExecutionsResponseSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
    }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(CountWorkflowExecutionsResponseAggregationGroupSchema).annotate({
      description:
        '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
    }),
  ),
})

export type CountWorkflowExecutionsResponse = Schema.Schema.Type<
  typeof CountWorkflowExecutionsResponseSchema
>

export const EndpointTargetWorkerSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace to route requests to.' }),
  ),
  taskQueue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nexus task queue to route requests to.' }),
  ),
}).annotate({
  description: 'Target a worker polling on a Nexus task queue in a specific namespace.',
})

export type EndpointTargetWorker = Schema.Schema.Type<typeof EndpointTargetWorkerSchema>

export const EndpointTargetExternalSchema = Schema.Struct({
  url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to call.' })),
}).annotate({
  description:
    'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
})

export type EndpointTargetExternal = Schema.Schema.Type<typeof EndpointTargetExternalSchema>

export const EndpointTargetSchema = Schema.Struct({
  worker: Schema.optionalKey(EndpointTargetWorkerSchema),
  external: Schema.optionalKey(EndpointTargetExternalSchema),
}).annotate({ description: 'Target to route requests to.' })

export type EndpointTarget = Schema.Schema.Type<typeof EndpointTargetSchema>

export const EndpointSpecSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
    }),
  ),
  description: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Markdown description serialized as a single JSON string.\n If the Payload is encrypted, the UI and CLI may decrypt with the configured codec server endpoint.\n By default, the server enforces a limit of 20,000 bytes for this entire payload.',
    }),
  ),
  target: Schema.optionalKey(
    EndpointTargetSchema.annotate({ description: 'Target to route requests to.' }),
  ),
}).annotate({ description: 'Contains mutable fields for an Endpoint.' })

export type EndpointSpec = Schema.Schema.Type<typeof EndpointSpecSchema>

export const CreateNexusEndpointRequestSchema = Schema.Struct({
  spec: Schema.optionalKey(
    EndpointSpecSchema.annotate({ description: 'Endpoint definition to create.' }),
  ),
})

export type CreateNexusEndpointRequest = Schema.Schema.Type<typeof CreateNexusEndpointRequestSchema>

export const EndpointSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique server-generated endpoint ID.' }),
  ),
  spec: Schema.optionalKey(EndpointSpecSchema.annotate({ description: 'Spec for the endpoint.' })),
  createdTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
    }),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
    }),
  ),
  urlPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
    }),
  ),
}).annotate({
  description:
    'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
})

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const CreateNexusEndpointResponseSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    EndpointSchema.annotate({
      description: 'Data post acceptance. Can be used to issue additional updates to this record.',
    }),
  ),
})

export type CreateNexusEndpointResponse = Schema.Schema.Type<
  typeof CreateNexusEndpointResponseSchema
>

export const RangeSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Start of range (inclusive).' }),
  ),
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'End of range (inclusive).' }),
  ),
  step: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Step (optional, default 1).' }),
  ),
}).annotate({
  description:
    'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
})

export type Range = Schema.Schema.Type<typeof RangeSchema>

export const StructuredCalendarSpecSchema = Schema.Struct({
  second: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({ description: 'Match seconds (0-59)' }),
  ),
  minute: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({ description: 'Match minutes (0-59)' }),
  ),
  hour: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({ description: 'Match hours (0-23)' }),
  ),
  dayOfMonth: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({
      description:
        'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
    }),
  ),
  month: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({ description: 'Match months (1-12)' }),
  ),
  year: Schema.optionalKey(Schema.Array(RangeSchema).annotate({ description: 'Match years.' })),
  dayOfWeek: Schema.optionalKey(
    Schema.Array(RangeSchema).annotate({
      description: 'Match days of the week (0-6; 0 is Sunday).',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Free-form comment describing the intention of this spec.',
    }),
  ),
}).annotate({
  description:
    'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
})

export type StructuredCalendarSpec = Schema.Schema.Type<typeof StructuredCalendarSpecSchema>

export const IntervalSpecSchema = Schema.Struct({
  interval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  phase: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
}).annotate({
  description:
    'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
})

export type IntervalSpec = Schema.Schema.Type<typeof IntervalSpecSchema>

export const ScheduleSpecSchema = Schema.Struct({
  structuredCalendar: Schema.optionalKey(
    Schema.Array(StructuredCalendarSpecSchema).annotate({
      description: 'Calendar-based specifications of times.',
    }),
  ),
  cronString: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
    }),
  ),
  calendar: Schema.optionalKey(
    Schema.Array(CalendarSpecSchema).annotate({
      description: 'Calendar-based specifications of times.',
    }),
  ),
  interval: Schema.optionalKey(
    Schema.Array(IntervalSpecSchema).annotate({
      description: 'Interval-based specifications of times.',
    }),
  ),
  excludeCalendar: Schema.optionalKey(
    Schema.Array(CalendarSpecSchema).annotate({
      description:
        'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
    }),
  ),
  excludeStructuredCalendar: Schema.optionalKey(Schema.Array(StructuredCalendarSpecSchema)),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'If end_time is set, any timestamps after end_time will be skipped.',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
    }),
  ),
  timezoneName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
    }),
  ),
  timezoneData: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
})

export type ScheduleSpec = Schema.Schema.Type<typeof ScheduleSpecSchema>

export const MemoSchema = Schema.Struct({
  fields: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
}).annotate({
  description:
    'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
})

export type Memo = Schema.Schema.Type<typeof MemoSchema>

export const NewWorkflowExecutionInfoSchema = Schema.Struct({
  workflowId: Schema.optionalKey(Schema.String),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'Serialized arguments to the workflow.' }),
  ),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task.',
    }),
  ),
  workflowIdReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ]).annotate({ description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
    }),
  ),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
    }),
  ),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  header: Schema.optionalKey(HeaderSchema),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionConfig\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
    }),
  ),
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
}).annotate({
  description:
    'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
})

export type NewWorkflowExecutionInfo = Schema.Schema.Type<typeof NewWorkflowExecutionInfoSchema>

export const ScheduleActionSchema = Schema.Struct({
  startWorkflow: Schema.optionalKey(
    NewWorkflowExecutionInfoSchema.annotate({
      description:
        'All fields of NewWorkflowExecutionInfo are valid except for:\n - workflow_id_reuse_policy\n - cron_schedule\n The workflow id of the started workflow may not match this exactly,\n it may have a timestamp appended for uniqueness.',
    }),
  ),
})

export type ScheduleAction = Schema.Schema.Type<typeof ScheduleActionSchema>

export const SchedulePoliciesSchema = Schema.Struct({
  overlapPolicy: Schema.optionalKey(
    Schema.Literals([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ]).annotate({
      description:
        'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
    }),
  ),
  catchupWindow: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
    }),
  ),
  pauseOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
    }),
  ),
  keepOriginalWorkflowId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
    }),
  ),
})

export type SchedulePolicies = Schema.Schema.Type<typeof SchedulePoliciesSchema>

export const ScheduleStateSchema = Schema.Struct({
  notes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
    }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, do not take any actions based on the schedule spec.',
    }),
  ),
  limitedActions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
    }),
  ),
  remainingActions: Schema.optionalKey(Schema.String),
})

export type ScheduleState = Schema.Schema.Type<typeof ScheduleStateSchema>

export const ScheduleSchema = Schema.Struct({
  spec: Schema.optionalKey(ScheduleSpecSchema),
  action: Schema.optionalKey(ScheduleActionSchema),
  policies: Schema.optionalKey(SchedulePoliciesSchema),
  state: Schema.optionalKey(ScheduleStateSchema),
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const TriggerImmediatelyRequestSchema = Schema.Struct({
  overlapPolicy: Schema.optionalKey(
    Schema.Literals([
      'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
      'SCHEDULE_OVERLAP_POLICY_SKIP',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
      'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
      'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
      'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
      'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
    ]).annotate({ description: 'If set, override overlap policy for this one request.' }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
    }),
  ),
})

export type TriggerImmediatelyRequest = Schema.Schema.Type<typeof TriggerImmediatelyRequestSchema>

export const SchedulePatchSchema = Schema.Struct({
  triggerImmediately: Schema.optionalKey(
    TriggerImmediatelyRequestSchema.annotate({
      description: 'If set, trigger one action immediately.',
    }),
  ),
  backfillRequest: Schema.optionalKey(
    Schema.Array(BackfillRequestSchema).annotate({
      description:
        'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
    }),
  ),
  pause: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
    }),
  ),
  unpause: Schema.optionalKey(Schema.String),
})

export type SchedulePatch = Schema.Schema.Type<typeof SchedulePatchSchema>

export const CreateScheduleRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace the schedule should be created in.' }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the new schedule.' }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description: 'The schedule spec, policies, action, and initial state.',
    }),
  ),
  initialPatch: Schema.optionalKey(
    SchedulePatchSchema.annotate({
      description: 'Optional initial patch (e.g. to run the action once immediately).',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this create request for idempotence. Typically UUIDv4.',
    }),
  ),
  memo: Schema.optionalKey(
    MemoSchema.annotate({
      description: 'Memo and search attributes to attach to the schedule itself.',
    }),
  ),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
}).annotate({
  description:
    '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
})

export type CreateScheduleRequest = Schema.Schema.Type<typeof CreateScheduleRequestSchema>

export const CreateScheduleResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(Schema.String),
})

export type CreateScheduleResponse = Schema.Schema.Type<typeof CreateScheduleResponseSchema>

export const CreateWorkerDeploymentRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this create request for idempotence. Typically UUIDv4.',
    }),
  ),
}).annotate({ description: 'Creates a new WorkerDeployment.' })

export type CreateWorkerDeploymentRequest = Schema.Schema.Type<
  typeof CreateWorkerDeploymentRequestSchema
>

export const CreateWorkerDeploymentResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
    }),
  ),
})

export type CreateWorkerDeploymentResponse = Schema.Schema.Type<
  typeof CreateWorkerDeploymentResponseSchema
>

export const CreateWorkerDeploymentVersionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  computeConfig: Schema.optionalKey(
    ComputeConfigSchema.annotate({
      description:
        'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
    }),
  ),
}).annotate({ description: 'Creates a new WorkerDeploymentVersion.' })

export type CreateWorkerDeploymentVersionRequest = Schema.Schema.Type<
  typeof CreateWorkerDeploymentVersionRequestSchema
>

export const CreateWorkerDeploymentVersionResponseSchema = Schema.Struct({})

export type CreateWorkerDeploymentVersionResponse = Schema.Schema.Type<
  typeof CreateWorkerDeploymentVersionResponseSchema
>

export const WorkflowRuleSpecActivityStartingTriggerSchema = Schema.Struct({
  predicate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
    }),
  ),
}).annotate({
  description: 'Activity trigger will be triggered when an activity is about to start.',
})

export type WorkflowRuleSpecActivityStartingTrigger = Schema.Schema.Type<
  typeof WorkflowRuleSpecActivityStartingTriggerSchema
>

export const WorkflowRuleActionActionActivityPauseSchema = Schema.Struct({})

export type WorkflowRuleActionActionActivityPause = Schema.Schema.Type<
  typeof WorkflowRuleActionActionActivityPauseSchema
>

export const WorkflowRuleActionSchema = Schema.Struct({
  activityPause: Schema.optionalKey(WorkflowRuleActionActionActivityPauseSchema),
})

export type WorkflowRuleAction = Schema.Schema.Type<typeof WorkflowRuleActionSchema>

export const WorkflowRuleSpecSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
    }),
  ),
  activityStart: Schema.optionalKey(WorkflowRuleSpecActivityStartingTriggerSchema),
  visibilityQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
    }),
  ),
  actions: Schema.optionalKey(
    Schema.Array(WorkflowRuleActionSchema).annotate({
      description:
        'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
    }),
  ),
})

export type WorkflowRuleSpec = Schema.Schema.Type<typeof WorkflowRuleSpecSchema>

export const CreateWorkflowRuleRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  spec: Schema.optionalKey(
    WorkflowRuleSpecSchema.annotate({ description: 'The rule specification .' }),
  ),
  forceScan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe requests. Typically should be UUID.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity of the actor who created the rule. Will be stored with the rule.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rule description.Will be stored with the rule.' }),
  ),
})

export type CreateWorkflowRuleRequest = Schema.Schema.Type<typeof CreateWorkflowRuleRequestSchema>

export const WorkflowRuleSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Rule creation time.' }),
  ),
  spec: Schema.optionalKey(WorkflowRuleSpecSchema.annotate({ description: 'Rule specification' })),
  createdByIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Rule description.' })),
}).annotate({
  description:
    'WorkflowRule describes a rule that can be applied to any workflow in this namespace.',
})

export type WorkflowRule = Schema.Schema.Type<typeof WorkflowRuleSchema>

export const CreateWorkflowRuleResponseSchema = Schema.Struct({
  rule: Schema.optionalKey(WorkflowRuleSchema.annotate({ description: 'Created rule.' })),
  jobId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Batch Job ID if force-scan flag was provided. Otherwise empty.',
    }),
  ),
})

export type CreateWorkflowRuleResponse = Schema.Schema.Type<typeof CreateWorkflowRuleResponseSchema>

export const DataBlobSchema = Schema.Struct({
  encodingType: Schema.optionalKey(
    Schema.Literals(['ENCODING_TYPE_UNSPECIFIED', 'ENCODING_TYPE_PROTO3', 'ENCODING_TYPE_JSON']),
  ),
  data: Schema.optionalKey(Schema.String),
})

export type DataBlob = Schema.Schema.Type<typeof DataBlobSchema>

export const DeclinedTargetVersionUpgradeSchema = Schema.Struct({
  deploymentVersion: Schema.optionalKey(WorkerDeploymentVersionSchema),
  revisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
    }),
  ),
}).annotate({
  description:
    'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
})

export type DeclinedTargetVersionUpgrade = Schema.Schema.Type<
  typeof DeclinedTargetVersionUpgradeSchema
>

export const DeleteNexusEndpointResponseSchema = Schema.Struct({})

export type DeleteNexusEndpointResponse = Schema.Schema.Type<
  typeof DeleteNexusEndpointResponseSchema
>

export const DeleteScheduleResponseSchema = Schema.Struct({})

export type DeleteScheduleResponse = Schema.Schema.Type<typeof DeleteScheduleResponseSchema>

export const DeleteWorkerDeploymentResponseSchema = Schema.Struct({})

export type DeleteWorkerDeploymentResponse = Schema.Schema.Type<
  typeof DeleteWorkerDeploymentResponseSchema
>

export const DeleteWorkerDeploymentVersionResponseSchema = Schema.Struct({})

export type DeleteWorkerDeploymentVersionResponse = Schema.Schema.Type<
  typeof DeleteWorkerDeploymentVersionResponseSchema
>

export const DeleteWorkflowRuleResponseSchema = Schema.Struct({})

export type DeleteWorkflowRuleResponse = Schema.Schema.Type<typeof DeleteWorkflowRuleResponseSchema>

export const DeploymentInfoTaskQueueInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
  ),
  firstPollerTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When server saw the first poller for this task queue in this deployment.',
    }),
  ),
})

export type DeploymentInfoTaskQueueInfo = Schema.Schema.Type<
  typeof DeploymentInfoTaskQueueInfoSchema
>

export const DeploymentInfoSchema = Schema.Struct({
  deployment: Schema.optionalKey(DeploymentSchema),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  taskQueueInfos: Schema.optionalKey(Schema.Array(DeploymentInfoTaskQueueInfoSchema)),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, PayloadSchema).annotate({
      description:
        'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
    }),
  ),
  isCurrent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this deployment is the current deployment of its deployment series.',
    }),
  ),
}).annotate({
  description:
    '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
})

export type DeploymentInfo = Schema.Schema.Type<typeof DeploymentInfoSchema>

export const DeploymentListInfoSchema = Schema.Struct({
  deployment: Schema.optionalKey(DeploymentSchema),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  isCurrent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If this deployment is the current deployment of its deployment series.',
    }),
  ),
}).annotate({
  description:
    "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
})

export type DeploymentListInfo = Schema.Schema.Type<typeof DeploymentListInfoSchema>

export const DeploymentTransitionSchema = Schema.Struct({
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'The target deployment of the transition. Null means a so-far-versioned workflow is\n transitioning to unversioned workers.',
    }),
  ),
}).annotate({
  description:
    'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
})

export type DeploymentTransition = Schema.Schema.Type<typeof DeploymentTransitionSchema>

export const DeploymentVersionTransitionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'The target Version of the transition.\n If nil, a so-far-versioned workflow is transitioning to unversioned workers.',
    }),
  ),
}).annotate({
  description:
    'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
})

export type DeploymentVersionTransition = Schema.Schema.Type<
  typeof DeploymentVersionTransitionSchema
>

export const DescribeActivityExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    }),
  ),
  info: Schema.optionalKey(
    ActivityExecutionInfoSchema.annotate({
      description: 'Information about the activity execution.',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized activity input, passed as arguments to the activity function.\n Only set if include_input was true in the request.',
    }),
  ),
  outcome: Schema.optionalKey(
    ActivityExecutionOutcomeSchema.annotate({
      description:
        'Only set if the activity is completed and include_outcome was true in the request.',
    }),
  ),
  longPollToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token for follow-on long-poll requests. Absent only if the activity is complete.',
    }),
  ),
  callbacks: Schema.optionalKey(
    Schema.Array(CallbackInfoSchema).annotate({
      description: 'Callbacks attached to this activity execution and their current state.',
    }),
  ),
})

export type DescribeActivityExecutionResponse = Schema.Schema.Type<
  typeof DescribeActivityExecutionResponseSchema
>

export const DescribeBatchOperationResponseSchema = Schema.Struct({
  operationType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Batch operation type' }),
  ),
  jobId: Schema.optionalKey(Schema.String.annotate({ description: 'Batch job ID' })),
  state: Schema.optionalKey(
    Schema.Literals([
      'BATCH_OPERATION_STATE_UNSPECIFIED',
      'BATCH_OPERATION_STATE_RUNNING',
      'BATCH_OPERATION_STATE_COMPLETED',
      'BATCH_OPERATION_STATE_FAILED',
    ]).annotate({ description: 'Batch operation state' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Batch operation start time' }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Batch operation close time' }),
  ),
  totalOperationCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Total operation count' }),
  ),
  completeOperationCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Complete operation count' }),
  ),
  failureOperationCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Failure operation count' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity indicates the operator identity' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason indicates the reason to stop a operation' }),
  ),
})

export type DescribeBatchOperationResponse = Schema.Schema.Type<
  typeof DescribeBatchOperationResponseSchema
>

export const DescribeDeploymentResponseSchema = Schema.Struct({
  deploymentInfo: Schema.optionalKey(DeploymentInfoSchema),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type DescribeDeploymentResponse = Schema.Schema.Type<typeof DescribeDeploymentResponseSchema>

export const NamespaceInfoCapabilitiesSchema = Schema.Struct({
  eagerWorkflowStart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the namespace supports eager workflow start.',
    }),
  ),
  syncUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the namespace supports sync update' }),
  ),
  asyncUpdate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the namespace supports async update' }),
  ),
  workerHeartbeats: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the namespace supports worker heartbeats' }),
  ),
  reportedProblemsSearchAttribute: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the namespace supports reported problems search attribute',
    }),
  ),
  workflowPause: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the namespace supports pausing workflows' }),
  ),
  standaloneActivities: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the namespace supports standalone activities',
    }),
  ),
  workerPollCompleteOnShutdown: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
    }),
  ),
  pollerAutoscaling: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the namespace supports poller autoscaling' }),
  ),
  workerCommands: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the namespace supports worker commands (server-to-worker communication via control queues).',
    }),
  ),
}).annotate({
  description:
    'Namespace capability details. Should contain what features are enabled in a namespace.',
})

export type NamespaceInfoCapabilities = Schema.Schema.Type<typeof NamespaceInfoCapabilitiesSchema>

export const NamespaceInfoLimitsSchema = Schema.Struct({
  blobSizeLimitError: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
    }),
  ),
  memoSizeLimitError: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Maximum total memo size in bytes per workflow execution.',
    }),
  ),
})

export type NamespaceInfoLimits = Schema.Schema.Type<typeof NamespaceInfoLimitsSchema>

export const NamespaceInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(
    Schema.Literals([
      'NAMESPACE_STATE_UNSPECIFIED',
      'NAMESPACE_STATE_REGISTERED',
      'NAMESPACE_STATE_DEPRECATED',
      'NAMESPACE_STATE_DELETED',
    ]),
  ),
  description: Schema.optionalKey(Schema.String),
  ownerEmail: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A key-value map for any customized purpose.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  capabilities: Schema.optionalKey(
    NamespaceInfoCapabilitiesSchema.annotate({
      description: 'All capabilities the namespace supports.',
    }),
  ),
  limits: Schema.optionalKey(
    NamespaceInfoLimitsSchema.annotate({ description: 'Namespace configured limits' }),
  ),
  supportsSchedules: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
    }),
  ),
})

export type NamespaceInfo = Schema.Schema.Type<typeof NamespaceInfoSchema>

export const NamespaceConfigSchema = Schema.Struct({
  workflowExecutionRetentionTtl: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  badBinaries: Schema.optionalKey(BadBinariesSchema),
  historyArchivalState: Schema.optionalKey(
    Schema.Literals([
      'ARCHIVAL_STATE_UNSPECIFIED',
      'ARCHIVAL_STATE_DISABLED',
      'ARCHIVAL_STATE_ENABLED',
    ]).annotate({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    }),
  ),
  historyArchivalUri: Schema.optionalKey(Schema.String),
  visibilityArchivalState: Schema.optionalKey(
    Schema.Literals([
      'ARCHIVAL_STATE_UNSPECIFIED',
      'ARCHIVAL_STATE_DISABLED',
      'ARCHIVAL_STATE_ENABLED',
    ]).annotate({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    }),
  ),
  visibilityArchivalUri: Schema.optionalKey(Schema.String),
  customSearchAttributeAliases: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Map from field name to alias.',
    }),
  ),
})

export type NamespaceConfig = Schema.Schema.Type<typeof NamespaceConfigSchema>

export const NamespaceReplicationConfigSchema = Schema.Struct({
  activeClusterName: Schema.optionalKey(Schema.String),
  clusters: Schema.optionalKey(Schema.Array(ClusterReplicationConfigSchema)),
  state: Schema.optionalKey(
    Schema.Literals([
      'REPLICATION_STATE_UNSPECIFIED',
      'REPLICATION_STATE_NORMAL',
      'REPLICATION_STATE_HANDOVER',
    ]),
  ),
})

export type NamespaceReplicationConfig = Schema.Schema.Type<typeof NamespaceReplicationConfigSchema>

export const FailoverStatusSchema = Schema.Struct({
  failoverTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the Cluster switched to the following failover_version',
    }),
  ),
  failoverVersion: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Represents a historical replication status of a Namespace' })

export type FailoverStatus = Schema.Schema.Type<typeof FailoverStatusSchema>

export const DescribeNamespaceResponseSchema = Schema.Struct({
  namespaceInfo: Schema.optionalKey(NamespaceInfoSchema),
  config: Schema.optionalKey(NamespaceConfigSchema),
  replicationConfig: Schema.optionalKey(NamespaceReplicationConfigSchema),
  failoverVersion: Schema.optionalKey(Schema.String),
  isGlobalNamespace: Schema.optionalKey(Schema.Boolean),
  failoverHistory: Schema.optionalKey(
    Schema.Array(FailoverStatusSchema).annotate({
      description:
        'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
    }),
  ),
})

export type DescribeNamespaceResponse = Schema.Schema.Type<typeof DescribeNamespaceResponseSchema>

export const NexusOperationExecutionCancellationInfoSchema = Schema.Struct({
  requestedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when cancellation was requested.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
      'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
      'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
      'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
      'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
      'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
      'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
    ]),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the last attempt completed.' }),
  ),
  lastAttemptFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: "The last attempt's failure, if any." }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the next attempt is scheduled.' }),
  ),
  blockedReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the state is BLOCKED, blocked reason provides additional information.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A reason that may be specified in the CancelNexusOperationRequest.',
    }),
  ),
}).annotate({
  description:
    'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
})

export type NexusOperationExecutionCancellationInfo = Schema.Schema.Type<
  typeof NexusOperationExecutionCancellationInfoSchema
>

export const NexusOperationExecutionInfoSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
    }),
  ),
  runId: Schema.optionalKey(Schema.String),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
    }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  status: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
      'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
      'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
      'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
      'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
      'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
      'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
    ]).annotate({
      description:
        'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
      'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
      'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
      'PENDING_NEXUS_OPERATION_STATE_STARTED',
      'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
    ]).annotate({
      description: 'More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.',
    }),
  ),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time the operation was originally scheduled via a StartNexusOperation request.',
    }),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Scheduled time + schedule to close timeout.' }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time when the operation transitioned to a closed state.' }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the last attempt completed.' }),
  ),
  lastAttemptFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: "The last attempt's failure, if any." }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the next attempt is scheduled.' }),
  ),
  executionDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
    }),
  ),
  cancellationInfo: Schema.optionalKey(NexusOperationExecutionCancellationInfoSchema),
  blockedReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the state is BLOCKED, blocked reason provides additional information.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
    }),
  ),
  operationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
    }),
  ),
  stateTransitionCount: Schema.optionalKey(
    Schema.String.annotate({
      description: "Incremented each time the operation's state is mutated in persistence.",
    }),
  ),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  nexusHeader: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Header for context propagation and tracing purposes.',
    }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links attached by the handler of this operation on start or completion.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who started this operation.',
    }),
  ),
}).annotate({
  description: 'Full current state of a standalone Nexus operation, as of the time of the request.',
})

export type NexusOperationExecutionInfo = Schema.Schema.Type<
  typeof NexusOperationExecutionInfoSchema
>

export const DescribeNexusOperationExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    }),
  ),
  info: Schema.optionalKey(
    NexusOperationExecutionInfoSchema.annotate({ description: 'Information about the operation.' }),
  ),
  input: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Serialized operation input, passed as the request payload.\n Only set if include_input was true in the request.',
    }),
  ),
  result: Schema.optionalKey(
    PayloadSchema.annotate({ description: 'The result if the operation completed successfully.' }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description: 'The failure if the operation completed unsuccessfully.',
    }),
  ),
  longPollToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token for follow-on long-poll requests. Absent only if the operation is complete.',
    }),
  ),
})

export type DescribeNexusOperationExecutionResponse = Schema.Schema.Type<
  typeof DescribeNexusOperationExecutionResponseSchema
>

export const ScheduleActionResultSchema = Schema.Struct({
  scheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time that the action was taken (according to the schedule, including jitter).',
    }),
  ),
  actualTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time that the action was taken (real time).' }),
  ),
  startWorkflowResult: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({ description: 'If action was start_workflow:' }),
  ),
  startWorkflowStatus: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ]).annotate({
      description:
        "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
    }),
  ),
})

export type ScheduleActionResult = Schema.Schema.Type<typeof ScheduleActionResultSchema>

export const ScheduleInfoSchema = Schema.Struct({
  actionCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of actions taken so far.' }),
  ),
  missedCatchupWindow: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of times a scheduled action was skipped due to missing the catchup window.',
    }),
  ),
  overlapSkipped: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of skipped actions due to overlap.' }),
  ),
  bufferDropped: Schema.optionalKey(
    Schema.String.annotate({ description: 'Number of dropped actions due to buffer limit.' }),
  ),
  bufferSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
    }),
  ),
  runningWorkflows: Schema.optionalKey(
    Schema.Array(WorkflowExecutionSchema).annotate({
      description:
        'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
    }),
  ),
  recentActions: Schema.optionalKey(
    Schema.Array(ScheduleActionResultSchema).annotate({
      description: 'Most recent ten actual action times (including manual triggers).',
    }),
  ),
  futureActionTimes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Next ten scheduled action times.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamps of schedule creation and last update.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  invalidScheduleError: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
})

export type ScheduleInfo = Schema.Schema.Type<typeof ScheduleInfoSchema>

export const DescribeScheduleResponseSchema = Schema.Struct({
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description:
        'The complete current schedule details. This may not match the schedule as\n created because:\n - some types of schedule specs may get compiled into others (e.g.\n   CronString into StructuredCalendarSpec)\n - some unspecified fields may be replaced by defaults\n - some fields in the state are modified automatically\n - the schedule may have been modified by UpdateSchedule or PatchSchedule',
    }),
  ),
  info: Schema.optionalKey(
    ScheduleInfoSchema.annotate({ description: 'Extra schedule state info.' }),
  ),
  memo: Schema.optionalKey(
    MemoSchema.annotate({
      description: 'The memo and search attributes that the schedule was created with.',
    }),
  ),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
    }),
  ),
})

export type DescribeScheduleResponse = Schema.Schema.Type<typeof DescribeScheduleResponseSchema>

export const WorkerVersionCapabilitiesSchema = Schema.Struct({
  buildId: Schema.optionalKey(
    Schema.String.annotate({ description: 'An opaque whole-worker identifier' }),
  ),
  useVersioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
    }),
  ),
  deploymentSeriesName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Must be sent if user has set a deployment series name (versioning-3).',
    }),
  ),
}).annotate({
  description:
    'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
})

export type WorkerVersionCapabilities = Schema.Schema.Type<typeof WorkerVersionCapabilitiesSchema>

export const WorkerDeploymentOptionsSchema = Schema.Struct({
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required when `worker_versioning_mode==VERSIONED`.' }),
  ),
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
    }),
  ),
  workerVersioningMode: Schema.optionalKey(
    Schema.Literals([
      'WORKER_VERSIONING_MODE_UNSPECIFIED',
      'WORKER_VERSIONING_MODE_UNVERSIONED',
      'WORKER_VERSIONING_MODE_VERSIONED',
    ]).annotate({
      description:
        'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
    }),
  ),
}).annotate({
  description: 'Worker Deployment options set in SDK that need to be sent to server in every poll.',
})

export type WorkerDeploymentOptions = Schema.Schema.Type<typeof WorkerDeploymentOptionsSchema>

export const PollerInfoSchema = Schema.Struct({
  lastAccessTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  identity: Schema.optionalKey(Schema.String),
  ratePerSecond: Schema.optionalKey(Schema.Number),
  workerVersionCapabilities: Schema.optionalKey(
    WorkerVersionCapabilitiesSchema.annotate({
      description:
        'If a worker has opted into the worker versioning feature while polling, its capabilities will\n appear here.\n Deprecated. Replaced by deployment_options.',
    }),
  ),
  deploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description: 'Worker deployment options that SDK sent to server.',
    }),
  ),
})

export type PollerInfo = Schema.Schema.Type<typeof PollerInfoSchema>

export const TaskQueueStatsSchema = Schema.Struct({
  approximateBacklogCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
    }),
  ),
  approximateBacklogAge: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
    }),
  ),
  tasksAddRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
    }),
  ),
  tasksDispatchRate: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
    }),
  ),
}).annotate({
  description:
    'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
})

export type TaskQueueStats = Schema.Schema.Type<typeof TaskQueueStatsSchema>

export const TaskQueueVersioningInfoSchema = Schema.Struct({
  currentDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
    }),
  ),
  currentVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `current_deployment_version`.' }),
  ),
  rampingDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
    }),
  ),
  rampingVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
  ),
  rampingVersionPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time versioning information of this Task Queue changed.' }),
  ),
})

export type TaskQueueVersioningInfo = Schema.Schema.Type<typeof TaskQueueVersioningInfoSchema>

export const RateLimitSchema = Schema.Struct({
  requestsPerSecond: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Zero is a valid rate limit.' }),
  ),
})

export type RateLimit = Schema.Schema.Type<typeof RateLimitSchema>

export const RateLimitConfigSchema = Schema.Struct({
  rateLimit: Schema.optionalKey(RateLimitSchema),
  metadata: Schema.optionalKey(ConfigMetadataSchema),
})

export type RateLimitConfig = Schema.Schema.Type<typeof RateLimitConfigSchema>

export const TaskQueueConfigSchema = Schema.Struct({
  queueRateLimit: Schema.optionalKey(
    RateLimitConfigSchema.annotate({
      description: 'Unless modified, this is the system-defined rate limit.',
    }),
  ),
  fairnessKeysRateLimitDefault: Schema.optionalKey(
    RateLimitConfigSchema.annotate({
      description:
        'If set, each individual fairness key will be limited to this rate, scaled by the weight of the fairness key.',
    }),
  ),
  fairnessWeightOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description: 'If set, overrides the fairness weights for the corresponding fairness keys.',
    }),
  ),
})

export type TaskQueueConfig = Schema.Schema.Type<typeof TaskQueueConfigSchema>

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = Schema.Struct({
  requestsPerSecond: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The effective rate limit for the task queue.' }),
  ),
  rateLimitSource: Schema.optionalKey(
    Schema.Literals([
      'RATE_LIMIT_SOURCE_UNSPECIFIED',
      'RATE_LIMIT_SOURCE_API',
      'RATE_LIMIT_SOURCE_WORKER',
      'RATE_LIMIT_SOURCE_SYSTEM',
    ]).annotate({
      description:
        'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
    }),
  ),
})

export type DescribeTaskQueueResponseEffectiveRateLimit = Schema.Schema.Type<
  typeof DescribeTaskQueueResponseEffectiveRateLimitSchema
>

export const TaskIdBlockSchema = Schema.Struct({
  startId: Schema.optionalKey(Schema.String),
  endId: Schema.optionalKey(Schema.String),
})

export type TaskIdBlock = Schema.Schema.Type<typeof TaskIdBlockSchema>

export const TaskQueueStatusSchema = Schema.Struct({
  backlogCountHint: Schema.optionalKey(Schema.String),
  readLevel: Schema.optionalKey(Schema.String),
  ackLevel: Schema.optionalKey(Schema.String),
  ratePerSecond: Schema.optionalKey(Schema.Number),
  taskIdBlock: Schema.optionalKey(TaskIdBlockSchema),
}).annotate({
  description:
    'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
})

export type TaskQueueStatus = Schema.Schema.Type<typeof TaskQueueStatusSchema>

export const TaskQueueTypeInfoSchema = Schema.Struct({
  pollers: Schema.optionalKey(
    Schema.Array(PollerInfoSchema).annotate({
      description:
        'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
    }),
  ),
  stats: Schema.optionalKey(TaskQueueStatsSchema),
})

export type TaskQueueTypeInfo = Schema.Schema.Type<typeof TaskQueueTypeInfoSchema>

export const TaskQueueVersionInfoSchema = Schema.Struct({
  typesInfo: Schema.optionalKey(
    Schema.Record(Schema.String, TaskQueueTypeInfoSchema).annotate({
      description:
        'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
    }),
  ),
  taskReachability: Schema.optionalKey(
    Schema.Literals([
      'BUILD_ID_TASK_REACHABILITY_UNSPECIFIED',
      'BUILD_ID_TASK_REACHABILITY_REACHABLE',
      'BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
      'BUILD_ID_TASK_REACHABILITY_UNREACHABLE',
    ]).annotate({
      description:
        "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
    }),
  ),
})

export type TaskQueueVersionInfo = Schema.Schema.Type<typeof TaskQueueVersionInfoSchema>

export const DescribeTaskQueueResponseSchema = Schema.Struct({
  pollers: Schema.optionalKey(Schema.Array(PollerInfoSchema)),
  stats: Schema.optionalKey(
    TaskQueueStatsSchema.annotate({
      description:
        'Statistics for the task queue.\n Only set if `report_stats` is set on the request.',
    }),
  ),
  statsByPriorityKey: Schema.optionalKey(
    Schema.Record(Schema.String, TaskQueueStatsSchema).annotate({
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
    }),
  ),
  versioningInfo: Schema.optionalKey(
    TaskQueueVersioningInfoSchema.annotate({
      description:
        "Specifies which Worker Deployment Version(s) Server routes this Task Queue's tasks to.\n When not present, it means the tasks are routed to Unversioned workers (workers with\n UNVERSIONED or unspecified WorkerVersioningMode.)\n Task Queue Versioning info is updated indirectly by calling SetWorkerDeploymentCurrentVersion\n and SetWorkerDeploymentRampingVersion on Worker Deployments.\n Note: This information is not relevant to Pinned workflow executions and their activities as\n they are always routed to their Pinned Deployment Version. However, new workflow executions\n are typically not Pinned until they complete their first task (unless they are started with\n a Pinned VersioningOverride or are Child Workflows of a Pinned parent).",
    }),
  ),
  config: Schema.optionalKey(
    TaskQueueConfigSchema.annotate({
      description: 'Only populated if report_task_queue_config is set to true.',
    }),
  ),
  effectiveRateLimit: Schema.optionalKey(DescribeTaskQueueResponseEffectiveRateLimitSchema),
  taskQueueStatus: Schema.optionalKey(
    TaskQueueStatusSchema.annotate({
      description:
        'Deprecated.\n Status of the task queue. Only populated when `include_task_queue_status` is set to true in the request.',
    }),
  ),
  versionsInfo: Schema.optionalKey(
    Schema.Record(Schema.String, TaskQueueVersionInfoSchema).annotate({
      description:
        'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
    }),
  ),
})

export type DescribeTaskQueueResponse = Schema.Schema.Type<typeof DescribeTaskQueueResponseSchema>

export const VersionDrainageInfoSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
      'VERSION_DRAINAGE_STATUS_DRAINING',
      'VERSION_DRAINAGE_STATUS_DRAINED',
    ]).annotate({
      description:
        'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
    }),
  ),
  lastChangedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time the drainage status changed.' }),
  ),
  lastCheckedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time the system checked for drainage of this version.' }),
  ),
}).annotate({
  description:
    'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
})

export type VersionDrainageInfo = Schema.Schema.Type<typeof VersionDrainageInfoSchema>

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
      'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
    ]).annotate({ description: 'The status of the Worker Deployment Version.' }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  drainageStatus: Schema.optionalKey(
    Schema.Literals([
      'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
      'VERSION_DRAINAGE_STATUS_DRAINING',
      'VERSION_DRAINAGE_STATUS_DRAINED',
    ]).annotate({ description: 'Deprecated. Use `drainage_info` instead.' }),
  ),
  drainageInfo: Schema.optionalKey(
    VersionDrainageInfoSchema.annotate({
      description:
        'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping',
    }),
  ),
  currentSinceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    }),
  ),
  rampingSinceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
    }),
  ),
  routingUpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
    }),
  ),
  firstActivationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when this version first became current or ramping.' }),
  ),
  lastCurrentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
    }),
  ),
  lastDeactivationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
    }),
  ),
  computeConfig: Schema.optionalKey(ComputeConfigSummarySchema),
})

export type WorkerDeploymentInfoWorkerDeploymentVersionSummary = Schema.Schema.Type<
  typeof WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema
>

export const RoutingConfigSchema = Schema.Struct({
  currentDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value means no Version in this Deployment (except Ramping Version, if present) receives traffic other than tasks of previously Pinned workflows. In absence of a Current Version, remaining traffic after any ramp (if set)  goes to unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.).\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
    }),
  ),
  currentVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `current_deployment_version`.' }),
  ),
  rampingDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
    }),
  ),
  rampingVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `ramping_deployment_version`.' }),
  ),
  rampingVersionPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
    }),
  ),
  currentVersionChangedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last time current version was changed.' }),
  ),
  rampingVersionChangedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
    }),
  ),
  rampingVersionPercentageChangedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
    }),
  ),
  revisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
    }),
  ),
})

export type RoutingConfig = Schema.Schema.Type<typeof RoutingConfigSchema>

export const WorkerDeploymentInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies a Worker Deployment. Must be unique within the namespace.',
    }),
  ),
  versionSummaries: Schema.optionalKey(
    Schema.Array(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema).annotate({
      description:
        'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  routingConfig: Schema.optionalKey(RoutingConfigSchema),
  lastModifierIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
    }),
  ),
  managerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
    }),
  ),
  routingConfigUpdateState: Schema.optionalKey(
    Schema.Literals([
      'ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED',
      'ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS',
      'ROUTING_CONFIG_UPDATE_STATE_COMPLETED',
    ]).annotate({
      description:
        'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
    }),
  ),
}).annotate({
  description:
    'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
})

export type WorkerDeploymentInfo = Schema.Schema.Type<typeof WorkerDeploymentInfoSchema>

export const DescribeWorkerDeploymentResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
    }),
  ),
  workerDeploymentInfo: Schema.optionalKey(WorkerDeploymentInfoSchema),
})

export type DescribeWorkerDeploymentResponse = Schema.Schema.Type<
  typeof DescribeWorkerDeploymentResponseSchema
>

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
  ),
})

export type WorkerDeploymentVersionInfoVersionTaskQueueInfo = Schema.Schema.Type<
  typeof WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema
>

export const VersionMetadataSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Record(Schema.String, PayloadSchema).annotate({ description: 'Arbitrary key-values.' }),
  ),
})

export type VersionMetadata = Schema.Schema.Type<typeof VersionMetadataSchema>

export const WorkerDeploymentVersionInfoSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
      'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
      'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
      'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
    ]).annotate({ description: 'The status of the Worker Deployment Version.' }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  deploymentName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. User deployment_version.deployment_name.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  routingChangedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
    }),
  ),
  currentSinceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
    }),
  ),
  rampingSinceTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
    }),
  ),
  firstActivationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when this version first became current or ramping.' }),
  ),
  lastCurrentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
    }),
  ),
  lastDeactivationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
    }),
  ),
  rampPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
    }),
  ),
  taskQueueInfos: Schema.optionalKey(
    Schema.Array(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema).annotate({
      description:
        'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
    }),
  ),
  drainageInfo: Schema.optionalKey(
    VersionDrainageInfoSchema.annotate({
      description:
        'Helps user determine when it is safe to decommission the workers of this\n Version. Not present when version is current or ramping.\n Current limitations:\n - Not supported for Unversioned mode.\n - Periodically refreshed, may have delays up to few minutes (consult the\n   last_checked_time value).\n - Refreshed only when version is not current or ramping AND the status is not\n   "drained" yet.\n - Once the status is changed to "drained", it is not changed until the Version\n   becomes Current or Ramping again, at which time the drainage info is cleared.\n   This means if the Version is "drained" but new workflows are sent to it via\n   Pinned Versioning Override, the status does not account for those Pinned-override\n   executions and remains "drained".',
    }),
  ),
  metadata: Schema.optionalKey(
    VersionMetadataSchema.annotate({
      description: 'Arbitrary user-provided metadata attached to this version.',
    }),
  ),
  computeConfig: Schema.optionalKey(
    ComputeConfigSchema.annotate({
      description:
        'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
    }),
  ),
  lastModifierIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
    }),
  ),
}).annotate({
  description:
    'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
})

export type WorkerDeploymentVersionInfo = Schema.Schema.Type<
  typeof WorkerDeploymentVersionInfoSchema
>

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
  ),
  stats: Schema.optionalKey(
    TaskQueueStatsSchema.annotate({
      description: 'Only set if `report_task_queue_stats` is set on the request.',
    }),
  ),
  statsByPriorityKey: Schema.optionalKey(
    Schema.Record(Schema.String, TaskQueueStatsSchema).annotate({
      description:
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
    }),
  ),
})

export type DescribeWorkerDeploymentVersionResponseVersionTaskQueue = Schema.Schema.Type<
  typeof DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema
>

export const DescribeWorkerDeploymentVersionResponseSchema = Schema.Struct({
  workerDeploymentVersionInfo: Schema.optionalKey(WorkerDeploymentVersionInfoSchema),
  versionTaskQueues: Schema.optionalKey(
    Schema.Array(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema).annotate({
      description: 'All the Task Queues that have ever polled from this Deployment version.',
    }),
  ),
})

export type DescribeWorkerDeploymentVersionResponse = Schema.Schema.Type<
  typeof DescribeWorkerDeploymentVersionResponseSchema
>

export const WorkerHostInfoSchema = Schema.Struct({
  hostName: Schema.optionalKey(Schema.String.annotate({ description: 'Worker host identifier.' })),
  workerGroupingKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
    }),
  ),
  processId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
    }),
  ),
  currentHostCpuUsage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
    }),
  ),
  currentHostMemUsage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
    }),
  ),
}).annotate({ description: 'Holds everything needed to identify the worker host/process context' })

export type WorkerHostInfo = Schema.Schema.Type<typeof WorkerHostInfoSchema>

export const WorkerSlotsInfoSchema = Schema.Struct({
  currentAvailableSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
    }),
  ),
  currentUsedSlots: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of slots used by the worker for specific tasks.',
    }),
  ),
  slotSupplierKind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
    }),
  ),
  totalProcessedTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
    }),
  ),
  totalFailedTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of failed tasks processed by the worker so far.',
    }),
  ),
  lastIntervalProcessedTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
    }),
  ),
  lastIntervalFailureTasks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of failed tasks processed since the last heartbeat from the worker.',
    }),
  ),
})

export type WorkerSlotsInfo = Schema.Schema.Type<typeof WorkerSlotsInfoSchema>

export const WorkerPollerInfoSchema = Schema.Struct({
  currentPollers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of polling RPCs that are currently in flight.',
    }),
  ),
  lastSuccessfulPollTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  isAutoscaling: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set true if the number of concurrent pollers is auto-scaled',
    }),
  ),
})

export type WorkerPollerInfo = Schema.Schema.Type<typeof WorkerPollerInfoSchema>

export const PluginInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the plugin, required.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the plugin, may be empty.' }),
  ),
})

export type PluginInfo = Schema.Schema.Type<typeof PluginInfoSchema>

export const StorageDriverInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the driver, required.' }),
  ),
})

export type StorageDriverInfo = Schema.Schema.Type<typeof StorageDriverInfoSchema>

export const WorkerHeartbeatSchema = Schema.Struct({
  workerInstanceKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
    }),
  ),
  workerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
    }),
  ),
  hostInfo: Schema.optionalKey(
    WorkerHostInfoSchema.annotate({ description: 'Worker host information.' }),
  ),
  taskQueue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Task queue this worker is polling for tasks.' }),
  ),
  deploymentVersion: Schema.optionalKey(WorkerDeploymentVersionSchema),
  sdkName: Schema.optionalKey(Schema.String),
  sdkVersion: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKER_STATUS_UNSPECIFIED',
      'WORKER_STATUS_RUNNING',
      'WORKER_STATUS_SHUTTING_DOWN',
      'WORKER_STATUS_SHUTDOWN',
    ]).annotate({ description: 'Worker status. Defined by SDK.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
    }),
  ),
  heartbeatTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
    }),
  ),
  elapsedSinceLastHeartbeat: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Elapsed time since the last heartbeat from the worker.',
    }),
  ),
  workflowTaskSlotsInfo: Schema.optionalKey(WorkerSlotsInfoSchema),
  activityTaskSlotsInfo: Schema.optionalKey(WorkerSlotsInfoSchema),
  nexusTaskSlotsInfo: Schema.optionalKey(WorkerSlotsInfoSchema),
  localActivitySlotsInfo: Schema.optionalKey(WorkerSlotsInfoSchema),
  workflowPollerInfo: Schema.optionalKey(WorkerPollerInfoSchema),
  workflowStickyPollerInfo: Schema.optionalKey(WorkerPollerInfoSchema),
  activityPollerInfo: Schema.optionalKey(WorkerPollerInfoSchema),
  nexusPollerInfo: Schema.optionalKey(WorkerPollerInfoSchema),
  totalStickyCacheHit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A Workflow Task found a cached Workflow Execution to run against.',
    }),
  ),
  totalStickyCacheMiss: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A Workflow Task did not find a cached Workflow execution to run against.',
    }),
  ),
  currentStickyCacheSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Current cache size, expressed in number of Workflow Executions.',
    }),
  ),
  plugins: Schema.optionalKey(
    Schema.Array(PluginInfoSchema).annotate({
      description: 'Plugins currently in use by this SDK.',
    }),
  ),
  drivers: Schema.optionalKey(
    Schema.Array(StorageDriverInfoSchema).annotate({
      description: 'Storage drivers in use by this SDK.',
    }),
  ),
}).annotate({
  description:
    'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
})

export type WorkerHeartbeat = Schema.Schema.Type<typeof WorkerHeartbeatSchema>

export const WorkerInfoSchema = Schema.Struct({
  workerHeartbeat: Schema.optionalKey(WorkerHeartbeatSchema),
}).annotate({ description: 'Detailed worker information.' })

export type WorkerInfo = Schema.Schema.Type<typeof WorkerInfoSchema>

export const DescribeWorkerResponseSchema = Schema.Struct({
  workerInfo: Schema.optionalKey(WorkerInfoSchema),
})

export type DescribeWorkerResponse = Schema.Schema.Type<typeof DescribeWorkerResponseSchema>

export const WorkflowExecutionConfigSchema = Schema.Struct({
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  defaultWorkflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({ description: 'User metadata provided on start workflow.' }),
  ),
})

export type WorkflowExecutionConfig = Schema.Schema.Type<typeof WorkflowExecutionConfigSchema>

export const ResetPointInfoSchema = Schema.Struct({
  buildId: Schema.optionalKey(Schema.String.annotate({ description: 'Worker build id.' })),
  binaryChecksum: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. A worker binary version identifier.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first run ID in the execution chain that was touched by this worker build.',
    }),
  ),
  firstWorkflowTaskCompletedId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
    }),
  ),
  resettable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'false if the reset point has pending childWFs/reqCancels/signalExternals.',
    }),
  ),
}).annotate({
  description:
    'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
})

export type ResetPointInfo = Schema.Schema.Type<typeof ResetPointInfoSchema>

export const ResetPointsSchema = Schema.Struct({
  points: Schema.optionalKey(Schema.Array(ResetPointInfoSchema)),
})

export type ResetPoints = Schema.Schema.Type<typeof ResetPointsSchema>

export const WorkflowExecutionVersioningInfoSchema = Schema.Struct({
  behavior: Schema.optionalKey(
    Schema.Literals([
      'VERSIONING_BEHAVIOR_UNSPECIFIED',
      'VERSIONING_BEHAVIOR_PINNED',
      'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
    ]).annotate({
      description:
        "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
    }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'The worker deployment that completed the last workflow task of this workflow execution. Must\n be present if `behavior` is set. Absent value means no workflow task is completed, or the\n last workflow task was completed by an unversioned worker. Unversioned workers may still send\n a deployment value which will be stored here, so the right way to check if an execution is\n versioned if an execution is versioned or not is via the `behavior` field.\n Note that `deployment` is overridden by `versioning_override` if the latter is present.\n Deprecated. Use `deployment_version`.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        "The Worker Deployment Version that completed the last workflow task of this workflow execution.\n An absent value means no workflow task is completed, or the workflow is unversioned.\n If present, and `behavior` is UNSPECIFIED, the last task of this workflow execution was completed\n by a worker that is not using versioning but _is_ passing Deployment Name and Build ID.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n\n Note that if `versioning_override.behavior` is PINNED then `versioning_override.pinned_version`\n will override this value.",
    }),
  ),
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'Present if user has set an execution-specific versioning override. This override takes\n precedence over SDK-sent `behavior` (and `version` when override is PINNED). An\n override can be set when starting a new execution, as well as afterwards by calling the\n `UpdateWorkflowExecutionOptions` API.\n Pinned overrides are automatically inherited by child workflows, continue-as-new workflows,\n workflow retries, and cron workflows.',
    }),
  ),
  deploymentTransition: Schema.optionalKey(
    DeploymentTransitionSchema.annotate({
      description:
        "When present, indicates the workflow is transitioning to a different deployment. Can\n indicate one of the following transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current deployment if the task queue's current\n deployment is different from the workflow's deployment.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current deployment. As soon as a poller from\n that deployment is available to receive the task, the workflow will automatically start a\n transition to that deployment and continue execution there.\n A deployment transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target deployment, the\n transition completes and the workflow's `deployment` and `behavior` fields are updated per\n the worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new deployment.\n Deprecated. Use version_transition.",
    }),
  ),
  versionTransition: Schema.optionalKey(
    DeploymentVersionTransitionSchema.annotate({
      description:
        "When present, indicates the workflow is transitioning to a different deployment version\n (which may belong to the same deployment name or another). Can indicate one of the following\n transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment version, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current version if the task queue's current version is\n different from the workflow's current deployment version.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current version. As soon as a poller from\n that deployment version is available to receive the task, the workflow will automatically\n start a transition to that version and continue execution there.\n A version transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target version, the\n transition completes and the workflow's `behavior`, and `deployment_version` fields are updated per the\n worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new version.",
    }),
  ),
  revisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
    }),
  ),
  continueAsNewInitialVersioningBehavior: Schema.optionalKey(
    Schema.Literals([
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
    ]).annotate({
      description:
        'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
    }),
  ),
}).annotate({
  description:
    'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
})

export type WorkflowExecutionVersioningInfo = Schema.Schema.Type<
  typeof WorkflowExecutionVersioningInfoSchema
>

export const WorkflowExecutionInfoSchema = Schema.Struct({
  execution: Schema.optionalKey(WorkflowExecutionSchema),
  type: Schema.optionalKey(WorkflowTypeSchema),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ]),
  ),
  historyLength: Schema.optionalKey(Schema.String),
  parentNamespaceId: Schema.optionalKey(Schema.String),
  parentExecution: Schema.optionalKey(WorkflowExecutionSchema),
  executionTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  autoResetPoints: Schema.optionalKey(ResetPointsSchema),
  taskQueue: Schema.optionalKey(Schema.String),
  stateTransitionCount: Schema.optionalKey(Schema.String),
  historySizeBytes: Schema.optionalKey(Schema.String),
  mostRecentWorkerVersionStamp: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'If set, the most recent worker version stamp that appeared in a workflow task completion\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  executionDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
    }),
  ),
  rootExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n 1. A workflow without parent workflow is its own root workflow.\n 2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.',
    }),
  ),
  assignedBuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  inheritedBuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  firstRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
    }),
  ),
  versioningInfo: Schema.optionalKey(
    WorkflowExecutionVersioningInfoSchema.annotate({
      description:
        'Absent value means the workflow execution is not versioned. When present, the execution might\n be versioned or unversioned, depending on `versioning_info.behavior` and `versioning_info.versioning_override`.\n Experimental. Versioning info is experimental and might change in the future.',
    }),
  ),
  workerDeploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of Worker Deployment that completed the most recent workflow task.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
  externalPayloadSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size in bytes of all external payloads referenced in workflow history.',
    }),
  ),
  externalPayloadCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Count of external payloads referenced in workflow history.',
    }),
  ),
}).annotate({
  description:
    'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
})

export type WorkflowExecutionInfo = Schema.Schema.Type<typeof WorkflowExecutionInfoSchema>

export const PauseInfoManualSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the actor that paused the activity.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for pausing the activity.' }),
  ),
})

export type PauseInfoManual = Schema.Schema.Type<typeof PauseInfoManualSchema>

export const PauseInfoRuleSchema = Schema.Struct({
  ruleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The rule that paused the activity.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the actor that created the rule.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason why rule was created. Populated from rule description.',
    }),
  ),
})

export type PauseInfoRule = Schema.Schema.Type<typeof PauseInfoRuleSchema>

export const PendingActivityInfoPauseInfoSchema = Schema.Struct({
  pauseTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the activity was paused.' }),
  ),
  manual: Schema.optionalKey(
    PauseInfoManualSchema.annotate({
      description: 'activity was paused by the manual intervention',
    }),
  ),
  rule: Schema.optionalKey(
    PauseInfoRuleSchema.annotate({ description: 'activity was paused by the rule' }),
  ),
})

export type PendingActivityInfoPauseInfo = Schema.Schema.Type<
  typeof PendingActivityInfoPauseInfoSchema
>

export const PendingActivityInfoSchema = Schema.Struct({
  activityId: Schema.optionalKey(Schema.String),
  activityType: Schema.optionalKey(ActivityTypeSchema),
  state: Schema.optionalKey(
    Schema.Literals([
      'PENDING_ACTIVITY_STATE_UNSPECIFIED',
      'PENDING_ACTIVITY_STATE_SCHEDULED',
      'PENDING_ACTIVITY_STATE_STARTED',
      'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
      'PENDING_ACTIVITY_STATE_PAUSED',
      'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
    ]),
  ),
  heartbeatDetails: Schema.optionalKey(PayloadsSchema),
  lastHeartbeatTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastStartedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  attempt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  maximumAttempts: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  scheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lastFailure: Schema.optionalKey(FailureSchema),
  lastWorkerIdentity: Schema.optionalKey(Schema.String),
  lastIndependentlyAssignedBuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
    }),
  ),
  lastWorkerVersionStamp: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Deprecated. The version stamp of the worker to whom this activity was most recently dispatched\n This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  currentRetryInterval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
    }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
    }),
  ),
  paused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates if activity is paused.' }),
  ),
  lastDeployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'The deployment this activity was dispatched to most recently. Present only if the activity\n was dispatched to a versioned worker.\n Deprecated. Use `last_deployment_version`.',
    }),
  ),
  lastWorkerDeploymentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
    }),
  ),
  lastDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
    }),
  ),
  priority: Schema.optionalKey(
    PrioritySchema.annotate({
      description:
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
    }),
  ),
  pauseInfo: Schema.optionalKey(PendingActivityInfoPauseInfoSchema),
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({
      description:
        'Current activity options. May be different from the one used to start the activity.',
    }),
  ),
})

export type PendingActivityInfo = Schema.Schema.Type<typeof PendingActivityInfoSchema>

export const PendingChildExecutionInfoSchema = Schema.Struct({
  workflowId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(Schema.String),
  workflowTypeName: Schema.optionalKey(Schema.String),
  initiatedId: Schema.optionalKey(Schema.String),
  parentClosePolicy: Schema.optionalKey(
    Schema.Literals([
      'PARENT_CLOSE_POLICY_UNSPECIFIED',
      'PARENT_CLOSE_POLICY_TERMINATE',
      'PARENT_CLOSE_POLICY_ABANDON',
      'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
    ]).annotate({ description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' }),
  ),
})

export type PendingChildExecutionInfo = Schema.Schema.Type<typeof PendingChildExecutionInfoSchema>

export const PendingWorkflowTaskInfoSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED',
      'PENDING_WORKFLOW_TASK_STATE_SCHEDULED',
      'PENDING_WORKFLOW_TASK_STATE_STARTED',
    ]),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  originalScheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
    }),
  ),
  startedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  attempt: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type PendingWorkflowTaskInfo = Schema.Schema.Type<typeof PendingWorkflowTaskInfoSchema>

export const NexusOperationCancellationInfoSchema = Schema.Struct({
  requestedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when cancellation was requested.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
      'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
      'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
      'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
      'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
      'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
      'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
    ]),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the last attempt completed.' }),
  ),
  lastAttemptFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: "The last attempt's failure, if any." }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the next attempt is scheduled.' }),
  ),
  blockedReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the state is BLOCKED, blocked reason provides additional information.',
    }),
  ),
}).annotate({
  description:
    'NexusOperationCancellationInfo contains the state of a nexus operation cancellation.',
})

export type NexusOperationCancellationInfo = Schema.Schema.Type<
  typeof NexusOperationCancellationInfoSchema
>

export const PendingNexusOperationInfoSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Endpoint name.\n Resolved to a URL via the cluster's endpoint registry.",
    }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
    }),
  ),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the operation was scheduled.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
      'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
      'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
      'PENDING_NEXUS_OPERATION_STATE_STARTED',
      'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
    ]),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
    }),
  ),
  lastAttemptCompleteTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the last attempt completed.' }),
  ),
  lastAttemptFailure: Schema.optionalKey(
    FailureSchema.annotate({ description: "The last attempt's failure, if any." }),
  ),
  nextAttemptScheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the next attempt is scheduled.' }),
  ),
  cancellationInfo: Schema.optionalKey(NexusOperationCancellationInfoSchema),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
    }),
  ),
  blockedReason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If the state is BLOCKED, blocked reason provides additional information.',
    }),
  ),
  operationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
}).annotate({
  description: 'PendingNexusOperationInfo contains the state of a pending Nexus operation.',
})

export type PendingNexusOperationInfo = Schema.Schema.Type<typeof PendingNexusOperationInfoSchema>

export const RequestIdInfoSchema = Schema.Struct({
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The event type of the history event generated by the request.' }),
  ),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
    }),
  ),
  buffered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
    }),
  ),
}).annotate({ description: 'RequestIdInfo contains details of a request ID.' })

export type RequestIdInfo = Schema.Schema.Type<typeof RequestIdInfoSchema>

export const WorkflowExecutionPauseInfoSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who paused the workflow execution.',
    }),
  ),
  pausedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time when the workflow execution was paused.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for pausing the workflow execution.' }),
  ),
}).annotate({
  description:
    'WorkflowExecutionPauseInfo contains the information about a workflow execution pause.',
})

export type WorkflowExecutionPauseInfo = Schema.Schema.Type<typeof WorkflowExecutionPauseInfoSchema>

export const WorkflowExecutionExtendedInfoSchema = Schema.Struct({
  executionExpirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
    }),
  ),
  runExpirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
    }),
  ),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'indicates if the workflow received a cancel request' }),
  ),
  lastResetTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Last workflow reset time. Nil if the workflow was never reset.' }),
  ),
  originalStartTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Original workflow start time.' }),
  ),
  resetRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
    }),
  ),
  requestIdInfos: Schema.optionalKey(
    Schema.Record(Schema.String, RequestIdInfoSchema).annotate({
      description:
        'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
    }),
  ),
  pauseInfo: Schema.optionalKey(
    WorkflowExecutionPauseInfoSchema.annotate({
      description: 'Information about the workflow execution pause operation.',
    }),
  ),
}).annotate({
  description:
    'Holds all the extra information about workflow execution that is not part of Visibility.',
})

export type WorkflowExecutionExtendedInfo = Schema.Schema.Type<
  typeof WorkflowExecutionExtendedInfoSchema
>

export const DescribeWorkflowExecutionResponseSchema = Schema.Struct({
  executionConfig: Schema.optionalKey(WorkflowExecutionConfigSchema),
  workflowExecutionInfo: Schema.optionalKey(WorkflowExecutionInfoSchema),
  pendingActivities: Schema.optionalKey(Schema.Array(PendingActivityInfoSchema)),
  pendingChildren: Schema.optionalKey(Schema.Array(PendingChildExecutionInfoSchema)),
  pendingWorkflowTask: Schema.optionalKey(PendingWorkflowTaskInfoSchema),
  callbacks: Schema.optionalKey(Schema.Array(CallbackInfoSchema)),
  pendingNexusOperations: Schema.optionalKey(Schema.Array(PendingNexusOperationInfoSchema)),
  workflowExtendedInfo: Schema.optionalKey(WorkflowExecutionExtendedInfoSchema),
})

export type DescribeWorkflowExecutionResponse = Schema.Schema.Type<
  typeof DescribeWorkflowExecutionResponseSchema
>

export const DescribeWorkflowRuleResponseSchema = Schema.Struct({
  rule: Schema.optionalKey(WorkflowRuleSchema.annotate({ description: 'The rule that was read.' })),
})

export type DescribeWorkflowRuleResponse = Schema.Schema.Type<
  typeof DescribeWorkflowRuleResponseSchema
>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = Schema.Struct({
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
})

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = Schema.Schema.Type<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = Schema.Struct({
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
})

export type ExternalWorkflowExecutionSignaledEventAttributes = Schema.Schema.Type<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const WorkerSelectorSchema = Schema.Struct({
  workerInstanceKey: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Worker instance key to which the command should be sent.',
    }),
  ),
}).annotate({
  description:
    'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
})

export type WorkerSelector = Schema.Schema.Type<typeof WorkerSelectorSchema>

export const FetchWorkerConfigRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace this worker belongs to.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for sending worker command, can be used for audit purpose.',
    }),
  ),
  selector: Schema.optionalKey(
    WorkerSelectorSchema.annotate({
      description:
        'Defines which workers should receive this command.\n only single worker is supported at this time.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource ID for routing. Contains the worker grouping key.',
    }),
  ),
})

export type FetchWorkerConfigRequest = Schema.Schema.Type<typeof FetchWorkerConfigRequestSchema>

export const WorkerConfigSimplePollerBehaviorSchema = Schema.Struct({
  maxPollers: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type WorkerConfigSimplePollerBehavior = Schema.Schema.Type<
  typeof WorkerConfigSimplePollerBehaviorSchema
>

export const WorkerConfigAutoscalingPollerBehaviorSchema = Schema.Struct({
  minPollers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
    }),
  ),
  maxPollers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
    }),
  ),
  initialPollers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
    }),
  ),
})

export type WorkerConfigAutoscalingPollerBehavior = Schema.Schema.Type<
  typeof WorkerConfigAutoscalingPollerBehaviorSchema
>

export const WorkerConfigSchema = Schema.Struct({
  workflowCacheSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  simplePollerBehavior: Schema.optionalKey(WorkerConfigSimplePollerBehaviorSchema),
  autoscalingPollerBehavior: Schema.optionalKey(WorkerConfigAutoscalingPollerBehaviorSchema),
})

export type WorkerConfig = Schema.Schema.Type<typeof WorkerConfigSchema>

export const FetchWorkerConfigResponseSchema = Schema.Struct({
  workerConfig: Schema.optionalKey(
    WorkerConfigSchema.annotate({ description: 'The worker configuration.' }),
  ),
})

export type FetchWorkerConfigResponse = Schema.Schema.Type<typeof FetchWorkerConfigResponseSchema>

export const ReleaseInfoSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  releaseTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  notes: Schema.optionalKey(Schema.String),
}).annotate({ description: 'ReleaseInfo contains information about specific version of temporal.' })

export type ReleaseInfo = Schema.Schema.Type<typeof ReleaseInfoSchema>

export const VersionInfoSchema = Schema.Struct({
  current: Schema.optionalKey(ReleaseInfoSchema),
  recommended: Schema.optionalKey(ReleaseInfoSchema),
  instructions: Schema.optionalKey(Schema.String),
  alerts: Schema.optionalKey(Schema.Array(AlertSchema)),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description:
    'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
})

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const GetClusterInfoResponseSchema = Schema.Struct({
  supportedClients: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
    }),
  ),
  serverVersion: Schema.optionalKey(Schema.String),
  clusterId: Schema.optionalKey(Schema.String),
  versionInfo: Schema.optionalKey(VersionInfoSchema),
  clusterName: Schema.optionalKey(Schema.String),
  historyShardCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  persistenceStore: Schema.optionalKey(Schema.String),
  visibilityStore: Schema.optionalKey(Schema.String),
  initialFailoverVersion: Schema.optionalKey(Schema.String),
  failoverVersionIncrement: Schema.optionalKey(Schema.String),
}).annotate({ description: 'GetClusterInfoResponse contains information about Temporal cluster.' })

export type GetClusterInfoResponse = Schema.Schema.Type<typeof GetClusterInfoResponseSchema>

export const GetCurrentDeploymentResponseSchema = Schema.Struct({
  currentDeploymentInfo: Schema.optionalKey(DeploymentInfoSchema),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type GetCurrentDeploymentResponse = Schema.Schema.Type<
  typeof GetCurrentDeploymentResponseSchema
>

export const GetDeploymentReachabilityResponseSchema = Schema.Struct({
  deploymentInfo: Schema.optionalKey(DeploymentInfoSchema),
  reachability: Schema.optionalKey(
    Schema.Literals([
      'DEPLOYMENT_REACHABILITY_UNSPECIFIED',
      'DEPLOYMENT_REACHABILITY_REACHABLE',
      'DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
      'DEPLOYMENT_REACHABILITY_UNREACHABLE',
    ]),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type GetDeploymentReachabilityResponse = Schema.Schema.Type<
  typeof GetDeploymentReachabilityResponseSchema
>

export const GetNexusEndpointResponseSchema = Schema.Struct({
  endpoint: Schema.optionalKey(EndpointSchema),
})

export type GetNexusEndpointResponse = Schema.Schema.Type<typeof GetNexusEndpointResponseSchema>

export const GetSystemInfoResponseCapabilitiesSchema = Schema.Struct({
  signalAndQueryHeader: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if signal and query headers are supported.' }),
  ),
  internalErrorDifferentiation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
    }),
  ),
  activityFailureIncludeHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if RespondActivityTaskFailed API supports including heartbeat details',
    }),
  ),
  supportsSchedules: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Supports scheduled workflow features.' }),
  ),
  encodedFailureAttributes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
    }),
  ),
  buildIdBasedVersioning: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
    }),
  ),
  upsertMemo: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if server supports upserting workflow memo' }),
  ),
  eagerWorkflowStart: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
    }),
  ),
  sdkMetadata: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
    }),
  ),
  countGroupByExecutionStatus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the server supports count group by execution status',
    }),
  ),
  nexus: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
    }),
  ),
  serverScaledDeployments: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
    }),
  ),
}).annotate({ description: 'System capability details.' })

export type GetSystemInfoResponseCapabilities = Schema.Schema.Type<
  typeof GetSystemInfoResponseCapabilitiesSchema
>

export const GetSystemInfoResponseSchema = Schema.Struct({
  serverVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the server.' }),
  ),
  capabilities: Schema.optionalKey(
    GetSystemInfoResponseCapabilitiesSchema.annotate({
      description: 'All capabilities the system supports.',
    }),
  ),
})

export type GetSystemInfoResponse = Schema.Schema.Type<typeof GetSystemInfoResponseSchema>

export const GetWorkerBuildIdCompatibilityResponseSchema = Schema.Struct({
  majorVersionSets: Schema.optionalKey(
    Schema.Array(CompatibleVersionSetSchema).annotate({
      description:
        'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release]' })

export type GetWorkerBuildIdCompatibilityResponse = Schema.Schema.Type<
  typeof GetWorkerBuildIdCompatibilityResponseSchema
>

export const GetWorkerTaskReachabilityResponseSchema = Schema.Struct({
  buildIdReachability: Schema.optionalKey(
    Schema.Array(BuildIdReachabilitySchema).annotate({
      description:
        "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.' })

export type GetWorkerTaskReachabilityResponse = Schema.Schema.Type<
  typeof GetWorkerTaskReachabilityResponseSchema
>

export const TimestampedBuildIdAssignmentRuleSchema = Schema.Struct({
  rule: Schema.optionalKey(BuildIdAssignmentRuleSchema),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TimestampedBuildIdAssignmentRule = Schema.Schema.Type<
  typeof TimestampedBuildIdAssignmentRuleSchema
>

export const TimestampedCompatibleBuildIdRedirectRuleSchema = Schema.Struct({
  rule: Schema.optionalKey(CompatibleBuildIdRedirectRuleSchema),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type TimestampedCompatibleBuildIdRedirectRule = Schema.Schema.Type<
  typeof TimestampedCompatibleBuildIdRedirectRuleSchema
>

export const GetWorkerVersioningRulesResponseSchema = Schema.Struct({
  assignmentRules: Schema.optionalKey(Schema.Array(TimestampedBuildIdAssignmentRuleSchema)),
  compatibleRedirectRules: Schema.optionalKey(
    Schema.Array(TimestampedCompatibleBuildIdRedirectRuleSchema),
  ),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release]' })

export type GetWorkerVersioningRulesResponse = Schema.Schema.Type<
  typeof GetWorkerVersioningRulesResponseSchema
>

export const PrincipalSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Low-cardinality category of the principal (e.g., "jwt", "users").',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier within that category (e.g., sub JWT claim, email address).',
    }),
  ),
}).annotate({
  description:
    'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
})

export type Principal = Schema.Schema.Type<typeof PrincipalSchema>

export const InheritedAutoUpgradeInfoSchema = Schema.Struct({
  sourceDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description: 'The source deployment version of the parent/previous workflow.',
    }),
  ),
  sourceDeploymentRevisionNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The revision number of the source deployment version of the parent/previous workflow.',
    }),
  ),
  continueAsNewInitialVersioningBehavior: Schema.optionalKey(
    Schema.Literals([
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
    ]).annotate({
      description:
        'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
    }),
  ),
}).annotate({
  description:
    'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
})

export type InheritedAutoUpgradeInfo = Schema.Schema.Type<typeof InheritedAutoUpgradeInfoSchema>

export const WorkflowExecutionStartedEventAttributesSchema = Schema.Struct({
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  parentWorkflowNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
    }),
  ),
  parentWorkflowNamespaceId: Schema.optionalKey(Schema.String),
  parentWorkflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'Contains information about parent workflow execution that initiated the child workflow these attributes belong to.\n If the workflow these attributes belong to is not a child workflow of any other execution, this field will not be populated.',
    }),
  ),
  parentInitiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'EventID of the child execution initiated event in parent workflow',
    }),
  ),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'SDK will deserialize this and provide it as arguments to the workflow function',
    }),
  ),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task.',
    }),
  ),
  continuedExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
    }),
  ),
  initiator: Schema.optionalKey(
    Schema.Literals([
      'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
      'CONTINUE_AS_NEW_INITIATOR_RETRY',
      'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
    ]),
  ),
  continuedFailure: Schema.optionalKey(FailureSchema),
  lastCompletionResult: Schema.optionalKey(PayloadsSchema),
  originalExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity of the client who requested this execution' }),
  ),
  firstExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
    }),
  ),
  retryPolicy: Schema.optionalKey(RetryPolicySchema),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Starting at 1, the number of times we have tried to execute this workflow',
    }),
  ),
  workflowExecutionExpirationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
    }),
  ),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this workflow runs on a cron schedule, it will appear here',
    }),
  ),
  firstWorkflowTaskBackoff: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
    }),
  ),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  prevAutoResetPoints: Schema.optionalKey(ResetPointsSchema),
  header: Schema.optionalKey(HeaderSchema),
  parentInitiatedEventVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({ description: 'This field is new in 1.21.' }),
  ),
  sourceVersionStamp: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'If this workflow intends to use anything other than the current overall default version for\n the queue, then we include it here.\n Deprecated. [cleanup-experimental-wv]',
    }),
  ),
  completionCallbacks: Schema.optionalKey(
    Schema.Array(CallbackSchema).annotate({
      description: 'Completion callbacks attached when this workflow was started.',
    }),
  ),
  rootWorkflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n   1. A workflow without parent workflow is its own root workflow.\n   2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n When the workflow is its own root workflow, then root_workflow_execution is nil.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.',
    }),
  ),
  inheritedBuildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        "Versioning override applied to this workflow when it was started.\n Children, crons, retries, and continue-as-new will inherit source run's override if pinned\n and if the new workflow's Task Queue belongs to the override version.",
    }),
  ),
  parentPinnedWorkerDeploymentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
  inheritedPinnedVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        "If present, the new workflow should start on this version with pinned base behavior.\n Child of pinned parent will inherit the parent's version if the Child's Task Queue belongs to that version.\n\n A new run initiated by workflow ContinueAsNew of pinned run, will inherit the previous run's version if the\n new run's Task Queue belongs to that version.\n\n A new run initiated by workflow Cron will never inherit.\n\n A new run initiated by workflow Retry will only inherit if the retried run is effectively pinned at the time\n of retry, and the retried run inherited a pinned version when it started (ie. it is a child of a pinned\n parent, or a CaN of a pinned run, and is running on a Task Queue in the inherited version).\n\n Pinned override is inherited if Task Queue of new run is compatible with the override version.\n Override is inherited separately and takes precedence over inherited base version.\n\n Note: This field is mutually exclusive with inherited_auto_upgrade_info.\n Additionaly, versioning_override, if present, overrides this field during routing decisions.",
    }),
  ),
  inheritedAutoUpgradeInfo: Schema.optionalKey(
    InheritedAutoUpgradeInfoSchema.annotate({
      description:
        "If present, the new workflow begins with AutoUpgrade behavior. Before dispatching the\n first workflow task, this field is set to the deployment version on which the parent/\n previous run was operating. This inheritance only happens when the task queues belong to\n the same deployment version. The first workflow task will then be dispatched to either\n this inherited deployment version, or the current deployment version of the task queue's\n Deployment. After the first workflow task, the effective behavior depends on worker-sent\n values in subsequent workflow tasks.\n\n Inheritance rules:\n   - ContinueAsNew and child workflows: inherit AutoUpgrade behavior and deployment version\n   - Cron: never inherits\n   - Retry: inherits only if the retried run is effectively AutoUpgrade at the time of\n     retry, and inherited AutoUpgrade behavior when it started (i.e. it is a child of an\n     AutoUpgrade parent or ContinueAsNew of an AutoUpgrade run, running on the same\n     deployment as the parent/previous run)\n\n Additional notes:\n - This field is mutually exclusive with `inherited_pinned_version`.\n - `versioning_override`, if present, overrides this field during routing decisions.\n - SDK implementations do not interact with this field and is only used internally by\n   the server to ensure task routing correctness.",
    }),
  ),
  eagerExecutionAccepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
    }),
  ),
  declinedTargetVersionUpgrade: Schema.optionalKey(
    DeclinedTargetVersionUpgradeSchema.annotate({
      description:
        'During a previous run of this workflow, the server may have notified the SDK\n that the Target Worker Deployment Version changed, but the SDK declined to\n upgrade (e.g., by continuing-as-new with PINNED behavior). This field records\n the target version that was declined.\n\n This is a wrapper message to distinguish "never declined" (nil wrapper) from\n "declined an unversioned target" (non-nil wrapper with nil deployment_version).\n\n Used internally by the server during continue-as-new and retry.\n Should not be read or interpreted by SDKs.',
    }),
  ),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description:
        'Initial time-skipping configuration for this workflow execution, recorded at start time.\n This may have been set explicitly via the start workflow request, or propagated from a\n parent/previous execution.\n\n The configuration may be updated after start via UpdateWorkflowExecutionOptions, which\n will be reflected in the WorkflowExecutionOptionsUpdatedEvent.',
    }),
  ),
  initialSkippedDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
    }),
  ),
}).annotate({ description: 'Always the first event in workflow history' })

export type WorkflowExecutionStartedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = Schema.Struct({
  result: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized result of workflow completion (ie: The return value of the workflow function)',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  newExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If another run is started by cron, this contains the new run id.',
    }),
  ),
})

export type WorkflowExecutionCompletedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const WorkflowExecutionFailedEventAttributesSchema = Schema.Struct({
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'Serialized result of workflow failure (ex: An exception thrown, or error returned)',
    }),
  ),
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  newExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    }),
  ),
})

export type WorkflowExecutionFailedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimedOutEventAttributesSchema = Schema.Struct({
  retryState: Schema.optionalKey(
    Schema.Literals([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  ),
  newExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If another run is started by cron or retry, this contains the new run id.',
    }),
  ),
})

export type WorkflowExecutionTimedOutEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowTaskScheduledEventAttributesSchema = Schema.Struct({
  taskQueue: Schema.optionalKey(
    TaskQueueSchema.annotate({
      description:
        'The task queue this workflow task was enqueued in, which could be a normal or sticky queue',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Starting at 1, how many attempts there have been to complete this task',
    }),
  ),
})

export type WorkflowTaskScheduledEventAttributes = Schema.Schema.Type<
  typeof WorkflowTaskScheduledEventAttributesSchema
>

export const WorkflowTaskStartedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity of the worker who picked up this task' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
    }),
  ),
  suggestContinueAsNew: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
    }),
  ),
  suggestContinueAsNewReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED',
        'SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE',
        'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS',
        'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES',
      ]),
    ).annotate({
      description:
        'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
    }),
  ),
  targetWorkerDeploymentVersionChanged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
    }),
  ),
  historySizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
  buildIdRedirectCounter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type WorkflowTaskStartedEventAttributes = Schema.Schema.Type<
  typeof WorkflowTaskStartedEventAttributesSchema
>

export const WorkflowTaskCompletedMetadataSchema = Schema.Struct({
  coreUsedFlags: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isUint32())).annotate({
      description:
        "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    }),
  ),
  langUsedFlags: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isUint32())).annotate({
      description:
        "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
    }),
  ),
  sdkName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
    }),
  ),
})

export type WorkflowTaskCompletedMetadata = Schema.Schema.Type<
  typeof WorkflowTaskCompletedMetadataSchema
>

export const MeteringMetadataSchema = Schema.Struct({
  nonfirstLocalActivityExecutionAttempts: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
    }),
  ),
}).annotate({ description: 'Metadata relevant for metering purposes' })

export type MeteringMetadata = Schema.Schema.Type<typeof MeteringMetadataSchema>

export const WorkflowTaskCompletedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identity of the worker who completed this task' }),
  ),
  binaryChecksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. Use `deployment_version` and `versioning_behavior` instead.',
    }),
  ),
  sdkMetadata: Schema.optionalKey(
    WorkflowTaskCompletedMetadataSchema.annotate({
      description:
        'Data the SDK wishes to record for itself, but server need not interpret, and does not\n directly impact workflow state.',
    }),
  ),
  meteringMetadata: Schema.optionalKey(
    MeteringMetadataSchema.annotate({
      description:
        'Local usage data sent during workflow task completion and recorded here for posterity',
    }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        "The deployment that completed this task. May or may not be set for unversioned workers,\n depending on whether a value is sent by the SDK. This value updates workflow execution's\n `versioning_info.deployment`.\n Deprecated. Replaced with `deployment_version`.",
    }),
  ),
  versioningBehavior: Schema.optionalKey(
    Schema.Literals([
      'VERSIONING_BEHAVIOR_UNSPECIFIED',
      'VERSIONING_BEHAVIOR_PINNED',
      'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
    ]).annotate({
      description:
        "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
    }),
  ),
  workerDeploymentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
    }),
  ),
  workerDeploymentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
    }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.deployment_version`.",
    }),
  ),
})

export type WorkflowTaskCompletedEventAttributes = Schema.Schema.Type<
  typeof WorkflowTaskCompletedEventAttributesSchema
>

export const WorkflowTaskTimedOutEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  timeoutType: Schema.optionalKey(
    Schema.Literals([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ]),
  ),
})

export type WorkflowTaskTimedOutEventAttributes = Schema.Schema.Type<
  typeof WorkflowTaskTimedOutEventAttributesSchema
>

export const WorkflowTaskFailedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to',
    }),
  ),
  cause: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  failure: Schema.optionalKey(FailureSchema.annotate({ description: 'The failure details' })),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
    }),
  ),
  baseRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The original run id of the workflow. For reset workflow.',
    }),
  ),
  newRunId: Schema.optionalKey(
    Schema.String.annotate({ description: 'If the workflow is being reset, the new run id.' }),
  ),
  forkEventVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
    }),
  ),
  binaryChecksum: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
    }),
  ),
})

export type WorkflowTaskFailedEventAttributes = Schema.Schema.Type<
  typeof WorkflowTaskFailedEventAttributesSchema
>

export const TimerStartedEventAttributesSchema = Schema.Struct({
  timerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The worker/user assigned id for this timer' }),
  ),
  startToFireTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export type TimerStartedEventAttributes = Schema.Schema.Type<
  typeof TimerStartedEventAttributesSchema
>

export const TimerFiredEventAttributesSchema = Schema.Struct({
  timerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `TIMER_STARTED` event itself' }),
  ),
})

export type TimerFiredEventAttributes = Schema.Schema.Type<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = Schema.Struct({
  timerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will match the `timer_id` from `TIMER_STARTED` event for this timer',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the `TIMER_STARTED` event itself' }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the worker who requested this cancel' }),
  ),
})

export type TimerCanceledEventAttributes = Schema.Schema.Type<
  typeof TimerCanceledEventAttributesSchema
>

export const MarkerRecordedEventAttributesSchema = Schema.Struct({
  markerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Record(Schema.String, PayloadsSchema).annotate({
      description: 'Serialized information recorded in the marker',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  header: Schema.optionalKey(HeaderSchema),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'Some uses of markers, like a local activity, could "fail". If they did that is recorded here.',
    }),
  ),
})

export type MarkerRecordedEventAttributes = Schema.Schema.Type<
  typeof MarkerRecordedEventAttributesSchema
>

export const WorkflowExecutionSignaledEventAttributesSchema = Schema.Struct({
  signalName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name/type of the signal to fire' }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Will be deserialized and provided as argument(s) to the signal handler',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker/client who sent this signal' }),
  ),
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description:
        'Headers that were passed by the sender of the signal and copied by temporal\n server into the workflow task.',
    }),
  ),
  skipGenerateWorkflowTask: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated. This field is never respected and should always be set to false.',
    }),
  ),
  externalWorkflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'When signal origin is a workflow execution, this field is set.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
    }),
  ),
})

export type WorkflowExecutionSignaledEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'User/client provided reason for termination' }),
  ),
  details: Schema.optionalKey(PayloadsSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the client who requested termination' }),
  ),
})

export type WorkflowExecutionTerminatedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.String.annotate({ description: 'User provided reason for requesting cancellation' }),
  ),
  externalInitiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
    }),
  ),
  externalWorkflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'id of the worker or client who requested this cancel' }),
  ),
})

export type WorkflowExecutionCancelRequestedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = Schema.Struct({
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  details: Schema.optionalKey(PayloadsSchema),
})

export type WorkflowExecutionCanceledEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = Schema.Struct({
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  childWorkflowOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for requesting the cancellation' }),
  ),
})

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = Schema.Schema.Type<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.Literals([
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ]),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
    }),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
})

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = Schema.Schema.Type<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = Schema.Struct({
  newExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The run ID of the new workflow started by this continue-as-new',
    }),
  ),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  input: Schema.optionalKey(PayloadsSchema),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  backoffStartInterval: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
    }),
  ),
  initiator: Schema.optionalKey(
    Schema.Literals([
      'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
      'CONTINUE_AS_NEW_INITIATOR_RETRY',
      'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
    ]),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        "Deprecated. If a workflow's retry policy would cause a new run to start when the current one\n has failed, this field would be populated with that failure. Now (when supported by server\n and sdk) the final event will be `WORKFLOW_EXECUTION_FAILED` with `new_execution_run_id` set.",
    }),
  ),
  lastCompletionResult: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'The result from the most recent completed run of this workflow. The SDK surfaces this to the\n new run via APIs such as `GetLastCompletionResult`.',
    }),
  ),
  header: Schema.optionalKey(HeaderSchema),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  inheritBuildId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
    }),
  ),
  initialVersioningBehavior: Schema.optionalKey(
    Schema.Literals([
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
    ]).annotate({
      description:
        'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
    }),
  ),
})

export type WorkflowExecutionContinuedAsNewEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  input: Schema.optionalKey(PayloadsSchema),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task.',
    }),
  ),
  parentClosePolicy: Schema.optionalKey(
    Schema.Literals([
      'PARENT_CLOSE_POLICY_UNSPECIFIED',
      'PARENT_CLOSE_POLICY_TERMINATE',
      'PARENT_CLOSE_POLICY_ABANDON',
      'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
    ]).annotate({ description: 'Default: PARENT_CLOSE_POLICY_TERMINATE.' }),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  workflowIdReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ]).annotate({ description: 'Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.' }),
  ),
  retryPolicy: Schema.optionalKey(RetryPolicySchema),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If this child runs on a cron schedule, it will appear here',
    }),
  ),
  header: Schema.optionalKey(HeaderSchema),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  inheritBuildId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description: 'The propagated time-skipping configuration for the child workflow.',
    }),
  ),
  initialSkippedDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Propagate the duration skipped to the child workflow.',
    }),
  ),
})

export type StartChildWorkflowExecutionInitiatedEventAttributes = Schema.Schema.Type<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  cause: Schema.optionalKey(
    Schema.Literals([
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ]),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  initiatedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
})

export type StartChildWorkflowExecutionFailedEventAttributes = Schema.Schema.Type<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = Schema.Struct({
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  signalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'name/type of the signal to fire in the external workflow',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized arguments to provide to the signal handler',
    }),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  childWorkflowOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
    }),
  ),
  header: Schema.optionalKey(HeaderSchema),
})

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = Schema.Schema.Type<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = Schema.Struct({
  cause: Schema.optionalKey(
    Schema.Literals([
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED',
    ]),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
    }),
  ),
  namespaceId: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  initiatedEventId: Schema.optionalKey(Schema.String),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
})

export type SignalExternalWorkflowExecutionFailedEventAttributes = Schema.Schema.Type<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const UpsertWorkflowSearchAttributesEventAttributesSchema = Schema.Struct({
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
})

export type UpsertWorkflowSearchAttributesEventAttributes = Schema.Schema.Type<
  typeof UpsertWorkflowSearchAttributesEventAttributesSchema
>

export const MetaSchema = Schema.Struct({
  updateId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An ID with workflow-scoped uniqueness for this Update.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string identifying the agent that requested this Update.',
    }),
  ),
}).annotate({ description: 'Metadata about a Workflow Update.' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const InputSchema = Schema.Struct({
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description:
        'Headers that are passed with the Update from the requesting entity.\n These can include things like auth or tracing tokens.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Update handler to invoke on the target Workflow.',
    }),
  ),
  args: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'The arguments to pass to the named Update handler.' }),
  ),
})

export type Input = Schema.Schema.Type<typeof InputSchema>

export const RequestSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema),
  input: Schema.optionalKey(InputSchema),
}).annotate({ description: 'The client request that triggers a Workflow Update.' })

export type Request = Schema.Schema.Type<typeof RequestSchema>

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = Schema.Struct({
  protocolInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The instance ID of the update protocol that generated this event.',
    }),
  ),
  acceptedRequestMessageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    }),
  ),
  acceptedRequestSequencingEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event ID used to sequence the original request message.',
    }),
  ),
  acceptedRequest: Schema.optionalKey(
    RequestSchema.annotate({
      description:
        'The message payload of the original request message that initiated this\n update.',
    }),
  ),
})

export type WorkflowExecutionUpdateAcceptedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionUpdateAcceptedEventAttributesSchema
>

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = Schema.Struct({
  protocolInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The instance ID of the update protocol that generated this event.',
    }),
  ),
  rejectedRequestMessageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
    }),
  ),
  rejectedRequestSequencingEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event ID used to sequence the original request message.',
    }),
  ),
  rejectedRequest: Schema.optionalKey(
    RequestSchema.annotate({
      description:
        'The message payload of the original request message that initiated this\n update.',
    }),
  ),
  failure: Schema.optionalKey(FailureSchema.annotate({ description: 'The cause of rejection.' })),
})

export type WorkflowExecutionUpdateRejectedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionUpdateRejectedEventAttributesSchema
>

export const OutcomeSchema = Schema.Struct({
  success: Schema.optionalKey(PayloadsSchema),
  failure: Schema.optionalKey(FailureSchema),
}).annotate({ description: 'The outcome of a Workflow Update: success or failure.' })

export type Outcome = Schema.Schema.Type<typeof OutcomeSchema>

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = Schema.Struct({
  meta: Schema.optionalKey(MetaSchema.annotate({ description: 'The metadata about this update.' })),
  acceptedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event ID indicating the acceptance of this update.',
    }),
  ),
  outcome: Schema.optionalKey(
    OutcomeSchema.annotate({
      description: 'The outcome of executing the workflow update function.',
    }),
  ),
})

export type WorkflowExecutionUpdateCompletedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionUpdateCompletedEventAttributesSchema
>

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = Schema.Struct({
  newTaskQueue: Schema.optionalKey(Schema.String.annotate({ description: 'Not used.' })),
  newWorkflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Not used.',
    }),
  ),
  newWorkflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Not used.',
    }),
  ),
  newWorkflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Not used.',
    }),
  ),
  upsertedMemo: Schema.optionalKey(MemoSchema.annotate({ description: 'Not used.' })),
}).annotate({
  description:
    'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
})

export type WorkflowPropertiesModifiedExternallyEventAttributes = Schema.Schema.Type<
  typeof WorkflowPropertiesModifiedExternallyEventAttributesSchema
>

export const WorkflowPropertiesModifiedEventAttributesSchema = Schema.Struct({
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The `WORKFLOW_TASK_COMPLETED` event which this command was reported with',
    }),
  ),
  upsertedMemo: Schema.optionalKey(
    MemoSchema.annotate({
      description:
        'If set, update the workflow memo with the provided values. The values will be merged with\n the existing memo. If the user wants to delete values, a default/empty Payload should be\n used as the value for the key being deleted.',
    }),
  ),
})

export type WorkflowPropertiesModifiedEventAttributes = Schema.Schema.Type<
  typeof WorkflowPropertiesModifiedEventAttributesSchema
>

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = Schema.Struct({
  request: Schema.optionalKey(
    RequestSchema.annotate({ description: 'The update request associated with this event.' }),
  ),
  origin: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED',
      'UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY',
    ]).annotate({ description: 'An explanation of why this event was written to history.' }),
  ),
})

export type WorkflowExecutionUpdateAdmittedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionUpdateAdmittedEventAttributesSchema
>

export const NexusOperationScheduledEventAttributesSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Endpoint name, must exist in the endpoint registry.' }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  input: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Input for the operation. The server converts this into Nexus request content and the appropriate content headers\n internally when sending the StartOperation request. On the handler side, if it is also backed by Temporal, the\n content is transformed back to the original Payload stored in this event.',
    }),
  ),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
    }),
  ),
  nexusHeader: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
    }),
  ),
  endpointId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
}).annotate({
  description:
    'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
})

export type NexusOperationScheduledEventAttributes = Schema.Schema.Type<
  typeof NexusOperationScheduledEventAttributesSchema
>

export const NexusOperationStartedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID allocated at schedule time.' }),
  ),
  operationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
    }),
  ),
}).annotate({
  description:
    'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
})

export type NexusOperationStartedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationStartedEventAttributesSchema
>

export const NexusOperationCompletedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
    }),
  ),
  result: Schema.optionalKey(
    PayloadSchema.annotate({
      description:
        'Serialized result of the Nexus operation. The response of the Nexus handler.\n Delivered either via a completion callback or as a response to a synchronous operation.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID allocated at schedule time.' }),
  ),
}).annotate({ description: 'Nexus operation completed successfully.' })

export type NexusOperationCompletedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationCompletedEventAttributesSchema
>

export const NexusOperationFailedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
    }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'Failure details. A NexusOperationFailureInfo wrapping an ApplicationFailureInfo.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID allocated at schedule time.' }),
  ),
}).annotate({ description: 'Nexus operation failed.' })

export type NexusOperationFailedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationFailedEventAttributesSchema
>

export const NexusOperationCanceledEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
    }),
  ),
  failure: Schema.optionalKey(FailureSchema.annotate({ description: 'Cancellation details.' })),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID allocated at schedule time.' }),
  ),
}).annotate({
  description:
    'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
})

export type NexusOperationCanceledEventAttributes = Schema.Schema.Type<
  typeof NexusOperationCanceledEventAttributesSchema
>

export const NexusOperationTimedOutEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
    }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description: 'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The request ID allocated at schedule time.' }),
  ),
}).annotate({ description: 'Nexus operation timed out.' })

export type NexusOperationTimedOutEventAttributes = Schema.Schema.Type<
  typeof NexusOperationTimedOutEventAttributesSchema
>

export const NexusOperationCancelRequestedEventAttributesSchema = Schema.Struct({
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
})

export type NexusOperationCancelRequestedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = Schema.Struct({
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'Versioning override upserted in this event.\n Ignored if nil or if unset_versioning_override is true.',
    }),
  ),
  unsetVersioningOverride: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Versioning override removed in this event.' }),
  ),
  attachedRequestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
    }),
  ),
  attachedCompletionCallbacks: Schema.optionalKey(
    Schema.Array(CallbackSchema).annotate({
      description: 'Completion callbacks attached to the running workflow execution.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The identity of the client who initiated the request that created this event.',
    }),
  ),
  priority: Schema.optionalKey(
    PrioritySchema.annotate({
      description:
        'Priority override upserted in this event. Represents the full priority; not just partial fields.\n Ignored if nil.',
    }),
  ),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description:
        'If set, the time-skipping configuration was changed. Contains the full updated configuration.',
    }),
  ),
})

export type WorkflowExecutionOptionsUpdatedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionOptionsUpdatedEventAttributesSchema
>

export const NexusOperationCancelRequestCompletedEventAttributesSchema = Schema.Struct({
  requestedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
})

export type NexusOperationCancelRequestCompletedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationCancelRequestCompletedEventAttributesSchema
>

export const NexusOperationCancelRequestFailedEventAttributesSchema = Schema.Struct({
  requestedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.',
    }),
  ),
  workflowTaskCompletedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
    }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description: 'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
    }),
  ),
  scheduledEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
    }),
  ),
})

export type NexusOperationCancelRequestFailedEventAttributes = Schema.Schema.Type<
  typeof NexusOperationCancelRequestFailedEventAttributesSchema
>

export const WorkflowExecutionPausedEventAttributesSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who paused the workflow execution.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for pausing the workflow execution.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request ID of the request that paused the workflow execution.',
    }),
  ),
}).annotate({
  description: 'Attributes for an event marking that a workflow execution was paused.',
})

export type WorkflowExecutionPausedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionPausedEventAttributesSchema
>

export const WorkflowExecutionUnpausedEventAttributesSchema = Schema.Struct({
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who unpaused the workflow execution.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for unpausing the workflow execution.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The request ID of the request that unpaused the workflow execution.',
    }),
  ),
}).annotate({
  description: 'Attributes for an event marking that a workflow execution was unpaused.',
})

export type WorkflowExecutionUnpausedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionUnpausedEventAttributesSchema
>

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = Schema.Struct({
  targetTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The virtual time after time skipping was applied.' }),
  ),
  disabledAfterBound: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
    }),
  ),
  wallClockTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The wall-clock time when the time-skipping state changed event was generated.',
    }),
  ),
}).annotate({
  description:
    'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
})

export type WorkflowExecutionTimeSkippingTransitionedEventAttributes = Schema.Schema.Type<
  typeof WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema
>

export const HistoryEventSchema = Schema.Struct({
  eventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Monotonically increasing event number, starts at 1.' }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
    }),
  ),
  taskId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
    }),
  ),
  workerMayIgnore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
    }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        "Metadata on the event. This is often carried over from commands and client calls. Most events\n won't have this information, and how this information is used is dependent upon the interface\n that reads it.\n\n Current well-known uses:\n  * workflow_execution_started_event_attributes - summary and details from start workflow.\n  * timer_started_event_attributes - summary represents an identifier for the timer for use by\n    user interfaces.",
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description:
        "Links to related entities, such as the entity that started this event's workflow.",
    }),
  ),
  principal: Schema.optionalKey(
    PrincipalSchema.annotate({
      description: 'Server-computed authenticated caller identity associated with this event.',
    }),
  ),
  workflowExecutionStartedEventAttributes: Schema.optionalKey(
    WorkflowExecutionStartedEventAttributesSchema,
  ),
  workflowExecutionCompletedEventAttributes: Schema.optionalKey(
    WorkflowExecutionCompletedEventAttributesSchema,
  ),
  workflowExecutionFailedEventAttributes: Schema.optionalKey(
    WorkflowExecutionFailedEventAttributesSchema,
  ),
  workflowExecutionTimedOutEventAttributes: Schema.optionalKey(
    WorkflowExecutionTimedOutEventAttributesSchema,
  ),
  workflowTaskScheduledEventAttributes: Schema.optionalKey(
    WorkflowTaskScheduledEventAttributesSchema,
  ),
  workflowTaskStartedEventAttributes: Schema.optionalKey(WorkflowTaskStartedEventAttributesSchema),
  workflowTaskCompletedEventAttributes: Schema.optionalKey(
    WorkflowTaskCompletedEventAttributesSchema,
  ),
  workflowTaskTimedOutEventAttributes: Schema.optionalKey(
    WorkflowTaskTimedOutEventAttributesSchema,
  ),
  workflowTaskFailedEventAttributes: Schema.optionalKey(WorkflowTaskFailedEventAttributesSchema),
  activityTaskScheduledEventAttributes: Schema.optionalKey(
    ActivityTaskScheduledEventAttributesSchema,
  ),
  activityTaskStartedEventAttributes: Schema.optionalKey(ActivityTaskStartedEventAttributesSchema),
  activityTaskCompletedEventAttributes: Schema.optionalKey(
    ActivityTaskCompletedEventAttributesSchema,
  ),
  activityTaskFailedEventAttributes: Schema.optionalKey(ActivityTaskFailedEventAttributesSchema),
  activityTaskTimedOutEventAttributes: Schema.optionalKey(
    ActivityTaskTimedOutEventAttributesSchema,
  ),
  timerStartedEventAttributes: Schema.optionalKey(TimerStartedEventAttributesSchema),
  timerFiredEventAttributes: Schema.optionalKey(TimerFiredEventAttributesSchema),
  activityTaskCancelRequestedEventAttributes: Schema.optionalKey(
    ActivityTaskCancelRequestedEventAttributesSchema,
  ),
  activityTaskCanceledEventAttributes: Schema.optionalKey(
    ActivityTaskCanceledEventAttributesSchema,
  ),
  timerCanceledEventAttributes: Schema.optionalKey(TimerCanceledEventAttributesSchema),
  markerRecordedEventAttributes: Schema.optionalKey(MarkerRecordedEventAttributesSchema),
  workflowExecutionSignaledEventAttributes: Schema.optionalKey(
    WorkflowExecutionSignaledEventAttributesSchema,
  ),
  workflowExecutionTerminatedEventAttributes: Schema.optionalKey(
    WorkflowExecutionTerminatedEventAttributesSchema,
  ),
  workflowExecutionCancelRequestedEventAttributes: Schema.optionalKey(
    WorkflowExecutionCancelRequestedEventAttributesSchema,
  ),
  workflowExecutionCanceledEventAttributes: Schema.optionalKey(
    WorkflowExecutionCanceledEventAttributesSchema,
  ),
  requestCancelExternalWorkflowExecutionInitiatedEventAttributes: Schema.optionalKey(
    RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
  ),
  requestCancelExternalWorkflowExecutionFailedEventAttributes: Schema.optionalKey(
    RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
  ),
  externalWorkflowExecutionCancelRequestedEventAttributes: Schema.optionalKey(
    ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
  ),
  workflowExecutionContinuedAsNewEventAttributes: Schema.optionalKey(
    WorkflowExecutionContinuedAsNewEventAttributesSchema,
  ),
  startChildWorkflowExecutionInitiatedEventAttributes: Schema.optionalKey(
    StartChildWorkflowExecutionInitiatedEventAttributesSchema,
  ),
  startChildWorkflowExecutionFailedEventAttributes: Schema.optionalKey(
    StartChildWorkflowExecutionFailedEventAttributesSchema,
  ),
  childWorkflowExecutionStartedEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionStartedEventAttributesSchema,
  ),
  childWorkflowExecutionCompletedEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionCompletedEventAttributesSchema,
  ),
  childWorkflowExecutionFailedEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionFailedEventAttributesSchema,
  ),
  childWorkflowExecutionCanceledEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionCanceledEventAttributesSchema,
  ),
  childWorkflowExecutionTimedOutEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionTimedOutEventAttributesSchema,
  ),
  childWorkflowExecutionTerminatedEventAttributes: Schema.optionalKey(
    ChildWorkflowExecutionTerminatedEventAttributesSchema,
  ),
  signalExternalWorkflowExecutionInitiatedEventAttributes: Schema.optionalKey(
    SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
  ),
  signalExternalWorkflowExecutionFailedEventAttributes: Schema.optionalKey(
    SignalExternalWorkflowExecutionFailedEventAttributesSchema,
  ),
  externalWorkflowExecutionSignaledEventAttributes: Schema.optionalKey(
    ExternalWorkflowExecutionSignaledEventAttributesSchema,
  ),
  upsertWorkflowSearchAttributesEventAttributes: Schema.optionalKey(
    UpsertWorkflowSearchAttributesEventAttributesSchema,
  ),
  workflowExecutionUpdateAcceptedEventAttributes: Schema.optionalKey(
    WorkflowExecutionUpdateAcceptedEventAttributesSchema,
  ),
  workflowExecutionUpdateRejectedEventAttributes: Schema.optionalKey(
    WorkflowExecutionUpdateRejectedEventAttributesSchema,
  ),
  workflowExecutionUpdateCompletedEventAttributes: Schema.optionalKey(
    WorkflowExecutionUpdateCompletedEventAttributesSchema,
  ),
  workflowPropertiesModifiedExternallyEventAttributes: Schema.optionalKey(
    WorkflowPropertiesModifiedExternallyEventAttributesSchema,
  ),
  activityPropertiesModifiedExternallyEventAttributes: Schema.optionalKey(
    ActivityPropertiesModifiedExternallyEventAttributesSchema,
  ),
  workflowPropertiesModifiedEventAttributes: Schema.optionalKey(
    WorkflowPropertiesModifiedEventAttributesSchema,
  ),
  workflowExecutionUpdateAdmittedEventAttributes: Schema.optionalKey(
    WorkflowExecutionUpdateAdmittedEventAttributesSchema,
  ),
  nexusOperationScheduledEventAttributes: Schema.optionalKey(
    NexusOperationScheduledEventAttributesSchema,
  ),
  nexusOperationStartedEventAttributes: Schema.optionalKey(
    NexusOperationStartedEventAttributesSchema,
  ),
  nexusOperationCompletedEventAttributes: Schema.optionalKey(
    NexusOperationCompletedEventAttributesSchema,
  ),
  nexusOperationFailedEventAttributes: Schema.optionalKey(
    NexusOperationFailedEventAttributesSchema,
  ),
  nexusOperationCanceledEventAttributes: Schema.optionalKey(
    NexusOperationCanceledEventAttributesSchema,
  ),
  nexusOperationTimedOutEventAttributes: Schema.optionalKey(
    NexusOperationTimedOutEventAttributesSchema,
  ),
  nexusOperationCancelRequestedEventAttributes: Schema.optionalKey(
    NexusOperationCancelRequestedEventAttributesSchema,
  ),
  workflowExecutionOptionsUpdatedEventAttributes: Schema.optionalKey(
    WorkflowExecutionOptionsUpdatedEventAttributesSchema,
  ),
  nexusOperationCancelRequestCompletedEventAttributes: Schema.optionalKey(
    NexusOperationCancelRequestCompletedEventAttributesSchema,
  ),
  nexusOperationCancelRequestFailedEventAttributes: Schema.optionalKey(
    NexusOperationCancelRequestFailedEventAttributesSchema,
  ),
  workflowExecutionPausedEventAttributes: Schema.optionalKey(
    WorkflowExecutionPausedEventAttributesSchema,
  ),
  workflowExecutionUnpausedEventAttributes: Schema.optionalKey(
    WorkflowExecutionUnpausedEventAttributesSchema,
  ),
  workflowExecutionTimeSkippingTransitionedEventAttributes: Schema.optionalKey(
    WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
  ),
}).annotate({
  description:
    'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
})

export type HistoryEvent = Schema.Schema.Type<typeof HistoryEventSchema>

export const HistorySchema = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(HistoryEventSchema)),
})

export type History = Schema.Schema.Type<typeof HistorySchema>

export const GetWorkflowExecutionHistoryResponseSchema = Schema.Struct({
  history: Schema.optionalKey(HistorySchema),
  rawHistory: Schema.optionalKey(
    Schema.Array(DataBlobSchema).annotate({
      description:
        'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Will be set if there are more history events than were included in this response',
    }),
  ),
  archived: Schema.optionalKey(Schema.Boolean),
})

export type GetWorkflowExecutionHistoryResponse = Schema.Schema.Type<
  typeof GetWorkflowExecutionHistoryResponseSchema
>

export const GetWorkflowExecutionHistoryReverseResponseSchema = Schema.Struct({
  history: Schema.optionalKey(HistorySchema),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Will be set if there are more history events than were included in this response',
    }),
  ),
})

export type GetWorkflowExecutionHistoryReverseResponse = Schema.Schema.Type<
  typeof GetWorkflowExecutionHistoryReverseResponseSchema
>

export const GoogleProtobufAnySchema = Schema.Struct({
  '@type': Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the serialized message.' }),
  ),
}).annotate({
  description:
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
})

export type GoogleProtobufAny = Schema.Schema.Type<typeof GoogleProtobufAnySchema>

export const ListActivityExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(Schema.Array(ActivityExecutionListInfoSchema)),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to use to fetch the next page. If empty, there is no next page.',
    }),
  ),
})

export type ListActivityExecutionsResponse = Schema.Schema.Type<
  typeof ListActivityExecutionsResponseSchema
>

export const ListArchivedWorkflowExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(Schema.Array(WorkflowExecutionInfoSchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListArchivedWorkflowExecutionsResponse = Schema.Schema.Type<
  typeof ListArchivedWorkflowExecutionsResponseSchema
>

export const ListBatchOperationsResponseSchema = Schema.Struct({
  operationInfo: Schema.optionalKey(
    Schema.Array(BatchOperationInfoSchema).annotate({
      description: 'BatchOperationInfo contains the basic info about batch operation',
    }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListBatchOperationsResponse = Schema.Schema.Type<
  typeof ListBatchOperationsResponseSchema
>

export const ListDeploymentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String),
  deployments: Schema.optionalKey(Schema.Array(DeploymentListInfoSchema)),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type ListDeploymentsResponse = Schema.Schema.Type<typeof ListDeploymentsResponseSchema>

export const ListNamespacesResponseSchema = Schema.Struct({
  namespaces: Schema.optionalKey(Schema.Array(DescribeNamespaceResponseSchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListNamespacesResponse = Schema.Schema.Type<typeof ListNamespacesResponseSchema>

export const ListNexusEndpointsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Token for getting the next page.' }),
  ),
  endpoints: Schema.optionalKey(Schema.Array(EndpointSchema)),
})

export type ListNexusEndpointsResponse = Schema.Schema.Type<typeof ListNexusEndpointsResponseSchema>

export const NexusOperationExecutionListInfoSchema = Schema.Struct({
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier of this operation within its namespace along with run ID (below).',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The run ID of the standalone Nexus operation.' }),
  ),
  endpoint: Schema.optionalKey(Schema.String.annotate({ description: 'Endpoint name.' })),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  scheduleTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time the operation was originally scheduled via a StartNexusOperation request.',
    }),
  ),
  closeTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
      'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
      'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
      'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
      'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
      'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
      'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
    ]).annotate({
      description:
        'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
    }),
  ),
  searchAttributes: Schema.optionalKey(
    SearchAttributesSchema.annotate({ description: 'Search attributes from the start request.' }),
  ),
  stateTransitionCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Updated on terminal status.' }),
  ),
  executionDuration: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
    }),
  ),
}).annotate({
  description:
    'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
})

export type NexusOperationExecutionListInfo = Schema.Schema.Type<
  typeof NexusOperationExecutionListInfoSchema
>

export const ListNexusOperationExecutionsResponseSchema = Schema.Struct({
  operations: Schema.optionalKey(Schema.Array(NexusOperationExecutionListInfoSchema)),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token to use to fetch the next page. If empty, there is no next page.',
    }),
  ),
})

export type ListNexusOperationExecutionsResponse = Schema.Schema.Type<
  typeof ListNexusOperationExecutionsResponseSchema
>

export const ListScheduleMatchingTimesResponseSchema = Schema.Struct({
  startTime: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type ListScheduleMatchingTimesResponse = Schema.Schema.Type<
  typeof ListScheduleMatchingTimesResponseSchema
>

export const ScheduleListInfoSchema = Schema.Struct({
  spec: Schema.optionalKey(
    ScheduleSpecSchema.annotate({
      description: 'From spec:\n Some fields are dropped from this copy of spec: timezone_data',
    }),
  ),
  workflowType: Schema.optionalKey(
    WorkflowTypeSchema.annotate({
      description:
        "From action:\n Action is a oneof field, but we need to encode this in JSON and oneof fields don't work\n well with JSON. If action is start_workflow, this is set:",
    }),
  ),
  notes: Schema.optionalKey(Schema.String.annotate({ description: 'From state:' })),
  paused: Schema.optionalKey(Schema.Boolean),
  recentActions: Schema.optionalKey(
    Schema.Array(ScheduleActionResultSchema).annotate({
      description: 'From info (maybe fewer entries):',
    }),
  ),
  futureActionTimes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({
  description:
    "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
})

export type ScheduleListInfo = Schema.Schema.Type<typeof ScheduleListInfoSchema>

export const ScheduleListEntrySchema = Schema.Struct({
  scheduleId: Schema.optionalKey(Schema.String),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  info: Schema.optionalKey(ScheduleListInfoSchema),
}).annotate({ description: 'ScheduleListEntry is returned by ListSchedules.' })

export type ScheduleListEntry = Schema.Schema.Type<typeof ScheduleListEntrySchema>

export const ListSchedulesResponseSchema = Schema.Struct({
  schedules: Schema.optionalKey(Schema.Array(ScheduleListEntrySchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListSchedulesResponse = Schema.Schema.Type<typeof ListSchedulesResponseSchema>

export const ListSearchAttributesResponseSchema = Schema.Struct({
  customAttributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Literals([
        'INDEXED_VALUE_TYPE_UNSPECIFIED',
        'INDEXED_VALUE_TYPE_TEXT',
        'INDEXED_VALUE_TYPE_KEYWORD',
        'INDEXED_VALUE_TYPE_INT',
        'INDEXED_VALUE_TYPE_DOUBLE',
        'INDEXED_VALUE_TYPE_BOOL',
        'INDEXED_VALUE_TYPE_DATETIME',
        'INDEXED_VALUE_TYPE_KEYWORD_LIST',
      ]),
    ).annotate({
      description:
        'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
    }),
  ),
  systemAttributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Literals([
        'INDEXED_VALUE_TYPE_UNSPECIFIED',
        'INDEXED_VALUE_TYPE_TEXT',
        'INDEXED_VALUE_TYPE_KEYWORD',
        'INDEXED_VALUE_TYPE_INT',
        'INDEXED_VALUE_TYPE_DOUBLE',
        'INDEXED_VALUE_TYPE_BOOL',
        'INDEXED_VALUE_TYPE_DATETIME',
        'INDEXED_VALUE_TYPE_KEYWORD_LIST',
      ]),
    ).annotate({
      description:
        'Mapping between system (predefined) search attribute name to its IndexedValueType.',
    }),
  ),
  storageSchema: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Mapping from the attribute name to the visibility storage native type.',
    }),
  ),
})

export type ListSearchAttributesResponse = Schema.Schema.Type<
  typeof ListSearchAttributesResponseSchema
>

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  createTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  routingConfig: Schema.optionalKey(RoutingConfigSchema),
  latestVersionSummary: Schema.optionalKey(
    WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.annotate({
      description: 'Summary of the version that was added most recently in the Worker Deployment.',
    }),
  ),
  currentVersionSummary: Schema.optionalKey(
    WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.annotate({
      description: 'Summary of the current version of the Worker Deployment.',
    }),
  ),
  rampingVersionSummary: Schema.optionalKey(
    WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema.annotate({
      description: 'Summary of the ramping version of the Worker Deployment.',
    }),
  ),
}).annotate({ description: 'A subset of WorkerDeploymentInfo' })

export type ListWorkerDeploymentsResponseWorkerDeploymentSummary = Schema.Schema.Type<
  typeof ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema
>

export const ListWorkerDeploymentsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(Schema.String),
  workerDeployments: Schema.optionalKey(
    Schema.Array(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema).annotate({
      description: 'The list of worker deployments.',
    }),
  ),
})

export type ListWorkerDeploymentsResponse = Schema.Schema.Type<
  typeof ListWorkerDeploymentsResponseSchema
>

export const WorkerListInfoSchema = Schema.Struct({
  workerInstanceKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
    }),
  ),
  workerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
    }),
  ),
  taskQueue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Task queue this worker is polling for tasks.' }),
  ),
  deploymentVersion: Schema.optionalKey(WorkerDeploymentVersionSchema),
  sdkName: Schema.optionalKey(Schema.String),
  sdkVersion: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKER_STATUS_UNSPECIFIED',
      'WORKER_STATUS_RUNNING',
      'WORKER_STATUS_SHUTTING_DOWN',
      'WORKER_STATUS_SHUTDOWN',
    ]).annotate({ description: 'Worker status. Defined by SDK.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
    }),
  ),
  hostName: Schema.optionalKey(Schema.String.annotate({ description: 'Worker host identifier.' })),
  workerGroupingKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
    }),
  ),
  processId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
    }),
  ),
  plugins: Schema.optionalKey(
    Schema.Array(PluginInfoSchema).annotate({
      description: 'Plugins currently in use by this SDK.',
    }),
  ),
  drivers: Schema.optionalKey(
    Schema.Array(StorageDriverInfoSchema).annotate({
      description: 'Storage drivers in use by this SDK.',
    }),
  ),
}).annotate({
  description:
    'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
})

export type WorkerListInfo = Schema.Schema.Type<typeof WorkerListInfoSchema>

export const ListWorkersResponseSchema = Schema.Struct({
  workersInfo: Schema.optionalKey(
    Schema.Array(WorkerInfoSchema).annotate({
      description:
        'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
    }),
  ),
  workers: Schema.optionalKey(
    Schema.Array(WorkerListInfoSchema).annotate({ description: 'Limited worker information.' }),
  ),
  nextPageToken: Schema.optionalKey(Schema.String.annotate({ description: 'Next page token' })),
})

export type ListWorkersResponse = Schema.Schema.Type<typeof ListWorkersResponseSchema>

export const ListWorkflowExecutionsResponseSchema = Schema.Struct({
  executions: Schema.optionalKey(Schema.Array(WorkflowExecutionInfoSchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListWorkflowExecutionsResponse = Schema.Schema.Type<
  typeof ListWorkflowExecutionsResponseSchema
>

export const ListWorkflowRulesResponseSchema = Schema.Struct({
  rules: Schema.optionalKey(Schema.Array(WorkflowRuleSchema)),
  nextPageToken: Schema.optionalKey(Schema.String),
})

export type ListWorkflowRulesResponse = Schema.Schema.Type<typeof ListWorkflowRulesResponseSchema>

export const MessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'An ID for this specific message.' }),
  ),
  protocolInstanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifies the specific instance of a protocol to which this message\n belongs.',
    }),
  ),
  eventId: Schema.optionalKey(Schema.String),
  commandIndex: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(
    GoogleProtobufAnySchema.annotate({
      description:
        'The opaque data carried by this message. The protocol type can be\n extracted from the package name of the message carried inside the Any.',
    }),
  ),
}).annotate({
  description:
    '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const OnConflictOptionsSchema = Schema.Struct({
  attachRequestId: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Attaches the request ID to the running execution.' }),
  ),
  attachCompletionCallbacks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Attaches the completion callbacks to the running execution.',
    }),
  ),
  attachLinks: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Attaches the links to the running execution.' }),
  ),
}).annotate({
  description:
    'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
})

export type OnConflictOptions = Schema.Schema.Type<typeof OnConflictOptionsSchema>

export const PatchScheduleRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace of the schedule to patch.' }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the schedule to patch.' }),
  ),
  patch: Schema.optionalKey(SchedulePatchSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    }),
  ),
})

export type PatchScheduleRequest = Schema.Schema.Type<typeof PatchScheduleRequestSchema>

export const PatchScheduleResponseSchema = Schema.Struct({})

export type PatchScheduleResponse = Schema.Schema.Type<typeof PatchScheduleResponseSchema>

export const PauseActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the activity to target.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Run ID of the workflow or standalone activity.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to pause the activity.' }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe pause requests.' }),
  ),
})

export type PauseActivityExecutionRequest = Schema.Schema.Type<
  typeof PauseActivityExecutionRequestSchema
>

export const PauseActivityExecutionResponseSchema = Schema.Struct({})

export type PauseActivityExecutionResponse = Schema.Schema.Type<
  typeof PauseActivityExecutionResponseSchema
>

export const PauseActivityRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  execution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'Execution info of the workflow which scheduled this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only the activity with this ID will be paused.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to pause the activity.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe pause requests.' }),
  ),
}).annotate({ description: 'Deprecated. Use `PauseActivityExecutionRequest`.' })

export type PauseActivityRequest = Schema.Schema.Type<typeof PauseActivityRequestSchema>

export const PauseActivityResponseSchema = Schema.Struct({}).annotate({
  description: 'Deprecated. Use `PauseActivityExecutionResponse`.',
})

export type PauseActivityResponse = Schema.Schema.Type<typeof PauseActivityResponseSchema>

export const PauseWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace of the workflow to pause.' }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the workflow execution to be paused. Required.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to pause the workflow execution.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
    }),
  ),
}).annotate({ description: 'Request to pause a workflow execution.' })

export type PauseWorkflowExecutionRequest = Schema.Schema.Type<
  typeof PauseWorkflowExecutionRequestSchema
>

export const PauseWorkflowExecutionResponseSchema = Schema.Struct({}).annotate({
  description: 'Response to a successful PauseWorkflowExecution request.',
})

export type PauseWorkflowExecutionResponse = Schema.Schema.Type<
  typeof PauseWorkflowExecutionResponseSchema
>

export const PayloadExternalPayloadDetailsSchema = Schema.Struct({
  sizeBytes: Schema.optionalKey(
    Schema.String.annotate({ description: 'Size in bytes of the externally stored payload' }),
  ),
}).annotate({ description: 'Describes an externally stored object referenced by this payload.' })

export type PayloadExternalPayloadDetails = Schema.Schema.Type<
  typeof PayloadExternalPayloadDetailsSchema
>

export const PollActivityExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the activity, useful when run_id was not specified in the request.',
    }),
  ),
  outcome: Schema.optionalKey(ActivityExecutionOutcomeSchema),
})

export type PollActivityExecutionResponse = Schema.Schema.Type<
  typeof PollActivityExecutionResponseSchema
>

export const PollNexusOperationExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the operation, useful when run_id was not specified in the request.',
    }),
  ),
  waitStage: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
      'NEXUS_OPERATION_WAIT_STAGE_STARTED',
      'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
    ]).annotate({
      description:
        'The current stage of the operation. May be more advanced than the stage requested in the poll.',
    }),
  ),
  operationToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
    }),
  ),
  result: Schema.optionalKey(
    PayloadSchema.annotate({ description: 'The result if the operation completed successfully.' }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({
      description: 'The failure if the operation completed unsuccessfully.',
    }),
  ),
})

export type PollNexusOperationExecutionResponse = Schema.Schema.Type<
  typeof PollNexusOperationExecutionResponseSchema
>

export const WorkflowQuerySchema = Schema.Struct({
  queryType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The workflow-author-defined identifier of the query. Typically a function name.',
    }),
  ),
  queryArgs: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized arguments that will be provided to the query handler.',
    }),
  ),
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description:
        'Headers that were passed by the caller of the query and copied by temporal\n server into the workflow task.',
    }),
  ),
}).annotate({ description: 'See https://docs.temporal.io/docs/concepts/queries/' })

export type WorkflowQuery = Schema.Schema.Type<typeof WorkflowQuerySchema>

export const PollerScalingDecisionSchema = Schema.Struct({
  pollRequestDeltaSuggestion: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
    }),
  ),
}).annotate({
  description:
    'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
})

export type PollerScalingDecision = Schema.Schema.Type<typeof PollerScalingDecisionSchema>

export const PollerGroupInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type PollerGroupInfo = Schema.Schema.Type<typeof PollerGroupInfoSchema>

export const PollWorkflowTaskQueueResponseSchema = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A unique identifier for this task' }),
  ),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  previousStartedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
    }),
  ),
  startedEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
    }),
  ),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Starting at 1, the number of attempts to complete this task by any worker.',
    }),
  ),
  backlogCountHint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
    }),
  ),
  history: Schema.optionalKey(
    HistorySchema.annotate({
      description:
        'The history for this workflow, which will either be complete or partial. Partial histories\n are sent to workers who have signaled that they are using a sticky queue when completing\n a workflow task.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
    }),
  ),
  query: Schema.optionalKey(
    WorkflowQuerySchema.annotate({
      description:
        'Legacy queries appear in this field. The query must be responded to via\n `RespondQueryTaskCompleted`. If the workflow is already closed (queries are permitted on\n closed workflows) then the `history` field will be populated with the entire history. It\n may also be populated if this task originates on a non-sticky queue.',
    }),
  ),
  workflowExecutionTaskQueue: Schema.optionalKey(
    TaskQueueSchema.annotate({
      description:
        'The task queue this task originated from, which will always be the original non-sticky name\n for the queue, even if this response came from polling a sticky queue.',
    }),
  ),
  scheduledTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When this task was scheduled by the server' }),
  ),
  startedTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the current workflow task started event was generated, meaning the current attempt.',
    }),
  ),
  queries: Schema.optionalKey(
    Schema.Record(Schema.String, WorkflowQuerySchema).annotate({
      description:
        'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(MessageSchema).annotate({
      description: 'Protocol messages piggybacking on a WFT as a transport',
    }),
  ),
  pollerScalingDecision: Schema.optionalKey(
    PollerScalingDecisionSchema.annotate({
      description: 'Server-advised information the SDK may use to adjust its poller count.',
    }),
  ),
  pollerGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
    }),
  ),
  pollerGroupInfos: Schema.optionalKey(
    Schema.Array(PollerGroupInfoSchema).annotate({
      description:
        'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
    }),
  ),
})

export type PollWorkflowTaskQueueResponse = Schema.Schema.Type<
  typeof PollWorkflowTaskQueueResponseSchema
>

export const QueryRejectedSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ]),
  ),
})

export type QueryRejected = Schema.Schema.Type<typeof QueryRejectedSchema>

export const QueryWorkflowRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  execution: Schema.optionalKey(WorkflowExecutionSchema),
  query: Schema.optionalKey(WorkflowQuerySchema),
  queryRejectCondition: Schema.optionalKey(
    Schema.Literals([
      'QUERY_REJECT_CONDITION_UNSPECIFIED',
      'QUERY_REJECT_CONDITION_NONE',
      'QUERY_REJECT_CONDITION_NOT_OPEN',
      'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
    ]).annotate({
      description:
        'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
    }),
  ),
})

export type QueryWorkflowRequest = Schema.Schema.Type<typeof QueryWorkflowRequestSchema>

export const QueryWorkflowResponseSchema = Schema.Struct({
  queryResult: Schema.optionalKey(PayloadsSchema),
  queryRejected: Schema.optionalKey(QueryRejectedSchema),
})

export type QueryWorkflowResponse = Schema.Schema.Type<typeof QueryWorkflowResponseSchema>

export const RecordActivityTaskHeartbeatByIdRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the activity we're heartbeating" }),
  ),
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Arbitrary data, of which the most recent call is kept, to store for this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export type RecordActivityTaskHeartbeatByIdRequest = Schema.Schema.Type<
  typeof RecordActivityTaskHeartbeatByIdRequestSchema
>

export const RecordActivityTaskHeartbeatByIdResponseSchema = Schema.Struct({
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    }),
  ),
  activityPaused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Will be set to true if the activity is paused.' }),
  ),
  activityReset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    }),
  ),
})

export type RecordActivityTaskHeartbeatByIdResponse = Schema.Schema.Type<
  typeof RecordActivityTaskHeartbeatByIdResponseSchema
>

export const RecordActivityTaskHeartbeatRequestSchema = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task token as received in `PollActivityTaskQueueResponse`',
    }),
  ),
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Arbitrary data, of which the most recent call is kept, to store for this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  namespace: Schema.optionalKey(Schema.String),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
})

export type RecordActivityTaskHeartbeatRequest = Schema.Schema.Type<
  typeof RecordActivityTaskHeartbeatRequestSchema
>

export const RecordActivityTaskHeartbeatResponseSchema = Schema.Struct({
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
    }),
  ),
  activityPaused: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Will be set to true if the activity is paused.' }),
  ),
  activityReset: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
    }),
  ),
})

export type RecordActivityTaskHeartbeatResponse = Schema.Schema.Type<
  typeof RecordActivityTaskHeartbeatResponseSchema
>

export const RecordWorkerHeartbeatRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace this worker belongs to.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  workerHeartbeat: Schema.optionalKey(Schema.Array(WorkerHeartbeatSchema)),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource ID for routing. Contains the worker grouping key.',
    }),
  ),
})

export type RecordWorkerHeartbeatRequest = Schema.Schema.Type<
  typeof RecordWorkerHeartbeatRequestSchema
>

export const RecordWorkerHeartbeatResponseSchema = Schema.Struct({})

export type RecordWorkerHeartbeatResponse = Schema.Schema.Type<
  typeof RecordWorkerHeartbeatResponseSchema
>

export const RegisterNamespaceRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  ownerEmail: Schema.optionalKey(Schema.String),
  workflowExecutionRetentionPeriod: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
  ),
  clusters: Schema.optionalKey(Schema.Array(ClusterReplicationConfigSchema)),
  activeClusterName: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'A key-value map for any customized purpose.',
    }),
  ),
  securityToken: Schema.optionalKey(Schema.String),
  isGlobalNamespace: Schema.optionalKey(Schema.Boolean),
  historyArchivalState: Schema.optionalKey(
    Schema.Literals([
      'ARCHIVAL_STATE_UNSPECIFIED',
      'ARCHIVAL_STATE_DISABLED',
      'ARCHIVAL_STATE_ENABLED',
    ]).annotate({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    }),
  ),
  historyArchivalUri: Schema.optionalKey(Schema.String),
  visibilityArchivalState: Schema.optionalKey(
    Schema.Literals([
      'ARCHIVAL_STATE_UNSPECIFIED',
      'ARCHIVAL_STATE_DISABLED',
      'ARCHIVAL_STATE_ENABLED',
    ]).annotate({
      description:
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
    }),
  ),
  visibilityArchivalUri: Schema.optionalKey(Schema.String),
})

export type RegisterNamespaceRequest = Schema.Schema.Type<typeof RegisterNamespaceRequestSchema>

export const RegisterNamespaceResponseSchema = Schema.Struct({})

export type RegisterNamespaceResponse = Schema.Schema.Type<typeof RegisterNamespaceResponseSchema>

export const RequestCancelActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  activityId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Activity run ID, targets the latest run if run_id is empty.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe cancellation requests.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
    }),
  ),
})

export type RequestCancelActivityExecutionRequest = Schema.Schema.Type<
  typeof RequestCancelActivityExecutionRequestSchema
>

export const RequestCancelActivityExecutionResponseSchema = Schema.Struct({})

export type RequestCancelActivityExecutionResponse = Schema.Schema.Type<
  typeof RequestCancelActivityExecutionResponseSchema
>

export const RequestCancelNexusOperationExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  operationId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Operation run ID, targets the latest run if empty.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe cancellation requests.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
    }),
  ),
})

export type RequestCancelNexusOperationExecutionRequest = Schema.Schema.Type<
  typeof RequestCancelNexusOperationExecutionRequestSchema
>

export const RequestCancelNexusOperationExecutionResponseSchema = Schema.Struct({})

export type RequestCancelNexusOperationExecutionResponse = Schema.Schema.Type<
  typeof RequestCancelNexusOperationExecutionResponseSchema
>

export const RequestCancelWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe cancellation requests' }),
  ),
  firstExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for requesting the cancellation' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links to be associated with the WorkflowExecutionCanceled event.',
    }),
  ),
})

export type RequestCancelWorkflowExecutionRequest = Schema.Schema.Type<
  typeof RequestCancelWorkflowExecutionRequestSchema
>

export const RequestCancelWorkflowExecutionResponseSchema = Schema.Struct({})

export type RequestCancelWorkflowExecutionResponse = Schema.Schema.Type<
  typeof RequestCancelWorkflowExecutionResponseSchema
>

export const ResetActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the activity to target.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Run ID of the workflow or standalone activity.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
    }),
  ),
  keepPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If activity is paused, it will remain paused after reset',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    }),
  ),
  restoreOriginalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export type ResetActivityExecutionRequest = Schema.Schema.Type<
  typeof ResetActivityExecutionRequestSchema
>

export const ResetActivityExecutionResponseSchema = Schema.Struct({})

export type ResetActivityExecutionResponse = Schema.Schema.Type<
  typeof ResetActivityExecutionResponseSchema
>

export const ResetActivityRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  execution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'Execution info of the workflow which scheduled this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only activity with this ID will be reset.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reset all running activities with of this type.' }),
  ),
  matchAll: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Reset all running activities.' }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
    }),
  ),
  keepPaused: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If activity is paused, it will remain paused after reset',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
    }),
  ),
  restoreOriginalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
    }),
  ),
}).annotate({
  description:
    'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
})

export type ResetActivityRequest = Schema.Schema.Type<typeof ResetActivityRequestSchema>

export const ResetActivityResponseSchema = Schema.Struct({}).annotate({
  description: 'Deprecated. Use `ResetActivityExecutionRequest`.',
})

export type ResetActivityResponse = Schema.Schema.Type<typeof ResetActivityResponseSchema>

export const ResetWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
    }),
  ),
  reason: Schema.optionalKey(Schema.String),
  workflowTaskFinishEventId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe reset requests' }),
  ),
  resetReapplyType: Schema.optionalKey(
    Schema.Literals([
      'RESET_REAPPLY_TYPE_UNSPECIFIED',
      'RESET_REAPPLY_TYPE_SIGNAL',
      'RESET_REAPPLY_TYPE_NONE',
      'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
    ]).annotate({ description: 'Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL' }),
  ),
  resetReapplyExcludeTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
        'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
        'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
        'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
      ]),
    ).annotate({ description: 'Event types not to be reapplied' }),
  ),
  postResetOperations: Schema.optionalKey(
    Schema.Array(PostResetOperationSchema).annotate({
      description:
        'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
})

export type ResetWorkflowExecutionRequest = Schema.Schema.Type<
  typeof ResetWorkflowExecutionRequestSchema
>

export const ResetWorkflowExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(Schema.String),
})

export type ResetWorkflowExecutionResponse = Schema.Schema.Type<
  typeof ResetWorkflowExecutionResponseSchema
>

export const RespondActivityTaskCanceledByIdRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the activity to confirm is cancelled' }),
  ),
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized additional information to attach to the cancellation',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  deploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description: 'Worker deployment options that user has set in the worker.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export type RespondActivityTaskCanceledByIdRequest = Schema.Schema.Type<
  typeof RespondActivityTaskCanceledByIdRequestSchema
>

export const RespondActivityTaskCanceledByIdResponseSchema = Schema.Struct({})

export type RespondActivityTaskCanceledByIdResponse = Schema.Schema.Type<
  typeof RespondActivityTaskCanceledByIdResponseSchema
>

export const RespondActivityTaskCanceledRequestSchema = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task token as received in `PollActivityTaskQueueResponse`',
    }),
  ),
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized additional information to attach to the cancellation',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  namespace: Schema.optionalKey(Schema.String),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
    }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
    }),
  ),
  deploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description: 'Worker deployment options that user has set in the worker.',
    }),
  ),
})

export type RespondActivityTaskCanceledRequest = Schema.Schema.Type<
  typeof RespondActivityTaskCanceledRequestSchema
>

export const RespondActivityTaskCanceledResponseSchema = Schema.Struct({})

export type RespondActivityTaskCanceledResponse = Schema.Schema.Type<
  typeof RespondActivityTaskCanceledResponseSchema
>

export const RespondActivityTaskCompletedByIdRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the activity to complete' }),
  ),
  result: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'The serialized result of activity execution' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export type RespondActivityTaskCompletedByIdRequest = Schema.Schema.Type<
  typeof RespondActivityTaskCompletedByIdRequestSchema
>

export const RespondActivityTaskCompletedByIdResponseSchema = Schema.Struct({})

export type RespondActivityTaskCompletedByIdResponse = Schema.Schema.Type<
  typeof RespondActivityTaskCompletedByIdResponseSchema
>

export const RespondActivityTaskCompletedRequestSchema = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task token as received in `PollActivityTaskQueueResponse`',
    }),
  ),
  result: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'The result of successfully executing the activity' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  namespace: Schema.optionalKey(Schema.String),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
    }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
    }),
  ),
  deploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description: 'Worker deployment options that user has set in the worker.',
    }),
  ),
})

export type RespondActivityTaskCompletedRequest = Schema.Schema.Type<
  typeof RespondActivityTaskCompletedRequestSchema
>

export const RespondActivityTaskCompletedResponseSchema = Schema.Struct({})

export type RespondActivityTaskCompletedResponse = Schema.Schema.Type<
  typeof RespondActivityTaskCompletedResponseSchema
>

export const RespondActivityTaskFailedByIdRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
    }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Id of the activity to fail' }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({ description: 'Detailed failure information' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  lastHeartbeatDetails: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Additional details to be stored as last activity heartbeat',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
    }),
  ),
})

export type RespondActivityTaskFailedByIdRequest = Schema.Schema.Type<
  typeof RespondActivityTaskFailedByIdRequestSchema
>

export const RespondActivityTaskFailedByIdResponseSchema = Schema.Struct({
  failures: Schema.optionalKey(
    Schema.Array(FailureSchema).annotate({
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    }),
  ),
})

export type RespondActivityTaskFailedByIdResponse = Schema.Schema.Type<
  typeof RespondActivityTaskFailedByIdResponseSchema
>

export const RespondActivityTaskFailedRequestSchema = Schema.Struct({
  taskToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The task token as received in `PollActivityTaskQueueResponse`',
    }),
  ),
  failure: Schema.optionalKey(
    FailureSchema.annotate({ description: 'Detailed failure information' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  namespace: Schema.optionalKey(Schema.String),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
    }),
  ),
  lastHeartbeatDetails: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Additional details to be stored as last activity heartbeat',
    }),
  ),
  workerVersion: Schema.optionalKey(
    WorkerVersionStampSchema.annotate({
      description:
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
    }),
  ),
  deployment: Schema.optionalKey(
    DeploymentSchema.annotate({
      description:
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
    }),
  ),
  deploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description: 'Worker deployment options that user has set in the worker.',
    }),
  ),
})

export type RespondActivityTaskFailedRequest = Schema.Schema.Type<
  typeof RespondActivityTaskFailedRequestSchema
>

export const RespondActivityTaskFailedResponseSchema = Schema.Struct({
  failures: Schema.optionalKey(
    Schema.Array(FailureSchema).annotate({
      description:
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
    }),
  ),
})

export type RespondActivityTaskFailedResponse = Schema.Schema.Type<
  typeof RespondActivityTaskFailedResponseSchema
>

export const UpdateDeploymentMetadataSchema = Schema.Struct({
  upsertEntries: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
  removeEntries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of keys to remove from the metadata.',
    }),
  ),
}).annotate({
  description:
    'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
})

export type UpdateDeploymentMetadata = Schema.Schema.Type<typeof UpdateDeploymentMetadataSchema>

export const SetCurrentDeploymentRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deployment: Schema.optionalKey(DeploymentSchema),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  updateMetadata: Schema.optionalKey(
    UpdateDeploymentMetadataSchema.annotate({
      description:
        'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type SetCurrentDeploymentRequest = Schema.Schema.Type<
  typeof SetCurrentDeploymentRequestSchema
>

export const SetCurrentDeploymentResponseSchema = Schema.Struct({
  currentDeploymentInfo: Schema.optionalKey(DeploymentInfoSchema),
  previousDeploymentInfo: Schema.optionalKey(
    DeploymentInfoSchema.annotate({
      description: 'Info of the deployment that was current before executing this operation.',
    }),
  ),
}).annotate({ description: '[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later' })

export type SetCurrentDeploymentResponse = Schema.Schema.Type<
  typeof SetCurrentDeploymentResponseSchema
>

export const SetWorkerDeploymentCurrentVersionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentName: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `build_id`.' }),
  ),
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
    }),
  ),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  ignoreMissingTaskQueues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
    }),
  ),
  allowNoPollers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
    }),
  ),
}).annotate({ description: 'Set/unset the Current Version of a Worker Deployment.' })

export type SetWorkerDeploymentCurrentVersionRequest = Schema.Schema.Type<
  typeof SetWorkerDeploymentCurrentVersionRequestSchema
>

export const SetWorkerDeploymentCurrentVersionResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `previous_deployment_version`.' }),
  ),
  previousDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'The version that was current before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Current version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
})

export type SetWorkerDeploymentCurrentVersionResponse = Schema.Schema.Type<
  typeof SetWorkerDeploymentCurrentVersionResponseSchema
>

export const SetWorkerDeploymentManagerRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentName: Schema.optionalKey(Schema.String),
  managerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Arbitrary value for `manager_identity`.\n Empty will unset the field.',
    }),
  ),
  self: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True will set `manager_identity` to `identity`.' }),
  ),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The identity of the client who initiated this request.',
    }),
  ),
}).annotate({ description: 'Update the ManagerIdentity of a Worker Deployment.' })

export type SetWorkerDeploymentManagerRequest = Schema.Schema.Type<
  typeof SetWorkerDeploymentManagerRequestSchema
>

export const SetWorkerDeploymentManagerResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousManagerIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
})

export type SetWorkerDeploymentManagerResponse = Schema.Schema.Type<
  typeof SetWorkerDeploymentManagerResponseSchema
>

export const SetWorkerDeploymentRampingVersionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentName: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `build_id`.' }),
  ),
  buildId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
    }),
  ),
  percentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ramp percentage to set. Valid range: [0,100].' }),
  ),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  ignoreMissingTaskQueues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
    }),
  ),
  allowNoPollers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
    }),
  ),
}).annotate({
  description: 'Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.',
})

export type SetWorkerDeploymentRampingVersionRequest = Schema.Schema.Type<
  typeof SetWorkerDeploymentRampingVersionRequestSchema
>

export const SetWorkerDeploymentRampingVersionResponseSchema = Schema.Struct({
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
    }),
  ),
  previousVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `previous_deployment_version`.' }),
  ),
  previousDeploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({
      description:
        'The version that was ramping before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
  previousPercentage: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
    }),
  ),
})

export type SetWorkerDeploymentRampingVersionResponse = Schema.Schema.Type<
  typeof SetWorkerDeploymentRampingVersionResponseSchema
>

export const SignalWithStartWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  taskQueue: Schema.optionalKey(
    TaskQueueSchema.annotate({
      description: 'The task queue to start this workflow on, if it will be started',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
    }),
  ),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Total workflow execution timeout including retries and continue as new',
    }),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe signal w/ start requests' }),
  ),
  workflowIdReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ]).annotate({
      description:
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
    }),
  ),
  workflowIdConflictPolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
      'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
      'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
    ]).annotate({
      description:
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
    }),
  ),
  signalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workflow author-defined name of the signal to send to the workflow',
    }),
  ),
  signalInput: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'Serialized value(s) to provide with the signal' }),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({ description: 'Retry policy for the workflow' }),
  ),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
    }),
  ),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  header: Schema.optionalKey(HeaderSchema),
  workflowStartDelay: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
    }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description:
        'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
    }),
  ),
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description: 'Time-skipping configuration. If not set, time skipping is disabled.',
    }),
  ),
})

export type SignalWithStartWorkflowExecutionRequest = Schema.Schema.Type<
  typeof SignalWithStartWorkflowExecutionRequestSchema
>

export const SignalWithStartWorkflowExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run id of the workflow that was started - or just signaled, if it was already running.',
    }),
  ),
  started: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, a new workflow was started.' }),
  ),
  signalLink: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
    }),
  ),
})

export type SignalWithStartWorkflowExecutionResponse = Schema.Schema.Type<
  typeof SignalWithStartWorkflowExecutionResponseSchema
>

export const SignalWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  signalName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The workflow author-defined name of the signal to send to the workflow',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({ description: 'Serialized value(s) to provide with the signal' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe sent signals' }),
  ),
  control: Schema.optionalKey(Schema.String.annotate({ description: 'Deprecated.' })),
  header: Schema.optionalKey(
    HeaderSchema.annotate({
      description:
        'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links to be associated with the WorkflowExecutionSignaled event.',
    }),
  ),
}).annotate({
  description:
    'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
})

export type SignalWorkflowExecutionRequest = Schema.Schema.Type<
  typeof SignalWorkflowExecutionRequestSchema
>

export const SignalWorkflowExecutionResponseSchema = Schema.Struct({
  link: Schema.optionalKey(
    LinkSchema.annotate({
      description:
        'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
    }),
  ),
})

export type SignalWorkflowExecutionResponse = Schema.Schema.Type<
  typeof SignalWorkflowExecutionResponseSchema
>

export const StartActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this start request. Typically UUIDv4.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
    }),
  ),
  activityType: Schema.optionalKey(
    ActivityTypeSchema.annotate({
      description:
        'The type of the activity, a string that corresponds to a registered activity on a worker.',
    }),
  ),
  taskQueue: Schema.optionalKey(
    TaskQueueSchema.annotate({ description: 'Task queue to schedule this activity on.' }),
  ),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  heartbeatTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Maximum permitted time between successful worker heartbeats.',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
    }),
  ),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized arguments to the activity. These are passed as arguments to the activity function.',
    }),
  ),
  idReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
      'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
    ]).annotate({
      description:
        'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
    }),
  ),
  idConflictPolicy: Schema.optionalKey(
    Schema.Literals([
      'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
      'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
      'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
    ]).annotate({
      description:
        'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
    }),
  ),
  searchAttributes: Schema.optionalKey(
    SearchAttributesSchema.annotate({ description: 'Search attributes for indexing.' }),
  ),
  header: Schema.optionalKey(
    HeaderSchema.annotate({ description: 'Header for context propagation and tracing purposes.' }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata.' })),
  completionCallbacks: Schema.optionalKey(
    Schema.Array(CallbackSchema).annotate({
      description:
        "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description:
        'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
    }),
  ),
  onConflictOptions: Schema.optionalKey(
    OnConflictOptionsSchema.annotate({
      description:
        'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
    }),
  ),
  startDelay: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
    }),
  ),
})

export type StartActivityExecutionRequest = Schema.Schema.Type<
  typeof StartActivityExecutionRequestSchema
>

export const StartActivityExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
    }),
  ),
  started: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, a new activity was started.' }),
  ),
  link: Schema.optionalKey(LinkSchema.annotate({ description: 'Link to the started activity.' })),
})

export type StartActivityExecutionResponse = Schema.Schema.Type<
  typeof StartActivityExecutionResponseSchema
>

export const StartBatchOperationRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace that contains the batch operation' }),
  ),
  visibilityQuery: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
    }),
  ),
  jobId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Job ID defines the unique ID for the batch job' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to perform the batch operation' }),
  ),
  executions: Schema.optionalKey(
    Schema.Array(WorkflowExecutionSchema).annotate({
      description:
        'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
    }),
  ),
  maxOperationsPerSecond: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
    }),
  ),
  terminationOperation: Schema.optionalKey(BatchOperationTerminationSchema),
  signalOperation: Schema.optionalKey(BatchOperationSignalSchema),
  cancellationOperation: Schema.optionalKey(BatchOperationCancellationSchema),
  deletionOperation: Schema.optionalKey(BatchOperationDeletionSchema),
  resetOperation: Schema.optionalKey(BatchOperationResetSchema),
  updateWorkflowOptionsOperation: Schema.optionalKey(
    BatchOperationUpdateWorkflowExecutionOptionsSchema,
  ),
  unpauseActivitiesOperation: Schema.optionalKey(BatchOperationUnpauseActivitiesSchema),
  resetActivitiesOperation: Schema.optionalKey(BatchOperationResetActivitiesSchema),
  updateActivityOptionsOperation: Schema.optionalKey(BatchOperationUpdateActivityOptionsSchema),
})

export type StartBatchOperationRequest = Schema.Schema.Type<typeof StartBatchOperationRequestSchema>

export const StartBatchOperationResponseSchema = Schema.Struct({})

export type StartBatchOperationResponse = Schema.Schema.Type<
  typeof StartBatchOperationResponseSchema
>

export const StartNexusOperationExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
    }),
  ),
  operationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
    }),
  ),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: "Endpoint name, resolved to a URL via the cluster's endpoint registry.",
    }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service name.' })),
  operation: Schema.optionalKey(Schema.String.annotate({ description: 'Operation name.' })),
  scheduleToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  scheduleToStartTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  startToCloseTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
    }),
  ),
  input: Schema.optionalKey(
    PayloadSchema.annotate({
      description: 'Serialized input to the operation. Passed as the request payload.',
    }),
  ),
  idReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
      'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
    ]).annotate({
      description:
        'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
    }),
  ),
  idConflictPolicy: Schema.optionalKey(
    Schema.Literals([
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
      'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
    ]).annotate({
      description:
        'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
    }),
  ),
  searchAttributes: Schema.optionalKey(
    SearchAttributesSchema.annotate({ description: 'Search attributes for indexing.' }),
  ),
  nexusHeader: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
    }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
    }),
  ),
})

export type StartNexusOperationExecutionRequest = Schema.Schema.Type<
  typeof StartNexusOperationExecutionRequestSchema
>

export const StartNexusOperationExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
    }),
  ),
  started: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, a new operation was started.' }),
  ),
})

export type StartNexusOperationExecutionResponse = Schema.Schema.Type<
  typeof StartNexusOperationExecutionResponseSchema
>

export const StartWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowId: Schema.optionalKey(Schema.String),
  workflowType: Schema.optionalKey(WorkflowTypeSchema),
  taskQueue: Schema.optionalKey(TaskQueueSchema),
  input: Schema.optionalKey(
    PayloadsSchema.annotate({
      description:
        'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
    }),
  ),
  workflowExecutionTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Total workflow execution timeout including retries and continue as new.',
    }),
  ),
  workflowRunTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow run.',
    }),
  ),
  workflowTaskTimeout: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description: 'Timeout of a single workflow task.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this start request. Typically UUIDv4.',
    }),
  ),
  workflowIdReusePolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
      'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
      'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
    ]).annotate({
      description:
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
    }),
  ),
  workflowIdConflictPolicy: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
      'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
      'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
      'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
    ]).annotate({
      description:
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
    }),
  ),
  retryPolicy: Schema.optionalKey(
    RetryPolicySchema.annotate({
      description:
        'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
    }),
  ),
  cronSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description: 'See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/',
    }),
  ),
  memo: Schema.optionalKey(MemoSchema),
  searchAttributes: Schema.optionalKey(SearchAttributesSchema),
  header: Schema.optionalKey(HeaderSchema),
  requestEagerExecution: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
    }),
  ),
  continuedFailure: Schema.optionalKey(
    FailureSchema.annotate({
      description:
        'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
    }),
  ),
  lastCompletionResult: Schema.optionalKey(PayloadsSchema),
  workflowStartDelay: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
    }),
  ),
  completionCallbacks: Schema.optionalKey(
    Schema.Array(CallbackSchema).annotate({
      description:
        "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
    }),
  ),
  userMetadata: Schema.optionalKey(
    UserMetadataSchema.annotate({
      description:
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({ description: 'Links to be associated with the workflow.' }),
  ),
  versioningOverride: Schema.optionalKey(
    VersioningOverrideSchema.annotate({
      description:
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
    }),
  ),
  onConflictOptions: Schema.optionalKey(
    OnConflictOptionsSchema.annotate({
      description:
        "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
    }),
  ),
  priority: Schema.optionalKey(PrioritySchema.annotate({ description: 'Priority metadata' })),
  eagerWorkerDeploymentOptions: Schema.optionalKey(
    WorkerDeploymentOptionsSchema.annotate({
      description:
        'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
    }),
  ),
  timeSkippingConfig: Schema.optionalKey(
    TimeSkippingConfigSchema.annotate({
      description: 'Time-skipping configuration. If not set, time skipping is disabled.',
    }),
  ),
})

export type StartWorkflowExecutionRequest = Schema.Schema.Type<
  typeof StartWorkflowExecutionRequestSchema
>

export const StartWorkflowExecutionResponseSchema = Schema.Struct({
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
    }),
  ),
  started: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If true, a new workflow was started.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'WORKFLOW_EXECUTION_STATUS_UNSPECIFIED',
      'WORKFLOW_EXECUTION_STATUS_RUNNING',
      'WORKFLOW_EXECUTION_STATUS_COMPLETED',
      'WORKFLOW_EXECUTION_STATUS_FAILED',
      'WORKFLOW_EXECUTION_STATUS_CANCELED',
      'WORKFLOW_EXECUTION_STATUS_TERMINATED',
      'WORKFLOW_EXECUTION_STATUS_CONTINUED_AS_NEW',
      'WORKFLOW_EXECUTION_STATUS_TIMED_OUT',
      'WORKFLOW_EXECUTION_STATUS_PAUSED',
    ]).annotate({
      description:
        'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
    }),
  ),
  eagerWorkflowTask: Schema.optionalKey(
    PollWorkflowTaskQueueResponseSchema.annotate({
      description:
        'When `request_eager_execution` is set on the `StartWorkflowExecutionRequest`, the server - if supported - will\n return the first workflow task to be eagerly executed.\n The caller is expected to have a worker available to process the task.',
    }),
  ),
  link: Schema.optionalKey(LinkSchema.annotate({ description: 'Link to the workflow event.' })),
})

export type StartWorkflowExecutionResponse = Schema.Schema.Type<
  typeof StartWorkflowExecutionResponseSchema
>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(GoogleProtobufAnySchema).annotate({
      description:
        'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const StopBatchOperationRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace that contains the batch operation' }),
  ),
  jobId: Schema.optionalKey(Schema.String.annotate({ description: 'Batch job id' })),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to stop a batch operation' }),
  ),
  identity: Schema.optionalKey(Schema.String.annotate({ description: 'Identity of the operator' })),
})

export type StopBatchOperationRequest = Schema.Schema.Type<typeof StopBatchOperationRequestSchema>

export const StopBatchOperationResponseSchema = Schema.Struct({})

export type StopBatchOperationResponse = Schema.Schema.Type<typeof StopBatchOperationResponseSchema>

export const TerminateActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  activityId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Activity run ID, targets the latest run if run_id is empty.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe termination requests.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
    }),
  ),
})

export type TerminateActivityExecutionRequest = Schema.Schema.Type<
  typeof TerminateActivityExecutionRequestSchema
>

export const TerminateActivityExecutionResponseSchema = Schema.Struct({})

export type TerminateActivityExecutionResponse = Schema.Schema.Type<
  typeof TerminateActivityExecutionResponseSchema
>

export const TerminateNexusOperationExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  operationId: Schema.optionalKey(Schema.String),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Operation run ID, targets the latest run if empty.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to de-dupe termination requests.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Reason for requesting the termination, recorded in the operation's result failure outcome.",
    }),
  ),
})

export type TerminateNexusOperationExecutionRequest = Schema.Schema.Type<
  typeof TerminateNexusOperationExecutionRequestSchema
>

export const TerminateNexusOperationExecutionResponseSchema = Schema.Struct({})

export type TerminateNexusOperationExecutionResponse = Schema.Schema.Type<
  typeof TerminateNexusOperationExecutionResponseSchema
>

export const TerminateWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  reason: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(
    PayloadsSchema.annotate({
      description: 'Serialized additional information to attach to the termination event',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({ description: 'The identity of the worker/client' }),
  ),
  firstExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(LinkSchema).annotate({
      description: 'Links to be associated with the WorkflowExecutionTerminated event.',
    }),
  ),
})

export type TerminateWorkflowExecutionRequest = Schema.Schema.Type<
  typeof TerminateWorkflowExecutionRequestSchema
>

export const TerminateWorkflowExecutionResponseSchema = Schema.Struct({})

export type TerminateWorkflowExecutionResponse = Schema.Schema.Type<
  typeof TerminateWorkflowExecutionResponseSchema
>

export const TriggerWorkflowRuleRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  execution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'Execution info of the workflow which scheduled this activity',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  spec: Schema.optionalKey(
    WorkflowRuleSpecSchema.annotate({
      description: 'Note: Rule ID and expiration date are not used in the trigger request.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request',
    }),
  ),
})

export type TriggerWorkflowRuleRequest = Schema.Schema.Type<typeof TriggerWorkflowRuleRequestSchema>

export const TriggerWorkflowRuleResponseSchema = Schema.Struct({
  applied: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
    }),
  ),
})

export type TriggerWorkflowRuleResponse = Schema.Schema.Type<
  typeof TriggerWorkflowRuleResponseSchema
>

export const UnpauseActivityExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the activity to target.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Run ID of the workflow or standalone activity.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  resetAttempts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Providing this flag will also reset the number of attempts.',
    }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Providing this flag will also reset the heartbeat details.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to unpause the activity.' }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, the activity will start at a random time within the specified jitter duration.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export type UnpauseActivityExecutionRequest = Schema.Schema.Type<
  typeof UnpauseActivityExecutionRequestSchema
>

export const UnpauseActivityExecutionResponseSchema = Schema.Struct({})

export type UnpauseActivityExecutionResponse = Schema.Schema.Type<
  typeof UnpauseActivityExecutionResponseSchema
>

export const UnpauseActivityRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity.',
    }),
  ),
  execution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'Execution info of the workflow which scheduled this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only the activity with this ID will be unpaused.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unpause all running activities with of this type.' }),
  ),
  unpauseAll: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Unpause all running activities.' }),
  ),
  resetAttempts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Providing this flag will also reset the number of attempts.',
    }),
  ),
  resetHeartbeat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Providing this flag will also reset the heartbeat details.',
    }),
  ),
  jitter: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)).annotate({
      description:
        'If set, the activity will start at a random time within the specified jitter duration.',
    }),
  ),
}).annotate({ description: 'Deprecated. Use `UnpauseActivityExecutionRequest`.' })

export type UnpauseActivityRequest = Schema.Schema.Type<typeof UnpauseActivityRequestSchema>

export const UnpauseActivityResponseSchema = Schema.Struct({}).annotate({
  description: 'Deprecated. Use `UnpauseActivityExecutionResponse`.',
})

export type UnpauseActivityResponse = Schema.Schema.Type<typeof UnpauseActivityResponseSchema>

export const UnpauseWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace of the workflow to unpause.' }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the workflow execution to be paused. Required.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason to unpause the workflow execution.' }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
    }),
  ),
})

export type UnpauseWorkflowExecutionRequest = Schema.Schema.Type<
  typeof UnpauseWorkflowExecutionRequestSchema
>

export const UnpauseWorkflowExecutionResponseSchema = Schema.Struct({}).annotate({
  description: 'Response to a successful UnpauseWorkflowExecution request.',
})

export type UnpauseWorkflowExecutionResponse = Schema.Schema.Type<
  typeof UnpauseWorkflowExecutionResponseSchema
>

export const UpdateActivityExecutionOptionsRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  workflowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
    }),
  ),
  activityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the activity to target.' }),
  ),
  runId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Run ID of the workflow or standalone activity.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request',
    }),
  ),
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({
      description: 'Activity options. Partial updates are accepted and controlled by update_mask',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Controls which fields from `activity_options` will be applied',
    }),
  ),
  restoreOriginal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
    }),
  ),
})

export type UpdateActivityExecutionOptionsRequest = Schema.Schema.Type<
  typeof UpdateActivityExecutionOptionsRequestSchema
>

export const UpdateActivityExecutionOptionsResponseSchema = Schema.Struct({
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({ description: 'Activity options after an update' }),
  ),
})

export type UpdateActivityExecutionOptionsResponse = Schema.Schema.Type<
  typeof UpdateActivityExecutionOptionsResponseSchema
>

export const UpdateActivityOptionsRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Namespace of the workflow which scheduled this activity',
    }),
  ),
  execution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description: 'Execution info of the workflow which scheduled this activity',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request',
    }),
  ),
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({
      description: 'Activity options. Partial updates are accepted and controlled by update_mask',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Controls which fields from `activity_options` will be applied',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only activity with this ID will be updated.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Update all running activities of this type.' }),
  ),
  matchAll: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Update all running activities.' }),
  ),
  restoreOriginal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
    }),
  ),
}).annotate({
  description:
    'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
})

export type UpdateActivityOptionsRequest = Schema.Schema.Type<
  typeof UpdateActivityOptionsRequestSchema
>

export const UpdateActivityOptionsResponseSchema = Schema.Struct({
  activityOptions: Schema.optionalKey(
    ActivityOptionsSchema.annotate({ description: 'Activity options after an update' }),
  ),
}).annotate({ description: 'Deprecated. Use `UpdateActivityExecutionOptionsResponse`.' })

export type UpdateActivityOptionsResponse = Schema.Schema.Type<
  typeof UpdateActivityOptionsResponseSchema
>

export const UpdateNamespaceInfoSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  ownerEmail: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'NAMESPACE_STATE_UNSPECIFIED',
      'NAMESPACE_STATE_REGISTERED',
      'NAMESPACE_STATE_DEPRECATED',
      'NAMESPACE_STATE_DELETED',
    ]).annotate({
      description:
        'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
    }),
  ),
})

export type UpdateNamespaceInfo = Schema.Schema.Type<typeof UpdateNamespaceInfoSchema>

export const UpdateNamespaceRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  updateInfo: Schema.optionalKey(UpdateNamespaceInfoSchema),
  config: Schema.optionalKey(NamespaceConfigSchema),
  replicationConfig: Schema.optionalKey(NamespaceReplicationConfigSchema),
  securityToken: Schema.optionalKey(Schema.String),
  deleteBadBinary: Schema.optionalKey(Schema.String),
  promoteNamespace: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
    }),
  ),
})

export type UpdateNamespaceRequest = Schema.Schema.Type<typeof UpdateNamespaceRequestSchema>

export const UpdateNamespaceResponseSchema = Schema.Struct({
  namespaceInfo: Schema.optionalKey(NamespaceInfoSchema),
  config: Schema.optionalKey(NamespaceConfigSchema),
  replicationConfig: Schema.optionalKey(NamespaceReplicationConfigSchema),
  failoverVersion: Schema.optionalKey(Schema.String),
  isGlobalNamespace: Schema.optionalKey(Schema.Boolean),
})

export type UpdateNamespaceResponse = Schema.Schema.Type<typeof UpdateNamespaceResponseSchema>

export const UpdateNexusEndpointRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Server-generated unique endpoint ID.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data version for this endpoint. Must match current version.',
    }),
  ),
  spec: Schema.optionalKey(EndpointSpecSchema),
})

export type UpdateNexusEndpointRequest = Schema.Schema.Type<typeof UpdateNexusEndpointRequestSchema>

export const UpdateNexusEndpointResponseSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    EndpointSchema.annotate({
      description: 'Data post acceptance. Can be used to issue additional updates to this record.',
    }),
  ),
})

export type UpdateNexusEndpointResponse = Schema.Schema.Type<
  typeof UpdateNexusEndpointResponseSchema
>

export const UpdateRefSchema = Schema.Struct({
  workflowExecution: Schema.optionalKey(WorkflowExecutionSchema),
  updateId: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'The data needed by a client to refer to a previously invoked Workflow Update.',
})

export type UpdateRef = Schema.Schema.Type<typeof UpdateRefSchema>

export const UpdateScheduleRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace of the schedule to update.' }),
  ),
  scheduleId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the schedule to update.' }),
  ),
  schedule: Schema.optionalKey(
    ScheduleSchema.annotate({
      description:
        'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
    }),
  ),
  conflictToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for this update request for idempotence. Typically UUIDv4.',
    }),
  ),
  searchAttributes: Schema.optionalKey(
    SearchAttributesSchema.annotate({
      description:
        'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
    }),
  ),
  memo: Schema.optionalKey(
    MemoSchema.annotate({
      description:
        'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
    }),
  ),
})

export type UpdateScheduleRequest = Schema.Schema.Type<typeof UpdateScheduleRequestSchema>

export const UpdateScheduleResponseSchema = Schema.Struct({})

export type UpdateScheduleResponse = Schema.Schema.Type<typeof UpdateScheduleResponseSchema>

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = Schema.Struct({
  rateLimit: Schema.optionalKey(
    RateLimitSchema.annotate({ description: 'Rate Limit to be updated' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Reason for why the rate limit was set.' }),
  ),
})

export type UpdateTaskQueueConfigRequestRateLimitUpdate = Schema.Schema.Type<
  typeof UpdateTaskQueueConfigRequestRateLimitUpdateSchema
>

export const UpdateTaskQueueConfigRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  identity: Schema.optionalKey(Schema.String),
  taskQueue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Selects the task queue to update.' }),
  ),
  taskQueueType: Schema.optionalKey(
    Schema.Literals([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
  ),
  updateQueueRateLimit: Schema.optionalKey(
    UpdateTaskQueueConfigRequestRateLimitUpdateSchema.annotate({
      description:
        'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
    }),
  ),
  updateFairnessKeyRateLimitDefault: Schema.optionalKey(
    UpdateTaskQueueConfigRequestRateLimitUpdateSchema.annotate({
      description:
        'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
    }),
  ),
  setFairnessWeightOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ).annotate({
      description:
        'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
    }),
  ),
  unsetFairnessWeightOverrides: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
    }),
  ),
})

export type UpdateTaskQueueConfigRequest = Schema.Schema.Type<
  typeof UpdateTaskQueueConfigRequestSchema
>

export const UpdateTaskQueueConfigResponseSchema = Schema.Struct({
  config: Schema.optionalKey(TaskQueueConfigSchema),
})

export type UpdateTaskQueueConfigResponse = Schema.Schema.Type<
  typeof UpdateTaskQueueConfigResponseSchema
>

export const UpdateWorkerConfigRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace this worker belongs to.' }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The identity of the client who initiated this request.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reason for sending worker command, can be used for audit purpose.',
    }),
  ),
  workerConfig: Schema.optionalKey(
    WorkerConfigSchema.annotate({
      description:
        'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Controls which fields from `worker_config` will be applied',
    }),
  ),
  selector: Schema.optionalKey(
    WorkerSelectorSchema.annotate({
      description: 'Defines which workers should receive this command.',
    }),
  ),
  resourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource ID for routing. Contains the worker grouping key.',
    }),
  ),
})

export type UpdateWorkerConfigRequest = Schema.Schema.Type<typeof UpdateWorkerConfigRequestSchema>

export const UpdateWorkerConfigResponseSchema = Schema.Struct({
  workerConfig: Schema.optionalKey(
    WorkerConfigSchema.annotate({
      description:
        'The worker configuration. Will be returned if the command was sent to a single worker.',
    }),
  ),
})

export type UpdateWorkerConfigResponse = Schema.Schema.Type<typeof UpdateWorkerConfigResponseSchema>

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  computeConfigScalingGroups: Schema.optionalKey(
    Schema.Record(Schema.String, ComputeConfigScalingGroupUpdateSchema).annotate({
      description:
        'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
    }),
  ),
  removeComputeConfigScalingGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
    }),
  ),
}).annotate({ description: 'Used to update the compute config of a Worker Deployment Version.' })

export type UpdateWorkerDeploymentVersionComputeConfigRequest = Schema.Schema.Type<
  typeof UpdateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = Schema.Struct({})

export type UpdateWorkerDeploymentVersionComputeConfigResponse = Schema.Schema.Type<
  typeof UpdateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Deprecated. Use `deployment_version`.' }),
  ),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  upsertEntries: Schema.optionalKey(Schema.Record(Schema.String, PayloadSchema)),
  removeEntries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of keys to remove from the metadata.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
}).annotate({
  description: 'Used to update the user-defined metadata of a Worker Deployment Version.',
})

export type UpdateWorkerDeploymentVersionMetadataRequest = Schema.Schema.Type<
  typeof UpdateWorkerDeploymentVersionMetadataRequestSchema
>

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    VersionMetadataSchema.annotate({ description: 'Full metadata after performing the update.' }),
  ),
})

export type UpdateWorkerDeploymentVersionMetadataResponse = Schema.Schema.Type<
  typeof UpdateWorkerDeploymentVersionMetadataResponseSchema
>

export const UpdateWorkflowExecutionOptionsRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace name of the target Workflow.' }),
  ),
  workflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
    }),
  ),
  workflowExecutionOptions: Schema.optionalKey(
    WorkflowExecutionOptionsSchema.annotate({
      description:
        'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
}).annotate({
  description:
    'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
})

export type UpdateWorkflowExecutionOptionsRequest = Schema.Schema.Type<
  typeof UpdateWorkflowExecutionOptionsRequestSchema
>

export const UpdateWorkflowExecutionOptionsResponseSchema = Schema.Struct({
  workflowExecutionOptions: Schema.optionalKey(
    WorkflowExecutionOptionsSchema.annotate({
      description: 'Workflow Execution options after update.',
    }),
  ),
})

export type UpdateWorkflowExecutionOptionsResponse = Schema.Schema.Type<
  typeof UpdateWorkflowExecutionOptionsResponseSchema
>

export const WaitPolicySchema = Schema.Struct({
  lifecycleStage: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
    ]).annotate({
      description:
        'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
    }),
  ),
}).annotate({ description: "Specifies client's intent to wait for Update results." })

export type WaitPolicy = Schema.Schema.Type<typeof WaitPolicySchema>

export const UpdateWorkflowExecutionRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'The namespace name of the target Workflow.' }),
  ),
  workflowExecution: Schema.optionalKey(
    WorkflowExecutionSchema.annotate({
      description:
        'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
    }),
  ),
  firstExecutionRunId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
    }),
  ),
  waitPolicy: Schema.optionalKey(
    WaitPolicySchema.annotate({
      description:
        "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
    }),
  ),
  request: Schema.optionalKey(
    RequestSchema.annotate({
      description:
        'The request information that will be delivered all the way down to the\n Workflow Execution.',
    }),
  ),
}).annotate({
  description:
    "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
})

export type UpdateWorkflowExecutionRequest = Schema.Schema.Type<
  typeof UpdateWorkflowExecutionRequestSchema
>

export const UpdateWorkflowExecutionResponseSchema = Schema.Struct({
  updateRef: Schema.optionalKey(
    UpdateRefSchema.annotate({
      description: 'Enough information for subsequent poll calls if needed. Never null.',
    }),
  ),
  outcome: Schema.optionalKey(
    OutcomeSchema.annotate({
      description:
        'The outcome of the Update if and only if the Workflow Update\n has completed. If this response is being returned before the Update has\n completed then this field will not be set.',
    }),
  ),
  stage: Schema.optionalKey(
    Schema.Literals([
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
      'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
    ]).annotate({
      description:
        "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
    }),
  ),
})

export type UpdateWorkflowExecutionResponse = Schema.Schema.Type<
  typeof UpdateWorkflowExecutionResponseSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = Schema.Struct({
  namespace: Schema.optionalKey(Schema.String),
  deploymentVersion: Schema.optionalKey(
    WorkerDeploymentVersionSchema.annotate({ description: 'Required.' }),
  ),
  computeConfigScalingGroups: Schema.optionalKey(
    Schema.Record(Schema.String, ComputeConfigScalingGroupUpdateSchema).annotate({
      description:
        'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
    }),
  ),
  removeComputeConfigScalingGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
    }),
  ),
  identity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The identity of the client who initiated this request.',
    }),
  ),
}).annotate({
  description:
    'Used to validate the compute config without attaching it to a Worker Deployment Version.',
})

export type ValidateWorkerDeploymentVersionComputeConfigRequest = Schema.Schema.Type<
  typeof ValidateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = Schema.Struct({})

export type ValidateWorkerDeploymentVersionComputeConfigResponse = Schema.Schema.Type<
  typeof ValidateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const getApiV1ClusterInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetClusterInfoResponseSchema),
})

export const getApiV1NamespacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNamespacesResponseSchema),
})

export const postApiV1NamespacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterNamespaceResponseSchema),
})

export const getApiV1NamespacesNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeNamespaceResponseSchema),
})

export const getApiV1NamespacesNamespaceActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListActivityExecutionsResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(PauseActivityRequestSchema),
  response: Schema.toStandardSchemaV1(PauseActivityResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(ResetActivityRequestSchema),
  response: Schema.toStandardSchemaV1(ResetActivityResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UnpauseActivityRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseActivityResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateActivityOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActivityOptionsResponseSchema),
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RequestCancelActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(RequestCancelActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema),
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ runId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PollActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema),
  })

export const postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminateActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(TerminateActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema),
})

export const postApiV1NamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedResponseSchema),
})

export const getApiV1NamespacesNamespaceActivityCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountActivityExecutionsResponseSchema),
})

export const postApiV1NamespacesNamespaceActivityFailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskFailedRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskFailedResponseSchema),
})

export const postApiV1NamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatRequestSchema),
  response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatResponseSchema),
})

export const postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledResponseSchema),
})

export const getApiV1NamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListArchivedWorkflowExecutionsResponseSchema),
})

export const getApiV1NamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListBatchOperationsResponseSchema),
})

export const getApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeBatchOperationResponseSchema),
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartBatchOperationRequestSchema),
  response: Schema.toStandardSchemaV1(StartBatchOperationResponseSchema),
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StopBatchOperationRequestSchema),
  response: Schema.toStandardSchemaV1(StopBatchOperationResponseSchema),
})

export const postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'deployment.series_name': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetCurrentDeploymentRequestSchema),
    response: Schema.toStandardSchemaV1(SetCurrentDeploymentResponseSchema),
  })

export const getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, seriesName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetCurrentDeploymentResponseSchema),
})

export const getApiV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListDeploymentsResponseSchema),
})

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment.series_name': Schema.String,
        'deployment.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'deployment.seriesName': Schema.optionalKey(Schema.String),
        'deployment.buildId': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DescribeDeploymentResponseSchema),
  })

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment.series_name': Schema.String,
        'deployment.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'deployment.seriesName': Schema.optionalKey(Schema.String),
        'deployment.buildId': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(GetDeploymentReachabilityResponseSchema),
  })

export const getApiV1NamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountNexusOperationExecutionsResponseSchema),
})

export const getApiV1NamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNexusOperationExecutionsResponseSchema),
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeNexusOperationExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartNexusOperationExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartNexusOperationExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionResponseSchema),
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(PollNexusOperationExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(TerminateNexusOperationExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(TerminateNexusOperationExecutionResponseSchema),
  },
)

export const getApiV1NamespacesNamespaceScheduleCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountSchedulesResponseSchema),
})

export const getApiV1NamespacesNamespaceSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListSchedulesResponseSchema),
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeScheduleResponseSchema),
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(CreateScheduleResponseSchema),
})

export const deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteScheduleResponseSchema),
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListScheduleMatchingTimesResponseSchema),
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatchScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(PatchScheduleResponseSchema),
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateScheduleResponseSchema),
})

export const getApiV1NamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  response: Schema.toStandardSchemaV1(ListSearchAttributesResponseSchema),
})

export const postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTaskQueueConfigRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateTaskQueueConfigResponseSchema),
})

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(GetWorkerBuildIdCompatibilityResponseSchema),
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(GetWorkerVersioningRulesResponseSchema),
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'task_queue.name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(DescribeTaskQueueResponseSchema),
})

export const postApiV1NamespacesNamespaceUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateNamespaceRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateNamespaceResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionRequestSchema),
    response: Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionResponseSchema),
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(DescribeWorkerDeploymentVersionResponseSchema),
  })

export const deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(DeleteWorkerDeploymentVersionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    response: Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigResponseSchema),
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkerDeploymentsResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkerDeploymentResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateWorkerDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWorkerDeploymentResponseSchema),
})

export const deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteWorkerDeploymentResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentManagerRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentManagerResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionResponseSchema),
  })

export const getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildIds: Schema.optionalKey(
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
      taskQueues: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(GetWorkerTaskReachabilityResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkersResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workerInstanceKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkerResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(FetchWorkerConfigRequestSchema),
  response: Schema.toStandardSchemaV1(FetchWorkerConfigResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RecordWorkerHeartbeatRequestSchema),
  response: Schema.toStandardSchemaV1(RecordWorkerHeartbeatResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWorkerConfigRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateWorkerConfigResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountWorkflowExecutionsResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nextPageToken: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkflowRulesResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWorkflowRuleRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWorkflowRuleResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, ruleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkflowRuleResponseSchema),
})

export const deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, ruleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteWorkflowRuleResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkflowExecutionsResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'execution.workflowId': Schema.optionalKey(Schema.String),
      'execution.runId': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkflowExecutionResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryResponseSchema),
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryReverseResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'execution.workflow_id': Schema.String,
        'query.query_type': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(QueryWorkflowRequestSchema),
    response: Schema.toStandardSchemaV1(QueryWorkflowResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(TriggerWorkflowRuleRequestSchema),
    response: Schema.toStandardSchemaV1(TriggerWorkflowRuleResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartWorkflowExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PauseWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(PauseWorkflowExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        signalName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UnpauseWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseWorkflowExecutionResponseSchema),
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ResetWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(ResetWorkflowExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'workflow_execution.workflow_id': Schema.String,
        signalName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(SignalWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(SignalWorkflowExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(TerminateWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(TerminateWorkflowExecutionResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsResponseSchema),
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'workflow_execution.workflow_id': Schema.String,
        'request.input.name': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkflowExecutionResponseSchema),
  })

export const getApiV1NexusEndpointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNexusEndpointsResponseSchema),
})

export const postApiV1NexusEndpointsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema),
  response: Schema.toStandardSchemaV1(CreateNexusEndpointResponseSchema),
})

export const getApiV1NexusEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetNexusEndpointResponseSchema),
})

export const deleteApiV1NexusEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteNexusEndpointResponseSchema),
})

export const postApiV1NexusEndpointsIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateNexusEndpointRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateNexusEndpointResponseSchema),
})

export const getApiV1SystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetSystemInfoResponseSchema),
})

export const getClusterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetClusterInfoResponseSchema),
})

export const getClusterNamespacesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNamespacesResponseSchema),
})

export const postClusterNamespacesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RegisterNamespaceRequestSchema),
  response: Schema.toStandardSchemaV1(RegisterNamespaceResponseSchema),
})

export const getClusterNamespacesNamespaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeNamespaceResponseSchema),
})

export const getClusterNamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  response: Schema.toStandardSchemaV1(ListSearchAttributesResponseSchema),
})

export const postClusterNamespacesNamespaceUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateNamespaceRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateNamespaceResponseSchema),
})

export const getClusterNexusEndpointsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNexusEndpointsResponseSchema),
})

export const postClusterNexusEndpointsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateNexusEndpointRequestSchema),
  response: Schema.toStandardSchemaV1(CreateNexusEndpointResponseSchema),
})

export const getClusterNexusEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetNexusEndpointResponseSchema),
})

export const deleteClusterNexusEndpointsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteNexusEndpointResponseSchema),
})

export const postClusterNexusEndpointsIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateNexusEndpointRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateNexusEndpointResponseSchema),
})

export const getNamespacesNamespaceActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListActivityExecutionsResponseSchema),
})

export const postNamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(PauseActivityRequestSchema),
  response: Schema.toStandardSchemaV1(PauseActivityResponseSchema),
})

export const postNamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(ResetActivityRequestSchema),
  response: Schema.toStandardSchemaV1(ResetActivityResponseSchema),
})

export const postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UnpauseActivityRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseActivityResponseSchema),
})

export const postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateActivityOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActivityOptionsResponseSchema),
})

export const getNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RequestCancelActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(RequestCancelActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema),
})

export const getNamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ runId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PollActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminateActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(TerminateActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema),
})

export const postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, activityId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema),
})

export const postNamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedResponseSchema),
})

export const getNamespacesNamespaceActivityCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountActivityExecutionsResponseSchema),
})

export const postNamespacesNamespaceActivityFailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskFailedRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskFailedResponseSchema),
})

export const postNamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatRequestSchema),
  response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatResponseSchema),
})

export const postNamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledRequestSchema),
  response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledResponseSchema),
})

export const getNamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListArchivedWorkflowExecutionsResponseSchema),
})

export const getNamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListBatchOperationsResponseSchema),
})

export const getNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeBatchOperationResponseSchema),
})

export const postNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartBatchOperationRequestSchema),
  response: Schema.toStandardSchemaV1(StartBatchOperationResponseSchema),
})

export const postNamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, jobId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StopBatchOperationRequestSchema),
  response: Schema.toStandardSchemaV1(StopBatchOperationResponseSchema),
})

export const postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'deployment.series_name': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SetCurrentDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(SetCurrentDeploymentResponseSchema),
})

export const getNamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, seriesName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetCurrentDeploymentResponseSchema),
})

export const getNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListDeploymentsResponseSchema),
})

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment.series_name': Schema.String,
        'deployment.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'deployment.seriesName': Schema.optionalKey(Schema.String),
        'deployment.buildId': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DescribeDeploymentResponseSchema),
  })

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment.series_name': Schema.String,
        'deployment.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'deployment.seriesName': Schema.optionalKey(Schema.String),
        'deployment.buildId': Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(GetDeploymentReachabilityResponseSchema),
  })

export const getNamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountNexusOperationExecutionsResponseSchema),
})

export const getNamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListNexusOperationExecutionsResponseSchema),
})

export const getNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(DescribeNexusOperationExecutionResponseSchema),
})

export const postNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartNexusOperationExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartNexusOperationExecutionResponseSchema),
})

export const postNamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(RequestCancelNexusOperationExecutionResponseSchema),
})

export const getNamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(PollNexusOperationExecutionResponseSchema),
})

export const postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, operationId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TerminateNexusOperationExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(TerminateNexusOperationExecutionResponseSchema),
})

export const getNamespacesNamespaceScheduleCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountSchedulesResponseSchema),
})

export const getNamespacesNamespaceSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListSchedulesResponseSchema),
})

export const getNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeScheduleResponseSchema),
})

export const postNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(CreateScheduleResponseSchema),
})

export const deleteNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteScheduleResponseSchema),
})

export const getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListScheduleMatchingTimesResponseSchema),
})

export const postNamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatchScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(PatchScheduleResponseSchema),
})

export const postNamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, scheduleId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateScheduleRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateScheduleResponseSchema),
})

export const postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTaskQueueConfigRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateTaskQueueConfigResponseSchema),
})

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(GetWorkerBuildIdCompatibilityResponseSchema),
  })

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, taskQueue: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetWorkerVersioningRulesResponseSchema),
})

export const getNamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'task_queue.name': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
  response: Schema.toStandardSchemaV1(DescribeTaskQueueResponseSchema),
})

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionRequestSchema),
    response: Schema.toStandardSchemaV1(CreateWorkerDeploymentVersionResponseSchema),
  })

export const getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(DescribeWorkerDeploymentVersionResponseSchema),
  })

export const deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(DeleteWorkerDeploymentVersionResponseSchema),
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionComputeConfigResponseSchema),
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkerDeploymentVersionMetadataResponseSchema),
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'deployment_version.deployment_name': Schema.String,
        'deployment_version.build_id': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigRequestSchema),
    response: Schema.toStandardSchemaV1(ValidateWorkerDeploymentVersionComputeConfigResponseSchema),
  })

export const getNamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkerDeploymentsResponseSchema),
})

export const getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkerDeploymentResponseSchema),
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateWorkerDeploymentRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWorkerDeploymentResponseSchema),
})

export const deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ identity: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(DeleteWorkerDeploymentResponseSchema),
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentCurrentVersionResponseSchema),
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentManagerRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentManagerResponseSchema),
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, deploymentName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionRequestSchema),
    response: Schema.toStandardSchemaV1(SetWorkerDeploymentRampingVersionResponseSchema),
  })

export const getNamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      buildIds: Schema.optionalKey(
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
      taskQueues: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(GetWorkerTaskReachabilityResponseSchema),
})

export const getNamespacesNamespaceWorkersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkersResponseSchema),
})

export const getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workerInstanceKey: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkerResponseSchema),
})

export const postNamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(FetchWorkerConfigRequestSchema),
  response: Schema.toStandardSchemaV1(FetchWorkerConfigResponseSchema),
})

export const postNamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(RecordWorkerHeartbeatRequestSchema),
  response: Schema.toStandardSchemaV1(RecordWorkerHeartbeatResponseSchema),
})

export const postNamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateWorkerConfigRequestSchema),
  response: Schema.toStandardSchemaV1(UpdateWorkerConfigResponseSchema),
})

export const getNamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(CountWorkflowExecutionsResponseSchema),
})

export const getNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ nextPageToken: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkflowRulesResponseSchema),
})

export const postNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWorkflowRuleRequestSchema),
  response: Schema.toStandardSchemaV1(CreateWorkflowRuleResponseSchema),
})

export const getNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, ruleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkflowRuleResponseSchema),
})

export const deleteNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, ruleId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(DeleteWorkflowRuleResponseSchema),
})

export const getNamespacesNamespaceWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ListWorkflowExecutionsResponseSchema),
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'execution.workflowId': Schema.optionalKey(Schema.String),
      'execution.runId': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DescribeWorkflowExecutionResponseSchema),
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryResponseSchema),
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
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
    response: Schema.toStandardSchemaV1(GetWorkflowExecutionHistoryReverseResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'execution.workflow_id': Schema.String,
        'query.query_type': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(QueryWorkflowRequestSchema),
    response: Schema.toStandardSchemaV1(QueryWorkflowResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, 'execution.workflow_id': Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TriggerWorkflowRuleRequestSchema),
  response: Schema.toStandardSchemaV1(TriggerWorkflowRuleResponseSchema),
})

export const postNamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(StartWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(StartWorkflowExecutionResponseSchema),
})

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskCompletedByIdResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskFailedByIdResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RecordActivityTaskHeartbeatByIdResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PauseActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(PauseActivityExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ResetActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(ResetActivityExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdRequestSchema),
    response: Schema.toStandardSchemaV1(RespondActivityTaskCanceledByIdResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UnpauseActivityExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(UnpauseActivityExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        activityId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateActivityExecutionOptionsResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PauseWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(PauseWorkflowExecutionResponseSchema),
})

export const postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        workflowId: Schema.String,
        signalName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(SignalWithStartWorkflowExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ namespace: Schema.String, workflowId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UnpauseWorkflowExecutionRequestSchema),
  response: Schema.toStandardSchemaV1(UnpauseWorkflowExecutionResponseSchema),
})

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(RequestCancelWorkflowExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(ResetWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(ResetWorkflowExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'workflow_execution.workflow_id': Schema.String,
        signalName: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(SignalWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(SignalWorkflowExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(TerminateWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(TerminateWorkflowExecutionResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ namespace: Schema.String, 'workflow_execution.workflow_id': Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkflowExecutionOptionsResponseSchema),
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        namespace: Schema.String,
        'workflow_execution.workflow_id': Schema.String,
        'request.input.name': Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateWorkflowExecutionRequestSchema),
    response: Schema.toStandardSchemaV1(UpdateWorkflowExecutionResponseSchema),
  })

export const getSystemInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GetSystemInfoResponseSchema),
})
