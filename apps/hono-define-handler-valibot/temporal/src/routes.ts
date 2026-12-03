import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActivityTypeSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description(
    'Represents the identifier used by a activity author to define the activity. Typically, the\n name of a function. This is sometimes referred to as the activity\'s "name"',
  ),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const RetryPolicySchema = v.pipe(
  v.partial(
    v.object({
      initialInterval: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Interval of the first retry. If retryBackoffCoefficient is 1.0 then it is used for all retries.',
        ),
      ),
      backoffCoefficient: v.pipe(
        v.number(),
        v.description(
          'Coefficient used to calculate the next retry interval.\n The next retry interval is previous interval multiplied by the coefficient.\n Must be 1 or larger.',
        ),
      ),
      maximumInterval: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Maximum interval between retries. Exponential backoff leads to interval increase.\n This value is the cap of the increase. Default is 100x of the initial interval.',
        ),
      ),
      maximumAttempts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of attempts. When exceeded the retries stop even if not expired yet.\n 1 disables retries. 0 means unlimited (up to the timeouts)',
        ),
      ),
      nonRetryableErrorTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'Non-Retryable errors types. Will stop retrying if the error type matches this list. Note that\n this is not a substring match, the error *type* (not message) must match exactly.',
        ),
      ),
    }),
  ),
  v.description('How retries ought to be handled, usable by both workflows and activities'),
)

export type RetryPolicy = v.InferOutput<typeof RetryPolicySchema>

export const PayloadSchema = v.pipe(
  v.any(),
  v.description(
    'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with\n metadata which describes this binary data (format, encoding, encryption, etc). Serialization\n of the data may be user-defined.',
  ),
)

export type Payload = v.InferOutput<typeof PayloadSchema>

export const PayloadsSchema = v.pipe(
  v.partial(v.object({ payloads: v.array(PayloadSchema) })),
  v.description('See `Payload`'),
)

export type Payloads = v.InferOutput<typeof PayloadsSchema>

export const ApplicationFailureInfoSchema = v.partial(
  v.object({
    type: v.string(),
    nonRetryable: v.boolean(),
    details: PayloadsSchema,
    nextRetryDelay: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'next_retry_delay can be used by the client to override the activity\n retry interval calculated by the retry policy. Retry attempts will\n still be subject to the maximum retries limit and total time limit\n defined by the policy.',
      ),
    ),
    category: v.picklist([
      'APPLICATION_ERROR_CATEGORY_UNSPECIFIED',
      'APPLICATION_ERROR_CATEGORY_BENIGN',
    ]),
  }),
)

export type ApplicationFailureInfo = v.InferOutput<typeof ApplicationFailureInfoSchema>

export const TimeoutFailureInfoSchema = v.partial(
  v.object({
    timeoutType: v.picklist([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ]),
    lastHeartbeatDetails: PayloadsSchema,
  }),
)

export type TimeoutFailureInfo = v.InferOutput<typeof TimeoutFailureInfoSchema>

export const CanceledFailureInfoSchema = v.partial(
  v.object({
    details: PayloadsSchema,
    identity: v.pipe(
      v.string(),
      v.description('The identity of the worker or client that requested the cancellation.'),
    ),
  }),
)

export type CanceledFailureInfo = v.InferOutput<typeof CanceledFailureInfoSchema>

export const TerminatedFailureInfoSchema = v.partial(
  v.object({
    identity: v.pipe(
      v.string(),
      v.description('The identity of the worker or client that requested the termination.'),
    ),
  }),
)

export type TerminatedFailureInfo = v.InferOutput<typeof TerminatedFailureInfoSchema>

export const ServerFailureInfoSchema = v.partial(v.object({ nonRetryable: v.boolean() }))

export type ServerFailureInfo = v.InferOutput<typeof ServerFailureInfoSchema>

export const ResetWorkflowFailureInfoSchema = v.partial(
  v.object({ lastHeartbeatDetails: PayloadsSchema }),
)

export type ResetWorkflowFailureInfo = v.InferOutput<typeof ResetWorkflowFailureInfoSchema>

export const ActivityFailureInfoSchema = v.partial(
  v.object({
    scheduledEventId: v.string(),
    startedEventId: v.string(),
    identity: v.string(),
    activityType: ActivityTypeSchema,
    activityId: v.string(),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  }),
)

export type ActivityFailureInfo = v.InferOutput<typeof ActivityFailureInfoSchema>

export const WorkflowExecutionSchema = v.pipe(
  v.partial(v.object({ workflowId: v.string(), runId: v.string() })),
  v.description(
    'Identifies a specific workflow within a namespace. Practically speaking, because run_id is a\n uuid, a workflow execution is globally unique. Note that many commands allow specifying an empty\n run id as a way of saying "target the latest run of the workflow".',
  ),
)

export type WorkflowExecution = v.InferOutput<typeof WorkflowExecutionSchema>

export const WorkflowTypeSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description(
    'Represents the identifier used by a workflow author to define the workflow. Typically, the\n name of a function. This is sometimes referred to as the workflow\'s "name"',
  ),
)

export type WorkflowType = v.InferOutput<typeof WorkflowTypeSchema>

export const ChildWorkflowExecutionFailureInfoSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.string(),
    startedEventId: v.string(),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  }),
)

export type ChildWorkflowExecutionFailureInfo = v.InferOutput<
  typeof ChildWorkflowExecutionFailureInfoSchema
>

export const NexusOperationFailureInfoSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(v.string(), v.description('The NexusOperationScheduled event ID.')),
      endpoint: v.pipe(v.string(), v.description('Endpoint name.')),
      service: v.pipe(v.string(), v.description('Service name.')),
      operation: v.pipe(v.string(), v.description('Operation name.')),
      operationId: v.pipe(
        v.string(),
        v.description(
          'Operation ID - may be empty if the operation completed synchronously.\n\n Deprecated. Renamed to operation_token.',
        ),
      ),
      operationToken: v.pipe(
        v.string(),
        v.description('Operation token - may be empty if the operation completed synchronously.'),
      ),
    }),
  ),
  v.description(
    'Representation of the Temporal SDK NexusOperationError object that is returned to workflow callers.',
  ),
)

export type NexusOperationFailureInfo = v.InferOutput<typeof NexusOperationFailureInfoSchema>

export const NexusHandlerFailureInfoSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        'The Nexus error type as defined in the spec:\n https://github.com/nexus-rpc/api/blob/main/SPEC.md#predefined-handler-errors.',
      ),
    ),
    retryBehavior: v.pipe(
      v.picklist([
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_UNSPECIFIED',
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_RETRYABLE',
        'NEXUS_HANDLER_ERROR_RETRY_BEHAVIOR_NON_RETRYABLE',
      ]),
      v.description(
        'Retry behavior, defaults to the retry behavior of the error type as defined in the spec.',
      ),
    ),
  }),
)

export type NexusHandlerFailureInfo = v.InferOutput<typeof NexusHandlerFailureInfoSchema>

type FailureType = {
  message?: string | undefined
  source?: string | undefined
  stackTrace?: string | undefined
  encodedAttributes?: v.InferOutput<typeof PayloadSchema> | undefined
  cause?: FailureType | undefined
  applicationFailureInfo?: v.InferOutput<typeof ApplicationFailureInfoSchema> | undefined
  timeoutFailureInfo?: v.InferOutput<typeof TimeoutFailureInfoSchema> | undefined
  canceledFailureInfo?: v.InferOutput<typeof CanceledFailureInfoSchema> | undefined
  terminatedFailureInfo?: v.InferOutput<typeof TerminatedFailureInfoSchema> | undefined
  serverFailureInfo?: v.InferOutput<typeof ServerFailureInfoSchema> | undefined
  resetWorkflowFailureInfo?: v.InferOutput<typeof ResetWorkflowFailureInfoSchema> | undefined
  activityFailureInfo?: v.InferOutput<typeof ActivityFailureInfoSchema> | undefined
  childWorkflowExecutionFailureInfo?:
    | v.InferOutput<typeof ChildWorkflowExecutionFailureInfoSchema>
    | undefined
  nexusOperationExecutionFailureInfo?:
    | v.InferOutput<typeof NexusOperationFailureInfoSchema>
    | undefined
  nexusHandlerFailureInfo?: v.InferOutput<typeof NexusHandlerFailureInfoSchema> | undefined
}

export const FailureSchema: v.GenericSchema<FailureType> = v.partial(
  v.object({
    message: v.string(),
    source: v.pipe(
      v.string(),
      v.description(
        'The source this Failure originated in, e.g. TypeScriptSDK / JavaSDK\n In some SDKs this is used to rehydrate the stack trace into an exception object.',
      ),
    ),
    stackTrace: v.string(),
    encodedAttributes: v.pipe(
      PayloadSchema,
      v.description(
        'Alternative way to supply `message` and `stack_trace` and possibly other attributes, used for encryption of\n errors originating in user code which might contain sensitive information.\n The `encoded_attributes` Payload could represent any serializable object, e.g. JSON object or a `Failure` proto\n message.\n\n SDK authors:\n - The SDK should provide a default `encodeFailureAttributes` and `decodeFailureAttributes` implementation that:\n   - Uses a JSON object to represent `{ message, stack_trace }`.\n   - Overwrites the original message with "Encoded failure" to indicate that more information could be extracted.\n   - Overwrites the original stack_trace with an empty string.\n   - The resulting JSON object is converted to Payload using the default PayloadConverter and should be processed\n     by the user-provided PayloadCodec\n\n - If there\'s demand, we could allow overriding the default SDK implementation to encode other opaque Failure attributes.',
      ),
    ),
    cause: v.lazy(() => FailureSchema),
    applicationFailureInfo: ApplicationFailureInfoSchema,
    timeoutFailureInfo: TimeoutFailureInfoSchema,
    canceledFailureInfo: CanceledFailureInfoSchema,
    terminatedFailureInfo: TerminatedFailureInfoSchema,
    serverFailureInfo: ServerFailureInfoSchema,
    resetWorkflowFailureInfo: ResetWorkflowFailureInfoSchema,
    activityFailureInfo: ActivityFailureInfoSchema,
    childWorkflowExecutionFailureInfo: ChildWorkflowExecutionFailureInfoSchema,
    nexusOperationExecutionFailureInfo: NexusOperationFailureInfoSchema,
    nexusHandlerFailureInfo: NexusHandlerFailureInfoSchema,
  }),
)

export type Failure = v.InferOutput<typeof FailureSchema>

export const WorkerDeploymentVersionSchema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this Version within the Deployment it is a part of.\n Not necessarily unique within the namespace.\n The combination of `deployment_name` and `build_id` uniquely identifies this\n Version within the namespace, because Deployment names are unique within a namespace.',
        ),
      ),
      deploymentName: v.pipe(
        v.string(),
        v.description('Identifies the Worker Deployment this Version is part of.'),
      ),
    }),
  ),
  v.description(
    'A Worker Deployment Version (Version, for short) represents a\n version of workers within a Worker Deployment. (see documentation of WorkerDeploymentVersionInfo)\n Version records are created in Temporal server automatically when their\n first poller arrives to the server.\n Experimental. Worker Deployment Versions are experimental and might significantly change in the future.',
  ),
)

export type WorkerDeploymentVersion = v.InferOutput<typeof WorkerDeploymentVersionSchema>

export const PrioritySchema = v.pipe(
  v.partial(
    v.object({
      priorityKey: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Priority key is a positive integer from 1 to n, where smaller integers\n correspond to higher priorities (tasks run sooner). In general, tasks in\n a queue should be processed in close to priority order, although small\n deviations are possible.\n\n The maximum priority value (minimum priority) is determined by server\n configuration, and defaults to 5.\n\n If priority is not present (or zero), then the effective priority will be\n the default priority, which is calculated by (min+max)/2. With the\n default max of 5, and min of 1, that comes out to 3.',
        ),
      ),
      fairnessKey: v.pipe(
        v.string(),
        v.description(
          'Fairness key is a short string that\'s used as a key for a fairness\n balancing mechanism. It may correspond to a tenant id, or to a fixed\n string like "high" or "low". The default is the empty string.\n\n The fairness mechanism attempts to dispatch tasks for a given key in\n proportion to its weight. For example, using a thousand distinct tenant\n ids, each with a weight of 1.0 (the default) will result in each tenant\n getting a roughly equal share of task dispatch throughput.\n\n (Note: this does not imply equal share of worker capacity! Fairness\n decisions are made based on queue statistics, not\n current worker load.)\n\n As another example, using keys "high" and "low" with weight 9.0 and 1.0\n respectively will prefer dispatching "high" tasks over "low" tasks at a\n 9:1 ratio, while allowing either key to use all worker capacity if the\n other is not present.\n\n All fairness mechanisms, including rate limits, are best-effort and\n probabilistic. The results may not match what a "perfect" algorithm with\n infinite resources would produce. The more unique keys are used, the less\n accurate the results will be.\n\n Fairness keys are limited to 64 bytes.',
        ),
      ),
      fairnessWeight: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Fairness weight for a task can come from multiple sources for\n flexibility. From highest to lowest precedence:\n 1. Weights for a small set of keys can be overridden in task queue\n    configuration with an API.\n 2. It can be attached to the workflow/activity in this field.\n 3. The default weight of 1.0 will be used.\n\n Weight values are clamped to the range [0.001, 1000].',
        ),
      ),
    }),
  ),
  v.description(
    'Priority contains metadata that controls relative ordering of task processing\n when tasks are backed up in a queue. Initially, Priority will be used in\n matching (workflow and activity) task queues. Later it may be used in history\n task queues and in rate limiting decisions.\n\n Priority is attached to workflows and activities. By default, activities\n inherit Priority from the workflow that created them, but may override fields\n when an activity is started or modified.\n\n Despite being named "Priority", this message also contains fields that\n control "fairness" mechanisms.\n\n For all fields, the field not present or equal to zero/empty string means to\n inherit the value from the calling workflow, or if there is no calling\n workflow, then use the default value.\n\n For all fields other than fairness_key, the zero value isn\'t meaningful so\n there\'s no confusion between inherit/default and a meaningful value. For\n fairness_key, the empty string will be interpreted as "inherit". This means\n that if a workflow has a non-empty fairness key, you can\'t override the\n fairness key of its activity to the empty string.\n\n The overall semantics of Priority are:\n 1. First, consider "priority": higher priority (lower number) goes first.\n 2. Then, consider fairness: try to dispatch tasks for different fairness keys\n    in proportion to their weight.\n\n Applications may use any subset of mechanisms that are useful to them and\n leave the other fields to use default values.\n\n Not all queues in the system may support the "full" semantics of all priority\n fields. (Currently only support in matching task queues is planned.)',
  ),
)

export type Priority = v.InferOutput<typeof PrioritySchema>

export const SearchAttributesSchema = v.pipe(
  v.partial(v.object({ indexedFields: v.record(v.string(), PayloadSchema) })),
  v.description(
    'A user-defined set of *indexed* fields that are used/exposed when listing/searching workflows.\n The payload is not serialized in a user-defined way.',
  ),
)

export type SearchAttributes = v.InferOutput<typeof SearchAttributesSchema>

export const HeaderSchema = v.pipe(
  v.partial(v.object({ fields: v.record(v.string(), PayloadSchema) })),
  v.description(
    'Contains metadata that can be attached to a variety of requests, like starting a workflow, and\n can be propagated between, for example, workflows and activities.',
  ),
)

export type Header = v.InferOutput<typeof HeaderSchema>

export const UserMetadataSchema = v.pipe(
  v.partial(
    v.object({
      summary: v.pipe(
        PayloadSchema,
        v.description(
          'Short-form text that provides a summary. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may not\n apply to this text when used in "title" situations. The payload data section is limited to 400\n bytes by default.',
        ),
      ),
      details: v.pipe(
        PayloadSchema,
        v.description(
          'Long-form text that provides details. This payload should be a "json/plain"-encoded payload\n that is a single JSON string for use in user interfaces. User interface formatting may apply to\n this text in common use. The payload data section is limited to 20000 bytes by default.',
        ),
      ),
    }),
  ),
  v.description('Information a user can set, often for use by user interfaces.'),
)

export type UserMetadata = v.InferOutput<typeof UserMetadataSchema>

export const WorkflowEventEventReferenceSchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.string(),
      eventType: v.picklist([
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
    }),
  ),
  v.description('EventReference is a direct reference to a history event through the event ID.'),
)

export type WorkflowEventEventReference = v.InferOutput<typeof WorkflowEventEventReferenceSchema>

export const WorkflowEventRequestIdReferenceSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.string(),
      eventType: v.picklist([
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
    }),
  ),
  v.description(
    'RequestIdReference is a indirect reference to a history event through the request ID.',
  ),
)

export type WorkflowEventRequestIdReference = v.InferOutput<
  typeof WorkflowEventRequestIdReferenceSchema
>

export const LinkWorkflowEventSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowId: v.string(),
    runId: v.string(),
    eventRef: WorkflowEventEventReferenceSchema,
    requestIdRef: WorkflowEventRequestIdReferenceSchema,
  }),
)

export type LinkWorkflowEvent = v.InferOutput<typeof LinkWorkflowEventSchema>

export const LinkBatchJobSchema = v.pipe(
  v.partial(v.object({ jobId: v.string() })),
  v.description(
    'A link to a built-in batch job.\n Batch jobs can be used to perform operations on a set of workflows (e.g. terminate, signal, cancel, etc).\n This link can be put on workflow history events generated by actions taken by a batch job.',
  ),
)

export type LinkBatchJob = v.InferOutput<typeof LinkBatchJobSchema>

export const LinkActivitySchema = v.pipe(
  v.partial(v.object({ namespace: v.string(), activityId: v.string(), runId: v.string() })),
  v.description('A link to an activity.'),
)

export type LinkActivity = v.InferOutput<typeof LinkActivitySchema>

export const LinkNexusOperationSchema = v.pipe(
  v.partial(v.object({ namespace: v.string(), operationId: v.string(), runId: v.string() })),
  v.description('A link to a standalone Nexus operation.'),
)

export type LinkNexusOperation = v.InferOutput<typeof LinkNexusOperationSchema>

export const LinkSchema = v.pipe(
  v.partial(
    v.object({
      workflowEvent: LinkWorkflowEventSchema,
      batchJob: LinkBatchJobSchema,
      activity: LinkActivitySchema,
      nexusOperation: LinkNexusOperationSchema,
    }),
  ),
  v.description(
    'Link can be associated with history events. It might contain information about an external entity\n related to the history event. For example, workflow A makes a Nexus call that starts workflow B:\n in this case, a history event in workflow A could contain a Link to the workflow started event in\n workflow B, and vice-versa.',
  ),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const ActivityExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      activityId: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of this activity within its namespace along with run ID (below).',
        ),
      ),
      runId: v.string(),
      activityType: v.pipe(
        ActivityTypeSchema,
        v.description(
          'The type of the activity, a string that maps to a registered activity on a worker.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
          'ACTIVITY_EXECUTION_STATUS_RUNNING',
          'ACTIVITY_EXECUTION_STATUS_COMPLETED',
          'ACTIVITY_EXECUTION_STATUS_FAILED',
          'ACTIVITY_EXECUTION_STATUS_CANCELED',
          'ACTIVITY_EXECUTION_STATUS_TERMINATED',
          'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
        ]),
        v.description(
          'A general status for this activity, indicates whether it is currently running or in one of the terminal statuses.',
        ),
      ),
      runState: v.pipe(
        v.picklist([
          'PENDING_ACTIVITY_STATE_UNSPECIFIED',
          'PENDING_ACTIVITY_STATE_SCHEDULED',
          'PENDING_ACTIVITY_STATE_STARTED',
          'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
          'PENDING_ACTIVITY_STATE_PAUSED',
          'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
        ]),
        v.description('More detailed breakdown of ACTIVITY_EXECUTION_STATUS_RUNNING.'),
      ),
      taskQueue: v.string(),
      scheduleToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      scheduleToStartTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout`.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      startToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Maximum time a single activity attempt is allowed to execute after being picked up by a worker. This\n timeout is always retryable.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      heartbeatTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Maximum permitted time between successful worker heartbeats.'),
      ),
      retryPolicy: v.pipe(
        RetryPolicySchema,
        v.description(
          'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
        ),
      ),
      heartbeatDetails: v.pipe(
        PayloadsSchema,
        v.description('Details provided in the last recorded activity heartbeat.'),
      ),
      lastHeartbeatTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the last heartbeat was recorded.'),
      ),
      lastStartedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the last attempt was started.'),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The attempt this activity is currently on. Incremented each time a new attempt is scheduled.',
        ),
      ),
      executionDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'How long this activity has been running for, including all attempts and backoff between attempts.',
        ),
      ),
      scheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time the activity was originally scheduled via a StartActivityExecution request.',
        ),
      ),
      expirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled time + schedule to close timeout.'),
      ),
      closeTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when the activity transitioned to a closed state.'),
      ),
      lastFailure: v.pipe(
        FailureSchema,
        v.description('Failure details from the last failed attempt.'),
      ),
      lastWorkerIdentity: v.string(),
      currentRetryInterval: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Time from the last attempt failure to the next activity retry.\n If the activity is currently running, this represents the next retry interval in case the attempt fails.\n If activity is currently backing off between attempt, this represents the current retry interval.\n If there is no next retry allowed, this field will be null.\n This interval is typically calculated from the specified retry policy, but may be modified if an activity fails\n with a retryable application failure specifying a retry delay.',
        ),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time when the last activity attempt completed. If activity has not been completed yet, it will be null.',
        ),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time when the next activity attempt will be scheduled.\n If activity is currently scheduled or started, this field will be null.',
        ),
      ),
      lastDeploymentVersion: v.pipe(
        WorkerDeploymentVersionSchema,
        v.description(
          'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
        ),
      ),
      priority: v.pipe(PrioritySchema, v.description('Priority metadata.')),
      stateTransitionCount: v.pipe(
        v.string(),
        v.description("Incremented each time the activity's state is mutated in persistence."),
      ),
      stateSizeBytes: v.pipe(
        v.string(),
        v.description('Updated once on scheduled and once on terminal status.'),
      ),
      searchAttributes: SearchAttributesSchema,
      header: HeaderSchema,
      userMetadata: v.pipe(
        UserMetadataSchema,
        v.description(
          'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
        ),
      ),
      canceledReason: v.pipe(
        v.string(),
        v.description('Set if activity cancelation was requested.'),
      ),
      links: v.pipe(
        v.array(LinkSchema),
        v.description('Links to related entities, such as the entity that started this activity.'),
      ),
      totalHeartbeatCount: v.pipe(
        v.string(),
        v.description(
          'Total number of heartbeats recorded across all attempts of this activity, including retries.',
        ),
      ),
    }),
  ),
  v.description('Information about a standalone activity.'),
)

export type ActivityExecutionInfo = v.InferOutput<typeof ActivityExecutionInfoSchema>

export const ActivityExecutionListInfoSchema = v.pipe(
  v.partial(
    v.object({
      activityId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier of this activity within its namespace along with run ID (below).',
        ),
      ),
      runId: v.pipe(v.string(), v.description('The run ID of the standalone activity.')),
      activityType: v.pipe(
        ActivityTypeSchema,
        v.description(
          'The type of the activity, a string that maps to a registered activity on a worker.',
        ),
      ),
      scheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time the activity was originally scheduled via a StartActivityExecution request.',
        ),
      ),
      closeTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If the activity is in a terminal status, this field represents the time the activity transitioned to that status.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'ACTIVITY_EXECUTION_STATUS_UNSPECIFIED',
          'ACTIVITY_EXECUTION_STATUS_RUNNING',
          'ACTIVITY_EXECUTION_STATUS_COMPLETED',
          'ACTIVITY_EXECUTION_STATUS_FAILED',
          'ACTIVITY_EXECUTION_STATUS_CANCELED',
          'ACTIVITY_EXECUTION_STATUS_TERMINATED',
          'ACTIVITY_EXECUTION_STATUS_TIMED_OUT',
        ]),
        v.description(
          'Only scheduled and terminal statuses appear here. More detailed information in PendingActivityInfo but not\n available in the list response.',
        ),
      ),
      searchAttributes: v.pipe(
        SearchAttributesSchema,
        v.description('Search attributes from the start request.'),
      ),
      taskQueue: v.pipe(
        v.string(),
        v.description(
          'The task queue this activity was scheduled on when it was originally started, updated on activity options update.',
        ),
      ),
      stateTransitionCount: v.pipe(v.string(), v.description('Updated on terminal status.')),
      stateSizeBytes: v.pipe(
        v.string(),
        v.description('Updated once on scheduled and once on terminal status.'),
      ),
      executionDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'The difference between close time and scheduled time.\n This field is only populated if the activity is closed.',
        ),
      ),
    }),
  ),
  v.description(
    'Limited activity information returned in the list response.\n When adding fields here, ensure that it is also present in ActivityExecutionInfo (note that it\n may already be present in ActivityExecutionInfo but not at the top-level).',
  ),
)

export type ActivityExecutionListInfo = v.InferOutput<typeof ActivityExecutionListInfoSchema>

export const ActivityExecutionOutcomeSchema = v.pipe(
  v.partial(
    v.object({
      result: v.pipe(
        PayloadsSchema,
        v.description('The result if the activity completed successfully.'),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description('The failure if the activity completed unsuccessfully.'),
      ),
    }),
  ),
  v.description(
    'The outcome of a completed activity execution: either a successful result or a failure.',
  ),
)

export type ActivityExecutionOutcome = v.InferOutput<typeof ActivityExecutionOutcomeSchema>

export const TaskQueueSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      kind: v.pipe(
        v.picklist([
          'TASK_QUEUE_KIND_UNSPECIFIED',
          'TASK_QUEUE_KIND_NORMAL',
          'TASK_QUEUE_KIND_STICKY',
          'TASK_QUEUE_KIND_WORKER_COMMANDS',
        ]),
        v.description('Default: TASK_QUEUE_KIND_NORMAL.'),
      ),
      normalName: v.pipe(
        v.string(),
        v.description(
          'Iff kind == TASK_QUEUE_KIND_STICKY, then this field contains the name of\n the normal task queue that the sticky worker is running on.',
        ),
      ),
    }),
  ),
  v.description('See https://docs.temporal.io/docs/concepts/task-queues/'),
)

export type TaskQueue = v.InferOutput<typeof TaskQueueSchema>

export const ActivityOptionsSchema = v.partial(
  v.object({
    taskQueue: TaskQueueSchema,
    scheduleToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    scheduleToStartTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    startToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    heartbeatTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Maximum permitted time between successful worker heartbeats.'),
    ),
    retryPolicy: v.pipe(
      RetryPolicySchema,
      v.description(
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
      ),
    ),
    priority: v.pipe(
      PrioritySchema,
      v.description(
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
      ),
    ),
  }),
)

export type ActivityOptions = v.InferOutput<typeof ActivityOptionsSchema>

export const ActivityPropertiesModifiedExternallyEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this modification corresponds to.',
      ),
    ),
    newRetryPolicy: v.pipe(
      RetryPolicySchema,
      v.description(
        'If set, update the retry policy of the activity, replacing it with the specified one.\n The number of attempts at the activity is preserved.',
      ),
    ),
  }),
)

export type ActivityPropertiesModifiedExternallyEventAttributes = v.InferOutput<
  typeof ActivityPropertiesModifiedExternallyEventAttributesSchema
>

export const ActivityTaskCancelRequestedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel request corresponds to',
      ),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
  }),
)

export type ActivityTaskCancelRequestedEventAttributes = v.InferOutput<
  typeof ActivityTaskCancelRequestedEventAttributesSchema
>

export const WorkerVersionStampSchema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(
        v.string(),
        v.description(
          'An opaque whole-worker identifier. Replaces the deprecated `binary_checksum` field when this\n message is included in requests which previously used that.',
        ),
      ),
      useVersioning: v.pipe(
        v.boolean(),
        v.description(
          'If set, the worker is opting in to worker versioning. Otherwise, this is used only as a\n marker for workflow reset points and the BuildIDs search attribute.',
        ),
      ),
    }),
  ),
  v.description(
    'Deprecated. This message is replaced with `Deployment` and `VersioningBehavior`.\n Identifies the version(s) of a worker that processed a task',
  ),
)

export type WorkerVersionStamp = v.InferOutput<typeof WorkerVersionStampSchema>

export const ActivityTaskCanceledEventAttributesSchema = v.partial(
  v.object({
    details: v.pipe(
      PayloadsSchema,
      v.description(
        'Additional information that the activity reported upon confirming cancellation',
      ),
    ),
    latestCancelRequestedEventId: v.pipe(
      v.string(),
      v.description(
        'id of the most recent `ACTIVITY_TASK_CANCEL_REQUESTED` event which refers to the same\n activity',
      ),
    ),
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `ACTIVITY_TASK_SCHEDULED` event this cancel confirmation corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `ACTIVITY_TASK_STARTED` event this cancel confirmation corresponds to',
      ),
    ),
    identity: v.pipe(v.string(), v.description('id of the worker who canceled this activity')),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type ActivityTaskCanceledEventAttributes = v.InferOutput<
  typeof ActivityTaskCanceledEventAttributesSchema
>

export const ActivityTaskCompletedEventAttributesSchema = v.partial(
  v.object({
    result: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized results of the activity. IE: The return value of the activity function',
      ),
    ),
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_SCHEDULED` event this completion corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_STARTED` event this completion corresponds to'),
    ),
    identity: v.pipe(v.string(), v.description('id of the worker that completed this task')),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type ActivityTaskCompletedEventAttributes = v.InferOutput<
  typeof ActivityTaskCompletedEventAttributesSchema
>

export const ActivityTaskFailedEventAttributesSchema = v.partial(
  v.object({
    failure: v.pipe(FailureSchema, v.description('Failure details')),
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_SCHEDULED` event this failure corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_STARTED` event this failure corresponds to'),
    ),
    identity: v.pipe(v.string(), v.description('id of the worker that failed this task')),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker who processed this workflow task.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type ActivityTaskFailedEventAttributes = v.InferOutput<
  typeof ActivityTaskFailedEventAttributesSchema
>

export const ActivityTaskScheduledEventAttributesSchema = v.partial(
  v.object({
    activityId: v.pipe(
      v.string(),
      v.description('The worker/user assigned identifier for the activity'),
    ),
    activityType: ActivityTypeSchema,
    taskQueue: TaskQueueSchema,
    header: HeaderSchema,
    input: PayloadsSchema,
    scheduleToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    scheduleToStartTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` or workflow execution timeout if not\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    startToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    heartbeatTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Maximum permitted time between successful worker heartbeats.'),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    retryPolicy: v.pipe(
      RetryPolicySchema,
      v.description(
        "Activities are assigned a default retry policy controlled by the service's dynamic\n configuration. Retries will happen up to `schedule_to_close_timeout`. To disable retries set\n retry_policy.maximum_attempts to 1.",
      ),
    ),
    useWorkflowBuildId: v.pipe(
      v.boolean(),
      v.description(
        "If this is set, the activity would be assigned to the Build ID of the workflow. Otherwise,\n Assignment rules of the activity's Task Queue will be used to determine the Build ID.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]",
      ),
    ),
    priority: v.pipe(
      PrioritySchema,
      v.description(
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
      ),
    ),
  }),
)

export type ActivityTaskScheduledEventAttributes = v.InferOutput<
  typeof ActivityTaskScheduledEventAttributesSchema
>

export const ActivityTaskStartedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_SCHEDULED` event this task corresponds to'),
    ),
    identity: v.pipe(v.string(), v.description('id of the worker that picked up this task')),
    requestId: v.pipe(
      v.string(),
      v.description(
        "This field is populated from the RecordActivityTaskStartedRequest. Matching service would\n set the request_id on the RecordActivityTaskStartedRequest to a new UUID. This is useful\n in case a RecordActivityTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
      ),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting at 1, the number of times this task has been attempted'),
    ),
    lastFailure: v.pipe(
      FailureSchema,
      v.description(
        'Will be set to the most recent failure details, if this task has previously failed and then\n been retried.',
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
    buildIdRedirectCounter: v.pipe(
      v.string(),
      v.description(
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type ActivityTaskStartedEventAttributes = v.InferOutput<
  typeof ActivityTaskStartedEventAttributesSchema
>

export const ActivityTaskTimedOutEventAttributesSchema = v.partial(
  v.object({
    failure: v.pipe(
      FailureSchema,
      v.description(
        'If this activity had failed, was retried, and then timed out, that failure is stored as the\n `cause` in here.',
      ),
    ),
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_SCHEDULED` event this timeout corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `ACTIVITY_TASK_STARTED` event this timeout corresponds to'),
    ),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  }),
)

export type ActivityTaskTimedOutEventAttributes = v.InferOutput<
  typeof ActivityTaskTimedOutEventAttributesSchema
>

export const AlertSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      severity: v.picklist([
        'SEVERITY_UNSPECIFIED',
        'SEVERITY_HIGH',
        'SEVERITY_MEDIUM',
        'SEVERITY_LOW',
      ]),
    }),
  ),
  v.description('Alert contains notification and severity.'),
)

export type Alert = v.InferOutput<typeof AlertSchema>

export const BackfillRequestSchema = v.partial(
  v.object({
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time range to evaluate schedule in. Currently, this time range is\n exclusive on start_time and inclusive on end_time. (This is admittedly\n counterintuitive and it may change in the future, so to be safe, use a\n start time strictly before a scheduled time.) Also note that an action\n nominally scheduled in the interval but with jitter that pushes it after\n end_time will not be included.',
      ),
    ),
    endTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    overlapPolicy: v.pipe(
      v.picklist([
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ]),
      v.description('If set, override overlap policy for this request.'),
    ),
  }),
)

export type BackfillRequest = v.InferOutput<typeof BackfillRequestSchema>

export const BadBinaryInfoSchema = v.partial(
  v.object({
    reason: v.string(),
    operator: v.string(),
    createTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type BadBinaryInfo = v.InferOutput<typeof BadBinaryInfoSchema>

export const BadBinariesSchema = v.partial(
  v.object({ binaries: v.record(v.string(), BadBinaryInfoSchema) }),
)

export type BadBinaries = v.InferOutput<typeof BadBinariesSchema>

export const BatchOperationCancellationSchema = v.pipe(
  v.partial(
    v.object({ identity: v.pipe(v.string(), v.description('The identity of the worker/client')) }),
  ),
  v.description(
    'BatchOperationCancellation sends cancel requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.RequestCancelWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  ),
)

export type BatchOperationCancellation = v.InferOutput<typeof BatchOperationCancellationSchema>

export const BatchOperationDeletionSchema = v.pipe(
  v.partial(
    v.object({ identity: v.pipe(v.string(), v.description('The identity of the worker/client')) }),
  ),
  v.description(
    'BatchOperationDeletion sends deletion requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.DeleteWorkflowExecutionRequest.',
  ),
)

export type BatchOperationDeletion = v.InferOutput<typeof BatchOperationDeletionSchema>

export const BatchOperationInfoSchema = v.partial(
  v.object({
    jobId: v.pipe(v.string(), v.description('Batch job ID')),
    state: v.pipe(
      v.picklist([
        'BATCH_OPERATION_STATE_UNSPECIFIED',
        'BATCH_OPERATION_STATE_RUNNING',
        'BATCH_OPERATION_STATE_COMPLETED',
        'BATCH_OPERATION_STATE_FAILED',
      ]),
      v.description('Batch operation state'),
    ),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Batch operation start time'),
    ),
    closeTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Batch operation close time'),
    ),
  }),
)

export type BatchOperationInfo = v.InferOutput<typeof BatchOperationInfoSchema>

export const ResetOptionsSchema = v.pipe(
  v.partial(
    v.object({
      workflowTaskId: v.pipe(
        v.string(),
        v.description(
          "The id of a specific `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.\n Note that this option doesn't make sense when used as part of a batch request.",
        ),
      ),
      buildId: v.pipe(
        v.string(),
        v.description(
          "Resets to the first workflow task processed by this build id.\n If the workflow was not processed by the build id, or the workflow task can't be\n determined, no reset will be performed.\n Note that by default, this reset is allowed to be to a prior run in a chain of\n continue-as-new.",
        ),
      ),
      resetReapplyType: v.pipe(
        v.picklist([
          'RESET_REAPPLY_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_TYPE_SIGNAL',
          'RESET_REAPPLY_TYPE_NONE',
          'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
        ]),
        v.description('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
      ),
      currentRunOnly: v.pipe(
        v.boolean(),
        v.description(
          'If true, limit the reset to only within the current run. (Applies to build_id targets and\n possibly others in the future.)',
        ),
      ),
      resetReapplyExcludeTypes: v.pipe(
        v.array(
          v.picklist([
            'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
            'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
            'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
            'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
            'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
          ]),
        ),
        v.description('Event types not to be reapplied'),
      ),
    }),
  ),
  v.description(
    'Describes where and how to reset a workflow, used for batch reset currently\n and may be used for single-workflow reset later.',
  ),
)

export type ResetOptions = v.InferOutput<typeof ResetOptionsSchema>

export const PostResetOperationSignalWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      signalName: v.pipe(
        v.string(),
        v.description('The workflow author-defined name of the signal to send to the workflow.'),
      ),
      input: v.pipe(
        PayloadsSchema,
        v.description('Serialized value(s) to provide with the signal.'),
      ),
      header: v.pipe(
        HeaderSchema,
        v.description('Headers that are passed with the signal to the processing workflow.'),
      ),
      links: v.pipe(
        v.array(LinkSchema),
        v.description('Links to be associated with the WorkflowExecutionSignaled event.'),
      ),
    }),
  ),
  v.description(
    'SignalWorkflow represents sending a signal after a workflow reset.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  ),
)

export type PostResetOperationSignalWorkflow = v.InferOutput<
  typeof PostResetOperationSignalWorkflowSchema
>

export const VersioningOverridePinnedOverrideSchema = v.partial(
  v.object({
    behavior: v.pipe(
      v.picklist(['PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED', 'PINNED_OVERRIDE_BEHAVIOR_PINNED']),
      v.description(
        'Defaults to PINNED_OVERRIDE_BEHAVIOR_UNSPECIFIED.\n See `PinnedOverrideBehavior` for details.',
      ),
    ),
    version: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'Specifies the Worker Deployment Version to pin this workflow to.\n Required if the target workflow is not already pinned to a version.\n\n If omitted and the target workflow is already pinned, the effective\n pinned version will be the existing pinned version.\n\n If omitted and the target workflow is not pinned, the override request\n will be rejected with a PreconditionFailed error.',
      ),
    ),
  }),
)

export type VersioningOverridePinnedOverride = v.InferOutput<
  typeof VersioningOverridePinnedOverrideSchema
>

export const DeploymentSchema = v.pipe(
  v.partial(
    v.object({
      seriesName: v.pipe(
        v.string(),
        v.description(
          'Different versions of the same worker service/application are related together by having a\n shared series name.\n Out of all deployments of a series, one can be designated as the current deployment, which\n receives new workflow executions and new tasks of workflows with\n `VERSIONING_BEHAVIOR_AUTO_UPGRADE` versioning behavior.',
        ),
      ),
      buildId: v.pipe(
        v.string(),
        v.description(
          'Build ID changes with each version of the worker when the worker program code and/or config\n changes.',
        ),
      ),
    }),
  ),
  v.description(
    '`Deployment` identifies a deployment of Temporal workers. The combination of deployment series\n name + build ID serves as the identifier. User can use `WorkerDeploymentOptions` in their worker\n programs to specify these values.\n Deprecated.',
  ),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const VersioningOverrideSchema = v.pipe(
  v.partial(
    v.object({
      pinned: v.pipe(
        VersioningOverridePinnedOverrideSchema,
        v.description('Override the workflow to have Pinned behavior.'),
      ),
      autoUpgrade: v.pipe(
        v.boolean(),
        v.description('Override the workflow to have AutoUpgrade behavior.'),
      ),
      behavior: v.pipe(
        v.picklist([
          'VERSIONING_BEHAVIOR_UNSPECIFIED',
          'VERSIONING_BEHAVIOR_PINNED',
          'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        ]),
        v.description('Required.\n Deprecated. Use `override`.'),
      ),
      deployment: v.pipe(
        DeploymentSchema,
        v.description(
          'Required if behavior is `PINNED`. Must be null if behavior is `AUTO_UPGRADE`.\n Identifies the worker deployment to pin the workflow to.\n Deprecated. Use `override.pinned.version`.',
        ),
      ),
      pinnedVersion: v.pipe(
        v.string(),
        v.description(
          'Required if behavior is `PINNED`. Must be absent if behavior is not `PINNED`.\n Identifies the worker deployment version to pin the workflow to, in the format\n "<deployment_name>.<build_id>".\n Deprecated. Use `override.pinned.version`.',
        ),
      ),
    }),
  ),
  v.description(
    'Used to override the versioning behavior (and pinned deployment version, if applicable) of a\n specific workflow execution. If set, this override takes precedence over worker-sent values.\n See `WorkflowExecutionInfo.VersioningInfo` for more information.\n\n To remove the override, call `UpdateWorkflowExecutionOptions` with a null\n `VersioningOverride`, and use the `update_mask` to indicate that it should be mutated.\n\n Pinned behavior overrides are automatically inherited by child workflows, workflow retries, continue-as-new\n workflows, and cron workflows.',
  ),
)

export type VersioningOverride = v.InferOutput<typeof VersioningOverrideSchema>

export const TimeSkippingConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Enables or disables time skipping for this workflow execution.'),
      ),
      maxSkippedDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Maximum total virtual time that can be skipped.'),
      ),
      maxElapsedDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Maximum elapsed time since time skipping was enabled.\n This includes both skipped time and real time elapsing.',
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for time skipping during a workflow execution.\n When enabled, virtual time advances automatically whenever there is no in-flight work.\n In-flight work includes activities, child workflows, Nexus operations, signal/cancel external workflow operations,\n and possibly other features added in the future.\n User timers are not classified as in-flight work and will be skipped over.\n When time advances, it skips to the earlier of the next user timer or the configured bound, if either exists.\n \n Propagation behavior of time skipping:\n The enabled flag, bound fields, and accumulated skipped duration are propagated to related executions as follows:\n (1) Child workflows and continue-as-new: both the configuration and the accumulated skipped duration are\n     inherited from the current execution. The configured bound is shared between the inherited skipped\n     duration and any additional duration skipped by the new run.\n (2) Retry and cron: the configuration and accumulated skipped duration are inherited as recorded when the\n     current workflow started; the accumulated skipped duration of the current run is not propagated.\n (3) Reset: the new run retains the time-skipping configuration of the current execution. Because reset replays\n     all events up to the reset point and re-applies any UpdateWorkflowExecutionOptions changes made after that\n     point, the resulting run ends up with the same final time-skipping configuration as the previous run.',
  ),
)

export type TimeSkippingConfig = v.InferOutput<typeof TimeSkippingConfigSchema>

export const WorkflowExecutionOptionsSchema = v.partial(
  v.object({
    versioningOverride: v.pipe(
      VersioningOverrideSchema,
      v.description(
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.',
      ),
    ),
    priority: v.pipe(
      PrioritySchema,
      v.description("If set, overrides the workflow's priority sent by the SDK."),
    ),
    timeSkippingConfig: v.pipe(
      TimeSkippingConfigSchema,
      v.description(
        'Time-skipping configuration for this workflow execution.\n If not set, the time-skipping configuration is not updated by this request;\n the existing configuration is preserved.',
      ),
    ),
  }),
)

export type WorkflowExecutionOptions = v.InferOutput<typeof WorkflowExecutionOptionsSchema>

export const PostResetOperationUpdateWorkflowOptionsSchema = v.pipe(
  v.partial(
    v.object({
      workflowExecutionOptions: v.pipe(
        WorkflowExecutionOptionsSchema,
        v.description(
          'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
        ),
      ),
    }),
  ),
  v.description(
    'UpdateWorkflowOptions represents updating workflow execution options after a workflow reset.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  ),
)

export type PostResetOperationUpdateWorkflowOptions = v.InferOutput<
  typeof PostResetOperationUpdateWorkflowOptionsSchema
>

export const PostResetOperationSchema = v.pipe(
  v.partial(
    v.object({
      signalWorkflow: PostResetOperationSignalWorkflowSchema,
      updateWorkflowOptions: PostResetOperationUpdateWorkflowOptionsSchema,
    }),
  ),
  v.description(
    'PostResetOperation represents an operation to be performed on the new workflow execution after a workflow reset.',
  ),
)

export type PostResetOperation = v.InferOutput<typeof PostResetOperationSchema>

export const BatchOperationResetSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
      options: v.pipe(
        ResetOptionsSchema,
        v.description(
          'Describes what to reset to and how. If set, `reset_type` and `reset_reapply_type` are ignored.',
        ),
      ),
      resetType: v.pipe(
        v.picklist([
          'RESET_TYPE_UNSPECIFIED',
          'RESET_TYPE_FIRST_WORKFLOW_TASK',
          'RESET_TYPE_LAST_WORKFLOW_TASK',
        ]),
        v.description('Deprecated. Use `options`.'),
      ),
      resetReapplyType: v.pipe(
        v.picklist([
          'RESET_REAPPLY_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_TYPE_SIGNAL',
          'RESET_REAPPLY_TYPE_NONE',
          'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
        ]),
        v.description('Deprecated. Use `options`.'),
      ),
      postResetOperations: v.pipe(
        v.array(PostResetOperationSchema),
        v.description(
          'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
        ),
      ),
    }),
  ),
  v.description(
    'BatchOperationReset sends reset requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.ResetWorkflowExecutionRequest.',
  ),
)

export type BatchOperationReset = v.InferOutput<typeof BatchOperationResetSchema>

export const BatchOperationResetActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
      type: v.string(),
      matchAll: v.boolean(),
      resetAttempts: v.pipe(
        v.boolean(),
        v.description('Setting this flag will also reset the number of attempts.'),
      ),
      resetHeartbeat: v.pipe(
        v.boolean(),
        v.description('Setting this flag will also reset the heartbeat details.'),
      ),
      keepPaused: v.pipe(
        v.boolean(),
        v.description('If activity is paused, it will remain paused after reset'),
      ),
      jitter: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
        ),
      ),
      restoreOriginalOptions: v.pipe(
        v.boolean(),
        v.description(
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.',
        ),
      ),
    }),
  ),
  v.description(
    'BatchOperationResetActivities sends activity reset requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.ResetActivityRequest',
  ),
)

export type BatchOperationResetActivities = v.InferOutput<
  typeof BatchOperationResetActivitiesSchema
>

export const BatchOperationSignalSchema = v.pipe(
  v.partial(
    v.object({
      signal: v.pipe(
        v.string(),
        v.description('The workflow author-defined name of the signal to send to the workflow'),
      ),
      input: v.pipe(
        PayloadsSchema,
        v.description('Serialized value(s) to provide with the signal'),
      ),
      header: v.pipe(
        HeaderSchema,
        v.description(
          'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
        ),
      ),
      identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    }),
  ),
  v.description(
    'BatchOperationSignal sends signals to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.SignalWorkflowExecutionRequest.',
  ),
)

export type BatchOperationSignal = v.InferOutput<typeof BatchOperationSignalSchema>

export const BatchOperationTerminationSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(
        PayloadsSchema,
        v.description('Serialized value(s) to provide to the termination event'),
      ),
      identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    }),
  ),
  v.description(
    'BatchOperationTermination sends terminate requests to batch workflows.\n Keep the parameter in sync with temporal.api.workflowservice.v1.TerminateWorkflowExecutionRequest.\n Ignore first_execution_run_id because this is used for single workflow operation.',
  ),
)

export type BatchOperationTermination = v.InferOutput<typeof BatchOperationTerminationSchema>

export const BatchOperationUnpauseActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
      type: v.string(),
      matchAll: v.boolean(),
      resetAttempts: v.pipe(
        v.boolean(),
        v.description('Setting this flag will also reset the number of attempts.'),
      ),
      resetHeartbeat: v.pipe(
        v.boolean(),
        v.description('Setting this flag will also reset the heartbeat details.'),
      ),
      jitter: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'If set, the activity will start at a random time within the specified jitter\n duration, introducing variability to the start time.',
        ),
      ),
    }),
  ),
  v.description('BatchOperationUnpauseActivities sends unpause requests to batch workflows.'),
)

export type BatchOperationUnpauseActivities = v.InferOutput<
  typeof BatchOperationUnpauseActivitiesSchema
>

export const BatchOperationUpdateActivityOptionsSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
      type: v.string(),
      matchAll: v.boolean(),
      activityOptions: v.pipe(
        ActivityOptionsSchema,
        v.description(
          'Update Activity options. Partial updates are accepted and controlled by update_mask.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description('Controls which fields from `activity_options` will be applied'),
      ),
      restoreOriginal: v.pipe(
        v.boolean(),
        v.description(
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first ActivityTaskScheduled event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
        ),
      ),
    }),
  ),
  v.description(
    'BatchOperationUpdateActivityOptions sends an update-activity-options requests in a batch.\n NOTE: keep in sync with temporal.api.workflowservice.v1.UpdateActivityRequest',
  ),
)

export type BatchOperationUpdateActivityOptions = v.InferOutput<
  typeof BatchOperationUpdateActivityOptionsSchema
>

export const BatchOperationUpdateWorkflowExecutionOptionsSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
      workflowExecutionOptions: v.pipe(
        WorkflowExecutionOptionsSchema,
        v.description(
          'Update Workflow options that were originally specified via StartWorkflowExecution. Partial updates are accepted and controlled by update_mask.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
        ),
      ),
    }),
  ),
  v.description(
    'BatchOperationUpdateWorkflowExecutionOptions sends UpdateWorkflowExecutionOptions requests to batch workflows.\n Keep the parameters in sync with temporal.api.workflowservice.v1.UpdateWorkflowExecutionOptionsRequest.',
  ),
)

export type BatchOperationUpdateWorkflowExecutionOptions = v.InferOutput<
  typeof BatchOperationUpdateWorkflowExecutionOptionsSchema
>

export const RampByPercentageSchema = v.partial(
  v.object({
    rampPercentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Acceptable range is [0,100).'),
    ),
  }),
)

export type RampByPercentage = v.InferOutput<typeof RampByPercentageSchema>

export const BuildIdAssignmentRuleSchema = v.pipe(
  v.partial(
    v.object({
      targetBuildId: v.string(),
      percentageRamp: v.pipe(
        RampByPercentageSchema,
        v.description(
          'This ramp is useful for gradual Blue/Green deployments (and similar)\n where you want to send a certain portion of the traffic to the target\n Build ID.',
        ),
      ),
    }),
  ),
  v.description(
    'Assignment rules are applied to *new* Workflow and Activity executions at\n schedule time to assign them to a Build ID.\n\n Assignment rules will not be used in the following cases:\n    - Child Workflows or Continue-As-New Executions who inherit their\n      parent/previous Workflow\'s assigned Build ID (by setting the\n      `inherit_build_id` flag - default behavior in SDKs when the same Task Queue\n      is used.)\n    - An Activity that inherits the assigned Build ID of its Workflow (by\n      setting the `use_workflow_build_id` flag - default behavior in SDKs\n      when the same Task Queue is used.)\n\n In absence of (applicable) redirect rules (`CompatibleBuildIdRedirectRule`s)\n the task will be dispatched to Workers of the Build ID determined by the\n assignment rules (or inherited). Otherwise, the final Build ID will be\n determined by the redirect rules.\n\n Once a Workflow completes its first Workflow Task in a particular Build ID it\n stays in that Build ID regardless of changes to assignment rules. Redirect\n rules can be used to move the workflow to another compatible Build ID.\n\n When using Worker Versioning on a Task Queue, in the steady state,\n there should typically be a single assignment rule to send all new executions\n to the latest Build ID. Existence of at least one such "unconditional"\n rule at all times is enforces by the system, unless the `force` flag is used\n by the user when replacing/deleting these rules (for exceptional cases).\n\n During a deployment, one or more additional rules can be added to assign a\n subset of the tasks to a new Build ID based on a "ramp percentage".\n\n When there are multiple assignment rules for a Task Queue, the rules are\n evaluated in order, starting from index 0. The first applicable rule will be\n applied and the rest will be ignored.\n\n In the event that no assignment rule is applicable on a task (or the Task\n Queue is simply not versioned), the tasks will be dispatched to an\n unversioned Worker.',
  ),
)

export type BuildIdAssignmentRule = v.InferOutput<typeof BuildIdAssignmentRuleSchema>

export const TaskQueueReachabilitySchema = v.pipe(
  v.partial(
    v.object({
      taskQueue: v.string(),
      reachability: v.pipe(
        v.array(
          v.picklist([
            'TASK_REACHABILITY_UNSPECIFIED',
            'TASK_REACHABILITY_NEW_WORKFLOWS',
            'TASK_REACHABILITY_EXISTING_WORKFLOWS',
            'TASK_REACHABILITY_OPEN_WORKFLOWS',
            'TASK_REACHABILITY_CLOSED_WORKFLOWS',
          ]),
        ),
        v.description(
          'Task reachability for a worker in a single task queue.\n See the TaskReachability docstring for information about each enum variant.\n If reachability is empty, this worker is considered unreachable in this task queue.',
        ),
      ),
    }),
  ),
  v.description('Reachability of tasks for a worker on a single task queue.'),
)

export type TaskQueueReachability = v.InferOutput<typeof TaskQueueReachabilitySchema>

export const BuildIdReachabilitySchema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(v.string(), v.description('A build id or empty if unversioned.')),
      taskQueueReachability: v.pipe(
        v.array(TaskQueueReachabilitySchema),
        v.description('Reachability per task queue.'),
      ),
    }),
  ),
  v.description('Reachability of tasks for a worker by build id, in one or more task queues.'),
)

export type BuildIdReachability = v.InferOutput<typeof BuildIdReachabilitySchema>

export const CalendarSpecSchema = v.pipe(
  v.partial(
    v.object({
      second: v.pipe(v.string(), v.description('Expression to match seconds. Default: 0')),
      minute: v.pipe(v.string(), v.description('Expression to match minutes. Default: 0')),
      hour: v.pipe(v.string(), v.description('Expression to match hours. Default: 0')),
      dayOfMonth: v.pipe(
        v.string(),
        v.description(
          'Expression to match days of the month. Default: *\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
        ),
      ),
      month: v.pipe(v.string(), v.description('Expression to match months. Default: *')),
      year: v.pipe(v.string(), v.description('Expression to match years. Default: *')),
      dayOfWeek: v.pipe(
        v.string(),
        v.description('Expression to match days of the week. Default: *'),
      ),
      comment: v.pipe(
        v.string(),
        v.description('Free-form comment describing the intention of this spec.'),
      ),
    }),
  ),
  v.description(
    'CalendarSpec describes an event specification relative to the calendar,\n similar to a traditional cron specification, but with labeled fields. Each\n field can be one of:\n   *: matches always\n   x: matches when the field equals x\n   x/y : matches when the field equals x+n*y where n is an integer\n   x-z: matches when the field is between x and z inclusive\n   w,x,y,...: matches when the field is one of the listed values\n Each x, y, z, ... is either a decimal integer, or a month or day of week name\n or abbreviation (in the appropriate fields).\n A timestamp matches if all fields match.\n Note that fields have different default values, for convenience.\n Note that the special case that some cron implementations have for treating\n day_of_month and day_of_week as "or" instead of "and" when both are set is\n not implemented.\n day_of_week can accept 0 or 7 as Sunday\n CalendarSpec gets compiled into StructuredCalendarSpec, which is what will be\n returned if you describe the schedule.',
  ),
)

export type CalendarSpec = v.InferOutput<typeof CalendarSpecSchema>

export const CallbackNexusSchema = v.partial(
  v.object({
    url: v.pipe(v.string(), v.description('Callback URL.')),
    header: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Header to attach to callback request.'),
    ),
  }),
)

export type CallbackNexus = v.InferOutput<typeof CallbackNexusSchema>

export const CallbackInternalSchema = v.pipe(
  v.partial(v.object({ data: v.pipe(v.string(), v.description('Opaque internal data.')) })),
  v.description(
    'Callbacks to be delivered internally within the system.\n This variant is not settable in the API and will be rejected by the service with an INVALID_ARGUMENT error.\n The only reason that this is exposed is because callbacks are replicated across clusters via the\n WorkflowExecutionStarted event, which is defined in the public API.',
  ),
)

export type CallbackInternal = v.InferOutput<typeof CallbackInternalSchema>

export const CallbackSchema = v.pipe(
  v.partial(
    v.object({
      nexus: CallbackNexusSchema,
      internal: CallbackInternalSchema,
      links: v.pipe(
        v.array(LinkSchema),
        v.description(
          'Links associated with the callback. It can be used to link to underlying resources of the\n callback.',
        ),
      ),
    }),
  ),
  v.description(
    'Callback to attach to various events in the system, e.g. workflow run completion.',
  ),
)

export type Callback = v.InferOutput<typeof CallbackSchema>

export const CallbackInfoSchema = v.pipe(
  v.partial(
    v.object({
      callback: v.pipe(
        CallbackSchema,
        v.description(
          'Information on how this callback should be invoked (e.g. its URL and type).',
        ),
      ),
      registrationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the callback was registered.'),
      ),
      state: v.pipe(
        v.picklist([
          'CALLBACK_STATE_UNSPECIFIED',
          'CALLBACK_STATE_STANDBY',
          'CALLBACK_STATE_SCHEDULED',
          'CALLBACK_STATE_BACKING_OFF',
          'CALLBACK_STATE_FAILED',
          'CALLBACK_STATE_SUCCEEDED',
          'CALLBACK_STATE_BLOCKED',
        ]),
        v.description('The current state of the callback.'),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of attempts made to deliver the callback.\n This number represents a minimum bound since the attempt is incremented after the callback request completes.',
        ),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the last attempt completed.'),
      ),
      lastAttemptFailure: v.pipe(
        FailureSchema,
        v.description("The last attempt's failure, if any."),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the next attempt is scheduled.'),
      ),
      blockedReason: v.pipe(
        v.string(),
        v.description('If the state is BLOCKED, blocked reason provides additional information.'),
      ),
    }),
  ),
  v.description(
    'Common callback information. Specific CallbackInfo messages should embed this and may include additional fields.',
  ),
)

export type CallbackInfo = v.InferOutput<typeof CallbackInfoSchema>

export const ChildWorkflowExecutionCanceledEventAttributesSchema = v.partial(
  v.object({
    details: PayloadsSchema,
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      ),
    ),
  }),
)

export type ChildWorkflowExecutionCanceledEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionCanceledEventAttributesSchema
>

export const ChildWorkflowExecutionCompletedEventAttributesSchema = v.partial(
  v.object({
    result: PayloadsSchema,
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      ),
    ),
  }),
)

export type ChildWorkflowExecutionCompletedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionCompletedEventAttributesSchema
>

export const ChildWorkflowExecutionFailedEventAttributesSchema = v.partial(
  v.object({
    failure: FailureSchema,
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      ),
    ),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  }),
)

export type ChildWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionFailedEventAttributesSchema
>

export const ChildWorkflowExecutionStartedEventAttributesSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    header: HeaderSchema,
  }),
)

export type ChildWorkflowExecutionStartedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionStartedEventAttributesSchema
>

export const ChildWorkflowExecutionTerminatedEventAttributesSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      ),
    ),
  }),
)

export type ChildWorkflowExecutionTerminatedEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionTerminatedEventAttributesSchema
>

export const ChildWorkflowExecutionTimedOutEventAttributesSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `CHILD_WORKFLOW_EXECUTION_STARTED` event which this event corresponds to',
      ),
    ),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
  }),
)

export type ChildWorkflowExecutionTimedOutEventAttributes = v.InferOutput<
  typeof ChildWorkflowExecutionTimedOutEventAttributesSchema
>

export const ClusterReplicationConfigSchema = v.partial(v.object({ clusterName: v.string() }))

export type ClusterReplicationConfig = v.InferOutput<typeof ClusterReplicationConfigSchema>

export const CompatibleBuildIdRedirectRuleSchema = v.pipe(
  v.partial(
    v.object({
      sourceBuildId: v.string(),
      targetBuildId: v.pipe(
        v.string(),
        v.description(
          'Target Build ID must be compatible with the Source Build ID; that is it\n must be able to process event histories made by the Source Build ID by\n using [Patching](https://docs.temporal.io/workflows#patching) or other\n means.',
        ),
      ),
    }),
  ),
  v.description(
    "These rules apply to tasks assigned to a particular Build ID\n (`source_build_id`) to redirect them to another *compatible* Build ID\n (`target_build_id`).\n\n It is user's responsibility to ensure that the target Build ID is compatible\n with the source Build ID (e.g. by using the Patching API).\n\n Most deployments are not expected to need these rules, however following\n situations can greatly benefit from redirects:\n  - Need to move long-running Workflow Executions from an old Build ID to a\n    newer one.\n  - Need to hotfix some broken or stuck Workflow Executions.\n\n In steady state, redirect rules are beneficial when dealing with old\n Executions ran on now-decommissioned Build IDs:\n  - To redirecting the Workflow Queries to the current (compatible) Build ID.\n  - To be able to Reset an old Execution so it can run on the current\n    (compatible) Build ID.\n\n Redirect rules can be chained.",
  ),
)

export type CompatibleBuildIdRedirectRule = v.InferOutput<
  typeof CompatibleBuildIdRedirectRuleSchema
>

export const CompatibleVersionSetSchema = v.pipe(
  v.partial(
    v.object({
      buildIds: v.pipe(
        v.array(v.string()),
        v.description(
          'All the compatible versions, unordered, except for the last element, which is considered the set "default".',
        ),
      ),
    }),
  ),
  v.description(
    'Used by the worker versioning APIs, represents an unordered set of one or more versions which are\n considered to be compatible with each other. Currently the versions are always worker build IDs.',
  ),
)

export type CompatibleVersionSet = v.InferOutput<typeof CompatibleVersionSetSchema>

export const ComputeProviderSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the compute provider. This string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the provider_details field.',
        ),
      ),
      details: v.pipe(
        PayloadSchema,
        v.description(
          "Contains provider-specific instructions and configuration.\n For server-implemented providers, use the SDK's default content\n converter to ensure the server can understand it.\n For remote-implemented providers, you might use your own content\n converters according to what the remote endpoints understand.",
        ),
      ),
      nexusEndpoint: v.pipe(
        v.string(),
        v.description(
          'Optional. If the compute provider is a Nexus service, this should point\n there.',
        ),
      ),
    }),
  ),
  v.description(
    "ComputeProvider stores information used by a worker control plane controller\n to respond to worker lifecycle events. For example, when a Task is received\n on a TaskQueue that has no active pollers, a serverless worker lifecycle\n controller might need to invoke an AWS Lambda Function that itself ends up\n calling the SDK's worker.New() function.",
  ),
)

export type ComputeProvider = v.InferOutput<typeof ComputeProviderSchema>

export const ComputeScalerSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the compute scaler. this string is implementation-specific and\n can be used by implementations to understand how to interpret the\n contents of the scaler_details field.',
        ),
      ),
      details: v.pipe(
        PayloadSchema,
        v.description(
          "Contains scaler-specific instructions and configuration.\n For server-implemented scalers, use the SDK's default data\n converter to ensure the server can understand it.\n For remote-implemented scalers, you might use your own data\n converters according to what the remote endpoints understand.",
        ),
      ),
    }),
  ),
  v.description(
    'ComputeScaler instructs the Temporal Service when to scale up or down the number of\n Workers that comprise a WorkerDeployment.',
  ),
)

export type ComputeScaler = v.InferOutput<typeof ComputeScalerSchema>

export const ComputeConfigScalingGroupSchema = v.partial(
  v.object({
    taskQueueTypes: v.pipe(
      v.array(
        v.picklist([
          'TASK_QUEUE_TYPE_UNSPECIFIED',
          'TASK_QUEUE_TYPE_WORKFLOW',
          'TASK_QUEUE_TYPE_ACTIVITY',
          'TASK_QUEUE_TYPE_NEXUS',
        ]),
      ),
      v.description(
        'Optional. The set of task queue types this scaling group serves.\n If not provided, this scaling group serves all not otherwise defined\n task types.',
      ),
    ),
    provider: v.pipe(
      ComputeProviderSchema,
      v.description(
        'Stores instructions for a worker control plane controller how to respond\n to worker lifeycle events.',
      ),
    ),
    scaler: v.pipe(
      ComputeScalerSchema,
      v.description(
        'Informs a worker lifecycle controller *when* and *how often* to perform\n certain worker lifecycle actions like starting a serverless worker.',
      ),
    ),
  }),
)

export type ComputeConfigScalingGroup = v.InferOutput<typeof ComputeConfigScalingGroupSchema>

export const ComputeConfigSchema = v.pipe(
  v.partial(
    v.object({
      scalingGroups: v.pipe(
        v.record(v.string(), ComputeConfigScalingGroupSchema),
        v.description(
          'Each scaling group describes a compute config for a specific subset of the worker\n deployment version: covering a specific set of task types and/or regions.\n Having different configurations for different task types, allows independent\n tuning of activity and workflow task processing (for example).\n\n The key of the map is the ID of the scaling group used to reference it in subsequent\n update calls.',
        ),
      ),
    }),
  ),
  v.description(
    'ComputeConfig stores configuration that helps a worker control plane\n controller understand *when* and *how* to respond to worker lifecycle\n events.',
  ),
)

export type ComputeConfig = v.InferOutput<typeof ComputeConfigSchema>

export const ComputeConfigScalingGroupSummarySchema = v.partial(
  v.object({
    taskQueueTypes: v.array(
      v.picklist([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
    ),
    providerType: v.string(),
  }),
)

export type ComputeConfigScalingGroupSummary = v.InferOutput<
  typeof ComputeConfigScalingGroupSummarySchema
>

export const ComputeConfigScalingGroupUpdateSchema = v.partial(
  v.object({
    scalingGroup: ComputeConfigScalingGroupSchema,
    updateMask: v.pipe(
      v.string(),
      v.description(
        'Controls which fields from `scaling_group` will be applied. Semantics:\n - Mask is ignored for new scaling groups (only applicable when scaling group already exists).\n - Empty mask for an existing scaling group is no-op: no change.\n - Non-empty mask for an existing scaling group will update/unset only to the fields\n   mentioned in the mask.\n - Accepted paths: "task_queue_types", "provider", "provider.type", "provider.details",\n   "provider.nexus_endpoint", "scaler", "scaler.type", "scaler.details"',
      ),
    ),
  }),
)

export type ComputeConfigScalingGroupUpdate = v.InferOutput<
  typeof ComputeConfigScalingGroupUpdateSchema
>

export const ComputeConfigSummarySchema = v.pipe(
  v.partial(
    v.object({ scalingGroups: v.record(v.string(), ComputeConfigScalingGroupSummarySchema) }),
  ),
  v.description('A subset of information in ComputeConfig optimized for list views.'),
)

export type ComputeConfigSummary = v.InferOutput<typeof ComputeConfigSummarySchema>

export const ConfigMetadataSchema = v.partial(
  v.object({
    reason: v.pipe(v.string(), v.description('Reason for why the config was set.')),
    updateIdentity: v.pipe(
      v.string(),
      v.description("Identity of the last updater.\n Set by the request's identity field."),
    ),
    updateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time of the last update.'),
    ),
  }),
)

export type ConfigMetadata = v.InferOutput<typeof ConfigMetadataSchema>

export const CountActivityExecutionsResponseAggregationGroupSchema = v.partial(
  v.object({ groupValues: v.array(PayloadSchema), count: v.string() }),
)

export type CountActivityExecutionsResponseAggregationGroup = v.InferOutput<
  typeof CountActivityExecutionsResponseAggregationGroupSchema
>

export const CountActivityExecutionsResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description(
        'If `query` is not grouping by any field, the count is an approximate number\n of activities that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of activities matching the query.',
      ),
    ),
    groups: v.pipe(
      v.array(CountActivityExecutionsResponseAggregationGroupSchema),
      v.description(
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      ),
    ),
  }),
)

export type CountActivityExecutionsResponse = v.InferOutput<
  typeof CountActivityExecutionsResponseSchema
>

export const CountNexusOperationExecutionsResponseAggregationGroupSchema = v.partial(
  v.object({ groupValues: v.array(PayloadSchema), count: v.string() }),
)

export type CountNexusOperationExecutionsResponseAggregationGroup = v.InferOutput<
  typeof CountNexusOperationExecutionsResponseAggregationGroupSchema
>

export const CountNexusOperationExecutionsResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description(
        'If `query` is not grouping by any field, the count is an approximate number\n of operations that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of operations matching the query.',
      ),
    ),
    groups: v.pipe(
      v.array(CountNexusOperationExecutionsResponseAggregationGroupSchema),
      v.description(
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      ),
    ),
  }),
)

export type CountNexusOperationExecutionsResponse = v.InferOutput<
  typeof CountNexusOperationExecutionsResponseSchema
>

export const CountSchedulesResponseAggregationGroupSchema = v.partial(
  v.object({ groupValues: v.array(PayloadSchema), count: v.string() }),
)

export type CountSchedulesResponseAggregationGroup = v.InferOutput<
  typeof CountSchedulesResponseAggregationGroupSchema
>

export const CountSchedulesResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description(
        'If `query` is not grouping by any field, the count is an approximate number\n of schedules that match the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of schedules matching the query.',
      ),
    ),
    groups: v.pipe(
      v.array(CountSchedulesResponseAggregationGroupSchema),
      v.description(
        'Contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      ),
    ),
  }),
)

export type CountSchedulesResponse = v.InferOutput<typeof CountSchedulesResponseSchema>

export const CountWorkflowExecutionsResponseAggregationGroupSchema = v.partial(
  v.object({ groupValues: v.array(PayloadSchema), count: v.string() }),
)

export type CountWorkflowExecutionsResponseAggregationGroup = v.InferOutput<
  typeof CountWorkflowExecutionsResponseAggregationGroupSchema
>

export const CountWorkflowExecutionsResponseSchema = v.partial(
  v.object({
    count: v.pipe(
      v.string(),
      v.description(
        'If `query` is not grouping by any field, the count is an approximate number\n of workflows that matches the query.\n If `query` is grouping by a field, the count is simply the sum of the counts\n of the groups returned in the response. This number can be smaller than the\n total number of workflows matching the query.',
      ),
    ),
    groups: v.pipe(
      v.array(CountWorkflowExecutionsResponseAggregationGroupSchema),
      v.description(
        '`groups` contains the groups if the request is grouping by a field.\n The list might not be complete, and the counts of each group is approximate.',
      ),
    ),
  }),
)

export type CountWorkflowExecutionsResponse = v.InferOutput<
  typeof CountWorkflowExecutionsResponseSchema
>

export const EndpointTargetWorkerSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(v.string(), v.description('Namespace to route requests to.')),
      taskQueue: v.pipe(v.string(), v.description('Nexus task queue to route requests to.')),
    }),
  ),
  v.description('Target a worker polling on a Nexus task queue in a specific namespace.'),
)

export type EndpointTargetWorker = v.InferOutput<typeof EndpointTargetWorkerSchema>

export const EndpointTargetExternalSchema = v.pipe(
  v.partial(v.object({ url: v.pipe(v.string(), v.description('URL to call.')) })),
  v.description(
    'Target an external server by URL.\n At a later point, this will support providing credentials, in the meantime, an http.RoundTripper can be injected\n into the server to modify the request.',
  ),
)

export type EndpointTargetExternal = v.InferOutput<typeof EndpointTargetExternalSchema>

export const EndpointTargetSchema = v.pipe(
  v.partial(
    v.object({ worker: EndpointTargetWorkerSchema, external: EndpointTargetExternalSchema }),
  ),
  v.description('Target to route requests to.'),
)

export type EndpointTarget = v.InferOutput<typeof EndpointTargetSchema>

export const EndpointSpecSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Endpoint name, unique for this cluster. Must match `[a-zA-Z_][a-zA-Z0-9_]*`.\n Renaming an endpoint breaks all workflow callers that reference this endpoint, causing operations to fail.',
        ),
      ),
      description: v.pipe(
        PayloadSchema,
        v.description(
          'Markdown description serialized as a single JSON string.\n If the Payload is encrypted, the UI and CLI may decrypt with the configured codec server endpoint.\n By default, the server enforces a limit of 20,000 bytes for this entire payload.',
        ),
      ),
      target: v.pipe(EndpointTargetSchema, v.description('Target to route requests to.')),
    }),
  ),
  v.description('Contains mutable fields for an Endpoint.'),
)

export type EndpointSpec = v.InferOutput<typeof EndpointSpecSchema>

export const CreateNexusEndpointRequestSchema = v.partial(
  v.object({ spec: v.pipe(EndpointSpecSchema, v.description('Endpoint definition to create.')) }),
)

export type CreateNexusEndpointRequest = v.InferOutput<typeof CreateNexusEndpointRequestSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(
        v.string(),
        v.description(
          'Data version for this endpoint, incremented for every update issued via the UpdateNexusEndpoint API.',
        ),
      ),
      id: v.pipe(v.string(), v.description('Unique server-generated endpoint ID.')),
      spec: v.pipe(EndpointSpecSchema, v.description('Spec for the endpoint.')),
      createdTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the endpoint was created.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
        ),
      ),
      lastModifiedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the endpoint was last modified.\n Will not be set if the endpoint has never been modified.\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Not following linter rules. --)',
        ),
      ),
      urlPrefix: v.pipe(
        v.string(),
        v.description(
          "Server exposed URL prefix for invocation of operations on this endpoint.\n This doesn't include the protocol, hostname or port as the server does not know how it should be accessed\n publicly. The URL is stable in the face of endpoint renames.",
        ),
      ),
    }),
  ),
  v.description(
    'A cluster-global binding from an endpoint ID to a target for dispatching incoming Nexus requests.',
  ),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const CreateNexusEndpointResponseSchema = v.partial(
  v.object({
    endpoint: v.pipe(
      EndpointSchema,
      v.description(
        'Data post acceptance. Can be used to issue additional updates to this record.',
      ),
    ),
  }),
)

export type CreateNexusEndpointResponse = v.InferOutput<typeof CreateNexusEndpointResponseSchema>

export const RangeSchema = v.pipe(
  v.partial(
    v.object({
      start: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Start of range (inclusive).'),
      ),
      end: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('End of range (inclusive).'),
      ),
      step: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Step (optional, default 1).'),
      ),
    }),
  ),
  v.description(
    'Range represents a set of integer values, used to match fields of a calendar\n time in StructuredCalendarSpec. If end < start, then end is interpreted as\n equal to start. This means you can use a Range with start set to a value, and\n end and step unset (defaulting to 0) to represent a single value.',
  ),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const StructuredCalendarSpecSchema = v.pipe(
  v.partial(
    v.object({
      second: v.pipe(v.array(RangeSchema), v.description('Match seconds (0-59)')),
      minute: v.pipe(v.array(RangeSchema), v.description('Match minutes (0-59)')),
      hour: v.pipe(v.array(RangeSchema), v.description('Match hours (0-23)')),
      dayOfMonth: v.pipe(
        v.array(RangeSchema),
        v.description(
          'Match days of the month (1-31)\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: standard name of field --)',
        ),
      ),
      month: v.pipe(v.array(RangeSchema), v.description('Match months (1-12)')),
      year: v.pipe(v.array(RangeSchema), v.description('Match years.')),
      dayOfWeek: v.pipe(
        v.array(RangeSchema),
        v.description('Match days of the week (0-6; 0 is Sunday).'),
      ),
      comment: v.pipe(
        v.string(),
        v.description('Free-form comment describing the intention of this spec.'),
      ),
    }),
  ),
  v.description(
    'StructuredCalendarSpec describes an event specification relative to the\n calendar, in a form that\'s easy to work with programmatically. Each field can\n be one or more ranges.\n A timestamp matches if at least one range of each field matches the\n corresponding fields of the timestamp, except for year: if year is missing,\n that means all years match. For all fields besides year, at least one Range\n must be present to match anything.\n Relative expressions such as "last day of the month" or "third Monday" are not currently\n representable; callers must enumerate the concrete days they require.',
  ),
)

export type StructuredCalendarSpec = v.InferOutput<typeof StructuredCalendarSpecSchema>

export const IntervalSpecSchema = v.pipe(
  v.partial(
    v.object({
      interval: v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      phase: v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
    }),
  ),
  v.description(
    'IntervalSpec matches times that can be expressed as:\n epoch + n * interval + phase\n where n is an integer.\n phase defaults to zero if missing. interval is required.\n Both interval and phase must be non-negative and are truncated to the nearest\n second before any calculations.\n For example, an interval of 1 hour with phase of zero would match every hour,\n on the hour. The same interval but a phase of 19 minutes would match every\n xx:19:00. An interval of 28 days with phase zero would match\n 2022-02-17T00:00:00Z (among other times). The same interval with a phase of 3\n days, 5 hours, and 23 minutes would match 2022-02-20T05:23:00Z instead.',
  ),
)

export type IntervalSpec = v.InferOutput<typeof IntervalSpecSchema>

export const ScheduleSpecSchema = v.pipe(
  v.partial(
    v.object({
      structuredCalendar: v.pipe(
        v.array(StructuredCalendarSpecSchema),
        v.description('Calendar-based specifications of times.'),
      ),
      cronString: v.pipe(
        v.array(v.string()),
        v.description(
          'cron_string holds a traditional cron specification as a string. It\n accepts 5, 6, or 7 fields, separated by spaces, and interprets them the\n same way as CalendarSpec.\n 5 fields:         minute, hour, day_of_month, month, day_of_week\n 6 fields:         minute, hour, day_of_month, month, day_of_week, year\n 7 fields: second, minute, hour, day_of_month, month, day_of_week, year\n If year is not given, it defaults to *. If second is not given, it\n defaults to 0.\n Shorthands @yearly, @monthly, @weekly, @daily, and @hourly are also\n accepted instead of the 5-7 time fields.\n Optionally, the string can be preceded by CRON_TZ=<timezone name> or\n TZ=<timezone name>, which will get copied to timezone_name. (There must\n not also be a timezone_name present.)\n Optionally "#" followed by a comment can appear at the end of the string.\n Note that the special case that some cron implementations have for\n treating day_of_month and day_of_week as "or" instead of "and" when both\n are set is not implemented.\n @every <interval>[/<phase>] is accepted and gets compiled into an\n IntervalSpec instead. <interval> and <phase> should be a decimal integer\n with a unit suffix s, m, h, or d.',
        ),
      ),
      calendar: v.pipe(
        v.array(CalendarSpecSchema),
        v.description('Calendar-based specifications of times.'),
      ),
      interval: v.pipe(
        v.array(IntervalSpecSchema),
        v.description('Interval-based specifications of times.'),
      ),
      excludeCalendar: v.pipe(
        v.array(CalendarSpecSchema),
        v.description(
          'Any timestamps matching any of exclude_* will be skipped.\n Deprecated. Use exclude_structured_calendar.',
        ),
      ),
      excludeStructuredCalendar: v.array(StructuredCalendarSpecSchema),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If start_time is set, any timestamps before start_time will be skipped.\n (Together, start_time and end_time make an inclusive interval.)',
        ),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('If end_time is set, any timestamps after end_time will be skipped.'),
      ),
      jitter: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'All timestamps will be incremented by a random value from 0 to this\n amount of jitter. Default: 0',
        ),
      ),
      timezoneName: v.pipe(
        v.string(),
        v.description(
          'Time zone to interpret all calendar-based specs in.\n\n If unset, defaults to UTC. We recommend using UTC for your application if\n at all possible, to avoid various surprising properties of time zones.\n\n Time zones may be provided by name, corresponding to names in the IANA\n time zone database (see https://www.iana.org/time-zones). The definition\n will be loaded by the Temporal server from the environment it runs in.\n\n If your application requires more control over the time zone definition\n used, it may pass in a complete definition in the form of a TZif file\n from the time zone database. If present, this will be used instead of\n loading anything from the environment. You are then responsible for\n updating timezone_data when the definition changes.\n\n Calendar spec matching is based on literal matching of the clock time\n with no special handling of DST: if you write a calendar spec that fires\n at 2:30am and specify a time zone that follows DST, that action will not\n be triggered on the day that has no 2:30am. Similarly, an action that\n fires at 1:30am will be triggered twice on the day that has two 1:30s.\n\n Also note that no actions are taken on leap-seconds (e.g. 23:59:60 UTC).',
        ),
      ),
      timezoneData: v.string(),
    }),
  ),
  v.description(
    "ScheduleSpec is a complete description of a set of absolute timestamps\n (possibly infinite) that an action should occur at. The meaning of a\n ScheduleSpec depends only on its contents and never changes, except that the\n definition of a time zone can change over time (most commonly, when daylight\n saving time policy changes for an area). To create a totally self-contained\n ScheduleSpec, use UTC or include timezone_data.\n\n For input, you can provide zero or more of: structured_calendar, calendar,\n cron_string, interval, and exclude_structured_calendar, and all of them will\n be used (the schedule will take action at the union of all of their times,\n minus the ones that match exclude_structured_calendar).\n\n On input, calendar and cron_string fields will be compiled into\n structured_calendar (and maybe interval and timezone_name), so if you\n Describe a schedule, you'll see only structured_calendar, interval, etc.\n\n If a spec has no matching times after the current time, then the schedule\n will be subject to automatic deletion (after several days).",
  ),
)

export type ScheduleSpec = v.InferOutput<typeof ScheduleSpecSchema>

export const MemoSchema = v.pipe(
  v.partial(v.object({ fields: v.record(v.string(), PayloadSchema) })),
  v.description(
    'A user-defined set of *unindexed* fields that are exposed when listing/searching workflows',
  ),
)

export type Memo = v.InferOutput<typeof MemoSchema>

export const NewWorkflowExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      workflowId: v.string(),
      workflowType: WorkflowTypeSchema,
      taskQueue: TaskQueueSchema,
      input: v.pipe(PayloadsSchema, v.description('Serialized arguments to the workflow.')),
      workflowExecutionTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Total workflow execution timeout including retries and continue as new.'),
      ),
      workflowRunTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Timeout of a single workflow run.'),
      ),
      workflowTaskTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Timeout of a single workflow task.'),
      ),
      workflowIdReusePolicy: v.pipe(
        v.picklist([
          'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
          'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
          'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
          'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
          'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
        ]),
        v.description('Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.'),
      ),
      retryPolicy: v.pipe(
        RetryPolicySchema,
        v.description(
          'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
        ),
      ),
      cronSchedule: v.pipe(
        v.string(),
        v.description('See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/'),
      ),
      memo: MemoSchema,
      searchAttributes: SearchAttributesSchema,
      header: HeaderSchema,
      userMetadata: v.pipe(
        UserMetadataSchema,
        v.description(
          'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionConfig\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
        ),
      ),
      versioningOverride: v.pipe(
        VersioningOverrideSchema,
        v.description(
          'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
        ),
      ),
      priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
    }),
  ),
  v.description(
    'NewWorkflowExecutionInfo is a shared message that encapsulates all the\n required arguments to starting a workflow in different contexts.',
  ),
)

export type NewWorkflowExecutionInfo = v.InferOutput<typeof NewWorkflowExecutionInfoSchema>

export const ScheduleActionSchema = v.partial(
  v.object({
    startWorkflow: v.pipe(
      NewWorkflowExecutionInfoSchema,
      v.description(
        'All fields of NewWorkflowExecutionInfo are valid except for:\n - workflow_id_reuse_policy\n - cron_schedule\n The workflow id of the started workflow may not match this exactly,\n it may have a timestamp appended for uniqueness.',
      ),
    ),
  }),
)

export type ScheduleAction = v.InferOutput<typeof ScheduleActionSchema>

export const SchedulePoliciesSchema = v.partial(
  v.object({
    overlapPolicy: v.pipe(
      v.picklist([
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ]),
      v.description(
        'Policy for overlaps.\n Note that this can be changed after a schedule has taken some actions,\n and some changes might produce unintuitive results. In general, the later\n policy overrides the earlier policy.',
      ),
    ),
    catchupWindow: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        "Policy for catchups:\n If the Temporal server misses an action due to one or more components\n being down, and comes back up, the action will be run if the scheduled\n time is within this window from the current time.\n This value defaults to one year, and can't be less than 10 seconds.",
      ),
    ),
    pauseOnFailure: v.pipe(
      v.boolean(),
      v.description(
        'If true, and a workflow run fails or times out, turn on "paused".\n This applies after retry policies: the full chain of retries must fail to\n trigger a pause here.',
      ),
    ),
    keepOriginalWorkflowId: v.pipe(
      v.boolean(),
      v.description(
        'If true, and the action would start a workflow, a timestamp will not be\n appended to the scheduled workflow id.',
      ),
    ),
  }),
)

export type SchedulePolicies = v.InferOutput<typeof SchedulePoliciesSchema>

export const ScheduleStateSchema = v.partial(
  v.object({
    notes: v.pipe(
      v.string(),
      v.description(
        'Informative human-readable message with contextual notes, e.g. the reason\n a schedule is paused. The system may overwrite this message on certain\n conditions, e.g. when pause-on-failure happens.',
      ),
    ),
    paused: v.pipe(
      v.boolean(),
      v.description('If true, do not take any actions based on the schedule spec.'),
    ),
    limitedActions: v.pipe(
      v.boolean(),
      v.description(
        'If limited_actions is true, decrement remaining_actions after each\n action, and do not take any more scheduled actions if remaining_actions\n is zero. Actions may still be taken by explicit request (i.e. trigger\n immediately or backfill). Skipped actions (due to overlap policy) do not\n count against remaining actions.\n If a schedule has no more remaining actions, then the schedule will be\n subject to automatic deletion (after several days).',
      ),
    ),
    remainingActions: v.string(),
  }),
)

export type ScheduleState = v.InferOutput<typeof ScheduleStateSchema>

export const ScheduleSchema = v.partial(
  v.object({
    spec: ScheduleSpecSchema,
    action: ScheduleActionSchema,
    policies: SchedulePoliciesSchema,
    state: ScheduleStateSchema,
  }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const TriggerImmediatelyRequestSchema = v.partial(
  v.object({
    overlapPolicy: v.pipe(
      v.picklist([
        'SCHEDULE_OVERLAP_POLICY_UNSPECIFIED',
        'SCHEDULE_OVERLAP_POLICY_SKIP',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ONE',
        'SCHEDULE_OVERLAP_POLICY_BUFFER_ALL',
        'SCHEDULE_OVERLAP_POLICY_CANCEL_OTHER',
        'SCHEDULE_OVERLAP_POLICY_TERMINATE_OTHER',
        'SCHEDULE_OVERLAP_POLICY_ALLOW_ALL',
      ]),
      v.description('If set, override overlap policy for this one request.'),
    ),
    scheduledTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp used for the identity of the target workflow.\n If not set the default value is the current time.',
      ),
    ),
  }),
)

export type TriggerImmediatelyRequest = v.InferOutput<typeof TriggerImmediatelyRequestSchema>

export const SchedulePatchSchema = v.partial(
  v.object({
    triggerImmediately: v.pipe(
      TriggerImmediatelyRequestSchema,
      v.description('If set, trigger one action immediately.'),
    ),
    backfillRequest: v.pipe(
      v.array(BackfillRequestSchema),
      v.description(
        'If set, runs though the specified time period(s) and takes actions as if that time\n passed by right now, all at once. The overlap policy can be overridden for the\n scope of the backfill.',
      ),
    ),
    pause: v.pipe(
      v.string(),
      v.description(
        'If set, change the state to paused or unpaused (respectively) and set the\n notes field to the value of the string.',
      ),
    ),
    unpause: v.string(),
  }),
)

export type SchedulePatch = v.InferOutput<typeof SchedulePatchSchema>

export const CreateScheduleRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('The namespace the schedule should be created in.'),
      ),
      scheduleId: v.pipe(v.string(), v.description('The id of the new schedule.')),
      schedule: v.pipe(
        ScheduleSchema,
        v.description('The schedule spec, policies, action, and initial state.'),
      ),
      initialPatch: v.pipe(
        SchedulePatchSchema,
        v.description('Optional initial patch (e.g. to run the action once immediately).'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
        ),
      ),
      memo: v.pipe(
        MemoSchema,
        v.description('Memo and search attributes to attach to the schedule itself.'),
      ),
      searchAttributes: SearchAttributesSchema,
    }),
  ),
  v.description(
    '(-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: field_behavior annotation not available in our gogo fork --)',
  ),
)

export type CreateScheduleRequest = v.InferOutput<typeof CreateScheduleRequestSchema>

export const CreateScheduleResponseSchema = v.partial(v.object({ conflictToken: v.string() }))

export type CreateScheduleResponse = v.InferOutput<typeof CreateScheduleResponseSchema>

export const CreateWorkerDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentName: v.pipe(
        v.string(),
        v.description(
          'The name of the Worker Deployment to create. If a Worker Deployment with\n this name already exists, an error will be returned.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.',
        ),
      ),
    }),
  ),
  v.description('Creates a new WorkerDeployment.'),
)

export type CreateWorkerDeploymentRequest = v.InferOutput<
  typeof CreateWorkerDeploymentRequestSchema
>

export const CreateWorkerDeploymentResponseSchema = v.partial(
  v.object({
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value is returned so that it can be optionally passed to APIs that\n write to the WorkerDeployment state to ensure that the state did not\n change between this API call and a future write.',
      ),
    ),
  }),
)

export type CreateWorkerDeploymentResponse = v.InferOutput<
  typeof CreateWorkerDeploymentResponseSchema
>

export const CreateWorkerDeploymentVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
      computeConfig: v.pipe(
        ComputeConfigSchema,
        v.description(
          'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
        ),
      ),
    }),
  ),
  v.description('Creates a new WorkerDeploymentVersion.'),
)

export type CreateWorkerDeploymentVersionRequest = v.InferOutput<
  typeof CreateWorkerDeploymentVersionRequestSchema
>

export const CreateWorkerDeploymentVersionResponseSchema = v.partial(v.object({}))

export type CreateWorkerDeploymentVersionResponse = v.InferOutput<
  typeof CreateWorkerDeploymentVersionResponseSchema
>

export const WorkflowRuleSpecActivityStartingTriggerSchema = v.pipe(
  v.partial(
    v.object({
      predicate: v.pipe(
        v.string(),
        v.description(
          'Activity predicate is a SQL-like string filter parameter.\n It is used to match against workflow data.\n The following activity attributes are supported as part of the predicate:\n - ActivityType: An Activity Type is the mapping of a name to an Activity Definition..\n - ActivityId: The ID of the activity.\n - ActivityAttempt: The number attempts of the activity.\n - BackoffInterval: The current amount of time between scheduled attempts of the activity.\n - ActivityStatus: The status of the activity. Can be one of "Scheduled", "Started", "Paused".\n - TaskQueue: The name of the task queue the workflow specified that the activity should run on.\n Activity predicate support the following operators:\n  * =, !=, >, >=, <, <=\n  * AND, OR, ()\n  * BETWEEN ... AND\n    STARTS_WITH',
        ),
      ),
    }),
  ),
  v.description('Activity trigger will be triggered when an activity is about to start.'),
)

export type WorkflowRuleSpecActivityStartingTrigger = v.InferOutput<
  typeof WorkflowRuleSpecActivityStartingTriggerSchema
>

export const WorkflowRuleActionActionActivityPauseSchema = v.partial(v.object({}))

export type WorkflowRuleActionActionActivityPause = v.InferOutput<
  typeof WorkflowRuleActionActionActivityPauseSchema
>

export const WorkflowRuleActionSchema = v.partial(
  v.object({ activityPause: WorkflowRuleActionActionActivityPauseSchema }),
)

export type WorkflowRuleAction = v.InferOutput<typeof WorkflowRuleActionSchema>

export const WorkflowRuleSpecSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'The id of the new workflow rule. Must be unique within the namespace.\n Can be set by the user, and can have business meaning.',
      ),
    ),
    activityStart: WorkflowRuleSpecActivityStartingTriggerSchema,
    visibilityQuery: v.pipe(
      v.string(),
      v.description(
        'Restricted Visibility query.\n This query is used to filter workflows in this namespace to which this rule should apply.\n It is applied to any running workflow each time a triggering event occurs, before the trigger predicate is evaluated.\n The following workflow attributes are supported:\n - WorkflowType\n - WorkflowId\n - StartTime\n - ExecutionStatus',
      ),
    ),
    actions: v.pipe(
      v.array(WorkflowRuleActionSchema),
      v.description(
        'WorkflowRuleAction to be taken when the rule is triggered and predicate is matched.',
      ),
    ),
    expirationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Expiration time of the rule. After this time, the rule will be deleted.\n Can be empty if the rule should never expire.',
      ),
    ),
  }),
)

export type WorkflowRuleSpec = v.InferOutput<typeof WorkflowRuleSpecSchema>

export const CreateWorkflowRuleRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    spec: v.pipe(WorkflowRuleSpecSchema, v.description('The rule specification .')),
    forceScan: v.pipe(
      v.boolean(),
      v.description(
        'If true, the rule will be applied to the currently running workflows via batch job.\n If not set , the rule will only be applied when triggering condition is satisfied.\n visibility_query in the rule will be used to select the workflows to apply the rule to.',
      ),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('Used to de-dupe requests. Typically should be UUID.'),
    ),
    identity: v.pipe(
      v.string(),
      v.description('Identity of the actor who created the rule. Will be stored with the rule.'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Rule description.Will be stored with the rule.'),
    ),
  }),
)

export type CreateWorkflowRuleRequest = v.InferOutput<typeof CreateWorkflowRuleRequestSchema>

export const WorkflowRuleSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Rule creation time.'),
      ),
      spec: v.pipe(WorkflowRuleSpecSchema, v.description('Rule specification')),
      createdByIdentity: v.pipe(
        v.string(),
        v.description(
          'Identity of the actor that created the rule\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: It is better reflect the intent this way, we will also have updated_by. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: Same as above. All other options sounds clumsy --)',
        ),
      ),
      description: v.pipe(v.string(), v.description('Rule description.')),
    }),
  ),
  v.description(
    'WorkflowRule describes a rule that can be applied to any workflow in this namespace.',
  ),
)

export type WorkflowRule = v.InferOutput<typeof WorkflowRuleSchema>

export const CreateWorkflowRuleResponseSchema = v.partial(
  v.object({
    rule: v.pipe(WorkflowRuleSchema, v.description('Created rule.')),
    jobId: v.pipe(
      v.string(),
      v.description('Batch Job ID if force-scan flag was provided. Otherwise empty.'),
    ),
  }),
)

export type CreateWorkflowRuleResponse = v.InferOutput<typeof CreateWorkflowRuleResponseSchema>

export const DataBlobSchema = v.partial(
  v.object({
    encodingType: v.picklist([
      'ENCODING_TYPE_UNSPECIFIED',
      'ENCODING_TYPE_PROTO3',
      'ENCODING_TYPE_JSON',
    ]),
    data: v.string(),
  }),
)

export type DataBlob = v.InferOutput<typeof DataBlobSchema>

export const DeclinedTargetVersionUpgradeSchema = v.pipe(
  v.partial(
    v.object({
      deploymentVersion: WorkerDeploymentVersionSchema,
      revisionNumber: v.pipe(
        v.string(),
        v.description(
          "Revision number of the task queue routing config at the time the target\n was declined. If an incoming target's revision is <= this value, it is\n not newer and is not used for deciding whether or not to suppress the\n upgrade signal.",
        ),
      ),
    }),
  ),
  v.description(
    'Wrapper for a target deployment version that the SDK declined to upgrade to.\n See declined_target_version_upgrade on WorkflowExecutionStartedEventAttributes.',
  ),
)

export type DeclinedTargetVersionUpgrade = v.InferOutput<typeof DeclinedTargetVersionUpgradeSchema>

export const DeleteNexusEndpointResponseSchema = v.partial(v.object({}))

export type DeleteNexusEndpointResponse = v.InferOutput<typeof DeleteNexusEndpointResponseSchema>

export const DeleteScheduleResponseSchema = v.partial(v.object({}))

export type DeleteScheduleResponse = v.InferOutput<typeof DeleteScheduleResponseSchema>

export const DeleteWorkerDeploymentResponseSchema = v.partial(v.object({}))

export type DeleteWorkerDeploymentResponse = v.InferOutput<
  typeof DeleteWorkerDeploymentResponseSchema
>

export const DeleteWorkerDeploymentVersionResponseSchema = v.partial(v.object({}))

export type DeleteWorkerDeploymentVersionResponse = v.InferOutput<
  typeof DeleteWorkerDeploymentVersionResponseSchema
>

export const DeleteWorkflowRuleResponseSchema = v.partial(v.object({}))

export type DeleteWorkflowRuleResponse = v.InferOutput<typeof DeleteWorkflowRuleResponseSchema>

export const DeploymentInfoTaskQueueInfoSchema = v.partial(
  v.object({
    name: v.string(),
    type: v.picklist([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
    firstPollerTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When server saw the first poller for this task queue in this deployment.'),
    ),
  }),
)

export type DeploymentInfoTaskQueueInfo = v.InferOutput<typeof DeploymentInfoTaskQueueInfoSchema>

export const DeploymentInfoSchema = v.pipe(
  v.partial(
    v.object({
      deployment: DeploymentSchema,
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      taskQueueInfos: v.array(DeploymentInfoTaskQueueInfoSchema),
      metadata: v.pipe(
        v.record(v.string(), PayloadSchema),
        v.description(
          'A user-defined set of key-values. Can be updated as part of write operations to the\n deployment, such as `SetCurrentDeployment`.',
        ),
      ),
      isCurrent: v.pipe(
        v.boolean(),
        v.description('If this deployment is the current deployment of its deployment series.'),
      ),
    }),
  ),
  v.description(
    '`DeploymentInfo` holds information about a deployment. Deployment information is tracked\n automatically by server as soon as the first poll from that deployment reaches the server. There\n can be multiple task queue workers in a single deployment which are listed in this message.\n Deprecated.',
  ),
)

export type DeploymentInfo = v.InferOutput<typeof DeploymentInfoSchema>

export const DeploymentListInfoSchema = v.pipe(
  v.partial(
    v.object({
      deployment: DeploymentSchema,
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      isCurrent: v.pipe(
        v.boolean(),
        v.description('If this deployment is the current deployment of its deployment series.'),
      ),
    }),
  ),
  v.description(
    "DeploymentListInfo is an abbreviated set of fields from DeploymentInfo that's returned in\n ListDeployments.\n Deprecated.",
  ),
)

export type DeploymentListInfo = v.InferOutput<typeof DeploymentListInfoSchema>

export const DeploymentTransitionSchema = v.pipe(
  v.partial(
    v.object({
      deployment: v.pipe(
        DeploymentSchema,
        v.description(
          'The target deployment of the transition. Null means a so-far-versioned workflow is\n transitioning to unversioned workers.',
        ),
      ),
    }),
  ),
  v.description(
    'Holds information about ongoing transition of a workflow execution from one deployment to another.\n Deprecated. Use DeploymentVersionTransition.',
  ),
)

export type DeploymentTransition = v.InferOutput<typeof DeploymentTransitionSchema>

export const DeploymentVersionTransitionSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
      deploymentVersion: v.pipe(
        WorkerDeploymentVersionSchema,
        v.description(
          'The target Version of the transition.\n If nil, a so-far-versioned workflow is transitioning to unversioned workers.',
        ),
      ),
    }),
  ),
  v.description(
    'Holds information about ongoing transition of a workflow execution from one worker\n deployment version to another.\n Experimental. Might change in the future.',
  ),
)

export type DeploymentVersionTransition = v.InferOutput<typeof DeploymentVersionTransitionSchema>

export const DescribeActivityExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the activity, useful when run_id was not specified in the request.',
      ),
    ),
    info: v.pipe(
      ActivityExecutionInfoSchema,
      v.description('Information about the activity execution.'),
    ),
    input: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized activity input, passed as arguments to the activity function.\n Only set if include_input was true in the request.',
      ),
    ),
    outcome: v.pipe(
      ActivityExecutionOutcomeSchema,
      v.description(
        'Only set if the activity is completed and include_outcome was true in the request.',
      ),
    ),
    longPollToken: v.pipe(
      v.string(),
      v.description(
        'Token for follow-on long-poll requests. Absent only if the activity is complete.',
      ),
    ),
    callbacks: v.pipe(
      v.array(CallbackInfoSchema),
      v.description('Callbacks attached to this activity execution and their current state.'),
    ),
  }),
)

export type DescribeActivityExecutionResponse = v.InferOutput<
  typeof DescribeActivityExecutionResponseSchema
>

export const DescribeBatchOperationResponseSchema = v.partial(
  v.object({
    operationType: v.pipe(
      v.picklist([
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
      ]),
      v.description('Batch operation type'),
    ),
    jobId: v.pipe(v.string(), v.description('Batch job ID')),
    state: v.pipe(
      v.picklist([
        'BATCH_OPERATION_STATE_UNSPECIFIED',
        'BATCH_OPERATION_STATE_RUNNING',
        'BATCH_OPERATION_STATE_COMPLETED',
        'BATCH_OPERATION_STATE_FAILED',
      ]),
      v.description('Batch operation state'),
    ),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Batch operation start time'),
    ),
    closeTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Batch operation close time'),
    ),
    totalOperationCount: v.pipe(v.string(), v.description('Total operation count')),
    completeOperationCount: v.pipe(v.string(), v.description('Complete operation count')),
    failureOperationCount: v.pipe(v.string(), v.description('Failure operation count')),
    identity: v.pipe(v.string(), v.description('Identity indicates the operator identity')),
    reason: v.pipe(v.string(), v.description('Reason indicates the reason to stop a operation')),
  }),
)

export type DescribeBatchOperationResponse = v.InferOutput<
  typeof DescribeBatchOperationResponseSchema
>

export const DescribeDeploymentResponseSchema = v.pipe(
  v.partial(v.object({ deploymentInfo: DeploymentInfoSchema })),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type DescribeDeploymentResponse = v.InferOutput<typeof DescribeDeploymentResponseSchema>

export const NamespaceInfoCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      eagerWorkflowStart: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports eager workflow start.'),
      ),
      syncUpdate: v.pipe(v.boolean(), v.description('True if the namespace supports sync update')),
      asyncUpdate: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports async update'),
      ),
      workerHeartbeats: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports worker heartbeats'),
      ),
      reportedProblemsSearchAttribute: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports reported problems search attribute'),
      ),
      workflowPause: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports pausing workflows'),
      ),
      standaloneActivities: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports standalone activities'),
      ),
      workerPollCompleteOnShutdown: v.pipe(
        v.boolean(),
        v.description(
          'True if the namespace supports server-side completion of outstanding worker polls on shutdown.\n When enabled, the server will complete polls for workers that send WorkerInstanceKey in their\n poll requests and call ShutdownWorker with the same WorkerInstanceKey. The poll will return\n an empty response. When this flag is true, workers should allow polls to return gracefully\n rather than terminating any open polls on shutdown.',
        ),
      ),
      pollerAutoscaling: v.pipe(
        v.boolean(),
        v.description('True if the namespace supports poller autoscaling'),
      ),
      workerCommands: v.pipe(
        v.boolean(),
        v.description(
          'True if the namespace supports worker commands (server-to-worker communication via control queues).',
        ),
      ),
    }),
  ),
  v.description(
    'Namespace capability details. Should contain what features are enabled in a namespace.',
  ),
)

export type NamespaceInfoCapabilities = v.InferOutput<typeof NamespaceInfoCapabilitiesSchema>

export const NamespaceInfoLimitsSchema = v.partial(
  v.object({
    blobSizeLimitError: v.pipe(
      v.string(),
      v.description(
        'Maximum size in bytes for payload fields in workflow history events\n (e.g., workflow/activity inputs and results, failure details, signal payloads).\n When exceeded, the server will reject the operation with an error.',
      ),
    ),
    memoSizeLimitError: v.pipe(
      v.string(),
      v.description('Maximum total memo size in bytes per workflow execution.'),
    ),
  }),
)

export type NamespaceInfoLimits = v.InferOutput<typeof NamespaceInfoLimitsSchema>

export const NamespaceInfoSchema = v.partial(
  v.object({
    name: v.string(),
    state: v.picklist([
      'NAMESPACE_STATE_UNSPECIFIED',
      'NAMESPACE_STATE_REGISTERED',
      'NAMESPACE_STATE_DEPRECATED',
      'NAMESPACE_STATE_DELETED',
    ]),
    description: v.string(),
    ownerEmail: v.string(),
    data: v.pipe(
      v.record(v.string(), v.string()),
      v.description('A key-value map for any customized purpose.'),
    ),
    id: v.string(),
    capabilities: v.pipe(
      NamespaceInfoCapabilitiesSchema,
      v.description('All capabilities the namespace supports.'),
    ),
    limits: v.pipe(NamespaceInfoLimitsSchema, v.description('Namespace configured limits')),
    supportsSchedules: v.pipe(
      v.boolean(),
      v.description(
        'Whether scheduled workflows are supported on this namespace. This is only needed\n temporarily while the feature is experimental, so we can give it a high tag.',
      ),
    ),
  }),
)

export type NamespaceInfo = v.InferOutput<typeof NamespaceInfoSchema>

export const NamespaceConfigSchema = v.partial(
  v.object({
    workflowExecutionRetentionTtl: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
    ),
    badBinaries: BadBinariesSchema,
    historyArchivalState: v.pipe(
      v.picklist([
        'ARCHIVAL_STATE_UNSPECIFIED',
        'ARCHIVAL_STATE_DISABLED',
        'ARCHIVAL_STATE_ENABLED',
      ]),
      v.description(
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
      ),
    ),
    historyArchivalUri: v.string(),
    visibilityArchivalState: v.pipe(
      v.picklist([
        'ARCHIVAL_STATE_UNSPECIFIED',
        'ARCHIVAL_STATE_DISABLED',
        'ARCHIVAL_STATE_ENABLED',
      ]),
      v.description(
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
      ),
    ),
    visibilityArchivalUri: v.string(),
    customSearchAttributeAliases: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Map from field name to alias.'),
    ),
  }),
)

export type NamespaceConfig = v.InferOutput<typeof NamespaceConfigSchema>

export const NamespaceReplicationConfigSchema = v.partial(
  v.object({
    activeClusterName: v.string(),
    clusters: v.array(ClusterReplicationConfigSchema),
    state: v.picklist([
      'REPLICATION_STATE_UNSPECIFIED',
      'REPLICATION_STATE_NORMAL',
      'REPLICATION_STATE_HANDOVER',
    ]),
  }),
)

export type NamespaceReplicationConfig = v.InferOutput<typeof NamespaceReplicationConfigSchema>

export const FailoverStatusSchema = v.pipe(
  v.partial(
    v.object({
      failoverTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the Cluster switched to the following failover_version'),
      ),
      failoverVersion: v.string(),
    }),
  ),
  v.description('Represents a historical replication status of a Namespace'),
)

export type FailoverStatus = v.InferOutput<typeof FailoverStatusSchema>

export const DescribeNamespaceResponseSchema = v.partial(
  v.object({
    namespaceInfo: NamespaceInfoSchema,
    config: NamespaceConfigSchema,
    replicationConfig: NamespaceReplicationConfigSchema,
    failoverVersion: v.string(),
    isGlobalNamespace: v.boolean(),
    failoverHistory: v.pipe(
      v.array(FailoverStatusSchema),
      v.description(
        'Contains the historical state of failover_versions for the cluster, truncated to contain only the last N\n states to ensure that the list does not grow unbounded.',
      ),
    ),
  }),
)

export type DescribeNamespaceResponse = v.InferOutput<typeof DescribeNamespaceResponseSchema>

export const NexusOperationExecutionCancellationInfoSchema = v.pipe(
  v.partial(
    v.object({
      requestedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when cancellation was requested.'),
      ),
      state: v.picklist([
        'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
        'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
        'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
        'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
        'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
        'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
        'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
      ]),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
        ),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the last attempt completed.'),
      ),
      lastAttemptFailure: v.pipe(
        FailureSchema,
        v.description("The last attempt's failure, if any."),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the next attempt is scheduled.'),
      ),
      blockedReason: v.pipe(
        v.string(),
        v.description('If the state is BLOCKED, blocked reason provides additional information.'),
      ),
      reason: v.pipe(
        v.string(),
        v.description('A reason that may be specified in the CancelNexusOperationRequest.'),
      ),
    }),
  ),
  v.description(
    'NexusOperationExecutionCancellationInfo contains the state of a Nexus operation cancellation.',
  ),
)

export type NexusOperationExecutionCancellationInfo = v.InferOutput<
  typeof NexusOperationExecutionCancellationInfoSchema
>

export const NexusOperationExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      operationId: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of this Nexus operation within its namespace along with run ID (below).',
        ),
      ),
      runId: v.string(),
      endpoint: v.pipe(
        v.string(),
        v.description("Endpoint name, resolved to a URL via the cluster's endpoint registry."),
      ),
      service: v.pipe(v.string(), v.description('Service name.')),
      operation: v.pipe(v.string(), v.description('Operation name.')),
      status: v.pipe(
        v.picklist([
          'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
          'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
          'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
          'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
          'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
        ]),
        v.description(
          'A general status for this operation, indicates whether it is currently running or in one of the terminal statuses.\n Updated once when the operation is originally scheduled, and again when it reaches a terminal status.',
        ),
      ),
      state: v.pipe(
        v.picklist([
          'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
          'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
          'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
          'PENDING_NEXUS_OPERATION_STATE_STARTED',
          'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
        ]),
        v.description('More detailed breakdown of NEXUS_OPERATION_EXECUTION_STATUS_RUNNING.'),
      ),
      scheduleToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      scheduleToStartTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      startToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
        ),
      ),
      scheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time the operation was originally scheduled via a StartNexusOperation request.',
        ),
      ),
      expirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled time + schedule to close timeout.'),
      ),
      closeTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time when the operation transitioned to a closed state.'),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the last attempt completed.'),
      ),
      lastAttemptFailure: v.pipe(
        FailureSchema,
        v.description("The last attempt's failure, if any."),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the next attempt is scheduled.'),
      ),
      executionDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Elapsed time from schedule_time to now for running operations or to close_time for closed\n operations, including all attempts and backoff between attempts.',
        ),
      ),
      cancellationInfo: NexusOperationExecutionCancellationInfoSchema,
      blockedReason: v.pipe(
        v.string(),
        v.description('If the state is BLOCKED, blocked reason provides additional information.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'Server-generated request ID used as an idempotency token when submitting start requests to\n the handler. Distinct from the request_id in StartNexusOperationRequest, which is the\n caller-side idempotency key for the StartNexusOperation RPC itself.',
        ),
      ),
      operationToken: v.pipe(
        v.string(),
        v.description(
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
        ),
      ),
      stateTransitionCount: v.pipe(
        v.string(),
        v.description("Incremented each time the operation's state is mutated in persistence."),
      ),
      searchAttributes: SearchAttributesSchema,
      nexusHeader: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Header for context propagation and tracing purposes.'),
      ),
      userMetadata: v.pipe(
        UserMetadataSchema,
        v.description(
          'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
        ),
      ),
      links: v.pipe(
        v.array(LinkSchema),
        v.description('Links attached by the handler of this operation on start or completion.'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who started this operation.'),
      ),
    }),
  ),
  v.description(
    'Full current state of a standalone Nexus operation, as of the time of the request.',
  ),
)

export type NexusOperationExecutionInfo = v.InferOutput<typeof NexusOperationExecutionInfoSchema>

export const DescribeNexusOperationExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the operation, useful when run_id was not specified in the request.',
      ),
    ),
    info: v.pipe(
      NexusOperationExecutionInfoSchema,
      v.description('Information about the operation.'),
    ),
    input: v.pipe(
      PayloadSchema,
      v.description(
        'Serialized operation input, passed as the request payload.\n Only set if include_input was true in the request.',
      ),
    ),
    result: v.pipe(
      PayloadSchema,
      v.description('The result if the operation completed successfully.'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('The failure if the operation completed unsuccessfully.'),
    ),
    longPollToken: v.pipe(
      v.string(),
      v.description(
        'Token for follow-on long-poll requests. Absent only if the operation is complete.',
      ),
    ),
  }),
)

export type DescribeNexusOperationExecutionResponse = v.InferOutput<
  typeof DescribeNexusOperationExecutionResponseSchema
>

export const ScheduleActionResultSchema = v.partial(
  v.object({
    scheduleTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Time that the action was taken (according to the schedule, including jitter).',
      ),
    ),
    actualTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Time that the action was taken (real time).'),
    ),
    startWorkflowResult: v.pipe(
      WorkflowExecutionSchema,
      v.description('If action was start_workflow:'),
    ),
    startWorkflowStatus: v.pipe(
      v.picklist([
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
      v.description(
        "If the action was start_workflow, this field will reflect an\n eventually-consistent view of the started workflow's status.",
      ),
    ),
  }),
)

export type ScheduleActionResult = v.InferOutput<typeof ScheduleActionResultSchema>

export const ScheduleInfoSchema = v.partial(
  v.object({
    actionCount: v.pipe(v.string(), v.description('Number of actions taken so far.')),
    missedCatchupWindow: v.pipe(
      v.string(),
      v.description(
        'Number of times a scheduled action was skipped due to missing the catchup window.',
      ),
    ),
    overlapSkipped: v.pipe(v.string(), v.description('Number of skipped actions due to overlap.')),
    bufferDropped: v.pipe(
      v.string(),
      v.description('Number of dropped actions due to buffer limit.'),
    ),
    bufferSize: v.pipe(
      v.string(),
      v.description(
        'Number of actions in the buffer. The buffer holds the actions that cannot\n be immediately triggered (due to the overlap policy). These actions can be a result of\n the normal schedule or a backfill.',
      ),
    ),
    runningWorkflows: v.pipe(
      v.array(WorkflowExecutionSchema),
      v.description(
        'Currently-running workflows started by this schedule. (There might be\n more than one if the overlap policy allows overlaps.)\n Note that the run_ids in here are the original execution run ids as\n started by the schedule. If the workflows retried, did continue-as-new,\n or were reset, they might still be running but with a different run_id.',
      ),
    ),
    recentActions: v.pipe(
      v.array(ScheduleActionResultSchema),
      v.description('Most recent ten actual action times (including manual triggers).'),
    ),
    futureActionTimes: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Next ten scheduled action times.'),
    ),
    createTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamps of schedule creation and last update.'),
    ),
    updateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    invalidScheduleError: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type ScheduleInfo = v.InferOutput<typeof ScheduleInfoSchema>

export const DescribeScheduleResponseSchema = v.partial(
  v.object({
    schedule: v.pipe(
      ScheduleSchema,
      v.description(
        'The complete current schedule details. This may not match the schedule as\n created because:\n - some types of schedule specs may get compiled into others (e.g.\n   CronString into StructuredCalendarSpec)\n - some unspecified fields may be replaced by defaults\n - some fields in the state are modified automatically\n - the schedule may have been modified by UpdateSchedule or PatchSchedule',
      ),
    ),
    info: v.pipe(ScheduleInfoSchema, v.description('Extra schedule state info.')),
    memo: v.pipe(
      MemoSchema,
      v.description('The memo and search attributes that the schedule was created with.'),
    ),
    searchAttributes: SearchAttributesSchema,
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value can be passed back to UpdateSchedule to ensure that the\n schedule was not modified between a Describe and an Update, which could\n lead to lost updates and other confusion.',
      ),
    ),
  }),
)

export type DescribeScheduleResponse = v.InferOutput<typeof DescribeScheduleResponseSchema>

export const WorkerVersionCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(v.string(), v.description('An opaque whole-worker identifier')),
      useVersioning: v.pipe(
        v.boolean(),
        v.description(
          'If set, the worker is opting in to worker versioning, and wishes to only receive appropriate\n tasks.',
        ),
      ),
      deploymentSeriesName: v.pipe(
        v.string(),
        v.description('Must be sent if user has set a deployment series name (versioning-3).'),
      ),
    }),
  ),
  v.description(
    'Identifies the version that a worker is compatible with when polling or identifying itself,\n and whether or not this worker is opting into the build-id based versioning feature. This is\n used by matching to determine which workers ought to receive what tasks.\n Deprecated. Use WorkerDeploymentOptions instead.',
  ),
)

export type WorkerVersionCapabilities = v.InferOutput<typeof WorkerVersionCapabilitiesSchema>

export const WorkerDeploymentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      deploymentName: v.pipe(
        v.string(),
        v.description('Required when `worker_versioning_mode==VERSIONED`.'),
      ),
      buildId: v.pipe(
        v.string(),
        v.description(
          'The Build ID of the worker. Required when `worker_versioning_mode==VERSIONED`, in which case,\n the worker will be part of a Deployment Version.',
        ),
      ),
      workerVersioningMode: v.pipe(
        v.picklist([
          'WORKER_VERSIONING_MODE_UNSPECIFIED',
          'WORKER_VERSIONING_MODE_UNVERSIONED',
          'WORKER_VERSIONING_MODE_VERSIONED',
        ]),
        v.description(
          'Required. Versioning Mode for this worker. Must be the same for all workers with the\n same `deployment_name` and `build_id` combination, across all Task Queues.\n When `worker_versioning_mode==VERSIONED`, the worker will be part of a Deployment Version.',
        ),
      ),
    }),
  ),
  v.description(
    'Worker Deployment options set in SDK that need to be sent to server in every poll.',
  ),
)

export type WorkerDeploymentOptions = v.InferOutput<typeof WorkerDeploymentOptionsSchema>

export const PollerInfoSchema = v.partial(
  v.object({
    lastAccessTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    identity: v.string(),
    ratePerSecond: v.number(),
    workerVersionCapabilities: v.pipe(
      WorkerVersionCapabilitiesSchema,
      v.description(
        'If a worker has opted into the worker versioning feature while polling, its capabilities will\n appear here.\n Deprecated. Replaced by deployment_options.',
      ),
    ),
    deploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description('Worker deployment options that SDK sent to server.'),
    ),
  }),
)

export type PollerInfo = v.InferOutput<typeof PollerInfoSchema>

export const TaskQueueStatsSchema = v.pipe(
  v.partial(
    v.object({
      approximateBacklogCount: v.pipe(
        v.string(),
        v.description(
          'The approximate number of tasks backlogged in this task queue. May count expired tasks but eventually\n converges to the right value. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, the inaccuracy becomes less significant as the backlog size\n grows.',
        ),
      ),
      approximateBacklogAge: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Approximate age of the oldest task in the backlog based on the creation time of the task at the head of\n the queue. Can be relied upon for scaling decisions.\n\n Special note for workflow task queue type: this metric does not count sticky queue tasks. However, because\n those tasks only remain valid for a few seconds, they should not affect the result when backlog is older than\n few seconds.',
        ),
      ),
      tasksAddRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The approximate tasks per second added to the task queue, averaging the last 30 seconds. These includes tasks\n whether or not they were added to/dispatched from the backlog or they were dispatched immediately without going\n to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_add_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
        ),
      ),
      tasksDispatchRate: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'The approximate tasks per second dispatched from the task queue, averaging the last 30 seconds. These includes\n tasks whether or not they were added to/dispatched from the backlog or they were dispatched immediately without\n going to the backlog (sync-matched).\n\n The difference between `tasks_add_rate` and `tasks_dispatch_rate` is a reliable metric for the rate at which\n backlog grows/shrinks.\n\n Note: the actual tasks delivered to the workers may significantly be higher than the numbers reported by\n tasks_dispatch_rate, because:\n - Tasks can be sent to workers without going to the task queue. This is called Eager dispatch. Eager dispatch is\n   enable for activities by default in the latest SDKs.\n - Tasks going to Sticky queue are not accounted for. Note that, typically, only the first workflow task of each\n   workflow goes to a normal queue, and the rest workflow tasks go to the Sticky queue associated with a specific\n   worker instance.',
        ),
      ),
    }),
  ),
  v.description(
    'TaskQueueStats contains statistics about task queue backlog and activity.\n\n For workflow task queue type, this result is partial because tasks sent to sticky queues are not included. Read\n comments above each metric to understand the impact of sticky queue exclusion on that metric accuracy.',
  ),
)

export type TaskQueueStats = v.InferOutput<typeof TaskQueueStatsSchema>

export const TaskQueueVersioningInfoSchema = v.partial(
  v.object({
    currentDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
      ),
    ),
    currentVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `current_deployment_version`.'),
    ),
    rampingDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
      ),
    ),
    rampingVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `ramping_deployment_version`.'),
    ),
    rampingVersionPercentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
      ),
    ),
    updateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last time versioning information of this Task Queue changed.'),
    ),
  }),
)

export type TaskQueueVersioningInfo = v.InferOutput<typeof TaskQueueVersioningInfoSchema>

export const RateLimitSchema = v.partial(
  v.object({
    requestsPerSecond: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Zero is a valid rate limit.'),
    ),
  }),
)

export type RateLimit = v.InferOutput<typeof RateLimitSchema>

export const RateLimitConfigSchema = v.partial(
  v.object({ rateLimit: RateLimitSchema, metadata: ConfigMetadataSchema }),
)

export type RateLimitConfig = v.InferOutput<typeof RateLimitConfigSchema>

export const TaskQueueConfigSchema = v.partial(
  v.object({
    queueRateLimit: v.pipe(
      RateLimitConfigSchema,
      v.description('Unless modified, this is the system-defined rate limit.'),
    ),
    fairnessKeysRateLimitDefault: v.pipe(
      RateLimitConfigSchema,
      v.description(
        'If set, each individual fairness key will be limited to this rate, scaled by the weight of the fairness key.',
      ),
    ),
    fairnessWeightOverrides: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description('If set, overrides the fairness weights for the corresponding fairness keys.'),
    ),
  }),
)

export type TaskQueueConfig = v.InferOutput<typeof TaskQueueConfigSchema>

export const DescribeTaskQueueResponseEffectiveRateLimitSchema = v.partial(
  v.object({
    requestsPerSecond: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The effective rate limit for the task queue.'),
    ),
    rateLimitSource: v.pipe(
      v.picklist([
        'RATE_LIMIT_SOURCE_UNSPECIFIED',
        'RATE_LIMIT_SOURCE_API',
        'RATE_LIMIT_SOURCE_WORKER',
        'RATE_LIMIT_SOURCE_SYSTEM',
      ]),
      v.description(
        'Source of the RateLimit Configuration,which can be one of the following values:\n - SOURCE_API: The rate limit that is set via the TaskQueueConfig api.\n - SOURCE_WORKER: The rate limit is the value set using the workerOptions in TaskQueueActivitiesPerSecond.\n - SOURCE_SYSTEM: The rate limit is the default value set by the system',
      ),
    ),
  }),
)

export type DescribeTaskQueueResponseEffectiveRateLimit = v.InferOutput<
  typeof DescribeTaskQueueResponseEffectiveRateLimitSchema
>

export const TaskIdBlockSchema = v.partial(v.object({ startId: v.string(), endId: v.string() }))

export type TaskIdBlock = v.InferOutput<typeof TaskIdBlockSchema>

export const TaskQueueStatusSchema = v.pipe(
  v.partial(
    v.object({
      backlogCountHint: v.string(),
      readLevel: v.string(),
      ackLevel: v.string(),
      ratePerSecond: v.number(),
      taskIdBlock: TaskIdBlockSchema,
    }),
  ),
  v.description(
    'Deprecated. Use `InternalTaskQueueStatus`. This is kept until `DescribeTaskQueue` supports legacy behavior.',
  ),
)

export type TaskQueueStatus = v.InferOutput<typeof TaskQueueStatusSchema>

export const TaskQueueTypeInfoSchema = v.partial(
  v.object({
    pollers: v.pipe(
      v.array(PollerInfoSchema),
      v.description(
        'Unversioned workers (with `useVersioning=false`) are reported in unversioned result even if they set a Build ID.',
      ),
    ),
    stats: TaskQueueStatsSchema,
  }),
)

export type TaskQueueTypeInfo = v.InferOutput<typeof TaskQueueTypeInfoSchema>

export const TaskQueueVersionInfoSchema = v.partial(
  v.object({
    typesInfo: v.pipe(
      v.record(v.string(), TaskQueueTypeInfoSchema),
      v.description(
        'Task Queue info per Task Type. Key is the numerical value of the temporal.api.enums.v1.TaskQueueType enum.',
      ),
    ),
    taskReachability: v.pipe(
      v.picklist([
        'BUILD_ID_TASK_REACHABILITY_UNSPECIFIED',
        'BUILD_ID_TASK_REACHABILITY_REACHABLE',
        'BUILD_ID_TASK_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
        'BUILD_ID_TASK_REACHABILITY_UNREACHABLE',
      ]),
      v.description(
        "Task Reachability is eventually consistent; there may be a delay until it converges to the most\n accurate value but it is designed in a way to take the more conservative side until it converges.\n For example REACHABLE is more conservative than CLOSED_WORKFLOWS_ONLY.\n\n Note: future activities who inherit their workflow's Build ID but not its Task Queue will not be\n accounted for reachability as server cannot know if they'll happen as they do not use\n assignment rules of their Task Queue. Same goes for Child Workflows or Continue-As-New Workflows\n who inherit the parent/previous workflow's Build ID but not its Task Queue. In those cases, make\n sure to query reachability for the parent/previous workflow's Task Queue as well.",
      ),
    ),
  }),
)

export type TaskQueueVersionInfo = v.InferOutput<typeof TaskQueueVersionInfoSchema>

export const DescribeTaskQueueResponseSchema = v.partial(
  v.object({
    pollers: v.array(PollerInfoSchema),
    stats: v.pipe(
      TaskQueueStatsSchema,
      v.description(
        'Statistics for the task queue.\n Only set if `report_stats` is set on the request.',
      ),
    ),
    statsByPriorityKey: v.pipe(
      v.record(v.string(), TaskQueueStatsSchema),
      v.description(
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_stats` is set on the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the keys and values. --)',
      ),
    ),
    versioningInfo: v.pipe(
      TaskQueueVersioningInfoSchema,
      v.description(
        "Specifies which Worker Deployment Version(s) Server routes this Task Queue's tasks to.\n When not present, it means the tasks are routed to Unversioned workers (workers with\n UNVERSIONED or unspecified WorkerVersioningMode.)\n Task Queue Versioning info is updated indirectly by calling SetWorkerDeploymentCurrentVersion\n and SetWorkerDeploymentRampingVersion on Worker Deployments.\n Note: This information is not relevant to Pinned workflow executions and their activities as\n they are always routed to their Pinned Deployment Version. However, new workflow executions\n are typically not Pinned until they complete their first task (unless they are started with\n a Pinned VersioningOverride or are Child Workflows of a Pinned parent).",
      ),
    ),
    config: v.pipe(
      TaskQueueConfigSchema,
      v.description('Only populated if report_task_queue_config is set to true.'),
    ),
    effectiveRateLimit: DescribeTaskQueueResponseEffectiveRateLimitSchema,
    taskQueueStatus: v.pipe(
      TaskQueueStatusSchema,
      v.description(
        'Deprecated.\n Status of the task queue. Only populated when `include_task_queue_status` is set to true in the request.',
      ),
    ),
    versionsInfo: v.pipe(
      v.record(v.string(), TaskQueueVersionInfoSchema),
      v.description(
        'Deprecated.\n Only returned in ENHANCED mode.\n This map contains Task Queue information for each Build ID. Empty string as key value means unversioned.',
      ),
    ),
  }),
)

export type DescribeTaskQueueResponse = v.InferOutput<typeof DescribeTaskQueueResponseSchema>

export const VersionDrainageInfoSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist([
          'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
          'VERSION_DRAINAGE_STATUS_DRAINING',
          'VERSION_DRAINAGE_STATUS_DRAINED',
        ]),
        v.description(
          'Set to DRAINING when the version first stops accepting new executions (is no longer current or ramping).\n Set to DRAINED when no more open pinned workflows exist on this version.',
        ),
      ),
      lastChangedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time the drainage status changed.'),
      ),
      lastCheckedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last time the system checked for drainage of this version.'),
      ),
    }),
  ),
  v.description(
    'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping.',
  ),
)

export type VersionDrainageInfo = v.InferOutput<typeof VersionDrainageInfoSchema>

export const WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema = v.partial(
  v.object({
    version: v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
    status: v.pipe(
      v.picklist([
        'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
        'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
        'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
        'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
      ]),
      v.description('The status of the Worker Deployment Version.'),
    ),
    deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
    createTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    drainageStatus: v.pipe(
      v.picklist([
        'VERSION_DRAINAGE_STATUS_UNSPECIFIED',
        'VERSION_DRAINAGE_STATUS_DRAINING',
        'VERSION_DRAINAGE_STATUS_DRAINED',
      ]),
      v.description('Deprecated. Use `drainage_info` instead.'),
    ),
    drainageInfo: v.pipe(
      VersionDrainageInfoSchema,
      v.description(
        'Information about workflow drainage to help the user determine when it is safe\n to decommission a Version. Not present while version is current or ramping',
      ),
    ),
    currentSinceTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Unset if not current.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
      ),
    ),
    rampingSinceTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)",
      ),
    ),
    routingUpdateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
      ),
    ),
    firstActivationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when this version first became current or ramping.'),
    ),
    lastCurrentTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
      ),
    ),
    lastDeactivationTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
      ),
    ),
    computeConfig: ComputeConfigSummarySchema,
  }),
)

export type WorkerDeploymentInfoWorkerDeploymentVersionSummary = v.InferOutput<
  typeof WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema
>

export const RoutingConfigSchema = v.partial(
  v.object({
    currentDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'Specifies which Deployment Version should receive new workflow executions and tasks of\n existing unversioned or AutoUpgrade workflows.\n Nil value means no Version in this Deployment (except Ramping Version, if present) receives traffic other than tasks of previously Pinned workflows. In absence of a Current Version, remaining traffic after any ramp (if set)  goes to unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.).\n Note: Current Version is overridden by the Ramping Version for a portion of traffic when ramp percentage\n is non-zero (see `ramping_deployment_version` and `ramping_version_percentage`).',
      ),
    ),
    currentVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `current_deployment_version`.'),
    ),
    rampingDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'When ramp percentage is non-zero, that portion of traffic is shifted from the Current Version to the Ramping Version.\n Must always be different from `current_deployment_version` unless both are nil.\n Nil value represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)\n Note that it is possible to ramp from one Version to another Version, or from unversioned\n workers to a particular Version, or from a particular Version to unversioned workers.',
      ),
    ),
    rampingVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `ramping_deployment_version`.'),
    ),
    rampingVersionPercentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Percentage of tasks that are routed to the Ramping Version instead of the Current Version.\n Valid range: [0, 100]. A 100% value means the Ramping Version is receiving full traffic but\n not yet "promoted" to be the Current Version, likely due to pending validations.\n A 0% value means the Ramping Version is receiving no traffic.',
      ),
    ),
    currentVersionChangedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Last time current version was changed.'),
    ),
    rampingVersionChangedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Last time ramping version was changed. Not updated if only the ramp percentage changes.',
      ),
    ),
    rampingVersionPercentageChangedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Last time ramping version percentage was changed.\n If ramping version is changed, this is also updated, even if the percentage stays the same.',
      ),
    ),
    revisionNumber: v.pipe(
      v.string(),
      v.description(
        'Monotonically increasing value which is incremented on every mutation\n to any field of this message to achieve eventual consistency between task queues and their partitions.',
      ),
    ),
  }),
)

export type RoutingConfig = v.InferOutput<typeof RoutingConfigSchema>

export const WorkerDeploymentInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Identifies a Worker Deployment. Must be unique within the namespace.'),
      ),
      versionSummaries: v.pipe(
        v.array(WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema),
        v.description(
          'Deployment Versions that are currently tracked in this Deployment. A DeploymentVersion will be\n cleaned up automatically if all the following conditions meet:\n - It does not receive new executions (is not current or ramping)\n - It has no active pollers (see WorkerDeploymentVersionInfo.pollers_status)\n - It is drained (see WorkerDeploymentVersionInfo.drainage_status)',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      routingConfig: RoutingConfigSchema,
      lastModifierIdentity: v.pipe(
        v.string(),
        v.description(
          'Identity of the last client who modified the configuration of this Deployment. Set to the\n `identity` value sent by APIs such as `SetWorkerDeploymentCurrentVersion` and\n `SetWorkerDeploymentRampingVersion`.',
        ),
      ),
      managerIdentity: v.pipe(
        v.string(),
        v.description(
          'Identity of the client that has the exclusive right to make changes to this Worker Deployment.\n Empty by default.\n If this is set, clients whose identity does not match `manager_identity` will not be able to make changes\n to this Worker Deployment. They can either set their own identity as the manager or unset the field to proceed.',
        ),
      ),
      routingConfigUpdateState: v.pipe(
        v.picklist([
          'ROUTING_CONFIG_UPDATE_STATE_UNSPECIFIED',
          'ROUTING_CONFIG_UPDATE_STATE_IN_PROGRESS',
          'ROUTING_CONFIG_UPDATE_STATE_COMPLETED',
        ]),
        v.description(
          'Indicates whether the routing_config has been fully propagated to all\n relevant task queues and their partitions.',
        ),
      ),
    }),
  ),
  v.description(
    'A Worker Deployment (Deployment, for short) represents all workers serving\n a shared set of Task Queues. Typically, a Deployment represents one service or\n application.\n A Deployment contains multiple Deployment Versions, each representing a different\n version of workers. (see documentation of WorkerDeploymentVersionInfo)\n Deployment records are created in Temporal server automatically when their\n first poller arrives to the server.',
  ),
)

export type WorkerDeploymentInfo = v.InferOutput<typeof WorkerDeploymentInfoSchema>

export const DescribeWorkerDeploymentResponseSchema = v.partial(
  v.object({
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this read and a future write.',
      ),
    ),
    workerDeploymentInfo: WorkerDeploymentInfoSchema,
  }),
)

export type DescribeWorkerDeploymentResponse = v.InferOutput<
  typeof DescribeWorkerDeploymentResponseSchema
>

export const WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema = v.partial(
  v.object({
    name: v.string(),
    type: v.picklist([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
  }),
)

export type WorkerDeploymentVersionInfoVersionTaskQueueInfo = v.InferOutput<
  typeof WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema
>

export const VersionMetadataSchema = v.partial(
  v.object({
    entries: v.pipe(v.record(v.string(), PayloadSchema), v.description('Arbitrary key-values.')),
  }),
)

export type VersionMetadata = v.InferOutput<typeof VersionMetadataSchema>

export const WorkerDeploymentVersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
      status: v.pipe(
        v.picklist([
          'WORKER_DEPLOYMENT_VERSION_STATUS_UNSPECIFIED',
          'WORKER_DEPLOYMENT_VERSION_STATUS_INACTIVE',
          'WORKER_DEPLOYMENT_VERSION_STATUS_CURRENT',
          'WORKER_DEPLOYMENT_VERSION_STATUS_RAMPING',
          'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINING',
          'WORKER_DEPLOYMENT_VERSION_STATUS_DRAINED',
          'WORKER_DEPLOYMENT_VERSION_STATUS_CREATED',
        ]),
        v.description('The status of the Worker Deployment Version.'),
      ),
      deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
      deploymentName: v.pipe(
        v.string(),
        v.description('Deprecated. User deployment_version.deployment_name.'),
      ),
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      routingChangedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Last time `current_since_time`, `ramping_since_time, or `ramp_percentage` of this version changed.',
        ),
      ),
      currentSinceTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not current.",
        ),
      ),
      rampingSinceTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "(-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: 'Since' captures the field semantics despite being a preposition. --)\n Unset if not ramping. Updated when the version first starts ramping, not on each ramp change.",
        ),
      ),
      firstActivationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when this version first became current or ramping.'),
      ),
      lastCurrentTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp when this version last became current.\n Can be used to determine whether a version has ever been Current.',
        ),
      ),
      lastDeactivationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp when this version last stopped being current or ramping.\n Cleared if the version becomes current or ramping again.',
        ),
      ),
      rampPercentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'Range: [0, 100]. Must be zero if the version is not ramping (i.e. `ramping_since_time` is nil).\n Can be in the range [0, 100] if the version is ramping.',
        ),
      ),
      taskQueueInfos: v.pipe(
        v.array(WorkerDeploymentVersionInfoVersionTaskQueueInfoSchema),
        v.description(
          'All the Task Queues that have ever polled from this Deployment version.\n Deprecated. Use `version_task_queues` in DescribeWorkerDeploymentVersionResponse instead.',
        ),
      ),
      drainageInfo: v.pipe(
        VersionDrainageInfoSchema,
        v.description(
          'Helps user determine when it is safe to decommission the workers of this\n Version. Not present when version is current or ramping.\n Current limitations:\n - Not supported for Unversioned mode.\n - Periodically refreshed, may have delays up to few minutes (consult the\n   last_checked_time value).\n - Refreshed only when version is not current or ramping AND the status is not\n   "drained" yet.\n - Once the status is changed to "drained", it is not changed until the Version\n   becomes Current or Ramping again, at which time the drainage info is cleared.\n   This means if the Version is "drained" but new workflows are sent to it via\n   Pinned Versioning Override, the status does not account for those Pinned-override\n   executions and remains "drained".',
        ),
      ),
      metadata: v.pipe(
        VersionMetadataSchema,
        v.description('Arbitrary user-provided metadata attached to this version.'),
      ),
      computeConfig: v.pipe(
        ComputeConfigSchema,
        v.description(
          'Optional. Contains the new worker compute configuration for the Worker\n Deployment. Used for worker scale management.',
        ),
      ),
      lastModifierIdentity: v.pipe(
        v.string(),
        v.description(
          'Identity of the last client who modified the configuration of this Version.\n As of now, this field only covers changes through the following APIs:\n - `CreateWorkerDeploymentVersion`\n - `UpdateWorkerDeploymentVersionComputeConfig`\n - `UpdateWorkerDeploymentVersionMetadata`',
        ),
      ),
    }),
  ),
  v.description(
    'A Worker Deployment Version (Version, for short) represents all workers of the same\n code and config within a Deployment. Workers of the same Version are expected to\n behave exactly the same so when executions move between them there are no\n non-determinism issues.\n Worker Deployment Versions are created in Temporal server automatically when\n their first poller arrives to the server.',
  ),
)

export type WorkerDeploymentVersionInfo = v.InferOutput<typeof WorkerDeploymentVersionInfoSchema>

export const DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema = v.partial(
  v.object({
    name: v.string(),
    type: v.picklist([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
    stats: v.pipe(
      TaskQueueStatsSchema,
      v.description('Only set if `report_task_queue_stats` is set on the request.'),
    ),
    statsByPriorityKey: v.pipe(
      v.record(v.string(), TaskQueueStatsSchema),
      v.description(
        'Task queue stats breakdown by priority key. Only contains actively used priority keys.\n Only set if `report_task_queue_stats` is set to true in the request.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "by" is used to clarify the key. --)',
      ),
    ),
  }),
)

export type DescribeWorkerDeploymentVersionResponseVersionTaskQueue = v.InferOutput<
  typeof DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema
>

export const DescribeWorkerDeploymentVersionResponseSchema = v.partial(
  v.object({
    workerDeploymentVersionInfo: WorkerDeploymentVersionInfoSchema,
    versionTaskQueues: v.pipe(
      v.array(DescribeWorkerDeploymentVersionResponseVersionTaskQueueSchema),
      v.description('All the Task Queues that have ever polled from this Deployment version.'),
    ),
  }),
)

export type DescribeWorkerDeploymentVersionResponse = v.InferOutput<
  typeof DescribeWorkerDeploymentVersionResponseSchema
>

export const WorkerHostInfoSchema = v.pipe(
  v.partial(
    v.object({
      hostName: v.pipe(v.string(), v.description('Worker host identifier.')),
      workerGroupingKey: v.pipe(
        v.string(),
        v.description(
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
        ),
      ),
      processId: v.pipe(
        v.string(),
        v.description(
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
        ),
      ),
      currentHostCpuUsage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'System used CPU as a float in the range [0.0, 1.0] where 1.0 is defined as all\n cores on the host pegged.',
        ),
      ),
      currentHostMemUsage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description(
          'System used memory as a float in the range [0.0, 1.0] where 1.0 is defined as\n all available memory on the host is used.',
        ),
      ),
    }),
  ),
  v.description('Holds everything needed to identify the worker host/process context'),
)

export type WorkerHostInfo = v.InferOutput<typeof WorkerHostInfoSchema>

export const WorkerSlotsInfoSchema = v.partial(
  v.object({
    currentAvailableSlots: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of slots available for the worker to specific tasks.\n May be -1 if the upper bound is not known.',
      ),
    ),
    currentUsedSlots: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of slots used by the worker for specific tasks.'),
    ),
    slotSupplierKind: v.pipe(
      v.string(),
      v.description(
        'Kind of the slot supplier, which is used to determine how the slots are allocated.\n Possible values: "Fixed | ResourceBased | Custom String"',
      ),
    ),
    totalProcessedTasks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Total number of tasks processed (completed both successfully and unsuccesfully, or any other way)\n by the worker since the worker started. This is a cumulative counter.',
      ),
    ),
    totalFailedTasks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of failed tasks processed by the worker so far.'),
    ),
    lastIntervalProcessedTasks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Number of tasks processed in since the last heartbeat from the worker.\n This is a cumulative counter, and it is reset to 0 each time the worker sends a heartbeat.\n Contains both successful and failed tasks.',
      ),
    ),
    lastIntervalFailureTasks: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of failed tasks processed since the last heartbeat from the worker.'),
    ),
  }),
)

export type WorkerSlotsInfo = v.InferOutput<typeof WorkerSlotsInfoSchema>

export const WorkerPollerInfoSchema = v.partial(
  v.object({
    currentPollers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of polling RPCs that are currently in flight.'),
    ),
    lastSuccessfulPollTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    isAutoscaling: v.pipe(
      v.boolean(),
      v.description('Set true if the number of concurrent pollers is auto-scaled'),
    ),
  }),
)

export type WorkerPollerInfo = v.InferOutput<typeof WorkerPollerInfoSchema>

export const PluginInfoSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('The name of the plugin, required.')),
    version: v.pipe(v.string(), v.description('The version of the plugin, may be empty.')),
  }),
)

export type PluginInfo = v.InferOutput<typeof PluginInfoSchema>

export const StorageDriverInfoSchema = v.partial(
  v.object({ type: v.pipe(v.string(), v.description('The type of the driver, required.')) }),
)

export type StorageDriverInfo = v.InferOutput<typeof StorageDriverInfoSchema>

export const WorkerHeartbeatSchema = v.pipe(
  v.partial(
    v.object({
      workerInstanceKey: v.pipe(
        v.string(),
        v.description(
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
        ),
      ),
      workerIdentity: v.pipe(
        v.string(),
        v.description(
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
        ),
      ),
      hostInfo: v.pipe(WorkerHostInfoSchema, v.description('Worker host information.')),
      taskQueue: v.pipe(v.string(), v.description('Task queue this worker is polling for tasks.')),
      deploymentVersion: WorkerDeploymentVersionSchema,
      sdkName: v.string(),
      sdkVersion: v.string(),
      status: v.pipe(
        v.picklist([
          'WORKER_STATUS_UNSPECIFIED',
          'WORKER_STATUS_RUNNING',
          'WORKER_STATUS_SHUTTING_DOWN',
          'WORKER_STATUS_SHUTDOWN',
        ]),
        v.description('Worker status. Defined by SDK.'),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
        ),
      ),
      heartbeatTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Timestamp of this heartbeat, coming from the worker. Worker should set it to "now".\n Note that this timestamp comes directly from the worker and is subject to workers\' clock skew.',
        ),
      ),
      elapsedSinceLastHeartbeat: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Elapsed time since the last heartbeat from the worker.'),
      ),
      workflowTaskSlotsInfo: WorkerSlotsInfoSchema,
      activityTaskSlotsInfo: WorkerSlotsInfoSchema,
      nexusTaskSlotsInfo: WorkerSlotsInfoSchema,
      localActivitySlotsInfo: WorkerSlotsInfoSchema,
      workflowPollerInfo: WorkerPollerInfoSchema,
      workflowStickyPollerInfo: WorkerPollerInfoSchema,
      activityPollerInfo: WorkerPollerInfoSchema,
      nexusPollerInfo: WorkerPollerInfoSchema,
      totalStickyCacheHit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A Workflow Task found a cached Workflow Execution to run against.'),
      ),
      totalStickyCacheMiss: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('A Workflow Task did not find a cached Workflow execution to run against.'),
      ),
      currentStickyCacheSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Current cache size, expressed in number of Workflow Executions.'),
      ),
      plugins: v.pipe(
        v.array(PluginInfoSchema),
        v.description('Plugins currently in use by this SDK.'),
      ),
      drivers: v.pipe(
        v.array(StorageDriverInfoSchema),
        v.description('Storage drivers in use by this SDK.'),
      ),
    }),
  ),
  v.description(
    'Worker info message, contains information about the worker and its current state.\n All information is provided by the worker itself.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: Removing those words make names less clear. --)',
  ),
)

export type WorkerHeartbeat = v.InferOutput<typeof WorkerHeartbeatSchema>

export const WorkerInfoSchema = v.pipe(
  v.partial(v.object({ workerHeartbeat: WorkerHeartbeatSchema })),
  v.description('Detailed worker information.'),
)

export type WorkerInfo = v.InferOutput<typeof WorkerInfoSchema>

export const DescribeWorkerResponseSchema = v.partial(v.object({ workerInfo: WorkerInfoSchema }))

export type DescribeWorkerResponse = v.InferOutput<typeof DescribeWorkerResponseSchema>

export const WorkflowExecutionConfigSchema = v.partial(
  v.object({
    taskQueue: TaskQueueSchema,
    workflowExecutionTimeout: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
    ),
    workflowRunTimeout: v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
    defaultWorkflowTaskTimeout: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
    ),
    userMetadata: v.pipe(
      UserMetadataSchema,
      v.description('User metadata provided on start workflow.'),
    ),
  }),
)

export type WorkflowExecutionConfig = v.InferOutput<typeof WorkflowExecutionConfigSchema>

export const ResetPointInfoSchema = v.pipe(
  v.partial(
    v.object({
      buildId: v.pipe(v.string(), v.description('Worker build id.')),
      binaryChecksum: v.pipe(
        v.string(),
        v.description('Deprecated. A worker binary version identifier.'),
      ),
      runId: v.pipe(
        v.string(),
        v.description(
          'The first run ID in the execution chain that was touched by this worker build.',
        ),
      ),
      firstWorkflowTaskCompletedId: v.pipe(
        v.string(),
        v.description(
          'Event ID of the first WorkflowTaskCompleted event processed by this worker build.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expireTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '(-- api-linter: core::0214::resource-expiry=disabled\n     aip.dev/not-precedent: TTL is not defined for ResetPointInfo. --)\n The time that the run is deleted due to retention.',
        ),
      ),
      resettable: v.pipe(
        v.boolean(),
        v.description('false if the reset point has pending childWFs/reqCancels/signalExternals.'),
      ),
    }),
  ),
  v.description(
    'ResetPointInfo records the workflow event id that is the first one processed by a given\n build id or binary checksum. A new reset point will be created if either build id or binary\n checksum changes (although in general only one or the other will be used at a time).',
  ),
)

export type ResetPointInfo = v.InferOutput<typeof ResetPointInfoSchema>

export const ResetPointsSchema = v.partial(v.object({ points: v.array(ResetPointInfoSchema) }))

export type ResetPoints = v.InferOutput<typeof ResetPointsSchema>

export const WorkflowExecutionVersioningInfoSchema = v.pipe(
  v.partial(
    v.object({
      behavior: v.pipe(
        v.picklist([
          'VERSIONING_BEHAVIOR_UNSPECIFIED',
          'VERSIONING_BEHAVIOR_PINNED',
          'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        ]),
        v.description(
          "Versioning behavior determines how the server should treat this execution when workers are\n upgraded. When present it means this workflow execution is versioned; UNSPECIFIED means\n unversioned. See the comments in `VersioningBehavior` enum for more info about different\n behaviors.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n \n Note that `behavior` is overridden by `versioning_override` if the latter is present.",
        ),
      ),
      deployment: v.pipe(
        DeploymentSchema,
        v.description(
          'The worker deployment that completed the last workflow task of this workflow execution. Must\n be present if `behavior` is set. Absent value means no workflow task is completed, or the\n last workflow task was completed by an unversioned worker. Unversioned workers may still send\n a deployment value which will be stored here, so the right way to check if an execution is\n versioned if an execution is versioned or not is via the `behavior` field.\n Note that `deployment` is overridden by `versioning_override` if the latter is present.\n Deprecated. Use `deployment_version`.',
        ),
      ),
      version: v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
      deploymentVersion: v.pipe(
        WorkerDeploymentVersionSchema,
        v.description(
          "The Worker Deployment Version that completed the last workflow task of this workflow execution.\n An absent value means no workflow task is completed, or the workflow is unversioned.\n If present, and `behavior` is UNSPECIFIED, the last task of this workflow execution was completed\n by a worker that is not using versioning but _is_ passing Deployment Name and Build ID.\n\n Child workflows or CaN executions **inherit** their parent/previous run's effective Versioning \n Behavior and Version (except when the new execution runs on a task queue not belonging to the \n same deployment version as the parent/previous run's task queue). The first workflow task will\n be dispatched according to the inherited behavior (or to the current version of the task-queue's \n deployment in the case of AutoUpgrade.) After completion of their first workflow task the \n Deployment Version and Behavior of the execution will update according to configuration on the worker.\n\n Note that if `versioning_override.behavior` is PINNED then `versioning_override.pinned_version`\n will override this value.",
        ),
      ),
      versioningOverride: v.pipe(
        VersioningOverrideSchema,
        v.description(
          'Present if user has set an execution-specific versioning override. This override takes\n precedence over SDK-sent `behavior` (and `version` when override is PINNED). An\n override can be set when starting a new execution, as well as afterwards by calling the\n `UpdateWorkflowExecutionOptions` API.\n Pinned overrides are automatically inherited by child workflows, continue-as-new workflows,\n workflow retries, and cron workflows.',
        ),
      ),
      deploymentTransition: v.pipe(
        DeploymentTransitionSchema,
        v.description(
          "When present, indicates the workflow is transitioning to a different deployment. Can\n indicate one of the following transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current deployment if the task queue's current\n deployment is different from the workflow's deployment.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current deployment. As soon as a poller from\n that deployment is available to receive the task, the workflow will automatically start a\n transition to that deployment and continue execution there.\n A deployment transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target deployment, the\n transition completes and the workflow's `deployment` and `behavior` fields are updated per\n the worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new deployment.\n Deprecated. Use version_transition.",
        ),
      ),
      versionTransition: v.pipe(
        DeploymentVersionTransitionSchema,
        v.description(
          "When present, indicates the workflow is transitioning to a different deployment version\n (which may belong to the same deployment name or another). Can indicate one of the following\n transitions: unversioned -> versioned, versioned -> versioned\n on a different deployment version, or versioned -> unversioned.\n Not applicable to workflows with PINNED behavior.\n When a workflow with AUTO_UPGRADE behavior creates a new workflow task, it will automatically\n start a transition to the task queue's current version if the task queue's current version is\n different from the workflow's current deployment version.\n If the AUTO_UPGRADE workflow is stuck due to backlogged activity or workflow tasks, those\n tasks will be redirected to the task queue's current version. As soon as a poller from\n that deployment version is available to receive the task, the workflow will automatically\n start a transition to that version and continue execution there.\n A version transition can only exist while there is a pending or started workflow task.\n Once the pending workflow task completes on the transition's target version, the\n transition completes and the workflow's `behavior`, and `deployment_version` fields are updated per the\n worker's task completion response.\n Pending activities will not start new attempts during a transition. Once the transition is\n completed, pending activities will start their next attempt on the new version.",
        ),
      ),
      revisionNumber: v.pipe(
        v.string(),
        v.description(
          'Monotonic counter reflecting the latest routing decision for this workflow execution.\n Used for staleness detection between history and matching when dispatching tasks to workers.\n Incremented when a workflow execution routes to a new deployment version, which happens\n when a worker of the new deployment version completes a workflow task.\n Note: Pinned tasks and sticky tasks send a value of 0 for this field since these tasks do not\n face the problem of inconsistent dispatching that arises from eventual consistency between\n task queues and their partitions.',
        ),
      ),
      continueAsNewInitialVersioningBehavior: v.pipe(
        v.picklist([
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
        ]),
        v.description(
          'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with ContinueAsNew history commands generated during that time, know that an UNSPECIFIED value here is equivalent\n to ContinueAsNewVersioningBehaviorAutoUpgrade if the behavior of the workflow is AutoUpgrade.',
        ),
      ),
    }),
  ),
  v.description(
    'Holds all the information about worker versioning for a particular workflow execution.\n Experimental. Versioning info is experimental and might change in the future.',
  ),
)

export type WorkflowExecutionVersioningInfo = v.InferOutput<
  typeof WorkflowExecutionVersioningInfoSchema
>

export const WorkflowExecutionInfoSchema = v.pipe(
  v.partial(
    v.object({
      execution: WorkflowExecutionSchema,
      type: WorkflowTypeSchema,
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      closeTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.picklist([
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
      historyLength: v.string(),
      parentNamespaceId: v.string(),
      parentExecution: WorkflowExecutionSchema,
      executionTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      memo: MemoSchema,
      searchAttributes: SearchAttributesSchema,
      autoResetPoints: ResetPointsSchema,
      taskQueue: v.string(),
      stateTransitionCount: v.string(),
      historySizeBytes: v.string(),
      mostRecentWorkerVersionStamp: v.pipe(
        WorkerVersionStampSchema,
        v.description(
          'If set, the most recent worker version stamp that appeared in a workflow task completion\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
        ),
      ),
      executionDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Workflow execution duration is defined as difference between close time and execution time.\n This field is only populated if the workflow is closed.',
        ),
      ),
      rootExecution: v.pipe(
        WorkflowExecutionSchema,
        v.description(
          'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n 1. A workflow without parent workflow is its own root workflow.\n 2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.',
        ),
      ),
      assignedBuildId: v.pipe(
        v.string(),
        v.description(
          'The currently assigned build ID for this execution. Presence of this value means worker versioning is used\n for this execution. Assigned build ID is selected based on Worker Versioning Assignment Rules\n when the first workflow task of the execution is scheduled. If the first workflow task fails and is scheduled\n again, the assigned build ID may change according to the latest versioning rules.\n Assigned build ID can also change in the middle of a execution if Compatible Redirect Rules are applied to\n this execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
        ),
      ),
      inheritedBuildId: v.pipe(
        v.string(),
        v.description(
          'Build ID inherited from a previous/parent execution. If present, assigned_build_id will be set to this, instead\n of using the assignment rules.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
        ),
      ),
      firstRunId: v.pipe(
        v.string(),
        v.description(
          'The first run ID in the execution chain.\n Executions created via the following operations are considered to be in the same chain\n - ContinueAsNew\n - Workflow Retry\n - Workflow Reset\n - Cron Schedule',
        ),
      ),
      versioningInfo: v.pipe(
        WorkflowExecutionVersioningInfoSchema,
        v.description(
          'Absent value means the workflow execution is not versioned. When present, the execution might\n be versioned or unversioned, depending on `versioning_info.behavior` and `versioning_info.versioning_override`.\n Experimental. Versioning info is experimental and might change in the future.',
        ),
      ),
      workerDeploymentName: v.pipe(
        v.string(),
        v.description(
          'The name of Worker Deployment that completed the most recent workflow task.',
        ),
      ),
      priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
      externalPayloadSizeBytes: v.pipe(
        v.string(),
        v.description(
          'Total size in bytes of all external payloads referenced in workflow history.',
        ),
      ),
      externalPayloadCount: v.pipe(
        v.string(),
        v.description('Count of external payloads referenced in workflow history.'),
      ),
    }),
  ),
  v.description(
    'Hold basic information about a workflow execution.\n This structure is a part of visibility, and thus contain a limited subset of information.',
  ),
)

export type WorkflowExecutionInfo = v.InferOutput<typeof WorkflowExecutionInfoSchema>

export const PauseInfoManualSchema = v.partial(
  v.object({
    identity: v.pipe(
      v.string(),
      v.description('The identity of the actor that paused the activity.'),
    ),
    reason: v.pipe(v.string(), v.description('Reason for pausing the activity.')),
  }),
)

export type PauseInfoManual = v.InferOutput<typeof PauseInfoManualSchema>

export const PauseInfoRuleSchema = v.partial(
  v.object({
    ruleId: v.pipe(v.string(), v.description('The rule that paused the activity.')),
    identity: v.pipe(v.string(), v.description('The identity of the actor that created the rule.')),
    reason: v.pipe(
      v.string(),
      v.description('Reason why rule was created. Populated from rule description.'),
    ),
  }),
)

export type PauseInfoRule = v.InferOutput<typeof PauseInfoRuleSchema>

export const PendingActivityInfoPauseInfoSchema = v.partial(
  v.object({
    pauseTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time when the activity was paused.'),
    ),
    manual: v.pipe(
      PauseInfoManualSchema,
      v.description('activity was paused by the manual intervention'),
    ),
    rule: v.pipe(PauseInfoRuleSchema, v.description('activity was paused by the rule')),
  }),
)

export type PendingActivityInfoPauseInfo = v.InferOutput<typeof PendingActivityInfoPauseInfoSchema>

export const PendingActivityInfoSchema = v.partial(
  v.object({
    activityId: v.string(),
    activityType: ActivityTypeSchema,
    state: v.picklist([
      'PENDING_ACTIVITY_STATE_UNSPECIFIED',
      'PENDING_ACTIVITY_STATE_SCHEDULED',
      'PENDING_ACTIVITY_STATE_STARTED',
      'PENDING_ACTIVITY_STATE_CANCEL_REQUESTED',
      'PENDING_ACTIVITY_STATE_PAUSED',
      'PENDING_ACTIVITY_STATE_PAUSE_REQUESTED',
    ]),
    heartbeatDetails: PayloadsSchema,
    lastHeartbeatTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastStartedTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    attempt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    maximumAttempts: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    scheduledTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    expirationTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    lastFailure: FailureSchema,
    lastWorkerIdentity: v.string(),
    lastIndependentlyAssignedBuildId: v.pipe(
      v.string(),
      v.description(
        'Deprecated. This means the activity is independently versioned and not bound to the build ID of its workflow.\n The activity will use the build id in this field instead.\n If the task fails and is scheduled again, the assigned build ID may change according to the latest versioning\n rules.',
      ),
    ),
    lastWorkerVersionStamp: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Deprecated. The version stamp of the worker to whom this activity was most recently dispatched\n This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
    currentRetryInterval: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'The time activity will wait until the next retry.\n If activity is currently running it will be next retry interval if activity failed.\n If activity is currently waiting it will be current retry interval.\n If there will be no retry it will be null.',
      ),
    ),
    lastAttemptCompleteTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The time when the last activity attempt was completed. If activity has not been completed yet then it will be null.',
      ),
    ),
    nextAttemptScheduleTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Next time when activity will be scheduled.\n If activity is currently scheduled or started it will be null.',
      ),
    ),
    paused: v.pipe(v.boolean(), v.description('Indicates if activity is paused.')),
    lastDeployment: v.pipe(
      DeploymentSchema,
      v.description(
        'The deployment this activity was dispatched to most recently. Present only if the activity\n was dispatched to a versioned worker.\n Deprecated. Use `last_deployment_version`.',
      ),
    ),
    lastWorkerDeploymentVersion: v.pipe(
      v.string(),
      v.description(
        'The Worker Deployment Version this activity was dispatched to most recently.\n Deprecated. Use `last_deployment_version`.',
      ),
    ),
    lastDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'The Worker Deployment Version this activity was dispatched to most recently.\n If nil, the activity has not yet been dispatched or was last dispatched to an unversioned worker.',
      ),
    ),
    priority: v.pipe(
      PrioritySchema,
      v.description(
        'Priority metadata. If this message is not present, or any fields are not\n present, they inherit the values from the workflow.',
      ),
    ),
    pauseInfo: PendingActivityInfoPauseInfoSchema,
    activityOptions: v.pipe(
      ActivityOptionsSchema,
      v.description(
        'Current activity options. May be different from the one used to start the activity.',
      ),
    ),
  }),
)

export type PendingActivityInfo = v.InferOutput<typeof PendingActivityInfoSchema>

export const PendingChildExecutionInfoSchema = v.partial(
  v.object({
    workflowId: v.string(),
    runId: v.string(),
    workflowTypeName: v.string(),
    initiatedId: v.string(),
    parentClosePolicy: v.pipe(
      v.picklist([
        'PARENT_CLOSE_POLICY_UNSPECIFIED',
        'PARENT_CLOSE_POLICY_TERMINATE',
        'PARENT_CLOSE_POLICY_ABANDON',
        'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
      ]),
      v.description('Default: PARENT_CLOSE_POLICY_TERMINATE.'),
    ),
  }),
)

export type PendingChildExecutionInfo = v.InferOutput<typeof PendingChildExecutionInfoSchema>

export const PendingWorkflowTaskInfoSchema = v.partial(
  v.object({
    state: v.picklist([
      'PENDING_WORKFLOW_TASK_STATE_UNSPECIFIED',
      'PENDING_WORKFLOW_TASK_STATE_SCHEDULED',
      'PENDING_WORKFLOW_TASK_STATE_STARTED',
    ]),
    scheduledTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    originalScheduledTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "original_scheduled_time is the scheduled time of the first workflow task during workflow task heartbeat.\n Heartbeat workflow task is done by RespondWorkflowTaskComplete with ForceCreateNewWorkflowTask == true and no command\n In this case, OriginalScheduledTime won't change. Then when current time - original_scheduled_time exceeds\n some threshold, the workflow task will be forced timeout.",
      ),
    ),
    startedTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    attempt: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PendingWorkflowTaskInfo = v.InferOutput<typeof PendingWorkflowTaskInfoSchema>

export const NexusOperationCancellationInfoSchema = v.pipe(
  v.partial(
    v.object({
      requestedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when cancellation was requested.'),
      ),
      state: v.picklist([
        'NEXUS_OPERATION_CANCELLATION_STATE_UNSPECIFIED',
        'NEXUS_OPERATION_CANCELLATION_STATE_SCHEDULED',
        'NEXUS_OPERATION_CANCELLATION_STATE_BACKING_OFF',
        'NEXUS_OPERATION_CANCELLATION_STATE_SUCCEEDED',
        'NEXUS_OPERATION_CANCELLATION_STATE_FAILED',
        'NEXUS_OPERATION_CANCELLATION_STATE_TIMED_OUT',
        'NEXUS_OPERATION_CANCELLATION_STATE_BLOCKED',
      ]),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of attempts made to deliver the cancel operation request.\n This number represents a minimum bound since the attempt is incremented after the request completes.',
        ),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the last attempt completed.'),
      ),
      lastAttemptFailure: v.pipe(
        FailureSchema,
        v.description("The last attempt's failure, if any."),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the next attempt is scheduled.'),
      ),
      blockedReason: v.pipe(
        v.string(),
        v.description('If the state is BLOCKED, blocked reason provides additional information.'),
      ),
    }),
  ),
  v.description(
    'NexusOperationCancellationInfo contains the state of a nexus operation cancellation.',
  ),
)

export type NexusOperationCancellationInfo = v.InferOutput<
  typeof NexusOperationCancellationInfoSchema
>

export const PendingNexusOperationInfoSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(
        v.string(),
        v.description("Endpoint name.\n Resolved to a URL via the cluster's endpoint registry."),
      ),
      service: v.pipe(v.string(), v.description('Service name.')),
      operation: v.pipe(v.string(), v.description('Operation name.')),
      operationId: v.pipe(
        v.string(),
        v.description(
          'Operation ID. Only set for asynchronous operations after a successful StartOperation call.\n\n Deprecated. Renamed to operation_token.',
        ),
      ),
      scheduleToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-close timeout for this operation.\n This is the only timeout settable by a workflow.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      scheduledTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the operation was scheduled.'),
      ),
      state: v.picklist([
        'PENDING_NEXUS_OPERATION_STATE_UNSPECIFIED',
        'PENDING_NEXUS_OPERATION_STATE_SCHEDULED',
        'PENDING_NEXUS_OPERATION_STATE_BACKING_OFF',
        'PENDING_NEXUS_OPERATION_STATE_STARTED',
        'PENDING_NEXUS_OPERATION_STATE_BLOCKED',
      ]),
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of attempts made to deliver the start operation request.\n This number is approximate, it is incremented when a task is added to the history queue.\n In practice, there could be more attempts if a task is executed but fails to commit, or less attempts if a task\n was never executed.',
        ),
      ),
      lastAttemptCompleteTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the last attempt completed.'),
      ),
      lastAttemptFailure: v.pipe(
        FailureSchema,
        v.description("The last attempt's failure, if any."),
      ),
      nextAttemptScheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the next attempt is scheduled.'),
      ),
      cancellationInfo: NexusOperationCancellationInfoSchema,
      scheduledEventId: v.pipe(
        v.string(),
        v.description(
          'The event ID of the NexusOperationScheduled event. Can be used to correlate an operation in the\n DescribeWorkflowExecution response with workflow history.',
        ),
      ),
      blockedReason: v.pipe(
        v.string(),
        v.description('If the state is BLOCKED, blocked reason provides additional information.'),
      ),
      operationToken: v.pipe(
        v.string(),
        v.description(
          'Operation token. Only set for asynchronous operations after a successful StartOperation call.',
        ),
      ),
      scheduleToStartTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-start timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      startToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Start-to-close timeout for this operation.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
    }),
  ),
  v.description('PendingNexusOperationInfo contains the state of a pending Nexus operation.'),
)

export type PendingNexusOperationInfo = v.InferOutput<typeof PendingNexusOperationInfoSchema>

export const RequestIdInfoSchema = v.pipe(
  v.partial(
    v.object({
      eventType: v.pipe(
        v.picklist([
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
        v.description('The event type of the history event generated by the request.'),
      ),
      eventId: v.pipe(
        v.string(),
        v.description(
          "The event id of the history event generated by the request. It's possible the event ID is not\n known (unflushed buffered event). In this case, the value will be zero or a negative value,\n representing an invalid ID.",
        ),
      ),
      buffered: v.pipe(
        v.boolean(),
        v.description(
          'Indicate if the request is still buffered. If so, the event ID is not known and its value\n will be an invalid event ID.',
        ),
      ),
    }),
  ),
  v.description('RequestIdInfo contains details of a request ID.'),
)

export type RequestIdInfo = v.InferOutput<typeof RequestIdInfoSchema>

export const WorkflowExecutionPauseInfoSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who paused the workflow execution.'),
      ),
      pausedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the workflow execution was paused.'),
      ),
      reason: v.pipe(v.string(), v.description('The reason for pausing the workflow execution.')),
    }),
  ),
  v.description(
    'WorkflowExecutionPauseInfo contains the information about a workflow execution pause.',
  ),
)

export type WorkflowExecutionPauseInfo = v.InferOutput<typeof WorkflowExecutionPauseInfoSchema>

export const WorkflowExecutionExtendedInfoSchema = v.pipe(
  v.partial(
    v.object({
      executionExpirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Workflow execution expiration time is defined as workflow start time plus expiration timeout.\n Workflow start time may change after workflow reset.',
        ),
      ),
      runExpirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Workflow run expiration time is defined as current workflow run start time plus workflow run timeout.',
        ),
      ),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description('indicates if the workflow received a cancel request'),
      ),
      lastResetTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Last workflow reset time. Nil if the workflow was never reset.'),
      ),
      originalStartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Original workflow start time.'),
      ),
      resetRunId: v.pipe(
        v.string(),
        v.description(
          'Reset Run ID points to the new run when this execution is reset. If the execution is reset multiple times, it points to the latest run.',
        ),
      ),
      requestIdInfos: v.pipe(
        v.record(v.string(), RequestIdInfoSchema),
        v.description(
          'Request ID information (eg: history event information associated with the request ID).\n Note: It only contains request IDs from StartWorkflowExecution requests, including indirect\n calls (eg: if SignalWithStartWorkflowExecution starts a new workflow, then the request ID is\n used in the StartWorkflowExecution request).',
        ),
      ),
      pauseInfo: v.pipe(
        WorkflowExecutionPauseInfoSchema,
        v.description('Information about the workflow execution pause operation.'),
      ),
    }),
  ),
  v.description(
    'Holds all the extra information about workflow execution that is not part of Visibility.',
  ),
)

export type WorkflowExecutionExtendedInfo = v.InferOutput<
  typeof WorkflowExecutionExtendedInfoSchema
>

export const DescribeWorkflowExecutionResponseSchema = v.partial(
  v.object({
    executionConfig: WorkflowExecutionConfigSchema,
    workflowExecutionInfo: WorkflowExecutionInfoSchema,
    pendingActivities: v.array(PendingActivityInfoSchema),
    pendingChildren: v.array(PendingChildExecutionInfoSchema),
    pendingWorkflowTask: PendingWorkflowTaskInfoSchema,
    callbacks: v.array(CallbackInfoSchema),
    pendingNexusOperations: v.array(PendingNexusOperationInfoSchema),
    workflowExtendedInfo: WorkflowExecutionExtendedInfoSchema,
  }),
)

export type DescribeWorkflowExecutionResponse = v.InferOutput<
  typeof DescribeWorkflowExecutionResponseSchema
>

export const DescribeWorkflowRuleResponseSchema = v.partial(
  v.object({ rule: v.pipe(WorkflowRuleSchema, v.description('The rule that was read.')) }),
)

export type DescribeWorkflowRuleResponse = v.InferOutput<typeof DescribeWorkflowRuleResponseSchema>

export const ExternalWorkflowExecutionCancelRequestedEventAttributesSchema = v.partial(
  v.object({
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds\n to',
      ),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the to-be-cancelled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
  }),
)

export type ExternalWorkflowExecutionCancelRequestedEventAttributes = v.InferOutput<
  typeof ExternalWorkflowExecutionCancelRequestedEventAttributesSchema
>

export const ExternalWorkflowExecutionSignaledEventAttributesSchema = v.partial(
  v.object({
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'id of the `SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this event corresponds to',
      ),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the workflow which was signaled.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    control: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type ExternalWorkflowExecutionSignaledEventAttributes = v.InferOutput<
  typeof ExternalWorkflowExecutionSignaledEventAttributesSchema
>

export const WorkerSelectorSchema = v.pipe(
  v.partial(
    v.object({
      workerInstanceKey: v.pipe(
        v.string(),
        v.description('Worker instance key to which the command should be sent.'),
      ),
    }),
  ),
  v.description(
    'This is used to send commands to a specific worker or a group of workers.\n Right now, it is used to send commands to a specific worker instance.\n Will be extended to be able to send command to multiple workers.',
  ),
)

export type WorkerSelector = v.InferOutput<typeof WorkerSelectorSchema>

export const FetchWorkerConfigRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace this worker belongs to.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description('Reason for sending worker command, can be used for audit purpose.'),
    ),
    selector: v.pipe(
      WorkerSelectorSchema,
      v.description(
        'Defines which workers should receive this command.\n only single worker is supported at this time.',
      ),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description('Resource ID for routing. Contains the worker grouping key.'),
    ),
  }),
)

export type FetchWorkerConfigRequest = v.InferOutput<typeof FetchWorkerConfigRequestSchema>

export const WorkerConfigSimplePollerBehaviorSchema = v.partial(
  v.object({
    maxPollers: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type WorkerConfigSimplePollerBehavior = v.InferOutput<
  typeof WorkerConfigSimplePollerBehaviorSchema
>

export const WorkerConfigAutoscalingPollerBehaviorSchema = v.partial(
  v.object({
    minPollers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'At least this many poll calls will always be attempted (assuming slots are available).\n Cannot be zero.',
      ),
    ),
    maxPollers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'At most this many poll calls will ever be open at once. Must be >= `minimum`.',
      ),
    ),
    initialPollers: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'This many polls will be attempted initially before scaling kicks in. Must be between\n  `minimum` and `maximum`.',
      ),
    ),
  }),
)

export type WorkerConfigAutoscalingPollerBehavior = v.InferOutput<
  typeof WorkerConfigAutoscalingPollerBehaviorSchema
>

export const WorkerConfigSchema = v.partial(
  v.object({
    workflowCacheSize: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    simplePollerBehavior: WorkerConfigSimplePollerBehaviorSchema,
    autoscalingPollerBehavior: WorkerConfigAutoscalingPollerBehaviorSchema,
  }),
)

export type WorkerConfig = v.InferOutput<typeof WorkerConfigSchema>

export const FetchWorkerConfigResponseSchema = v.partial(
  v.object({
    workerConfig: v.pipe(WorkerConfigSchema, v.description('The worker configuration.')),
  }),
)

export type FetchWorkerConfigResponse = v.InferOutput<typeof FetchWorkerConfigResponseSchema>

export const ReleaseInfoSchema = v.pipe(
  v.partial(
    v.object({
      version: v.string(),
      releaseTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      notes: v.string(),
    }),
  ),
  v.description('ReleaseInfo contains information about specific version of temporal.'),
)

export type ReleaseInfo = v.InferOutput<typeof ReleaseInfoSchema>

export const VersionInfoSchema = v.pipe(
  v.partial(
    v.object({
      current: ReleaseInfoSchema,
      recommended: ReleaseInfoSchema,
      instructions: v.string(),
      alerts: v.array(AlertSchema),
      lastUpdateTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description(
    'VersionInfo contains details about current and recommended release versions as well as alerts and upgrade instructions.',
  ),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const GetClusterInfoResponseSchema = v.pipe(
  v.partial(
    v.object({
      supportedClients: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Key is client name i.e "temporal-go", "temporal-java", or "temporal-cli".\n Value is ranges of supported versions of this client i.e ">1.1.1 <=1.4.0 || ^5.0.0".',
        ),
      ),
      serverVersion: v.string(),
      clusterId: v.string(),
      versionInfo: VersionInfoSchema,
      clusterName: v.string(),
      historyShardCount: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      persistenceStore: v.string(),
      visibilityStore: v.string(),
      initialFailoverVersion: v.string(),
      failoverVersionIncrement: v.string(),
    }),
  ),
  v.description('GetClusterInfoResponse contains information about Temporal cluster.'),
)

export type GetClusterInfoResponse = v.InferOutput<typeof GetClusterInfoResponseSchema>

export const GetCurrentDeploymentResponseSchema = v.pipe(
  v.partial(v.object({ currentDeploymentInfo: DeploymentInfoSchema })),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type GetCurrentDeploymentResponse = v.InferOutput<typeof GetCurrentDeploymentResponseSchema>

export const GetDeploymentReachabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      deploymentInfo: DeploymentInfoSchema,
      reachability: v.picklist([
        'DEPLOYMENT_REACHABILITY_UNSPECIFIED',
        'DEPLOYMENT_REACHABILITY_REACHABLE',
        'DEPLOYMENT_REACHABILITY_CLOSED_WORKFLOWS_ONLY',
        'DEPLOYMENT_REACHABILITY_UNREACHABLE',
      ]),
      lastUpdateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Reachability level might come from server cache. This timestamp specifies when the value\n was actually calculated.',
        ),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type GetDeploymentReachabilityResponse = v.InferOutput<
  typeof GetDeploymentReachabilityResponseSchema
>

export const GetNexusEndpointResponseSchema = v.partial(v.object({ endpoint: EndpointSchema }))

export type GetNexusEndpointResponse = v.InferOutput<typeof GetNexusEndpointResponseSchema>

export const GetSystemInfoResponseCapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      signalAndQueryHeader: v.pipe(
        v.boolean(),
        v.description('True if signal and query headers are supported.'),
      ),
      internalErrorDifferentiation: v.pipe(
        v.boolean(),
        v.description(
          'True if internal errors are differentiated from other types of errors for purposes of\n retrying non-internal errors.\n\n When unset/false, clients retry all failures. When true, clients should only retry\n non-internal errors.',
        ),
      ),
      activityFailureIncludeHeartbeat: v.pipe(
        v.boolean(),
        v.description('True if RespondActivityTaskFailed API supports including heartbeat details'),
      ),
      supportsSchedules: v.pipe(
        v.boolean(),
        v.description('Supports scheduled workflow features.'),
      ),
      encodedFailureAttributes: v.pipe(
        v.boolean(),
        v.description(
          'True if server uses protos that include temporal.api.failure.v1.Failure.encoded_attributes',
        ),
      ),
      buildIdBasedVersioning: v.pipe(
        v.boolean(),
        v.description(
          "True if server supports dispatching Workflow and Activity tasks based on a worker's build_id\n (see:\n https://github.com/temporalio/proposals/blob/a123af3b559f43db16ea6dd31870bfb754c4dc5e/versioning/worker-versions.md)",
        ),
      ),
      upsertMemo: v.pipe(
        v.boolean(),
        v.description('True if server supports upserting workflow memo'),
      ),
      eagerWorkflowStart: v.pipe(
        v.boolean(),
        v.description(
          'True if server supports eager workflow task dispatching for the StartWorkflowExecution API',
        ),
      ),
      sdkMetadata: v.pipe(
        v.boolean(),
        v.description(
          'True if the server knows about the sdk metadata field on WFT completions and will record\n it in history',
        ),
      ),
      countGroupByExecutionStatus: v.pipe(
        v.boolean(),
        v.description('True if the server supports count group by execution status'),
      ),
      nexus: v.pipe(
        v.boolean(),
        v.description(
          'True if the server supports Nexus operations.\n This flag is dependent both on server version and for Nexus to be enabled via server configuration.',
        ),
      ),
      serverScaledDeployments: v.pipe(
        v.boolean(),
        v.description(
          'True if the server supports server-scaled deployments.\n This flag is dependent both on server version and for server-scaled deployments\n to be enabled via server configuration.',
        ),
      ),
    }),
  ),
  v.description('System capability details.'),
)

export type GetSystemInfoResponseCapabilities = v.InferOutput<
  typeof GetSystemInfoResponseCapabilitiesSchema
>

export const GetSystemInfoResponseSchema = v.partial(
  v.object({
    serverVersion: v.pipe(v.string(), v.description('Version of the server.')),
    capabilities: v.pipe(
      GetSystemInfoResponseCapabilitiesSchema,
      v.description('All capabilities the system supports.'),
    ),
  }),
)

export type GetSystemInfoResponse = v.InferOutput<typeof GetSystemInfoResponseSchema>

export const GetWorkerBuildIdCompatibilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      majorVersionSets: v.pipe(
        v.array(CompatibleVersionSetSchema),
        v.description(
          'Major version sets, in order from oldest to newest. The last element of the list will always\n be the current default major version. IE: New workflows will target the most recent version\n in that version set.\n\n There may be fewer sets returned than exist, if the request chose to limit this response.',
        ),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release]'),
)

export type GetWorkerBuildIdCompatibilityResponse = v.InferOutput<
  typeof GetWorkerBuildIdCompatibilityResponseSchema
>

export const GetWorkerTaskReachabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      buildIdReachability: v.pipe(
        v.array(BuildIdReachabilitySchema),
        v.description(
          "Task reachability, broken down by build id and then task queue.\n When requesting a large number of task queues or all task queues associated with the given build ids in a\n namespace, all task queues will be listed in the response but some of them may not contain reachability\n information due to a server enforced limit. When reaching the limit, task queues that reachability information\n could not be retrieved for will be marked with a single TASK_REACHABILITY_UNSPECIFIED entry. The caller may issue\n another call to get the reachability for those task queues.\n\n Open source users can adjust this limit by setting the server's dynamic config value for\n `limit.reachabilityTaskQueueScan` with the caveat that this call can strain the visibility store.",
        ),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release]\n Deprecated. Use `DescribeTaskQueue`.'),
)

export type GetWorkerTaskReachabilityResponse = v.InferOutput<
  typeof GetWorkerTaskReachabilityResponseSchema
>

export const TimestampedBuildIdAssignmentRuleSchema = v.partial(
  v.object({
    rule: BuildIdAssignmentRuleSchema,
    createTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TimestampedBuildIdAssignmentRule = v.InferOutput<
  typeof TimestampedBuildIdAssignmentRuleSchema
>

export const TimestampedCompatibleBuildIdRedirectRuleSchema = v.partial(
  v.object({
    rule: CompatibleBuildIdRedirectRuleSchema,
    createTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type TimestampedCompatibleBuildIdRedirectRule = v.InferOutput<
  typeof TimestampedCompatibleBuildIdRedirectRuleSchema
>

export const GetWorkerVersioningRulesResponseSchema = v.pipe(
  v.partial(
    v.object({
      assignmentRules: v.array(TimestampedBuildIdAssignmentRuleSchema),
      compatibleRedirectRules: v.array(TimestampedCompatibleBuildIdRedirectRuleSchema),
      conflictToken: v.pipe(
        v.string(),
        v.description(
          'This value can be passed back to UpdateWorkerVersioningRulesRequest to\n ensure that the rules were not modified between this List and the Update,\n which could lead to lost updates and other confusion.',
        ),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release]'),
)

export type GetWorkerVersioningRulesResponse = v.InferOutput<
  typeof GetWorkerVersioningRulesResponseSchema
>

export const PrincipalSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.string(),
        v.description('Low-cardinality category of the principal (e.g., "jwt", "users").'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Identifier within that category (e.g., sub JWT claim, email address).'),
      ),
    }),
  ),
  v.description(
    'Principal is an authenticated caller identity computed by the server from trusted\n authentication context.',
  ),
)

export type Principal = v.InferOutput<typeof PrincipalSchema>

export const InheritedAutoUpgradeInfoSchema = v.pipe(
  v.partial(
    v.object({
      sourceDeploymentVersion: v.pipe(
        WorkerDeploymentVersionSchema,
        v.description('The source deployment version of the parent/previous workflow.'),
      ),
      sourceDeploymentRevisionNumber: v.pipe(
        v.string(),
        v.description(
          'The revision number of the source deployment version of the parent/previous workflow.',
        ),
      ),
      continueAsNewInitialVersioningBehavior: v.pipe(
        v.picklist([
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
          'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
        ]),
        v.description(
          'Experimental.\n If this workflow is the result of a continue-as-new, this field is set to the initial_versioning_behavior\n specified in that command.\n Only used for the initial task of this run and the initial task of any retries of this run.\n Not passed to children or to future continue-as-new.\n\n Note: In the first release of Upgrade-on-CaN, when the only ContinueAsNewVersioningBehavior was AutoUpgrade,\n a non-empty InheritedAutoUpgradeInfo meant that the workflow should start as AutoUpgrade. So for compatibility\n with history events generated during that time, know that an UNSPECIFIED value here is equivalent to AutoUpgrade\n value if the InheritedAutoUpgradeInfo is non-empty.',
        ),
      ),
    }),
  ),
  v.description(
    'Used as part of WorkflowExecutionStartedEventAttributes to pass down the AutoUpgrade behavior and source deployment version\n to a workflow execution whose parent/previous workflow has an AutoUpgrade behavior.\n Also used for Upgrade-on-CaN behaviors AutoUpgrade and UseRampingVersion.',
  ),
)

export type InheritedAutoUpgradeInfo = v.InferOutput<typeof InheritedAutoUpgradeInfoSchema>

export const WorkflowExecutionStartedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      workflowType: WorkflowTypeSchema,
      parentWorkflowNamespace: v.pipe(
        v.string(),
        v.description(
          'If this workflow is a child, the namespace our parent lives in.\n SDKs and UI tools should use `parent_workflow_namespace` field but server must use `parent_workflow_namespace_id` only.',
        ),
      ),
      parentWorkflowNamespaceId: v.string(),
      parentWorkflowExecution: v.pipe(
        WorkflowExecutionSchema,
        v.description(
          'Contains information about parent workflow execution that initiated the child workflow these attributes belong to.\n If the workflow these attributes belong to is not a child workflow of any other execution, this field will not be populated.',
        ),
      ),
      parentInitiatedEventId: v.pipe(
        v.string(),
        v.description('EventID of the child execution initiated event in parent workflow'),
      ),
      taskQueue: TaskQueueSchema,
      input: v.pipe(
        PayloadsSchema,
        v.description(
          'SDK will deserialize this and provide it as arguments to the workflow function',
        ),
      ),
      workflowExecutionTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Total workflow execution timeout including retries and continue as new.'),
      ),
      workflowRunTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Timeout of a single workflow run.'),
      ),
      workflowTaskTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Timeout of a single workflow task.'),
      ),
      continuedExecutionRunId: v.pipe(
        v.string(),
        v.description(
          'Run id of the previous workflow which continued-as-new or retried or cron executed into this\n workflow.',
        ),
      ),
      initiator: v.picklist([
        'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
        'CONTINUE_AS_NEW_INITIATOR_RETRY',
        'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
      ]),
      continuedFailure: FailureSchema,
      lastCompletionResult: PayloadsSchema,
      originalExecutionRunId: v.pipe(
        v.string(),
        v.description(
          'This is the run id when the WorkflowExecutionStarted event was written.\n A workflow reset changes the execution run_id, but preserves this field.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Identity of the client who requested this execution'),
      ),
      firstExecutionRunId: v.pipe(
        v.string(),
        v.description(
          'This is the very first runId along the chain of ContinueAsNew, Retry, Cron and Reset.\n Used to identify a chain.',
        ),
      ),
      retryPolicy: RetryPolicySchema,
      attempt: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Starting at 1, the number of times we have tried to execute this workflow'),
      ),
      workflowExecutionExpirationTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The absolute time at which the workflow will be timed out.\n This is passed without change to the next run/retry of a workflow.',
        ),
      ),
      cronSchedule: v.pipe(
        v.string(),
        v.description('If this workflow runs on a cron schedule, it will appear here'),
      ),
      firstWorkflowTaskBackoff: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'For a cron workflow, this contains the amount of time between when this iteration of\n the cron workflow was scheduled and when it should run next per its cron_schedule.',
        ),
      ),
      memo: MemoSchema,
      searchAttributes: SearchAttributesSchema,
      prevAutoResetPoints: ResetPointsSchema,
      header: HeaderSchema,
      parentInitiatedEventVersion: v.pipe(
        v.string(),
        v.description(
          'Version of the child execution initiated event in parent workflow\n It should be used together with parent_initiated_event_id to identify\n a child initiated event for global namespace',
        ),
      ),
      workflowId: v.pipe(v.string(), v.description('This field is new in 1.21.')),
      sourceVersionStamp: v.pipe(
        WorkerVersionStampSchema,
        v.description(
          'If this workflow intends to use anything other than the current overall default version for\n the queue, then we include it here.\n Deprecated. [cleanup-experimental-wv]',
        ),
      ),
      completionCallbacks: v.pipe(
        v.array(CallbackSchema),
        v.description('Completion callbacks attached when this workflow was started.'),
      ),
      rootWorkflowExecution: v.pipe(
        WorkflowExecutionSchema,
        v.description(
          'Contains information about the root workflow execution.\n The root workflow execution is defined as follows:\n   1. A workflow without parent workflow is its own root workflow.\n   2. A workflow that has a parent workflow has the same root workflow as its parent workflow.\n When the workflow is its own root workflow, then root_workflow_execution is nil.\n Note: workflows continued as new or reseted may or may not have parents, check examples below.\n\n Examples:\n   Scenario 1: Workflow W1 starts child workflow W2, and W2 starts child workflow W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 2: Workflow W1 starts child workflow W2, and W2 continued as new W3.\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 3: Workflow W1 continued as new W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.\n   Scenario 4: Workflow W1 starts child workflow W2, and W2 is reseted, creating W3\n     - The root workflow of all three workflows is W1.\n     - W1 has root_workflow_execution set to nil.\n     - W2 and W3 have root_workflow_execution set to W1.\n   Scenario 5: Workflow W1 is reseted, creating W2.\n     - The root workflow of W1 is W1 and the root workflow of W2 is W2.\n     - W1 and W2 have root_workflow_execution set to nil.',
        ),
      ),
      inheritedBuildId: v.pipe(
        v.string(),
        v.description(
          'When present, this execution is assigned to the build ID of its parent or previous execution.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
        ),
      ),
      versioningOverride: v.pipe(
        VersioningOverrideSchema,
        v.description(
          "Versioning override applied to this workflow when it was started.\n Children, crons, retries, and continue-as-new will inherit source run's override if pinned\n and if the new workflow's Task Queue belongs to the override version.",
        ),
      ),
      parentPinnedWorkerDeploymentVersion: v.pipe(
        v.string(),
        v.description(
          'When present, it means this is a child workflow of a parent that is Pinned to this Worker\n Deployment Version. In this case, child workflow will start as Pinned to this Version instead\n of starting on the Current Version of its Task Queue.\n This is set only if the child workflow is starting on a Task Queue belonging to the same\n Worker Deployment Version.\n Deprecated. Use `parent_versioning_info`.',
        ),
      ),
      priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
      inheritedPinnedVersion: v.pipe(
        WorkerDeploymentVersionSchema,
        v.description(
          "If present, the new workflow should start on this version with pinned base behavior.\n Child of pinned parent will inherit the parent's version if the Child's Task Queue belongs to that version.\n\n A new run initiated by workflow ContinueAsNew of pinned run, will inherit the previous run's version if the\n new run's Task Queue belongs to that version.\n\n A new run initiated by workflow Cron will never inherit.\n\n A new run initiated by workflow Retry will only inherit if the retried run is effectively pinned at the time\n of retry, and the retried run inherited a pinned version when it started (ie. it is a child of a pinned\n parent, or a CaN of a pinned run, and is running on a Task Queue in the inherited version).\n\n Pinned override is inherited if Task Queue of new run is compatible with the override version.\n Override is inherited separately and takes precedence over inherited base version.\n\n Note: This field is mutually exclusive with inherited_auto_upgrade_info.\n Additionaly, versioning_override, if present, overrides this field during routing decisions.",
        ),
      ),
      inheritedAutoUpgradeInfo: v.pipe(
        InheritedAutoUpgradeInfoSchema,
        v.description(
          "If present, the new workflow begins with AutoUpgrade behavior. Before dispatching the\n first workflow task, this field is set to the deployment version on which the parent/\n previous run was operating. This inheritance only happens when the task queues belong to\n the same deployment version. The first workflow task will then be dispatched to either\n this inherited deployment version, or the current deployment version of the task queue's\n Deployment. After the first workflow task, the effective behavior depends on worker-sent\n values in subsequent workflow tasks.\n\n Inheritance rules:\n   - ContinueAsNew and child workflows: inherit AutoUpgrade behavior and deployment version\n   - Cron: never inherits\n   - Retry: inherits only if the retried run is effectively AutoUpgrade at the time of\n     retry, and inherited AutoUpgrade behavior when it started (i.e. it is a child of an\n     AutoUpgrade parent or ContinueAsNew of an AutoUpgrade run, running on the same\n     deployment as the parent/previous run)\n\n Additional notes:\n - This field is mutually exclusive with `inherited_pinned_version`.\n - `versioning_override`, if present, overrides this field during routing decisions.\n - SDK implementations do not interact with this field and is only used internally by\n   the server to ensure task routing correctness.",
        ),
      ),
      eagerExecutionAccepted: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the SDK has asked to eagerly execute the first workflow task for this workflow and\n eager execution was accepted by the server.\n Only populated by server with version >= 1.29.0.',
        ),
      ),
      declinedTargetVersionUpgrade: v.pipe(
        DeclinedTargetVersionUpgradeSchema,
        v.description(
          'During a previous run of this workflow, the server may have notified the SDK\n that the Target Worker Deployment Version changed, but the SDK declined to\n upgrade (e.g., by continuing-as-new with PINNED behavior). This field records\n the target version that was declined.\n\n This is a wrapper message to distinguish "never declined" (nil wrapper) from\n "declined an unversioned target" (non-nil wrapper with nil deployment_version).\n\n Used internally by the server during continue-as-new and retry.\n Should not be read or interpreted by SDKs.',
        ),
      ),
      timeSkippingConfig: v.pipe(
        TimeSkippingConfigSchema,
        v.description(
          'Initial time-skipping configuration for this workflow execution, recorded at start time.\n This may have been set explicitly via the start workflow request, or propagated from a\n parent/previous execution.\n\n The configuration may be updated after start via UpdateWorkflowExecutionOptions, which\n will be reflected in the WorkflowExecutionOptionsUpdatedEvent.',
        ),
      ),
      initialSkippedDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'The time skipped by the previous execution that started this workflow.\n It can happen in cases of child workflows and continue-as-new workflows.',
        ),
      ),
    }),
  ),
  v.description('Always the first event in workflow history'),
)

export type WorkflowExecutionStartedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionStartedEventAttributesSchema
>

export const WorkflowExecutionCompletedEventAttributesSchema = v.partial(
  v.object({
    result: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized result of workflow completion (ie: The return value of the workflow function)',
      ),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    newExecutionRunId: v.pipe(
      v.string(),
      v.description('If another run is started by cron, this contains the new run id.'),
    ),
  }),
)

export type WorkflowExecutionCompletedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCompletedEventAttributesSchema
>

export const WorkflowExecutionFailedEventAttributesSchema = v.partial(
  v.object({
    failure: v.pipe(
      FailureSchema,
      v.description(
        'Serialized result of workflow failure (ex: An exception thrown, or error returned)',
      ),
    ),
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    newExecutionRunId: v.pipe(
      v.string(),
      v.description('If another run is started by cron or retry, this contains the new run id.'),
    ),
  }),
)

export type WorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionTimedOutEventAttributesSchema = v.partial(
  v.object({
    retryState: v.picklist([
      'RETRY_STATE_UNSPECIFIED',
      'RETRY_STATE_IN_PROGRESS',
      'RETRY_STATE_NON_RETRYABLE_FAILURE',
      'RETRY_STATE_TIMEOUT',
      'RETRY_STATE_MAXIMUM_ATTEMPTS_REACHED',
      'RETRY_STATE_RETRY_POLICY_NOT_SET',
      'RETRY_STATE_INTERNAL_SERVER_ERROR',
      'RETRY_STATE_CANCEL_REQUESTED',
    ]),
    newExecutionRunId: v.pipe(
      v.string(),
      v.description('If another run is started by cron or retry, this contains the new run id.'),
    ),
  }),
)

export type WorkflowExecutionTimedOutEventAttributes = v.InferOutput<
  typeof WorkflowExecutionTimedOutEventAttributesSchema
>

export const WorkflowTaskScheduledEventAttributesSchema = v.partial(
  v.object({
    taskQueue: v.pipe(
      TaskQueueSchema,
      v.description(
        'The task queue this workflow task was enqueued in, which could be a normal or sticky queue',
      ),
    ),
    startToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'How long the worker has to process this task once receiving it before it times out\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting at 1, how many attempts there have been to complete this task'),
    ),
  }),
)

export type WorkflowTaskScheduledEventAttributes = v.InferOutput<
  typeof WorkflowTaskScheduledEventAttributesSchema
>

export const WorkflowTaskStartedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to'),
    ),
    identity: v.pipe(v.string(), v.description('Identity of the worker who picked up this task')),
    requestId: v.pipe(
      v.string(),
      v.description(
        "This field is populated from the RecordWorkflowTaskStartedRequest. Matching service would\n set the request_id on the RecordWorkflowTaskStartedRequest to a new UUID. This is useful\n in case a RecordWorkflowTaskStarted call succeed but matching doesn't get that response,\n so matching could retry and history service would return success if the request_id matches.\n In that case, matching will continue to deliver the task to worker. Without this field, history\n service would return AlreadyStarted error, and matching would drop the task.",
      ),
    ),
    suggestContinueAsNew: v.pipe(
      v.boolean(),
      v.description(
        'True if this workflow should continue-as-new soon. See `suggest_continue_as_new_reasons` for why.',
      ),
    ),
    suggestContinueAsNewReasons: v.pipe(
      v.array(
        v.picklist([
          'SUGGEST_CONTINUE_AS_NEW_REASON_UNSPECIFIED',
          'SUGGEST_CONTINUE_AS_NEW_REASON_HISTORY_SIZE_TOO_LARGE',
          'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_HISTORY_EVENTS',
          'SUGGEST_CONTINUE_AS_NEW_REASON_TOO_MANY_UPDATES',
        ]),
      ),
      v.description(
        'The reason(s) that suggest_continue_as_new is true, if it is.\n Unset if suggest_continue_as_new is false.',
      ),
    ),
    targetWorkerDeploymentVersionChanged: v.pipe(
      v.boolean(),
      v.description(
        "True if Workflow's Target Worker Deployment Version is different from its Pinned Version and\n the workflow is Pinned.\n Experimental.",
      ),
    ),
    historySizeBytes: v.pipe(
      v.string(),
      v.description(
        "Total history size in bytes, which the workflow might use to decide when to\n continue-as-new regardless of the suggestion. Note that history event count is\n just the event id of this event, so we don't include it explicitly here.",
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker to whom this task was dispatched.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
    buildIdRedirectCounter: v.pipe(
      v.string(),
      v.description(
        'Used by server internally to properly reapply build ID redirects to an execution\n when rebuilding it from events.\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type WorkflowTaskStartedEventAttributes = v.InferOutput<
  typeof WorkflowTaskStartedEventAttributesSchema
>

export const WorkflowTaskCompletedMetadataSchema = v.partial(
  v.object({
    coreUsedFlags: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
      v.description(
        "Internal flags used by the core SDK. SDKs using flags must comply with the following behavior:\n\n During replay:\n * If a flag is not recognized (value is too high or not defined), it must fail the workflow\n   task.\n * If a flag is recognized, it is stored in a set of used flags for the run. Code checks for\n   that flag during and after this WFT are allowed to assume that the flag is present.\n * If a code check for a flag does not find the flag in the set of used flags, it must take\n   the branch corresponding to the absence of that flag.\n\n During non-replay execution of new WFTs:\n * The SDK is free to use all flags it knows about. It must record any newly-used (IE: not\n   previously recorded) flags when completing the WFT.\n\n SDKs which are too old to even know about this field at all are considered to produce\n undefined behavior if they replay workflows which used this mechanism.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
      ),
    ),
    langUsedFlags: v.pipe(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))),
      v.description(
        "Flags used by the SDK lang. No attempt is made to distinguish between different SDK languages\n here as processing a workflow with a different language than the one which authored it is\n already undefined behavior. See `core_used_patches` for more.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: These really shouldn't have negative values. --)",
      ),
    ),
    sdkName: v.pipe(
      v.string(),
      v.description(
        'Name of the SDK that processed the task. This is usually something like "temporal-go" and is\n usually the same as client-name gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).\n\n (-- api-linter: core::0122::name-suffix=disabled\n     aip.dev/not-precedent: We\'re ok with a name suffix here. --)',
      ),
    ),
    sdkVersion: v.pipe(
      v.string(),
      v.description(
        'Version of the SDK that processed the task. This is usually something like "1.20.0" and is\n usually the same as client-version gRPC header. This should only be set if its value changed\n since the last time recorded on the workflow (or be set on the first task).',
      ),
    ),
  }),
)

export type WorkflowTaskCompletedMetadata = v.InferOutput<
  typeof WorkflowTaskCompletedMetadataSchema
>

export const MeteringMetadataSchema = v.pipe(
  v.partial(
    v.object({
      nonfirstLocalActivityExecutionAttempts: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description(
          'Count of local activities which have begun an execution attempt during this workflow task,\n and whose first attempt occurred in some previous task. This is used for metering\n purposes, and does not affect workflow state.\n\n (-- api-linter: core::0141::forbidden-types=disabled\n     aip.dev/not-precedent: Negative values make no sense to represent. --)',
        ),
      ),
    }),
  ),
  v.description('Metadata relevant for metering purposes'),
)

export type MeteringMetadata = v.InferOutput<typeof MeteringMetadataSchema>

export const WorkflowTaskCompletedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to'),
    ),
    identity: v.pipe(v.string(), v.description('Identity of the worker who completed this task')),
    binaryChecksum: v.pipe(
      v.string(),
      v.description(
        'Binary ID of the worker who completed this task\n Deprecated. Replaced with `deployment_version`.',
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. Use `deployment_version` and `versioning_behavior` instead.',
      ),
    ),
    sdkMetadata: v.pipe(
      WorkflowTaskCompletedMetadataSchema,
      v.description(
        'Data the SDK wishes to record for itself, but server need not interpret, and does not\n directly impact workflow state.',
      ),
    ),
    meteringMetadata: v.pipe(
      MeteringMetadataSchema,
      v.description(
        'Local usage data sent during workflow task completion and recorded here for posterity',
      ),
    ),
    deployment: v.pipe(
      DeploymentSchema,
      v.description(
        "The deployment that completed this task. May or may not be set for unversioned workers,\n depending on whether a value is sent by the SDK. This value updates workflow execution's\n `versioning_info.deployment`.\n Deprecated. Replaced with `deployment_version`.",
      ),
    ),
    versioningBehavior: v.pipe(
      v.picklist([
        'VERSIONING_BEHAVIOR_UNSPECIFIED',
        'VERSIONING_BEHAVIOR_PINNED',
        'VERSIONING_BEHAVIOR_AUTO_UPGRADE',
      ]),
      v.description(
        "Versioning behavior sent by the worker that completed this task for this particular workflow\n execution. UNSPECIFIED means the task was completed by an unversioned worker. This value\n updates workflow execution's `versioning_info.behavior`.",
      ),
    ),
    workerDeploymentVersion: v.pipe(
      v.string(),
      v.description(
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.version`.\n Deprecated. Replaced with `deployment_version`.",
      ),
    ),
    workerDeploymentName: v.pipe(
      v.string(),
      v.description(
        "The name of Worker Deployment that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `worker_deployment_name`.",
      ),
    ),
    deploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        "The Worker Deployment Version that completed this task. Must be set if `versioning_behavior`\n is set. This value updates workflow execution's `versioning_info.deployment_version`.",
      ),
    ),
  }),
)

export type WorkflowTaskCompletedEventAttributes = v.InferOutput<
  typeof WorkflowTaskCompletedEventAttributesSchema
>

export const WorkflowTaskTimedOutEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to'),
    ),
    timeoutType: v.picklist([
      'TIMEOUT_TYPE_UNSPECIFIED',
      'TIMEOUT_TYPE_START_TO_CLOSE',
      'TIMEOUT_TYPE_SCHEDULE_TO_START',
      'TIMEOUT_TYPE_SCHEDULE_TO_CLOSE',
      'TIMEOUT_TYPE_HEARTBEAT',
    ]),
  }),
)

export type WorkflowTaskTimedOutEventAttributes = v.InferOutput<
  typeof WorkflowTaskTimedOutEventAttributesSchema
>

export const WorkflowTaskFailedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_SCHEDULED` event this task corresponds to'),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description('The id of the `WORKFLOW_TASK_STARTED` event this task corresponds to'),
    ),
    cause: v.picklist([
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
    failure: v.pipe(FailureSchema, v.description('The failure details')),
    identity: v.pipe(
      v.string(),
      v.description(
        "If a worker explicitly failed this task, this field contains the worker's identity.\n When the server generates the failure internally this field is set as 'history-service'.",
      ),
    ),
    baseRunId: v.pipe(
      v.string(),
      v.description('The original run id of the workflow. For reset workflow.'),
    ),
    newRunId: v.pipe(v.string(), v.description('If the workflow is being reset, the new run id.')),
    forkEventVersion: v.pipe(
      v.string(),
      v.description(
        'Version of the event where the history branch was forked. Used by multi-cluster replication\n during resets to identify the correct history branch.',
      ),
    ),
    binaryChecksum: v.pipe(
      v.string(),
      v.description(
        'Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]\n If a worker explicitly failed this task, its binary id',
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        'Version info of the worker who processed this workflow task. If present, the `build_id` field\n within is also used as `binary_checksum`, which may be omitted in that case (it may also be\n populated to preserve compatibility).\n Deprecated. This field should be cleaned up when versioning-2 API is removed. [cleanup-experimental-wv]',
      ),
    ),
  }),
)

export type WorkflowTaskFailedEventAttributes = v.InferOutput<
  typeof WorkflowTaskFailedEventAttributesSchema
>

export const TimerStartedEventAttributesSchema = v.partial(
  v.object({
    timerId: v.pipe(v.string(), v.description('The worker/user assigned id for this timer')),
    startToFireTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'How long until this timer fires\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
  }),
)

export type TimerStartedEventAttributes = v.InferOutput<typeof TimerStartedEventAttributesSchema>

export const TimerFiredEventAttributesSchema = v.partial(
  v.object({
    timerId: v.pipe(
      v.string(),
      v.description('Will match the `timer_id` from `TIMER_STARTED` event for this timer'),
    ),
    startedEventId: v.pipe(v.string(), v.description('The id of the `TIMER_STARTED` event itself')),
  }),
)

export type TimerFiredEventAttributes = v.InferOutput<typeof TimerFiredEventAttributesSchema>

export const TimerCanceledEventAttributesSchema = v.partial(
  v.object({
    timerId: v.pipe(
      v.string(),
      v.description('Will match the `timer_id` from `TIMER_STARTED` event for this timer'),
    ),
    startedEventId: v.pipe(v.string(), v.description('The id of the `TIMER_STARTED` event itself')),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    identity: v.pipe(v.string(), v.description('The id of the worker who requested this cancel')),
  }),
)

export type TimerCanceledEventAttributes = v.InferOutput<typeof TimerCanceledEventAttributesSchema>

export const MarkerRecordedEventAttributesSchema = v.partial(
  v.object({
    markerName: v.pipe(
      v.string(),
      v.description(
        'Workers use this to identify the "types" of various markers. Ex: Local activity, side effect.',
      ),
    ),
    details: v.pipe(
      v.record(v.string(), PayloadsSchema),
      v.description('Serialized information recorded in the marker'),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    header: HeaderSchema,
    failure: v.pipe(
      FailureSchema,
      v.description(
        'Some uses of markers, like a local activity, could "fail". If they did that is recorded here.',
      ),
    ),
  }),
)

export type MarkerRecordedEventAttributes = v.InferOutput<
  typeof MarkerRecordedEventAttributesSchema
>

export const WorkflowExecutionSignaledEventAttributesSchema = v.partial(
  v.object({
    signalName: v.pipe(v.string(), v.description('The name/type of the signal to fire')),
    input: v.pipe(
      PayloadsSchema,
      v.description('Will be deserialized and provided as argument(s) to the signal handler'),
    ),
    identity: v.pipe(v.string(), v.description('id of the worker/client who sent this signal')),
    header: v.pipe(
      HeaderSchema,
      v.description(
        'Headers that were passed by the sender of the signal and copied by temporal\n server into the workflow task.',
      ),
    ),
    skipGenerateWorkflowTask: v.pipe(
      v.boolean(),
      v.description('Deprecated. This field is never respected and should always be set to false.'),
    ),
    externalWorkflowExecution: v.pipe(
      WorkflowExecutionSchema,
      v.description('When signal origin is a workflow execution, this field is set.'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description(
        'The request ID of the Signal request, used by the server to attach this to\n the correct Event ID when generating link.',
      ),
    ),
  }),
)

export type WorkflowExecutionSignaledEventAttributes = v.InferOutput<
  typeof WorkflowExecutionSignaledEventAttributesSchema
>

export const WorkflowExecutionTerminatedEventAttributesSchema = v.partial(
  v.object({
    reason: v.pipe(v.string(), v.description('User/client provided reason for termination')),
    details: PayloadsSchema,
    identity: v.pipe(v.string(), v.description('id of the client who requested termination')),
  }),
)

export type WorkflowExecutionTerminatedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionTerminatedEventAttributesSchema
>

export const WorkflowExecutionCancelRequestedEventAttributesSchema = v.partial(
  v.object({
    cause: v.pipe(v.string(), v.description('User provided reason for requesting cancellation')),
    externalInitiatedEventId: v.pipe(
      v.string(),
      v.description(
        'The ID of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event in the external\n workflow history when the cancellation was requested by another workflow.',
      ),
    ),
    externalWorkflowExecution: WorkflowExecutionSchema,
    identity: v.pipe(
      v.string(),
      v.description('id of the worker or client who requested this cancel'),
    ),
  }),
)

export type WorkflowExecutionCancelRequestedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionCanceledEventAttributesSchema = v.partial(
  v.object({
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    details: PayloadsSchema,
  }),
)

export type WorkflowExecutionCanceledEventAttributes = v.InferOutput<
  typeof WorkflowExecutionCanceledEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema = v.partial(
  v.object({
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'The namespace the workflow to be cancelled lives in.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    control: v.pipe(v.string(), v.description('Deprecated.')),
    childWorkflowOnly: v.pipe(
      v.boolean(),
      v.description(
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
      ),
    ),
    reason: v.pipe(v.string(), v.description('Reason for requesting the cancellation')),
  }),
)

export type RequestCancelExternalWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema = v.partial(
  v.object({
    cause: v.picklist([
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'CANCEL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ]),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the workflow which failed to cancel.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'id of the `REQUEST_CANCEL_EXTERNAL_WORKFLOW_EXECUTION_INITIATED` event this failure\n corresponds to',
      ),
    ),
    control: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type RequestCancelExternalWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema
>

export const WorkflowExecutionContinuedAsNewEventAttributesSchema = v.partial(
  v.object({
    newExecutionRunId: v.pipe(
      v.string(),
      v.description('The run ID of the new workflow started by this continue-as-new'),
    ),
    workflowType: WorkflowTypeSchema,
    taskQueue: TaskQueueSchema,
    input: PayloadsSchema,
    workflowRunTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow run.'),
    ),
    workflowTaskTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow task.'),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    backoffStartInterval: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'How long the server will wait before scheduling the first workflow task for the new run.\n Used for cron, retry, and other continue-as-new cases that server may enforce some minimal\n delay between new runs for system protection purpose.',
      ),
    ),
    initiator: v.picklist([
      'CONTINUE_AS_NEW_INITIATOR_UNSPECIFIED',
      'CONTINUE_AS_NEW_INITIATOR_WORKFLOW',
      'CONTINUE_AS_NEW_INITIATOR_RETRY',
      'CONTINUE_AS_NEW_INITIATOR_CRON_SCHEDULE',
    ]),
    failure: v.pipe(
      FailureSchema,
      v.description(
        "Deprecated. If a workflow's retry policy would cause a new run to start when the current one\n has failed, this field would be populated with that failure. Now (when supported by server\n and sdk) the final event will be `WORKFLOW_EXECUTION_FAILED` with `new_execution_run_id` set.",
      ),
    ),
    lastCompletionResult: v.pipe(
      PayloadsSchema,
      v.description(
        'The result from the most recent completed run of this workflow. The SDK surfaces this to the\n new run via APIs such as `GetLastCompletionResult`.',
      ),
    ),
    header: HeaderSchema,
    memo: MemoSchema,
    searchAttributes: SearchAttributesSchema,
    inheritBuildId: v.pipe(
      v.boolean(),
      v.description(
        'If this is set, the new execution inherits the Build ID of the current execution. Otherwise,\n the assignment rules will be used to independently assign a Build ID to the new execution.\n Deprecated. Only considered for versioning v0.2.',
      ),
    ),
    initialVersioningBehavior: v.pipe(
      v.picklist([
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_UNSPECIFIED',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_AUTO_UPGRADE',
        'CONTINUE_AS_NEW_VERSIONING_BEHAVIOR_USE_RAMPING_VERSION',
      ]),
      v.description(
        'Experimental. Optionally decide the versioning behavior that the first task of the new run should use.\n For example, choose to AutoUpgrade on continue-as-new instead of inheriting the pinned version\n of the previous run.',
      ),
    ),
  }),
)

export type WorkflowExecutionContinuedAsNewEventAttributes = v.InferOutput<
  typeof WorkflowExecutionContinuedAsNewEventAttributesSchema
>

export const StartChildWorkflowExecutionInitiatedEventAttributesSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowId: v.string(),
    workflowType: WorkflowTypeSchema,
    taskQueue: TaskQueueSchema,
    input: PayloadsSchema,
    workflowExecutionTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Total workflow execution timeout including retries and continue as new.'),
    ),
    workflowRunTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow run.'),
    ),
    workflowTaskTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow task.'),
    ),
    parentClosePolicy: v.pipe(
      v.picklist([
        'PARENT_CLOSE_POLICY_UNSPECIFIED',
        'PARENT_CLOSE_POLICY_TERMINATE',
        'PARENT_CLOSE_POLICY_ABANDON',
        'PARENT_CLOSE_POLICY_REQUEST_CANCEL',
      ]),
      v.description('Default: PARENT_CLOSE_POLICY_TERMINATE.'),
    ),
    control: v.pipe(v.string(), v.description('Deprecated.')),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    workflowIdReusePolicy: v.pipe(
      v.picklist([
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ]),
      v.description('Default: WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.'),
    ),
    retryPolicy: RetryPolicySchema,
    cronSchedule: v.pipe(
      v.string(),
      v.description('If this child runs on a cron schedule, it will appear here'),
    ),
    header: HeaderSchema,
    memo: MemoSchema,
    searchAttributes: SearchAttributesSchema,
    inheritBuildId: v.pipe(
      v.boolean(),
      v.description(
        "If this is set, the child workflow inherits the Build ID of the parent. Otherwise, the assignment\n rules of the child's Task Queue will be used to independently assign a Build ID to it.\n Deprecated. Only considered for versioning v0.2.",
      ),
    ),
    priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
    timeSkippingConfig: v.pipe(
      TimeSkippingConfigSchema,
      v.description('The propagated time-skipping configuration for the child workflow.'),
    ),
    initialSkippedDuration: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Propagate the duration skipped to the child workflow.'),
    ),
  }),
)

export type StartChildWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof StartChildWorkflowExecutionInitiatedEventAttributesSchema
>

export const StartChildWorkflowExecutionFailedEventAttributesSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the child workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowId: v.string(),
    workflowType: WorkflowTypeSchema,
    cause: v.picklist([
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_WORKFLOW_ALREADY_EXISTS',
      'START_CHILD_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
    ]),
    control: v.pipe(v.string(), v.description('Deprecated.')),
    initiatedEventId: v.pipe(
      v.string(),
      v.description(
        'Id of the `START_CHILD_WORKFLOW_EXECUTION_INITIATED` event which this event corresponds to',
      ),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
  }),
)

export type StartChildWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof StartChildWorkflowExecutionFailedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionInitiatedEventAttributesSchema = v.partial(
  v.object({
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the to-be-signalled workflow.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    signalName: v.pipe(
      v.string(),
      v.description('name/type of the signal to fire in the external workflow'),
    ),
    input: v.pipe(
      PayloadsSchema,
      v.description('Serialized arguments to provide to the signal handler'),
    ),
    control: v.pipe(v.string(), v.description('Deprecated.')),
    childWorkflowOnly: v.pipe(
      v.boolean(),
      v.description(
        'Workers are expected to set this to true if the workflow they are requesting to cancel is\n a child of the workflow which issued the request',
      ),
    ),
    header: HeaderSchema,
  }),
)

export type SignalExternalWorkflowExecutionInitiatedEventAttributes = v.InferOutput<
  typeof SignalExternalWorkflowExecutionInitiatedEventAttributesSchema
>

export const SignalExternalWorkflowExecutionFailedEventAttributesSchema = v.partial(
  v.object({
    cause: v.picklist([
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_UNSPECIFIED',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_EXTERNAL_WORKFLOW_EXECUTION_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_NAMESPACE_NOT_FOUND',
      'SIGNAL_EXTERNAL_WORKFLOW_EXECUTION_FAILED_CAUSE_SIGNAL_COUNT_LIMIT_EXCEEDED',
    ]),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description(
        'Namespace of the workflow which failed the signal.\n SDKs and UI tools should use `namespace` field but server must use `namespace_id` only.',
      ),
    ),
    namespaceId: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    initiatedEventId: v.string(),
    control: v.pipe(v.string(), v.description('Deprecated.')),
  }),
)

export type SignalExternalWorkflowExecutionFailedEventAttributes = v.InferOutput<
  typeof SignalExternalWorkflowExecutionFailedEventAttributesSchema
>

export const UpsertWorkflowSearchAttributesEventAttributesSchema = v.partial(
  v.object({
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    searchAttributes: SearchAttributesSchema,
  }),
)

export type UpsertWorkflowSearchAttributesEventAttributes = v.InferOutput<
  typeof UpsertWorkflowSearchAttributesEventAttributesSchema
>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      updateId: v.pipe(
        v.string(),
        v.description('An ID with workflow-scoped uniqueness for this Update.'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('A string identifying the agent that requested this Update.'),
      ),
    }),
  ),
  v.description('Metadata about a Workflow Update.'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const InputSchema = v.partial(
  v.object({
    header: v.pipe(
      HeaderSchema,
      v.description(
        'Headers that are passed with the Update from the requesting entity.\n These can include things like auth or tracing tokens.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the Update handler to invoke on the target Workflow.'),
    ),
    args: v.pipe(
      PayloadsSchema,
      v.description('The arguments to pass to the named Update handler.'),
    ),
  }),
)

export type Input = v.InferOutput<typeof InputSchema>

export const RequestSchema = v.pipe(
  v.partial(v.object({ meta: MetaSchema, input: InputSchema })),
  v.description('The client request that triggers a Workflow Update.'),
)

export type Request = v.InferOutput<typeof RequestSchema>

export const WorkflowExecutionUpdateAcceptedEventAttributesSchema = v.partial(
  v.object({
    protocolInstanceId: v.pipe(
      v.string(),
      v.description('The instance ID of the update protocol that generated this event.'),
    ),
    acceptedRequestMessageId: v.pipe(
      v.string(),
      v.description(
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
      ),
    ),
    acceptedRequestSequencingEventId: v.pipe(
      v.string(),
      v.description('The event ID used to sequence the original request message.'),
    ),
    acceptedRequest: v.pipe(
      RequestSchema,
      v.description(
        'The message payload of the original request message that initiated this\n update.',
      ),
    ),
  }),
)

export type WorkflowExecutionUpdateAcceptedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionUpdateAcceptedEventAttributesSchema
>

export const WorkflowExecutionUpdateRejectedEventAttributesSchema = v.partial(
  v.object({
    protocolInstanceId: v.pipe(
      v.string(),
      v.description('The instance ID of the update protocol that generated this event.'),
    ),
    rejectedRequestMessageId: v.pipe(
      v.string(),
      v.description(
        'The message ID of the original request message that initiated this\n update. Needed so that the worker can recreate and deliver that same\n message as part of replay.',
      ),
    ),
    rejectedRequestSequencingEventId: v.pipe(
      v.string(),
      v.description('The event ID used to sequence the original request message.'),
    ),
    rejectedRequest: v.pipe(
      RequestSchema,
      v.description(
        'The message payload of the original request message that initiated this\n update.',
      ),
    ),
    failure: v.pipe(FailureSchema, v.description('The cause of rejection.')),
  }),
)

export type WorkflowExecutionUpdateRejectedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionUpdateRejectedEventAttributesSchema
>

export const OutcomeSchema = v.pipe(
  v.partial(v.object({ success: PayloadsSchema, failure: FailureSchema })),
  v.description('The outcome of a Workflow Update: success or failure.'),
)

export type Outcome = v.InferOutput<typeof OutcomeSchema>

export const WorkflowExecutionUpdateCompletedEventAttributesSchema = v.partial(
  v.object({
    meta: v.pipe(MetaSchema, v.description('The metadata about this update.')),
    acceptedEventId: v.pipe(
      v.string(),
      v.description('The event ID indicating the acceptance of this update.'),
    ),
    outcome: v.pipe(
      OutcomeSchema,
      v.description('The outcome of executing the workflow update function.'),
    ),
  }),
)

export type WorkflowExecutionUpdateCompletedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionUpdateCompletedEventAttributesSchema
>

export const WorkflowPropertiesModifiedExternallyEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      newTaskQueue: v.pipe(v.string(), v.description('Not used.')),
      newWorkflowTaskTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Not used.'),
      ),
      newWorkflowRunTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Not used.'),
      ),
      newWorkflowExecutionTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description('Not used.'),
      ),
      upsertedMemo: v.pipe(MemoSchema, v.description('Not used.')),
    }),
  ),
  v.description(
    'Not used anywhere. Use case is replaced by WorkflowExecutionOptionsUpdatedEventAttributes',
  ),
)

export type WorkflowPropertiesModifiedExternallyEventAttributes = v.InferOutput<
  typeof WorkflowPropertiesModifiedExternallyEventAttributesSchema
>

export const WorkflowPropertiesModifiedEventAttributesSchema = v.partial(
  v.object({
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description('The `WORKFLOW_TASK_COMPLETED` event which this command was reported with'),
    ),
    upsertedMemo: v.pipe(
      MemoSchema,
      v.description(
        'If set, update the workflow memo with the provided values. The values will be merged with\n the existing memo. If the user wants to delete values, a default/empty Payload should be\n used as the value for the key being deleted.',
      ),
    ),
  }),
)

export type WorkflowPropertiesModifiedEventAttributes = v.InferOutput<
  typeof WorkflowPropertiesModifiedEventAttributesSchema
>

export const WorkflowExecutionUpdateAdmittedEventAttributesSchema = v.partial(
  v.object({
    request: v.pipe(RequestSchema, v.description('The update request associated with this event.')),
    origin: v.pipe(
      v.picklist([
        'UPDATE_ADMITTED_EVENT_ORIGIN_UNSPECIFIED',
        'UPDATE_ADMITTED_EVENT_ORIGIN_REAPPLY',
      ]),
      v.description('An explanation of why this event was written to history.'),
    ),
  }),
)

export type WorkflowExecutionUpdateAdmittedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionUpdateAdmittedEventAttributesSchema
>

export const NexusOperationScheduledEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      endpoint: v.pipe(
        v.string(),
        v.description('Endpoint name, must exist in the endpoint registry.'),
      ),
      service: v.pipe(v.string(), v.description('Service name.')),
      operation: v.pipe(v.string(), v.description('Operation name.')),
      input: v.pipe(
        PayloadSchema,
        v.description(
          'Input for the operation. The server converts this into Nexus request content and the appropriate content headers\n internally when sending the StartOperation request. On the handler side, if it is also backed by Temporal, the\n content is transformed back to the original Payload stored in this event.',
        ),
      ),
      scheduleToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)\n (-- api-linter: core::0142::time-field-names=disabled\n     aip.dev/not-precedent: "timeout" is an acceptable suffix for duration fields in this API. --)',
        ),
      ),
      nexusHeader: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Header to attach to the Nexus request. Note these headers are not the same as Temporal headers on internal\n activities and child workflows, these are transmitted to Nexus operations that may be external and are not\n traditional payloads.',
        ),
      ),
      workflowTaskCompletedEventId: v.pipe(
        v.string(),
        v.description(
          'The `WORKFLOW_TASK_COMPLETED` event that the corresponding ScheduleNexusOperation command was reported with.',
        ),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique ID generated by the history service upon creation of this event.\n The ID will be transmitted with all nexus StartOperation requests and is used as an idempotentency key.',
        ),
      ),
      endpointId: v.pipe(
        v.string(),
        v.description(
          'Endpoint ID as resolved in the endpoint registry at the time this event was generated.\n This is stored on the event and used internally by the server in case the endpoint is renamed from the time the\n event was originally scheduled.',
        ),
      ),
      scheduleToStartTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Schedule-to-start timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.schedule_to_start_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
      startToCloseTimeout: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'Start-to-close timeout for this operation.\n See ScheduleNexusOperationCommandAttributes.start_to_close_timeout for details.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
        ),
      ),
    }),
  ),
  v.description(
    'Event marking that an operation was scheduled by a workflow via the ScheduleNexusOperation command.',
  ),
)

export type NexusOperationScheduledEventAttributes = v.InferOutput<
  typeof NexusOperationScheduledEventAttributesSchema
>

export const NexusOperationStartedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(
        v.string(),
        v.description('The ID of the `NEXUS_OPERATION_SCHEDULED` event this task corresponds to.'),
      ),
      operationId: v.pipe(
        v.string(),
        v.description(
          'The operation ID returned by the Nexus handler in the response to the StartOperation request.\n This ID is used when canceling the operation.\n\n Deprecated: Renamed to operation_token.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('The request ID allocated at schedule time.')),
      operationToken: v.pipe(
        v.string(),
        v.description(
          'The operation token returned by the Nexus handler in the response to the StartOperation request.\n This token is used when canceling the operation.',
        ),
      ),
    }),
  ),
  v.description(
    'Event marking an asynchronous operation was started by the responding Nexus handler.\n If the operation completes synchronously, this event is not generated.\n In rare situations, such as request timeouts, the service may fail to record the actual start time and will fabricate\n this event upon receiving the operation completion via callback.',
  ),
)

export type NexusOperationStartedEventAttributes = v.InferOutput<
  typeof NexusOperationStartedEventAttributesSchema
>

export const NexusOperationCompletedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(
        v.string(),
        v.description(
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
        ),
      ),
      result: v.pipe(
        PayloadSchema,
        v.description(
          'Serialized result of the Nexus operation. The response of the Nexus handler.\n Delivered either via a completion callback or as a response to a synchronous operation.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('The request ID allocated at schedule time.')),
    }),
  ),
  v.description('Nexus operation completed successfully.'),
)

export type NexusOperationCompletedEventAttributes = v.InferOutput<
  typeof NexusOperationCompletedEventAttributesSchema
>

export const NexusOperationFailedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(
        v.string(),
        v.description(
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
        ),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description(
          'Failure details. A NexusOperationFailureInfo wrapping an ApplicationFailureInfo.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('The request ID allocated at schedule time.')),
    }),
  ),
  v.description('Nexus operation failed.'),
)

export type NexusOperationFailedEventAttributes = v.InferOutput<
  typeof NexusOperationFailedEventAttributesSchema
>

export const NexusOperationCanceledEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(
        v.string(),
        v.description(
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
        ),
      ),
      failure: v.pipe(FailureSchema, v.description('Cancellation details.')),
      requestId: v.pipe(v.string(), v.description('The request ID allocated at schedule time.')),
    }),
  ),
  v.description(
    'Nexus operation completed as canceled. May or may not have been due to a cancellation request by the workflow.',
  ),
)

export type NexusOperationCanceledEventAttributes = v.InferOutput<
  typeof NexusOperationCanceledEventAttributesSchema
>

export const NexusOperationTimedOutEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      scheduledEventId: v.pipe(
        v.string(),
        v.description(
          'The ID of the `NEXUS_OPERATION_SCHEDULED` event. Uniquely identifies this operation.',
        ),
      ),
      failure: v.pipe(
        FailureSchema,
        v.description(
          'Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.',
        ),
      ),
      requestId: v.pipe(v.string(), v.description('The request ID allocated at schedule time.')),
    }),
  ),
  v.description('Nexus operation timed out.'),
)

export type NexusOperationTimedOutEventAttributes = v.InferOutput<
  typeof NexusOperationTimedOutEventAttributesSchema
>

export const NexusOperationCancelRequestedEventAttributesSchema = v.partial(
  v.object({
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      ),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description(
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      ),
    ),
  }),
)

export type NexusOperationCancelRequestedEventAttributes = v.InferOutput<
  typeof NexusOperationCancelRequestedEventAttributesSchema
>

export const WorkflowExecutionOptionsUpdatedEventAttributesSchema = v.partial(
  v.object({
    versioningOverride: v.pipe(
      VersioningOverrideSchema,
      v.description(
        'Versioning override upserted in this event.\n Ignored if nil or if unset_versioning_override is true.',
      ),
    ),
    unsetVersioningOverride: v.pipe(
      v.boolean(),
      v.description('Versioning override removed in this event.'),
    ),
    attachedRequestId: v.pipe(
      v.string(),
      v.description(
        'Request ID attached to the running workflow execution so that subsequent requests with same\n request ID will be deduped.',
      ),
    ),
    attachedCompletionCallbacks: v.pipe(
      v.array(CallbackSchema),
      v.description('Completion callbacks attached to the running workflow execution.'),
    ),
    identity: v.pipe(
      v.string(),
      v.description(
        'Optional. The identity of the client who initiated the request that created this event.',
      ),
    ),
    priority: v.pipe(
      PrioritySchema,
      v.description(
        'Priority override upserted in this event. Represents the full priority; not just partial fields.\n Ignored if nil.',
      ),
    ),
    timeSkippingConfig: v.pipe(
      TimeSkippingConfigSchema,
      v.description(
        'If set, the time-skipping configuration was changed. Contains the full updated configuration.',
      ),
    ),
  }),
)

export type WorkflowExecutionOptionsUpdatedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionOptionsUpdatedEventAttributesSchema
>

export const NexusOperationCancelRequestCompletedEventAttributesSchema = v.partial(
  v.object({
    requestedEventId: v.pipe(
      v.string(),
      v.description('The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.'),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description(
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      ),
    ),
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      ),
    ),
  }),
)

export type NexusOperationCancelRequestCompletedEventAttributes = v.InferOutput<
  typeof NexusOperationCancelRequestCompletedEventAttributesSchema
>

export const NexusOperationCancelRequestFailedEventAttributesSchema = v.partial(
  v.object({
    requestedEventId: v.pipe(
      v.string(),
      v.description('The ID of the `NEXUS_OPERATION_CANCEL_REQUESTED` event.'),
    ),
    workflowTaskCompletedEventId: v.pipe(
      v.string(),
      v.description(
        'The `WORKFLOW_TASK_COMPLETED` event that the corresponding RequestCancelNexusOperation command was reported\n with.',
      ),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('Failure details. A NexusOperationFailureInfo wrapping a CanceledFailureInfo.'),
    ),
    scheduledEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the `NEXUS_OPERATION_SCHEDULED` event this cancel request corresponds to.',
      ),
    ),
  }),
)

export type NexusOperationCancelRequestFailedEventAttributes = v.InferOutput<
  typeof NexusOperationCancelRequestFailedEventAttributesSchema
>

export const WorkflowExecutionPausedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who paused the workflow execution.'),
      ),
      reason: v.pipe(v.string(), v.description('The reason for pausing the workflow execution.')),
      requestId: v.pipe(
        v.string(),
        v.description('The request ID of the request that paused the workflow execution.'),
      ),
    }),
  ),
  v.description('Attributes for an event marking that a workflow execution was paused.'),
)

export type WorkflowExecutionPausedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionPausedEventAttributesSchema
>

export const WorkflowExecutionUnpausedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who unpaused the workflow execution.'),
      ),
      reason: v.pipe(v.string(), v.description('The reason for unpausing the workflow execution.')),
      requestId: v.pipe(
        v.string(),
        v.description('The request ID of the request that unpaused the workflow execution.'),
      ),
    }),
  ),
  v.description('Attributes for an event marking that a workflow execution was unpaused.'),
)

export type WorkflowExecutionUnpausedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionUnpausedEventAttributesSchema
>

export const WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema = v.pipe(
  v.partial(
    v.object({
      targetTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The virtual time after time skipping was applied.'),
      ),
      disabledAfterBound: v.pipe(
        v.boolean(),
        v.description(
          'when true, time skipping was disabled automatically due to a bound being reached.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "after" is used to indicate temporal ordering. --)',
        ),
      ),
      wallClockTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The wall-clock time when the time-skipping state changed event was generated.',
        ),
      ),
    }),
  ),
  v.description(
    'Attributes for an event indicating that time skipping state changed for a workflow execution,\n either time was advanced or time skipping was disabled automatically due to a bound being reached.\n The worker_may_ignore field in HistoryEvent should always be set true for this event.',
  ),
)

export type WorkflowExecutionTimeSkippingTransitionedEventAttributes = v.InferOutput<
  typeof WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema
>

export const HistoryEventSchema = v.pipe(
  v.partial(
    v.object({
      eventId: v.pipe(
        v.string(),
        v.description('Monotonically increasing event number, starts at 1.'),
      ),
      eventTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      eventType: v.picklist([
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
      version: v.pipe(
        v.string(),
        v.description(
          'Failover version of the event, used by the server for multi-cluster replication and history\n versioning. SDKs generally ignore this field.',
        ),
      ),
      taskId: v.pipe(
        v.string(),
        v.description(
          'Identifier used by the service to order replication and transfer tasks associated with this\n event. SDKs generally ignore this field.',
        ),
      ),
      workerMayIgnore: v.pipe(
        v.boolean(),
        v.description(
          "Set to true when the SDK may ignore the event as it does not impact workflow state or\n information in any way that the SDK need be concerned with. If an SDK encounters an event\n type which it does not understand, it must error unless this is true. If it is true, it's\n acceptable for the event type and/or attributes to be uninterpretable.",
        ),
      ),
      userMetadata: v.pipe(
        UserMetadataSchema,
        v.description(
          "Metadata on the event. This is often carried over from commands and client calls. Most events\n won't have this information, and how this information is used is dependent upon the interface\n that reads it.\n\n Current well-known uses:\n  * workflow_execution_started_event_attributes - summary and details from start workflow.\n  * timer_started_event_attributes - summary represents an identifier for the timer for use by\n    user interfaces.",
        ),
      ),
      links: v.pipe(
        v.array(LinkSchema),
        v.description(
          "Links to related entities, such as the entity that started this event's workflow.",
        ),
      ),
      principal: v.pipe(
        PrincipalSchema,
        v.description('Server-computed authenticated caller identity associated with this event.'),
      ),
      workflowExecutionStartedEventAttributes: WorkflowExecutionStartedEventAttributesSchema,
      workflowExecutionCompletedEventAttributes: WorkflowExecutionCompletedEventAttributesSchema,
      workflowExecutionFailedEventAttributes: WorkflowExecutionFailedEventAttributesSchema,
      workflowExecutionTimedOutEventAttributes: WorkflowExecutionTimedOutEventAttributesSchema,
      workflowTaskScheduledEventAttributes: WorkflowTaskScheduledEventAttributesSchema,
      workflowTaskStartedEventAttributes: WorkflowTaskStartedEventAttributesSchema,
      workflowTaskCompletedEventAttributes: WorkflowTaskCompletedEventAttributesSchema,
      workflowTaskTimedOutEventAttributes: WorkflowTaskTimedOutEventAttributesSchema,
      workflowTaskFailedEventAttributes: WorkflowTaskFailedEventAttributesSchema,
      activityTaskScheduledEventAttributes: ActivityTaskScheduledEventAttributesSchema,
      activityTaskStartedEventAttributes: ActivityTaskStartedEventAttributesSchema,
      activityTaskCompletedEventAttributes: ActivityTaskCompletedEventAttributesSchema,
      activityTaskFailedEventAttributes: ActivityTaskFailedEventAttributesSchema,
      activityTaskTimedOutEventAttributes: ActivityTaskTimedOutEventAttributesSchema,
      timerStartedEventAttributes: TimerStartedEventAttributesSchema,
      timerFiredEventAttributes: TimerFiredEventAttributesSchema,
      activityTaskCancelRequestedEventAttributes: ActivityTaskCancelRequestedEventAttributesSchema,
      activityTaskCanceledEventAttributes: ActivityTaskCanceledEventAttributesSchema,
      timerCanceledEventAttributes: TimerCanceledEventAttributesSchema,
      markerRecordedEventAttributes: MarkerRecordedEventAttributesSchema,
      workflowExecutionSignaledEventAttributes: WorkflowExecutionSignaledEventAttributesSchema,
      workflowExecutionTerminatedEventAttributes: WorkflowExecutionTerminatedEventAttributesSchema,
      workflowExecutionCancelRequestedEventAttributes:
        WorkflowExecutionCancelRequestedEventAttributesSchema,
      workflowExecutionCanceledEventAttributes: WorkflowExecutionCanceledEventAttributesSchema,
      requestCancelExternalWorkflowExecutionInitiatedEventAttributes:
        RequestCancelExternalWorkflowExecutionInitiatedEventAttributesSchema,
      requestCancelExternalWorkflowExecutionFailedEventAttributes:
        RequestCancelExternalWorkflowExecutionFailedEventAttributesSchema,
      externalWorkflowExecutionCancelRequestedEventAttributes:
        ExternalWorkflowExecutionCancelRequestedEventAttributesSchema,
      workflowExecutionContinuedAsNewEventAttributes:
        WorkflowExecutionContinuedAsNewEventAttributesSchema,
      startChildWorkflowExecutionInitiatedEventAttributes:
        StartChildWorkflowExecutionInitiatedEventAttributesSchema,
      startChildWorkflowExecutionFailedEventAttributes:
        StartChildWorkflowExecutionFailedEventAttributesSchema,
      childWorkflowExecutionStartedEventAttributes:
        ChildWorkflowExecutionStartedEventAttributesSchema,
      childWorkflowExecutionCompletedEventAttributes:
        ChildWorkflowExecutionCompletedEventAttributesSchema,
      childWorkflowExecutionFailedEventAttributes:
        ChildWorkflowExecutionFailedEventAttributesSchema,
      childWorkflowExecutionCanceledEventAttributes:
        ChildWorkflowExecutionCanceledEventAttributesSchema,
      childWorkflowExecutionTimedOutEventAttributes:
        ChildWorkflowExecutionTimedOutEventAttributesSchema,
      childWorkflowExecutionTerminatedEventAttributes:
        ChildWorkflowExecutionTerminatedEventAttributesSchema,
      signalExternalWorkflowExecutionInitiatedEventAttributes:
        SignalExternalWorkflowExecutionInitiatedEventAttributesSchema,
      signalExternalWorkflowExecutionFailedEventAttributes:
        SignalExternalWorkflowExecutionFailedEventAttributesSchema,
      externalWorkflowExecutionSignaledEventAttributes:
        ExternalWorkflowExecutionSignaledEventAttributesSchema,
      upsertWorkflowSearchAttributesEventAttributes:
        UpsertWorkflowSearchAttributesEventAttributesSchema,
      workflowExecutionUpdateAcceptedEventAttributes:
        WorkflowExecutionUpdateAcceptedEventAttributesSchema,
      workflowExecutionUpdateRejectedEventAttributes:
        WorkflowExecutionUpdateRejectedEventAttributesSchema,
      workflowExecutionUpdateCompletedEventAttributes:
        WorkflowExecutionUpdateCompletedEventAttributesSchema,
      workflowPropertiesModifiedExternallyEventAttributes:
        WorkflowPropertiesModifiedExternallyEventAttributesSchema,
      activityPropertiesModifiedExternallyEventAttributes:
        ActivityPropertiesModifiedExternallyEventAttributesSchema,
      workflowPropertiesModifiedEventAttributes: WorkflowPropertiesModifiedEventAttributesSchema,
      workflowExecutionUpdateAdmittedEventAttributes:
        WorkflowExecutionUpdateAdmittedEventAttributesSchema,
      nexusOperationScheduledEventAttributes: NexusOperationScheduledEventAttributesSchema,
      nexusOperationStartedEventAttributes: NexusOperationStartedEventAttributesSchema,
      nexusOperationCompletedEventAttributes: NexusOperationCompletedEventAttributesSchema,
      nexusOperationFailedEventAttributes: NexusOperationFailedEventAttributesSchema,
      nexusOperationCanceledEventAttributes: NexusOperationCanceledEventAttributesSchema,
      nexusOperationTimedOutEventAttributes: NexusOperationTimedOutEventAttributesSchema,
      nexusOperationCancelRequestedEventAttributes:
        NexusOperationCancelRequestedEventAttributesSchema,
      workflowExecutionOptionsUpdatedEventAttributes:
        WorkflowExecutionOptionsUpdatedEventAttributesSchema,
      nexusOperationCancelRequestCompletedEventAttributes:
        NexusOperationCancelRequestCompletedEventAttributesSchema,
      nexusOperationCancelRequestFailedEventAttributes:
        NexusOperationCancelRequestFailedEventAttributesSchema,
      workflowExecutionPausedEventAttributes: WorkflowExecutionPausedEventAttributesSchema,
      workflowExecutionUnpausedEventAttributes: WorkflowExecutionUnpausedEventAttributesSchema,
      workflowExecutionTimeSkippingTransitionedEventAttributes:
        WorkflowExecutionTimeSkippingTransitionedEventAttributesSchema,
    }),
  ),
  v.description(
    'History events are the method by which Temporal SDKs advance (or recreate) workflow state.\n See the `EventType` enum for more info about what each event is for.',
  ),
)

export type HistoryEvent = v.InferOutput<typeof HistoryEventSchema>

export const HistorySchema = v.partial(v.object({ events: v.array(HistoryEventSchema) }))

export type History = v.InferOutput<typeof HistorySchema>

export const GetWorkflowExecutionHistoryResponseSchema = v.partial(
  v.object({
    history: HistorySchema,
    rawHistory: v.pipe(
      v.array(DataBlobSchema),
      v.description(
        'Raw history is an alternate representation of history that may be returned if configured on\n the frontend. This is not supported by all SDKs. Either this or `history` will be set.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Will be set if there are more history events than were included in this response',
      ),
    ),
    archived: v.boolean(),
  }),
)

export type GetWorkflowExecutionHistoryResponse = v.InferOutput<
  typeof GetWorkflowExecutionHistoryResponseSchema
>

export const GetWorkflowExecutionHistoryReverseResponseSchema = v.partial(
  v.object({
    history: HistorySchema,
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Will be set if there are more history events than were included in this response',
      ),
    ),
  }),
)

export type GetWorkflowExecutionHistoryReverseResponse = v.InferOutput<
  typeof GetWorkflowExecutionHistoryReverseResponseSchema
>

export const GoogleProtobufAnySchema = v.pipe(
  v.partial(
    v.looseObject({
      '@type': v.pipe(v.string(), v.description('The type of the serialized message.')),
    }),
  ),
  v.description(
    'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message.',
  ),
)

export type GoogleProtobufAny = v.InferOutput<typeof GoogleProtobufAnySchema>

export const ListActivityExecutionsResponseSchema = v.partial(
  v.object({
    executions: v.array(ActivityExecutionListInfoSchema),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token to use to fetch the next page. If empty, there is no next page.'),
    ),
  }),
)

export type ListActivityExecutionsResponse = v.InferOutput<
  typeof ListActivityExecutionsResponseSchema
>

export const ListArchivedWorkflowExecutionsResponseSchema = v.partial(
  v.object({ executions: v.array(WorkflowExecutionInfoSchema), nextPageToken: v.string() }),
)

export type ListArchivedWorkflowExecutionsResponse = v.InferOutput<
  typeof ListArchivedWorkflowExecutionsResponseSchema
>

export const ListBatchOperationsResponseSchema = v.partial(
  v.object({
    operationInfo: v.pipe(
      v.array(BatchOperationInfoSchema),
      v.description('BatchOperationInfo contains the basic info about batch operation'),
    ),
    nextPageToken: v.string(),
  }),
)

export type ListBatchOperationsResponse = v.InferOutput<typeof ListBatchOperationsResponseSchema>

export const ListDeploymentsResponseSchema = v.pipe(
  v.partial(
    v.object({ nextPageToken: v.string(), deployments: v.array(DeploymentListInfoSchema) }),
  ),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type ListDeploymentsResponse = v.InferOutput<typeof ListDeploymentsResponseSchema>

export const ListNamespacesResponseSchema = v.partial(
  v.object({ namespaces: v.array(DescribeNamespaceResponseSchema), nextPageToken: v.string() }),
)

export type ListNamespacesResponse = v.InferOutput<typeof ListNamespacesResponseSchema>

export const ListNexusEndpointsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(v.string(), v.description('Token for getting the next page.')),
    endpoints: v.array(EndpointSchema),
  }),
)

export type ListNexusEndpointsResponse = v.InferOutput<typeof ListNexusEndpointsResponseSchema>

export const NexusOperationExecutionListInfoSchema = v.pipe(
  v.partial(
    v.object({
      operationId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier of this operation within its namespace along with run ID (below).',
        ),
      ),
      runId: v.pipe(v.string(), v.description('The run ID of the standalone Nexus operation.')),
      endpoint: v.pipe(v.string(), v.description('Endpoint name.')),
      service: v.pipe(v.string(), v.description('Service name.')),
      operation: v.pipe(v.string(), v.description('Operation name.')),
      scheduleTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Time the operation was originally scheduled via a StartNexusOperation request.',
        ),
      ),
      closeTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If the operation is in a terminal status, this field represents the time the operation transitioned to that status.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'NEXUS_OPERATION_EXECUTION_STATUS_UNSPECIFIED',
          'NEXUS_OPERATION_EXECUTION_STATUS_RUNNING',
          'NEXUS_OPERATION_EXECUTION_STATUS_COMPLETED',
          'NEXUS_OPERATION_EXECUTION_STATUS_FAILED',
          'NEXUS_OPERATION_EXECUTION_STATUS_CANCELED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TERMINATED',
          'NEXUS_OPERATION_EXECUTION_STATUS_TIMED_OUT',
        ]),
        v.description(
          'The status is updated once, when the operation is originally scheduled, and again when the operation reaches a terminal status.',
        ),
      ),
      searchAttributes: v.pipe(
        SearchAttributesSchema,
        v.description('Search attributes from the start request.'),
      ),
      stateTransitionCount: v.pipe(v.string(), v.description('Updated on terminal status.')),
      executionDuration: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'The difference between close time and scheduled time.\n This field is only populated if the operation is closed.',
        ),
      ),
    }),
  ),
  v.description(
    'Limited Nexus operation information returned in the list response.\n When adding fields here, ensure that it is also present in NexusOperationExecutionInfo (note that it may already be present in\n NexusOperationExecutionInfo but not at the top-level).',
  ),
)

export type NexusOperationExecutionListInfo = v.InferOutput<
  typeof NexusOperationExecutionListInfoSchema
>

export const ListNexusOperationExecutionsResponseSchema = v.partial(
  v.object({
    operations: v.array(NexusOperationExecutionListInfoSchema),
    nextPageToken: v.pipe(
      v.string(),
      v.description('Token to use to fetch the next page. If empty, there is no next page.'),
    ),
  }),
)

export type ListNexusOperationExecutionsResponse = v.InferOutput<
  typeof ListNexusOperationExecutionsResponseSchema
>

export const ListScheduleMatchingTimesResponseSchema = v.partial(
  v.object({
    startTime: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ListScheduleMatchingTimesResponse = v.InferOutput<
  typeof ListScheduleMatchingTimesResponseSchema
>

export const ScheduleListInfoSchema = v.pipe(
  v.partial(
    v.object({
      spec: v.pipe(
        ScheduleSpecSchema,
        v.description('From spec:\n Some fields are dropped from this copy of spec: timezone_data'),
      ),
      workflowType: v.pipe(
        WorkflowTypeSchema,
        v.description(
          "From action:\n Action is a oneof field, but we need to encode this in JSON and oneof fields don't work\n well with JSON. If action is start_workflow, this is set:",
        ),
      ),
      notes: v.pipe(v.string(), v.description('From state:')),
      paused: v.boolean(),
      recentActions: v.pipe(
        v.array(ScheduleActionResultSchema),
        v.description('From info (maybe fewer entries):'),
      ),
      futureActionTimes: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.description(
    "ScheduleListInfo is an abbreviated set of values from Schedule and ScheduleInfo\n that's returned in ListSchedules.",
  ),
)

export type ScheduleListInfo = v.InferOutput<typeof ScheduleListInfoSchema>

export const ScheduleListEntrySchema = v.pipe(
  v.partial(
    v.object({
      scheduleId: v.string(),
      memo: MemoSchema,
      searchAttributes: SearchAttributesSchema,
      info: ScheduleListInfoSchema,
    }),
  ),
  v.description('ScheduleListEntry is returned by ListSchedules.'),
)

export type ScheduleListEntry = v.InferOutput<typeof ScheduleListEntrySchema>

export const ListSchedulesResponseSchema = v.partial(
  v.object({ schedules: v.array(ScheduleListEntrySchema), nextPageToken: v.string() }),
)

export type ListSchedulesResponse = v.InferOutput<typeof ListSchedulesResponseSchema>

export const ListSearchAttributesResponseSchema = v.partial(
  v.object({
    customAttributes: v.pipe(
      v.record(
        v.string(),
        v.picklist([
          'INDEXED_VALUE_TYPE_UNSPECIFIED',
          'INDEXED_VALUE_TYPE_TEXT',
          'INDEXED_VALUE_TYPE_KEYWORD',
          'INDEXED_VALUE_TYPE_INT',
          'INDEXED_VALUE_TYPE_DOUBLE',
          'INDEXED_VALUE_TYPE_BOOL',
          'INDEXED_VALUE_TYPE_DATETIME',
          'INDEXED_VALUE_TYPE_KEYWORD_LIST',
        ]),
      ),
      v.description(
        'Mapping between custom (user-registered) search attribute name to its IndexedValueType.',
      ),
    ),
    systemAttributes: v.pipe(
      v.record(
        v.string(),
        v.picklist([
          'INDEXED_VALUE_TYPE_UNSPECIFIED',
          'INDEXED_VALUE_TYPE_TEXT',
          'INDEXED_VALUE_TYPE_KEYWORD',
          'INDEXED_VALUE_TYPE_INT',
          'INDEXED_VALUE_TYPE_DOUBLE',
          'INDEXED_VALUE_TYPE_BOOL',
          'INDEXED_VALUE_TYPE_DATETIME',
          'INDEXED_VALUE_TYPE_KEYWORD_LIST',
        ]),
      ),
      v.description(
        'Mapping between system (predefined) search attribute name to its IndexedValueType.',
      ),
    ),
    storageSchema: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Mapping from the attribute name to the visibility storage native type.'),
    ),
  }),
)

export type ListSearchAttributesResponse = v.InferOutput<typeof ListSearchAttributesResponseSchema>

export const ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      createTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      routingConfig: RoutingConfigSchema,
      latestVersionSummary: v.pipe(
        WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema,
        v.description(
          'Summary of the version that was added most recently in the Worker Deployment.',
        ),
      ),
      currentVersionSummary: v.pipe(
        WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema,
        v.description('Summary of the current version of the Worker Deployment.'),
      ),
      rampingVersionSummary: v.pipe(
        WorkerDeploymentInfoWorkerDeploymentVersionSummarySchema,
        v.description('Summary of the ramping version of the Worker Deployment.'),
      ),
    }),
  ),
  v.description('A subset of WorkerDeploymentInfo'),
)

export type ListWorkerDeploymentsResponseWorkerDeploymentSummary = v.InferOutput<
  typeof ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema
>

export const ListWorkerDeploymentsResponseSchema = v.partial(
  v.object({
    nextPageToken: v.string(),
    workerDeployments: v.pipe(
      v.array(ListWorkerDeploymentsResponseWorkerDeploymentSummarySchema),
      v.description('The list of worker deployments.'),
    ),
  }),
)

export type ListWorkerDeploymentsResponse = v.InferOutput<
  typeof ListWorkerDeploymentsResponseSchema
>

export const WorkerListInfoSchema = v.pipe(
  v.partial(
    v.object({
      workerInstanceKey: v.pipe(
        v.string(),
        v.description(
          'Worker identifier, should be unique for the namespace.\n It is distinct from worker identity, which is not necessarily namespace-unique.',
        ),
      ),
      workerIdentity: v.pipe(
        v.string(),
        v.description(
          'Worker identity, set by the client, may not be unique.\n Usually host_name+(user group name)+process_id, but can be overwritten by the user.',
        ),
      ),
      taskQueue: v.pipe(v.string(), v.description('Task queue this worker is polling for tasks.')),
      deploymentVersion: WorkerDeploymentVersionSchema,
      sdkName: v.string(),
      sdkVersion: v.string(),
      status: v.pipe(
        v.picklist([
          'WORKER_STATUS_UNSPECIFIED',
          'WORKER_STATUS_RUNNING',
          'WORKER_STATUS_SHUTTING_DOWN',
          'WORKER_STATUS_SHUTDOWN',
        ]),
        v.description('Worker status. Defined by SDK.'),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Worker start time.\n It can be used to determine worker uptime. (current time - start time)',
        ),
      ),
      hostName: v.pipe(v.string(), v.description('Worker host identifier.')),
      workerGroupingKey: v.pipe(
        v.string(),
        v.description(
          'Worker grouping identifier. A key to group workers that share the same client+namespace+process.\n This will be used to build the worker command nexus task queue name:\n "temporal-sys/worker-commands/{worker_grouping_key}"',
        ),
      ),
      processId: v.pipe(
        v.string(),
        v.description(
          'Worker process identifier. This id only needs to be unique\n within one host (so using e.g. a unix pid would be appropriate).',
        ),
      ),
      plugins: v.pipe(
        v.array(PluginInfoSchema),
        v.description('Plugins currently in use by this SDK.'),
      ),
      drivers: v.pipe(
        v.array(StorageDriverInfoSchema),
        v.description('Storage drivers in use by this SDK.'),
      ),
    }),
  ),
  v.description(
    'Limited worker information returned in the list response.\n When adding fields here, ensure that it is also added to WorkerInfo (as it carries the full worker information).',
  ),
)

export type WorkerListInfo = v.InferOutput<typeof WorkerListInfoSchema>

export const ListWorkersResponseSchema = v.partial(
  v.object({
    workersInfo: v.pipe(
      v.array(WorkerInfoSchema),
      v.description(
        'Deprecated: Use workers instead. This field returns full WorkerInfo which\n includes expensive runtime metrics. We will stop populating this field in the future.',
      ),
    ),
    workers: v.pipe(v.array(WorkerListInfoSchema), v.description('Limited worker information.')),
    nextPageToken: v.pipe(v.string(), v.description('Next page token')),
  }),
)

export type ListWorkersResponse = v.InferOutput<typeof ListWorkersResponseSchema>

export const ListWorkflowExecutionsResponseSchema = v.partial(
  v.object({ executions: v.array(WorkflowExecutionInfoSchema), nextPageToken: v.string() }),
)

export type ListWorkflowExecutionsResponse = v.InferOutput<
  typeof ListWorkflowExecutionsResponseSchema
>

export const ListWorkflowRulesResponseSchema = v.partial(
  v.object({ rules: v.array(WorkflowRuleSchema), nextPageToken: v.string() }),
)

export type ListWorkflowRulesResponse = v.InferOutput<typeof ListWorkflowRulesResponseSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('An ID for this specific message.')),
      protocolInstanceId: v.pipe(
        v.string(),
        v.description(
          'Identifies the specific instance of a protocol to which this message\n belongs.',
        ),
      ),
      eventId: v.string(),
      commandIndex: v.string(),
      body: v.pipe(
        GoogleProtobufAnySchema,
        v.description(
          'The opaque data carried by this message. The protocol type can be\n extracted from the package name of the message carried inside the Any.',
        ),
      ),
    }),
  ),
  v.description(
    '(-- api-linter: core::0146::any=disabled\n     aip.dev/not-precedent: We want runtime extensibility for the body field --)',
  ),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const OnConflictOptionsSchema = v.pipe(
  v.partial(
    v.object({
      attachRequestId: v.pipe(
        v.boolean(),
        v.description('Attaches the request ID to the running execution.'),
      ),
      attachCompletionCallbacks: v.pipe(
        v.boolean(),
        v.description('Attaches the completion callbacks to the running execution.'),
      ),
      attachLinks: v.pipe(
        v.boolean(),
        v.description('Attaches the links to the running execution.'),
      ),
    }),
  ),
  v.description(
    'When starting an execution with a conflict policy that uses an existing execution and there is already an existing\n running execution, OnConflictOptions defines actions to be taken on the existing running execution.',
  ),
)

export type OnConflictOptions = v.InferOutput<typeof OnConflictOptionsSchema>

export const PatchScheduleRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('The namespace of the schedule to patch.')),
    scheduleId: v.pipe(v.string(), v.description('The id of the schedule to patch.')),
    patch: SchedulePatchSchema,
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for this update request for idempotence. Typically UUIDv4.',
      ),
    ),
  }),
)

export type PatchScheduleRequest = v.InferOutput<typeof PatchScheduleRequestSchema>

export const PatchScheduleResponseSchema = v.partial(v.object({}))

export type PatchScheduleResponse = v.InferOutput<typeof PatchScheduleResponseSchema>

export const PauseActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity.'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'If provided, pause a workflow activity (or activities) for the given workflow ID.\n If empty, targets a standalone activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('The ID of the activity to target.')),
    runId: v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    reason: v.pipe(v.string(), v.description('Reason to pause the activity.')),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      ),
    ),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe pause requests.')),
  }),
)

export type PauseActivityExecutionRequest = v.InferOutput<
  typeof PauseActivityExecutionRequestSchema
>

export const PauseActivityExecutionResponseSchema = v.partial(v.object({}))

export type PauseActivityExecutionResponse = v.InferOutput<
  typeof PauseActivityExecutionResponseSchema
>

export const PauseActivityRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('Namespace of the workflow which scheduled this activity.'),
      ),
      execution: v.pipe(
        WorkflowExecutionSchema,
        v.description('Execution info of the workflow which scheduled this activity'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request.'),
      ),
      id: v.pipe(v.string(), v.description('Only the activity with this ID will be paused.')),
      type: v.pipe(
        v.string(),
        v.description(
          'Pause all running activities of this type.\n Note: Experimental - the behavior of pause by activity type might change in a future release.',
        ),
      ),
      reason: v.pipe(v.string(), v.description('Reason to pause the activity.')),
      requestId: v.pipe(v.string(), v.description('Used to de-dupe pause requests.')),
    }),
  ),
  v.description('Deprecated. Use `PauseActivityExecutionRequest`.'),
)

export type PauseActivityRequest = v.InferOutput<typeof PauseActivityRequestSchema>

export const PauseActivityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deprecated. Use `PauseActivityExecutionResponse`.'),
)

export type PauseActivityResponse = v.InferOutput<typeof PauseActivityResponseSchema>

export const PauseWorkflowExecutionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(v.string(), v.description('Namespace of the workflow to pause.')),
      workflowId: v.pipe(
        v.string(),
        v.description('ID of the workflow execution to be paused. Required.'),
      ),
      runId: v.pipe(
        v.string(),
        v.description(
          'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request.'),
      ),
      reason: v.pipe(v.string(), v.description('Reason to pause the workflow execution.')),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this pause request for idempotence. Typically UUIDv4.',
        ),
      ),
    }),
  ),
  v.description('Request to pause a workflow execution.'),
)

export type PauseWorkflowExecutionRequest = v.InferOutput<
  typeof PauseWorkflowExecutionRequestSchema
>

export const PauseWorkflowExecutionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to a successful PauseWorkflowExecution request.'),
)

export type PauseWorkflowExecutionResponse = v.InferOutput<
  typeof PauseWorkflowExecutionResponseSchema
>

export const PayloadExternalPayloadDetailsSchema = v.pipe(
  v.partial(
    v.object({
      sizeBytes: v.pipe(
        v.string(),
        v.description('Size in bytes of the externally stored payload'),
      ),
    }),
  ),
  v.description('Describes an externally stored object referenced by this payload.'),
)

export type PayloadExternalPayloadDetails = v.InferOutput<
  typeof PayloadExternalPayloadDetailsSchema
>

export const PollActivityExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the activity, useful when run_id was not specified in the request.',
      ),
    ),
    outcome: ActivityExecutionOutcomeSchema,
  }),
)

export type PollActivityExecutionResponse = v.InferOutput<
  typeof PollActivityExecutionResponseSchema
>

export const PollNexusOperationExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the operation, useful when run_id was not specified in the request.',
      ),
    ),
    waitStage: v.pipe(
      v.picklist([
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ]),
      v.description(
        'The current stage of the operation. May be more advanced than the stage requested in the poll.',
      ),
    ),
    operationToken: v.pipe(
      v.string(),
      v.description(
        'Operation token. Only populated for asynchronous operations after a successful StartOperation call.',
      ),
    ),
    result: v.pipe(
      PayloadSchema,
      v.description('The result if the operation completed successfully.'),
    ),
    failure: v.pipe(
      FailureSchema,
      v.description('The failure if the operation completed unsuccessfully.'),
    ),
  }),
)

export type PollNexusOperationExecutionResponse = v.InferOutput<
  typeof PollNexusOperationExecutionResponseSchema
>

export const WorkflowQuerySchema = v.pipe(
  v.partial(
    v.object({
      queryType: v.pipe(
        v.string(),
        v.description(
          'The workflow-author-defined identifier of the query. Typically a function name.',
        ),
      ),
      queryArgs: v.pipe(
        PayloadsSchema,
        v.description('Serialized arguments that will be provided to the query handler.'),
      ),
      header: v.pipe(
        HeaderSchema,
        v.description(
          'Headers that were passed by the caller of the query and copied by temporal\n server into the workflow task.',
        ),
      ),
    }),
  ),
  v.description('See https://docs.temporal.io/docs/concepts/queries/'),
)

export type WorkflowQuery = v.InferOutput<typeof WorkflowQuerySchema>

export const PollerScalingDecisionSchema = v.pipe(
  v.partial(
    v.object({
      pollRequestDeltaSuggestion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'How many poll requests to suggest should be added or removed, if any. As of now, server only\n scales up or down by 1. However, SDKs should allow for other values (while staying within\n defined min/max).\n\n The SDK is free to ignore this suggestion, EX: making more polls would not make sense because\n all slots are already occupied.',
        ),
      ),
    }),
  ),
  v.description(
    'Attached to task responses to give hints to the SDK about how it may adjust its number of\n pollers.',
  ),
)

export type PollerScalingDecision = v.InferOutput<typeof PollerScalingDecisionSchema>

export const PollerGroupInfoSchema = v.partial(
  v.object({
    id: v.string(),
    weight: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type PollerGroupInfo = v.InferOutput<typeof PollerGroupInfoSchema>

export const PollWorkflowTaskQueueResponseSchema = v.partial(
  v.object({
    taskToken: v.pipe(v.string(), v.description('A unique identifier for this task')),
    workflowExecution: WorkflowExecutionSchema,
    workflowType: WorkflowTypeSchema,
    previousStartedEventId: v.pipe(
      v.string(),
      v.description(
        'The last workflow task started event which was processed by some worker for this execution.\n Will be zero if no task has ever started.',
      ),
    ),
    startedEventId: v.pipe(
      v.string(),
      v.description(
        'The id of the most recent workflow task started event, which will have been generated as a\n result of this poll request being served. Will be zero if the task\n does not contain any events which would advance history (no new WFT started).\n Currently this can happen for queries.',
      ),
    ),
    attempt: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Starting at 1, the number of attempts to complete this task by any worker.'),
    ),
    backlogCountHint: v.pipe(
      v.string(),
      v.description(
        'A hint that there are more tasks already present in this task queue\n partition. Can be used to prioritize draining a sticky queue.\n\n Specifically, the returned number is the number of tasks remaining in\n the in-memory buffer for this partition, which is currently capped at\n 1000. Because sticky queues only have one partition, this number is\n more useful when draining them. Normal queues, typically having more than one\n partition, will return a number representing only some portion of the\n overall backlog. Subsequent RPCs may not hit the same partition as\n this call.',
      ),
    ),
    history: v.pipe(
      HistorySchema,
      v.description(
        'The history for this workflow, which will either be complete or partial. Partial histories\n are sent to workers who have signaled that they are using a sticky queue when completing\n a workflow task.',
      ),
    ),
    nextPageToken: v.pipe(
      v.string(),
      v.description(
        'Will be set if there are more history events than were included in this response. Such events\n should be fetched via `GetWorkflowExecutionHistory`.',
      ),
    ),
    query: v.pipe(
      WorkflowQuerySchema,
      v.description(
        'Legacy queries appear in this field. The query must be responded to via\n `RespondQueryTaskCompleted`. If the workflow is already closed (queries are permitted on\n closed workflows) then the `history` field will be populated with the entire history. It\n may also be populated if this task originates on a non-sticky queue.',
      ),
    ),
    workflowExecutionTaskQueue: v.pipe(
      TaskQueueSchema,
      v.description(
        'The task queue this task originated from, which will always be the original non-sticky name\n for the queue, even if this response came from polling a sticky queue.',
      ),
    ),
    scheduledTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When this task was scheduled by the server'),
    ),
    startedTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'When the current workflow task started event was generated, meaning the current attempt.',
      ),
    ),
    queries: v.pipe(
      v.record(v.string(), WorkflowQuerySchema),
      v.description(
        'Queries that should be executed after applying the history in this task. Responses should be\n attached to `RespondWorkflowTaskCompletedRequest::query_results`',
      ),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description('Protocol messages piggybacking on a WFT as a transport'),
    ),
    pollerScalingDecision: v.pipe(
      PollerScalingDecisionSchema,
      v.description('Server-advised information the SDK may use to adjust its poller count.'),
    ),
    pollerGroupId: v.pipe(
      v.string(),
      v.description(
        'This poller group ID identifies the owner of the workflow task awaiting for query response.\n Corresponding RespondQueryTaskCompleted should pass this value for proper routing.',
      ),
    ),
    pollerGroupInfos: v.pipe(
      v.array(PollerGroupInfoSchema),
      v.description(
        'The weighted list of poller groups IDs that client should use for future polls to this task\n queue. Client is expected to:\n   1. Maintain minimum number of pollers no less than the number of groups.\n   2. Try to assign the next poll to a group without any pending polls,\n   3. If every group has some pending polls, assign the next poll to a group randomly\n     according to the weights.',
      ),
    ),
  }),
)

export type PollWorkflowTaskQueueResponse = v.InferOutput<
  typeof PollWorkflowTaskQueueResponseSchema
>

export const QueryRejectedSchema = v.partial(
  v.object({
    status: v.picklist([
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
  }),
)

export type QueryRejected = v.InferOutput<typeof QueryRejectedSchema>

export const QueryWorkflowRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    execution: WorkflowExecutionSchema,
    query: WorkflowQuerySchema,
    queryRejectCondition: v.pipe(
      v.picklist([
        'QUERY_REJECT_CONDITION_UNSPECIFIED',
        'QUERY_REJECT_CONDITION_NONE',
        'QUERY_REJECT_CONDITION_NOT_OPEN',
        'QUERY_REJECT_CONDITION_NOT_COMPLETED_CLEANLY',
      ]),
      v.description(
        'QueryRejectCondition can used to reject the query if workflow state does not satisfy condition.\n Default: QUERY_REJECT_CONDITION_NONE.',
      ),
    ),
  }),
)

export type QueryWorkflowRequest = v.InferOutput<typeof QueryWorkflowRequestSchema>

export const QueryWorkflowResponseSchema = v.partial(
  v.object({ queryResult: PayloadsSchema, queryRejected: QueryRejectedSchema }),
)

export type QueryWorkflowResponse = v.InferOutput<typeof QueryWorkflowResponseSchema>

export const RecordActivityTaskHeartbeatByIdRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      ),
    ),
    runId: v.pipe(
      v.string(),
      v.description(
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description("Id of the activity we're heartbeating")),
    details: v.pipe(
      PayloadsSchema,
      v.description(
        'Arbitrary data, of which the most recent call is kept, to store for this activity',
      ),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      ),
    ),
  }),
)

export type RecordActivityTaskHeartbeatByIdRequest = v.InferOutput<
  typeof RecordActivityTaskHeartbeatByIdRequestSchema
>

export const RecordActivityTaskHeartbeatByIdResponseSchema = v.partial(
  v.object({
    cancelRequested: v.pipe(
      v.boolean(),
      v.description(
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
      ),
    ),
    activityPaused: v.pipe(
      v.boolean(),
      v.description('Will be set to true if the activity is paused.'),
    ),
    activityReset: v.pipe(
      v.boolean(),
      v.description(
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
      ),
    ),
  }),
)

export type RecordActivityTaskHeartbeatByIdResponse = v.InferOutput<
  typeof RecordActivityTaskHeartbeatByIdResponseSchema
>

export const RecordActivityTaskHeartbeatRequestSchema = v.partial(
  v.object({
    taskToken: v.pipe(
      v.string(),
      v.description('The task token as received in `PollActivityTaskQueueResponse`'),
    ),
    details: v.pipe(
      PayloadsSchema,
      v.description(
        'Arbitrary data, of which the most recent call is kept, to store for this activity',
      ),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    namespace: v.string(),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      ),
    ),
  }),
)

export type RecordActivityTaskHeartbeatRequest = v.InferOutput<
  typeof RecordActivityTaskHeartbeatRequestSchema
>

export const RecordActivityTaskHeartbeatResponseSchema = v.partial(
  v.object({
    cancelRequested: v.pipe(
      v.boolean(),
      v.description(
        'Will be set to true if the activity has been asked to cancel itself. The SDK should then\n notify the activity of cancellation if it is still running.',
      ),
    ),
    activityPaused: v.pipe(
      v.boolean(),
      v.description('Will be set to true if the activity is paused.'),
    ),
    activityReset: v.pipe(
      v.boolean(),
      v.description(
        'Will be set to true if the activity was reset.\n Applies only to the current run.',
      ),
    ),
  }),
)

export type RecordActivityTaskHeartbeatResponse = v.InferOutput<
  typeof RecordActivityTaskHeartbeatResponseSchema
>

export const RecordWorkerHeartbeatRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace this worker belongs to.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    workerHeartbeat: v.array(WorkerHeartbeatSchema),
    resourceId: v.pipe(
      v.string(),
      v.description('Resource ID for routing. Contains the worker grouping key.'),
    ),
  }),
)

export type RecordWorkerHeartbeatRequest = v.InferOutput<typeof RecordWorkerHeartbeatRequestSchema>

export const RecordWorkerHeartbeatResponseSchema = v.partial(v.object({}))

export type RecordWorkerHeartbeatResponse = v.InferOutput<
  typeof RecordWorkerHeartbeatResponseSchema
>

export const RegisterNamespaceRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    description: v.string(),
    ownerEmail: v.string(),
    workflowExecutionRetentionPeriod: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/),
    ),
    clusters: v.array(ClusterReplicationConfigSchema),
    activeClusterName: v.string(),
    data: v.pipe(
      v.record(v.string(), v.string()),
      v.description('A key-value map for any customized purpose.'),
    ),
    securityToken: v.string(),
    isGlobalNamespace: v.boolean(),
    historyArchivalState: v.pipe(
      v.picklist([
        'ARCHIVAL_STATE_UNSPECIFIED',
        'ARCHIVAL_STATE_DISABLED',
        'ARCHIVAL_STATE_ENABLED',
      ]),
      v.description(
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
      ),
    ),
    historyArchivalUri: v.string(),
    visibilityArchivalState: v.pipe(
      v.picklist([
        'ARCHIVAL_STATE_UNSPECIFIED',
        'ARCHIVAL_STATE_DISABLED',
        'ARCHIVAL_STATE_ENABLED',
      ]),
      v.description(
        'If unspecified (ARCHIVAL_STATE_UNSPECIFIED) then default server configuration is used.',
      ),
    ),
    visibilityArchivalUri: v.string(),
  }),
)

export type RegisterNamespaceRequest = v.InferOutput<typeof RegisterNamespaceRequestSchema>

export const RegisterNamespaceResponseSchema = v.partial(v.object({}))

export type RegisterNamespaceResponse = v.InferOutput<typeof RegisterNamespaceResponseSchema>

export const RequestCancelActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    activityId: v.string(),
    runId: v.pipe(
      v.string(),
      v.description('Activity run ID, targets the latest run if run_id is empty.'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe cancellation requests.')),
    reason: v.pipe(
      v.string(),
      v.description(
        'Reason for requesting the cancellation, recorded and available via the PollActivityExecution API.\n Not propagated to a worker if an activity attempt is currently running.',
      ),
    ),
  }),
)

export type RequestCancelActivityExecutionRequest = v.InferOutput<
  typeof RequestCancelActivityExecutionRequestSchema
>

export const RequestCancelActivityExecutionResponseSchema = v.partial(v.object({}))

export type RequestCancelActivityExecutionResponse = v.InferOutput<
  typeof RequestCancelActivityExecutionResponseSchema
>

export const RequestCancelNexusOperationExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    operationId: v.string(),
    runId: v.pipe(v.string(), v.description('Operation run ID, targets the latest run if empty.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe cancellation requests.')),
    reason: v.pipe(
      v.string(),
      v.description(
        'Reason for requesting the cancellation, recorded and available via the DescribeNexusOperationExecution API.',
      ),
    ),
  }),
)

export type RequestCancelNexusOperationExecutionRequest = v.InferOutput<
  typeof RequestCancelNexusOperationExecutionRequestSchema
>

export const RequestCancelNexusOperationExecutionResponseSchema = v.partial(v.object({}))

export type RequestCancelNexusOperationExecutionResponse = v.InferOutput<
  typeof RequestCancelNexusOperationExecutionResponseSchema
>

export const RequestCancelWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe cancellation requests')),
    firstExecutionRunId: v.pipe(
      v.string(),
      v.description(
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
      ),
    ),
    reason: v.pipe(v.string(), v.description('Reason for requesting the cancellation')),
    links: v.pipe(
      v.array(LinkSchema),
      v.description('Links to be associated with the WorkflowExecutionCanceled event.'),
    ),
  }),
)

export type RequestCancelWorkflowExecutionRequest = v.InferOutput<
  typeof RequestCancelWorkflowExecutionRequestSchema
>

export const RequestCancelWorkflowExecutionResponseSchema = v.partial(v.object({}))

export type RequestCancelWorkflowExecutionResponse = v.InferOutput<
  typeof RequestCancelWorkflowExecutionResponseSchema
>

export const ResetActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity.'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('The ID of the activity to target.')),
    runId: v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    resetHeartbeat: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
      ),
    ),
    keepPaused: v.pipe(
      v.boolean(),
      v.description('If activity is paused, it will remain paused after reset'),
    ),
    jitter: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
      ),
    ),
    restoreOriginalOptions: v.pipe(
      v.boolean(),
      v.description(
        'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
      ),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      ),
    ),
  }),
)

export type ResetActivityExecutionRequest = v.InferOutput<
  typeof ResetActivityExecutionRequestSchema
>

export const ResetActivityExecutionResponseSchema = v.partial(v.object({}))

export type ResetActivityExecutionResponse = v.InferOutput<
  typeof ResetActivityExecutionResponseSchema
>

export const ResetActivityRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('Namespace of the workflow which scheduled this activity.'),
      ),
      execution: v.pipe(
        WorkflowExecutionSchema,
        v.description('Execution info of the workflow which scheduled this activity'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request.'),
      ),
      id: v.pipe(v.string(), v.description('Only activity with this ID will be reset.')),
      type: v.pipe(v.string(), v.description('Reset all running activities with of this type.')),
      matchAll: v.pipe(v.boolean(), v.description('Reset all running activities.')),
      resetHeartbeat: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that activity should reset heartbeat details.\n This flag will be applied only to the new instance of the activity.',
        ),
      ),
      keepPaused: v.pipe(
        v.boolean(),
        v.description('If activity is paused, it will remain paused after reset'),
      ),
      jitter: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'If set, and activity is in backoff, the activity will start at a random time within the specified jitter duration.\n (unless it is paused and keep_paused is set)',
        ),
      ),
      restoreOriginalOptions: v.pipe(
        v.boolean(),
        v.description(
          'If set, the activity options will be restored to the defaults.\n Default options are then options activity was created with.\n They are part of the first schedule event.',
        ),
      ),
    }),
  ),
  v.description(
    'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationResetActivities\n Deprecated. Use `ResetActivityExecutionRequest`.',
  ),
)

export type ResetActivityRequest = v.InferOutput<typeof ResetActivityRequestSchema>

export const ResetActivityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deprecated. Use `ResetActivityExecutionRequest`.'),
)

export type ResetActivityResponse = v.InferOutput<typeof ResetActivityResponseSchema>

export const ResetWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowExecution: v.pipe(
      WorkflowExecutionSchema,
      v.description(
        'The workflow to reset. If this contains a run ID then the workflow will be reset back to the\n provided event ID in that run. Otherwise it will be reset to the provided event ID in the\n current run. In all cases the current run will be terminated and a new run started.',
      ),
    ),
    reason: v.string(),
    workflowTaskFinishEventId: v.pipe(
      v.string(),
      v.description(
        'The id of a `WORKFLOW_TASK_COMPLETED`,`WORKFLOW_TASK_TIMED_OUT`, `WORKFLOW_TASK_FAILED`, or\n `WORKFLOW_TASK_STARTED` event to reset to.',
      ),
    ),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe reset requests')),
    resetReapplyType: v.pipe(
      v.picklist([
        'RESET_REAPPLY_TYPE_UNSPECIFIED',
        'RESET_REAPPLY_TYPE_SIGNAL',
        'RESET_REAPPLY_TYPE_NONE',
        'RESET_REAPPLY_TYPE_ALL_ELIGIBLE',
      ]),
      v.description('Deprecated. Use `options`.\n Default: RESET_REAPPLY_TYPE_SIGNAL'),
    ),
    resetReapplyExcludeTypes: v.pipe(
      v.array(
        v.picklist([
          'RESET_REAPPLY_EXCLUDE_TYPE_UNSPECIFIED',
          'RESET_REAPPLY_EXCLUDE_TYPE_SIGNAL',
          'RESET_REAPPLY_EXCLUDE_TYPE_UPDATE',
          'RESET_REAPPLY_EXCLUDE_TYPE_NEXUS',
          'RESET_REAPPLY_EXCLUDE_TYPE_CANCEL_REQUEST',
        ]),
      ),
      v.description('Event types not to be reapplied'),
    ),
    postResetOperations: v.pipe(
      v.array(PostResetOperationSchema),
      v.description(
        'Operations to perform after the workflow has been reset. These operations will be applied\n to the *new* run of the workflow execution in the order they are provided.\n All operations are applied to the workflow before the first new workflow task is generated',
      ),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
  }),
)

export type ResetWorkflowExecutionRequest = v.InferOutput<
  typeof ResetWorkflowExecutionRequestSchema
>

export const ResetWorkflowExecutionResponseSchema = v.partial(v.object({ runId: v.string() }))

export type ResetWorkflowExecutionResponse = v.InferOutput<
  typeof ResetWorkflowExecutionResponseSchema
>

export const RespondActivityTaskCanceledByIdRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      ),
    ),
    runId: v.pipe(
      v.string(),
      v.description(
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('Id of the activity to confirm is cancelled')),
    details: v.pipe(
      PayloadsSchema,
      v.description('Serialized additional information to attach to the cancellation'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    deploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description('Worker deployment options that user has set in the worker.'),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      ),
    ),
  }),
)

export type RespondActivityTaskCanceledByIdRequest = v.InferOutput<
  typeof RespondActivityTaskCanceledByIdRequestSchema
>

export const RespondActivityTaskCanceledByIdResponseSchema = v.partial(v.object({}))

export type RespondActivityTaskCanceledByIdResponse = v.InferOutput<
  typeof RespondActivityTaskCanceledByIdResponseSchema
>

export const RespondActivityTaskCanceledRequestSchema = v.partial(
  v.object({
    taskToken: v.pipe(
      v.string(),
      v.description('The task token as received in `PollActivityTaskQueueResponse`'),
    ),
    details: v.pipe(
      PayloadsSchema,
      v.description('Serialized additional information to attach to the cancellation'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    namespace: v.string(),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
      ),
    ),
    deployment: v.pipe(
      DeploymentSchema,
      v.description(
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
      ),
    ),
    deploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description('Worker deployment options that user has set in the worker.'),
    ),
  }),
)

export type RespondActivityTaskCanceledRequest = v.InferOutput<
  typeof RespondActivityTaskCanceledRequestSchema
>

export const RespondActivityTaskCanceledResponseSchema = v.partial(v.object({}))

export type RespondActivityTaskCanceledResponse = v.InferOutput<
  typeof RespondActivityTaskCanceledResponseSchema
>

export const RespondActivityTaskCompletedByIdRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      ),
    ),
    runId: v.pipe(
      v.string(),
      v.description(
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('Id of the activity to complete')),
    result: v.pipe(PayloadsSchema, v.description('The serialized result of activity execution')),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      ),
    ),
  }),
)

export type RespondActivityTaskCompletedByIdRequest = v.InferOutput<
  typeof RespondActivityTaskCompletedByIdRequestSchema
>

export const RespondActivityTaskCompletedByIdResponseSchema = v.partial(v.object({}))

export type RespondActivityTaskCompletedByIdResponse = v.InferOutput<
  typeof RespondActivityTaskCompletedByIdResponseSchema
>

export const RespondActivityTaskCompletedRequestSchema = v.partial(
  v.object({
    taskToken: v.pipe(
      v.string(),
      v.description('The task token as received in `PollActivityTaskQueueResponse`'),
    ),
    result: v.pipe(
      PayloadsSchema,
      v.description('The result of successfully executing the activity'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    namespace: v.string(),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      ),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
      ),
    ),
    deployment: v.pipe(
      DeploymentSchema,
      v.description(
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
      ),
    ),
    deploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description('Worker deployment options that user has set in the worker.'),
    ),
  }),
)

export type RespondActivityTaskCompletedRequest = v.InferOutput<
  typeof RespondActivityTaskCompletedRequestSchema
>

export const RespondActivityTaskCompletedResponseSchema = v.partial(v.object({}))

export type RespondActivityTaskCompletedResponse = v.InferOutput<
  typeof RespondActivityTaskCompletedResponseSchema
>

export const RespondActivityTaskFailedByIdRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'Id of the workflow which scheduled this activity, leave empty to target a standalone activity',
      ),
    ),
    runId: v.pipe(
      v.string(),
      v.description(
        'For a workflow activity - the run ID of the workflow which scheduled this activity.\n For a standalone activity - the run ID of the activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('Id of the activity to fail')),
    failure: v.pipe(FailureSchema, v.description('Detailed failure information')),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    lastHeartbeatDetails: v.pipe(
      PayloadsSchema,
      v.description('Additional details to be stored as last activity heartbeat'),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:workflow_id" or "activity:activity_id" for standalone activities.',
      ),
    ),
  }),
)

export type RespondActivityTaskFailedByIdRequest = v.InferOutput<
  typeof RespondActivityTaskFailedByIdRequestSchema
>

export const RespondActivityTaskFailedByIdResponseSchema = v.partial(
  v.object({
    failures: v.pipe(
      v.array(FailureSchema),
      v.description(
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
      ),
    ),
  }),
)

export type RespondActivityTaskFailedByIdResponse = v.InferOutput<
  typeof RespondActivityTaskFailedByIdResponseSchema
>

export const RespondActivityTaskFailedRequestSchema = v.partial(
  v.object({
    taskToken: v.pipe(
      v.string(),
      v.description('The task token as received in `PollActivityTaskQueueResponse`'),
    ),
    failure: v.pipe(FailureSchema, v.description('Detailed failure information')),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    namespace: v.string(),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains the workflow ID or activity ID for standalone activities.',
      ),
    ),
    lastHeartbeatDetails: v.pipe(
      PayloadsSchema,
      v.description('Additional details to be stored as last activity heartbeat'),
    ),
    workerVersion: v.pipe(
      WorkerVersionStampSchema,
      v.description(
        "Version info of the worker who processed this task. This message's `build_id` field should\n always be set by SDKs. Workers opting into versioning will also set the `use_versioning`\n field to true. See message docstrings for more.\n Deprecated. Use `deployment_options` instead.",
      ),
    ),
    deployment: v.pipe(
      DeploymentSchema,
      v.description(
        'Deployment info of the worker that completed this task. Must be present if user has set\n `WorkerDeploymentOptions` regardless of versioning being enabled or not.\n Deprecated. Replaced with `deployment_options`.',
      ),
    ),
    deploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description('Worker deployment options that user has set in the worker.'),
    ),
  }),
)

export type RespondActivityTaskFailedRequest = v.InferOutput<
  typeof RespondActivityTaskFailedRequestSchema
>

export const RespondActivityTaskFailedResponseSchema = v.partial(
  v.object({
    failures: v.pipe(
      v.array(FailureSchema),
      v.description(
        'Server validation failures could include\n last_heartbeat_details payload is too large, request failure is too large',
      ),
    ),
  }),
)

export type RespondActivityTaskFailedResponse = v.InferOutput<
  typeof RespondActivityTaskFailedResponseSchema
>

export const UpdateDeploymentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      upsertEntries: v.record(v.string(), PayloadSchema),
      removeEntries: v.pipe(
        v.array(v.string()),
        v.description('List of keys to remove from the metadata.'),
      ),
    }),
  ),
  v.description(
    'Used as part of Deployment write APIs to update metadata attached to a deployment.\n Deprecated.',
  ),
)

export type UpdateDeploymentMetadata = v.InferOutput<typeof UpdateDeploymentMetadataSchema>

export const SetCurrentDeploymentRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deployment: DeploymentSchema,
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      updateMetadata: v.pipe(
        UpdateDeploymentMetadataSchema,
        v.description(
          'Optional. Use to add or remove user-defined metadata entries. Metadata entries are exposed\n when describing a deployment. It is a good place for information such as operator name,\n links to internal deployment pipelines, etc.',
        ),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type SetCurrentDeploymentRequest = v.InferOutput<typeof SetCurrentDeploymentRequestSchema>

export const SetCurrentDeploymentResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentDeploymentInfo: DeploymentInfoSchema,
      previousDeploymentInfo: v.pipe(
        DeploymentInfoSchema,
        v.description('Info of the deployment that was current before executing this operation.'),
      ),
    }),
  ),
  v.description('[cleanup-wv-pre-release] Pre-release deployment APIs, clean up later'),
)

export type SetCurrentDeploymentResponse = v.InferOutput<typeof SetCurrentDeploymentResponseSchema>

export const SetWorkerDeploymentCurrentVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentName: v.string(),
      version: v.pipe(v.string(), v.description('Deprecated. Use `build_id`.')),
      buildId: v.pipe(
        v.string(),
        v.description(
          'The build id of the Version that you want to set as Current.\n Pass an empty value to set the Current Version to nil.\n A nil Current Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
        ),
      ),
      conflictToken: v.pipe(
        v.string(),
        v.description(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      ignoreMissingTaskQueues: v.pipe(
        v.boolean(),
        v.description(
          'Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues is the set of all the Task Queues that were ever poller by\n the existing Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue pollers are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.',
        ),
      ),
      allowNoPollers: v.pipe(
        v.boolean(),
        v.description(
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
        ),
      ),
    }),
  ),
  v.description('Set/unset the Current Version of a Worker Deployment.'),
)

export type SetWorkerDeploymentCurrentVersionRequest = v.InferOutput<
  typeof SetWorkerDeploymentCurrentVersionRequestSchema
>

export const SetWorkerDeploymentCurrentVersionResponseSchema = v.partial(
  v.object({
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      ),
    ),
    previousVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `previous_deployment_version`.'),
    ),
    previousDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'The version that was current before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Current version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      ),
    ),
  }),
)

export type SetWorkerDeploymentCurrentVersionResponse = v.InferOutput<
  typeof SetWorkerDeploymentCurrentVersionResponseSchema
>

export const SetWorkerDeploymentManagerRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentName: v.string(),
      managerIdentity: v.pipe(
        v.string(),
        v.description('Arbitrary value for `manager_identity`.\n Empty will unset the field.'),
      ),
      self: v.pipe(v.boolean(), v.description('True will set `manager_identity` to `identity`.')),
      conflictToken: v.pipe(
        v.string(),
        v.description(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Required. The identity of the client who initiated this request.'),
      ),
    }),
  ),
  v.description('Update the ManagerIdentity of a Worker Deployment.'),
)

export type SetWorkerDeploymentManagerRequest = v.InferOutput<
  typeof SetWorkerDeploymentManagerRequestSchema
>

export const SetWorkerDeploymentManagerResponseSchema = v.partial(
  v.object({
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      ),
    ),
    previousManagerIdentity: v.pipe(
      v.string(),
      v.description(
        'What the `manager_identity` field was before this change.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n manager identity before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      ),
    ),
  }),
)

export type SetWorkerDeploymentManagerResponse = v.InferOutput<
  typeof SetWorkerDeploymentManagerResponseSchema
>

export const SetWorkerDeploymentRampingVersionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentName: v.string(),
      version: v.pipe(v.string(), v.description('Deprecated. Use `build_id`.')),
      buildId: v.pipe(
        v.string(),
        v.description(
          'The build id of the Version that you want to ramp traffic to.\n Pass an empty value to set the Ramping Version to nil.\n A nil Ramping Version represents all the unversioned workers (those with `UNVERSIONED` (or unspecified) `WorkerVersioningMode`.)',
        ),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Ramp percentage to set. Valid range: [0,100].'),
      ),
      conflictToken: v.pipe(
        v.string(),
        v.description(
          "Optional. This can be the value of conflict_token from a Describe, or another Worker\n Deployment API. Passing a non-nil conflict token will cause this request to fail if the\n Deployment's configuration has been modified between the API call that generated the\n token and this one.",
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      ignoreMissingTaskQueues: v.pipe(
        v.boolean(),
        v.description(
          "Optional. By default this request would be rejected if not all the expected Task Queues are\n being polled by the new Version, to protect against accidental removal of Task Queues, or\n worker health issues. Pass `true` here to bypass this protection.\n The set of expected Task Queues equals to all the Task Queues ever polled from the existing\n Current Version of the Deployment, with the following exclusions:\n   - Task Queues that are not used anymore (inferred by having empty backlog and a task\n     add_rate of 0.)\n   - Task Queues that are moved to another Worker Deployment (inferred by the Task Queue\n     having a different Current Version than the Current Version of this deployment.)\n WARNING: Do not set this flag unless you are sure that the missing task queue poller are not\n needed. If the request is unexpectedly rejected due to missing pollers, then that means the\n pollers have not reached to the server yet. Only set this if you expect those pollers to\n never arrive.\n Note: this check only happens when the ramping version is about to change, not every time\n that the percentage changes. Also note that the check is against the deployment's Current\n Version, not the previous Ramping Version.",
        ),
      ),
      allowNoPollers: v.pipe(
        v.boolean(),
        v.description(
          'Optional. By default this request will be rejected if no pollers have been seen for the proposed\n Current Version, in order to protect users from routing tasks to pollers that do not exist, leading\n to possible timeouts. Pass `true` here to bypass this protection.',
        ),
      ),
    }),
  ),
  v.description('Set/unset the Ramping Version of a Worker Deployment and its ramp percentage.'),
)

export type SetWorkerDeploymentRampingVersionRequest = v.InferOutput<
  typeof SetWorkerDeploymentRampingVersionRequestSchema
>

export const SetWorkerDeploymentRampingVersionResponseSchema = v.partial(
  v.object({
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This value is returned so that it can be optionally passed to APIs\n that write to the Worker Deployment state to ensure that the state\n did not change between this API call and a future write.',
      ),
    ),
    previousVersion: v.pipe(
      v.string(),
      v.description('Deprecated. Use `previous_deployment_version`.'),
    ),
    previousDeploymentVersion: v.pipe(
      WorkerDeploymentVersionSchema,
      v.description(
        'The version that was ramping before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      ),
    ),
    previousPercentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'The ramping version percentage before executing this operation.\n Deprecated in favor of idempotency of the API. Use `DescribeWorkerDeployment` to get the\n Ramping version info before calling this API. By passing the `conflict_token` got from the\n `DescribeWorkerDeployment` call to this API you can ensure there is no interfering changes\n between the two calls.',
      ),
    ),
  }),
)

export type SetWorkerDeploymentRampingVersionResponse = v.InferOutput<
  typeof SetWorkerDeploymentRampingVersionResponseSchema
>

export const SignalWithStartWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowId: v.string(),
    workflowType: WorkflowTypeSchema,
    taskQueue: v.pipe(
      TaskQueueSchema,
      v.description('The task queue to start this workflow on, if it will be started'),
    ),
    input: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
      ),
    ),
    workflowExecutionTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Total workflow execution timeout including retries and continue as new'),
    ),
    workflowRunTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow run'),
    ),
    workflowTaskTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow task'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe signal w/ start requests')),
    workflowIdReusePolicy: v.pipe(
      v.picklist([
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ]),
      v.description(
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *running* workflow.',
      ),
    ),
    workflowIdConflictPolicy: v.pipe(
      v.picklist([
        'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
        'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
        'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
      ]),
      v.description(
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING.\n Note that WORKFLOW_ID_CONFLICT_POLICY_FAIL is an invalid option.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
      ),
    ),
    signalName: v.pipe(
      v.string(),
      v.description('The workflow author-defined name of the signal to send to the workflow'),
    ),
    signalInput: v.pipe(
      PayloadsSchema,
      v.description('Serialized value(s) to provide with the signal'),
    ),
    control: v.pipe(v.string(), v.description('Deprecated.')),
    retryPolicy: v.pipe(RetryPolicySchema, v.description('Retry policy for the workflow')),
    cronSchedule: v.pipe(
      v.string(),
      v.description('See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/'),
    ),
    memo: MemoSchema,
    searchAttributes: SearchAttributesSchema,
    header: HeaderSchema,
    workflowStartDelay: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n Note that the signal will be delivered with the first workflow task. If the workflow gets\n another SignalWithStartWorkflow before the delay a workflow task will be dispatched immediately\n and the rest of the delay period will be ignored, even if that request also had a delay.\n Signal via SignalWorkflowExecution will not unblock the workflow.',
      ),
    ),
    userMetadata: v.pipe(
      UserMetadataSchema,
      v.description(
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
      ),
    ),
    links: v.pipe(
      v.array(LinkSchema),
      v.description(
        'Links to be associated with the WorkflowExecutionStarted and WorkflowExecutionSignaled events.',
      ),
    ),
    versioningOverride: v.pipe(
      VersioningOverrideSchema,
      v.description(
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
      ),
    ),
    priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
    timeSkippingConfig: v.pipe(
      TimeSkippingConfigSchema,
      v.description('Time-skipping configuration. If not set, time skipping is disabled.'),
    ),
  }),
)

export type SignalWithStartWorkflowExecutionRequest = v.InferOutput<
  typeof SignalWithStartWorkflowExecutionRequestSchema
>

export const SignalWithStartWorkflowExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run id of the workflow that was started - or just signaled, if it was already running.',
      ),
    ),
    started: v.pipe(v.boolean(), v.description('If true, a new workflow was started.')),
    signalLink: v.pipe(
      LinkSchema,
      v.description(
        'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
      ),
    ),
  }),
)

export type SignalWithStartWorkflowExecutionResponse = v.InferOutput<
  typeof SignalWithStartWorkflowExecutionResponseSchema
>

export const SignalWorkflowExecutionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      workflowExecution: WorkflowExecutionSchema,
      signalName: v.pipe(
        v.string(),
        v.description('The workflow author-defined name of the signal to send to the workflow'),
      ),
      input: v.pipe(
        PayloadsSchema,
        v.description('Serialized value(s) to provide with the signal'),
      ),
      identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
      requestId: v.pipe(v.string(), v.description('Used to de-dupe sent signals')),
      control: v.pipe(v.string(), v.description('Deprecated.')),
      header: v.pipe(
        HeaderSchema,
        v.description(
          'Headers that are passed with the signal to the processing workflow.\n These can include things like auth or tracing tokens.',
        ),
      ),
      links: v.pipe(
        v.array(LinkSchema),
        v.description('Links to be associated with the WorkflowExecutionSignaled event.'),
      ),
    }),
  ),
  v.description(
    'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationSignal.\n   - temporal.api.workflow.v1.PostResetOperation.SignalWorkflow.',
  ),
)

export type SignalWorkflowExecutionRequest = v.InferOutput<
  typeof SignalWorkflowExecutionRequestSchema
>

export const SignalWorkflowExecutionResponseSchema = v.partial(
  v.object({
    link: v.pipe(
      LinkSchema,
      v.description(
        'Link to be associated with the WorkflowExecutionSignaled event.\n Added on the response to propagate the backlink.\n Available from Temporal server 1.31 and up.',
      ),
    ),
  }),
)

export type SignalWorkflowExecutionResponse = v.InferOutput<
  typeof SignalWorkflowExecutionResponseSchema
>

export const StartActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('A unique identifier for this start request. Typically UUIDv4.'),
    ),
    activityId: v.pipe(
      v.string(),
      v.description(
        "Identifier for this activity. Required. This identifier should be meaningful in the user's\n own system. It must be unique among activities in the same namespace, subject to the rules\n imposed by id_reuse_policy and id_conflict_policy.",
      ),
    ),
    activityType: v.pipe(
      ActivityTypeSchema,
      v.description(
        'The type of the activity, a string that corresponds to a registered activity on a worker.',
      ),
    ),
    taskQueue: v.pipe(TaskQueueSchema, v.description('Task queue to schedule this activity on.')),
    scheduleToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Indicates how long the caller is willing to wait for an activity completion. Limits how long\n retries will be attempted. Either this or `start_to_close_timeout` must be specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    scheduleToStartTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Limits time an activity task can stay in a task queue before a worker picks it up. This\n timeout is always non retryable, as all a retry would achieve is to put it back into the same\n queue. Defaults to `schedule_to_close_timeout` if not specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    startToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Maximum time an activity is allowed to execute after being picked up by a worker. This\n timeout is always retryable. Either this or `schedule_to_close_timeout` must be\n specified.\n\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    heartbeatTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Maximum permitted time between successful worker heartbeats.'),
    ),
    retryPolicy: v.pipe(
      RetryPolicySchema,
      v.description(
        'The retry policy for the activity. Will never exceed `schedule_to_close_timeout`.',
      ),
    ),
    input: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized arguments to the activity. These are passed as arguments to the activity function.',
      ),
    ),
    idReusePolicy: v.pipe(
      v.picklist([
        'ACTIVITY_ID_REUSE_POLICY_UNSPECIFIED',
        'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'ACTIVITY_ID_REUSE_POLICY_REJECT_DUPLICATE',
      ]),
      v.description(
        'Defines whether to allow re-using the activity id from a previously *closed* activity.\n The default policy is ACTIVITY_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
      ),
    ),
    idConflictPolicy: v.pipe(
      v.picklist([
        'ACTIVITY_ID_CONFLICT_POLICY_UNSPECIFIED',
        'ACTIVITY_ID_CONFLICT_POLICY_FAIL',
        'ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING',
      ]),
      v.description(
        'Defines how to resolve an activity id conflict with a *running* activity.\n The default policy is ACTIVITY_ID_CONFLICT_POLICY_FAIL.',
      ),
    ),
    searchAttributes: v.pipe(
      SearchAttributesSchema,
      v.description('Search attributes for indexing.'),
    ),
    header: v.pipe(
      HeaderSchema,
      v.description('Header for context propagation and tracing purposes.'),
    ),
    userMetadata: v.pipe(
      UserMetadataSchema,
      v.description(
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the activity.',
      ),
    ),
    priority: v.pipe(PrioritySchema, v.description('Priority metadata.')),
    completionCallbacks: v.pipe(
      v.array(CallbackSchema),
      v.description(
        "Callbacks to be called by the server when this activity reaches a terminal state.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
      ),
    ),
    links: v.pipe(
      v.array(LinkSchema),
      v.description(
        'Links to be associated with the activity. Callbacks may also have associated links;\n links already included with a callback should not be duplicated here.',
      ),
    ),
    onConflictOptions: v.pipe(
      OnConflictOptionsSchema,
      v.description(
        'Options for handling conflicts when using ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING.',
      ),
    ),
    startDelay: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Time to wait before dispatching the first activity task. This delay is not applied to retry attempts.',
      ),
    ),
  }),
)

export type StartActivityExecutionRequest = v.InferOutput<
  typeof StartActivityExecutionRequestSchema
>

export const StartActivityExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the activity that was started - or used (via ACTIVITY_ID_CONFLICT_POLICY_USE_EXISTING).',
      ),
    ),
    started: v.pipe(v.boolean(), v.description('If true, a new activity was started.')),
    link: v.pipe(LinkSchema, v.description('Link to the started activity.')),
  }),
)

export type StartActivityExecutionResponse = v.InferOutput<
  typeof StartActivityExecutionResponseSchema
>

export const StartBatchOperationRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace that contains the batch operation')),
    visibilityQuery: v.pipe(
      v.string(),
      v.description(
        'Visibility query defines the the group of workflow to apply the batch operation\n This field and `executions` are mutually exclusive',
      ),
    ),
    jobId: v.pipe(v.string(), v.description('Job ID defines the unique ID for the batch job')),
    reason: v.pipe(v.string(), v.description('Reason to perform the batch operation')),
    executions: v.pipe(
      v.array(WorkflowExecutionSchema),
      v.description(
        'Executions to apply the batch operation\n This field and `visibility_query` are mutually exclusive',
      ),
    ),
    maxOperationsPerSecond: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        "Limit for the number of operations processed per second within this batch.\n Its purpose is to reduce the stress on the system caused by batch operations, which helps to prevent system\n overload and minimize potential delays in executing ongoing tasks for user workers.\n Note that when no explicit limit is provided, the server will operate according to its limit defined by the\n dynamic configuration key `worker.batcherRPS`. This also applies if the value in this field exceeds the\n server's configured limit.",
      ),
    ),
    terminationOperation: BatchOperationTerminationSchema,
    signalOperation: BatchOperationSignalSchema,
    cancellationOperation: BatchOperationCancellationSchema,
    deletionOperation: BatchOperationDeletionSchema,
    resetOperation: BatchOperationResetSchema,
    updateWorkflowOptionsOperation: BatchOperationUpdateWorkflowExecutionOptionsSchema,
    unpauseActivitiesOperation: BatchOperationUnpauseActivitiesSchema,
    resetActivitiesOperation: BatchOperationResetActivitiesSchema,
    updateActivityOptionsOperation: BatchOperationUpdateActivityOptionsSchema,
  }),
)

export type StartBatchOperationRequest = v.InferOutput<typeof StartBatchOperationRequestSchema>

export const StartBatchOperationResponseSchema = v.partial(v.object({}))

export type StartBatchOperationResponse = v.InferOutput<typeof StartBatchOperationResponseSchema>

export const StartNexusOperationExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for this caller-side start request. Typically UUIDv4.\n StartOperation requests sent to the handler will use a server-generated request ID.',
      ),
    ),
    operationId: v.pipe(
      v.string(),
      v.description(
        'Identifier for this operation. This is a caller-side ID, distinct from any internal\n operation identifiers generated by the handler. Must be unique among operations in the\n same namespace, subject to the rules imposed by id_reuse_policy and id_conflict_policy.',
      ),
    ),
    endpoint: v.pipe(
      v.string(),
      v.description("Endpoint name, resolved to a URL via the cluster's endpoint registry."),
    ),
    service: v.pipe(v.string(), v.description('Service name.')),
    operation: v.pipe(v.string(), v.description('Operation name.')),
    scheduleToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Schedule-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for operation completion.\n Calls are retried internally by the server.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    scheduleToStartTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Schedule-to-start timeout for this operation.\n Indicates how long the caller is willing to wait for the operation to be started (or completed if synchronous)\n by the handler.\n If not set or zero, no schedule-to-start timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    startToCloseTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Start-to-close timeout for this operation.\n Indicates how long the caller is willing to wait for an asynchronous operation to complete after it has been\n started. Synchronous operations ignore this timeout.\n If not set or zero, no start-to-close timeout is enforced.\n (-- api-linter: core::0140::prepositions=disabled\n     aip.dev/not-precedent: "to" is used to indicate interval. --)',
      ),
    ),
    input: v.pipe(
      PayloadSchema,
      v.description('Serialized input to the operation. Passed as the request payload.'),
    ),
    idReusePolicy: v.pipe(
      v.picklist([
        'NEXUS_OPERATION_ID_REUSE_POLICY_UNSPECIFIED',
        'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'NEXUS_OPERATION_ID_REUSE_POLICY_REJECT_DUPLICATE',
      ]),
      v.description(
        'Defines whether to allow re-using the operation id from a previously *closed* operation.\n The default policy is NEXUS_OPERATION_ID_REUSE_POLICY_ALLOW_DUPLICATE.',
      ),
    ),
    idConflictPolicy: v.pipe(
      v.picklist([
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_UNSPECIFIED',
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL',
        'NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING',
      ]),
      v.description(
        'Defines how to resolve an operation id conflict with a *running* operation.\n The default policy is NEXUS_OPERATION_ID_CONFLICT_POLICY_FAIL.',
      ),
    ),
    searchAttributes: v.pipe(
      SearchAttributesSchema,
      v.description('Search attributes for indexing.'),
    ),
    nexusHeader: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Header to attach to the Nexus request.\n Users are responsible for encrypting sensitive data in this header as it is stored in workflow history and\n transmitted to external services as-is.\n This is useful for propagating tracing information.\n Note these headers are not the same as Temporal headers on internal activities and child workflows, these are\n transmitted to Nexus operations that may be external and are not traditional payloads.',
      ),
    ),
    userMetadata: v.pipe(
      UserMetadataSchema,
      v.description(
        'Metadata for use by user interfaces to display the fixed as-of-start summary and details of the operation.',
      ),
    ),
  }),
)

export type StartNexusOperationExecutionRequest = v.InferOutput<
  typeof StartNexusOperationExecutionRequestSchema
>

export const StartNexusOperationExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run ID of the operation that was started - or used (via NEXUS_OPERATION_ID_CONFLICT_POLICY_USE_EXISTING).',
      ),
    ),
    started: v.pipe(v.boolean(), v.description('If true, a new operation was started.')),
  }),
)

export type StartNexusOperationExecutionResponse = v.InferOutput<
  typeof StartNexusOperationExecutionResponseSchema
>

export const StartWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowId: v.string(),
    workflowType: WorkflowTypeSchema,
    taskQueue: TaskQueueSchema,
    input: v.pipe(
      PayloadsSchema,
      v.description(
        'Serialized arguments to the workflow. These are passed as arguments to the workflow function.',
      ),
    ),
    workflowExecutionTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Total workflow execution timeout including retries and continue as new.'),
    ),
    workflowRunTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow run.'),
    ),
    workflowTaskTimeout: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description('Timeout of a single workflow task.'),
    ),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description('A unique identifier for this start request. Typically UUIDv4.'),
    ),
    workflowIdReusePolicy: v.pipe(
      v.picklist([
        'WORKFLOW_ID_REUSE_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE_FAILED_ONLY',
        'WORKFLOW_ID_REUSE_POLICY_REJECT_DUPLICATE',
        'WORKFLOW_ID_REUSE_POLICY_TERMINATE_IF_RUNNING',
      ]),
      v.description(
        'Defines whether to allow re-using the workflow id from a previously *closed* workflow.\n The default policy is WORKFLOW_ID_REUSE_POLICY_ALLOW_DUPLICATE.\n\n See `workflow_id_conflict_policy` for handling a workflow id duplication with a *running* workflow.',
      ),
    ),
    workflowIdConflictPolicy: v.pipe(
      v.picklist([
        'WORKFLOW_ID_CONFLICT_POLICY_UNSPECIFIED',
        'WORKFLOW_ID_CONFLICT_POLICY_FAIL',
        'WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING',
        'WORKFLOW_ID_CONFLICT_POLICY_TERMINATE_EXISTING',
      ]),
      v.description(
        'Defines how to resolve a workflow id conflict with a *running* workflow.\n The default policy is WORKFLOW_ID_CONFLICT_POLICY_FAIL.\n\n See `workflow_id_reuse_policy` for handling a workflow id duplication with a *closed* workflow.',
      ),
    ),
    retryPolicy: v.pipe(
      RetryPolicySchema,
      v.description(
        'The retry policy for the workflow. Will never exceed `workflow_execution_timeout`.',
      ),
    ),
    cronSchedule: v.pipe(
      v.string(),
      v.description('See https://docs.temporal.io/docs/content/what-is-a-temporal-cron-job/'),
    ),
    memo: MemoSchema,
    searchAttributes: SearchAttributesSchema,
    header: HeaderSchema,
    requestEagerExecution: v.pipe(
      v.boolean(),
      v.description(
        'Request to get the first workflow task inline in the response bypassing matching service and worker polling.\n If set to `true` the caller is expected to have a worker available and capable of processing the task.\n The returned task will be marked as started and is expected to be completed by the specified\n `workflow_task_timeout`.',
      ),
    ),
    continuedFailure: v.pipe(
      FailureSchema,
      v.description(
        'These values will be available as ContinuedFailure and LastCompletionResult in the\n WorkflowExecutionStarted event and through SDKs. The are currently only used by the\n server itself (for the schedules feature) and are not intended to be exposed in\n StartWorkflowExecution.',
      ),
    ),
    lastCompletionResult: PayloadsSchema,
    workflowStartDelay: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'Time to wait before dispatching the first workflow task. Cannot be used with `cron_schedule`.\n If the workflow gets a signal before the delay, a workflow task will be dispatched and the rest\n of the delay will be ignored.',
      ),
    ),
    completionCallbacks: v.pipe(
      v.array(CallbackSchema),
      v.description(
        "Callbacks to be called by the server when this workflow reaches a terminal state.\n If the workflow continues-as-new, these callbacks will be carried over to the new execution.\n Callback addresses must be whitelisted in the server's dynamic configuration.",
      ),
    ),
    userMetadata: v.pipe(
      UserMetadataSchema,
      v.description(
        'Metadata on the workflow if it is started. This is carried over to the WorkflowExecutionInfo\n for use by user interfaces to display the fixed as-of-start summary and details of the\n workflow.',
      ),
    ),
    links: v.pipe(v.array(LinkSchema), v.description('Links to be associated with the workflow.')),
    versioningOverride: v.pipe(
      VersioningOverrideSchema,
      v.description(
        'If set, takes precedence over the Versioning Behavior sent by the SDK on Workflow Task completion.\n To unset the override after the workflow is running, use UpdateWorkflowExecutionOptions.',
      ),
    ),
    onConflictOptions: v.pipe(
      OnConflictOptionsSchema,
      v.description(
        "Defines actions to be done to the existing running workflow when the conflict policy\n WORKFLOW_ID_CONFLICT_POLICY_USE_EXISTING is used. If not set (ie., nil value) or set to a\n empty object (ie., all options with default value), it won't do anything to the existing\n running workflow. If set, it will add a history event to the running workflow.",
      ),
    ),
    priority: v.pipe(PrioritySchema, v.description('Priority metadata')),
    eagerWorkerDeploymentOptions: v.pipe(
      WorkerDeploymentOptionsSchema,
      v.description(
        'Deployment Options of the worker who will process the eager task. Passed when `request_eager_execution=true`.',
      ),
    ),
    timeSkippingConfig: v.pipe(
      TimeSkippingConfigSchema,
      v.description('Time-skipping configuration. If not set, time skipping is disabled.'),
    ),
  }),
)

export type StartWorkflowExecutionRequest = v.InferOutput<
  typeof StartWorkflowExecutionRequestSchema
>

export const StartWorkflowExecutionResponseSchema = v.partial(
  v.object({
    runId: v.pipe(
      v.string(),
      v.description(
        'The run id of the workflow that was started - or used (via WorkflowIdConflictPolicy USE_EXISTING).',
      ),
    ),
    started: v.pipe(v.boolean(), v.description('If true, a new workflow was started.')),
    status: v.pipe(
      v.picklist([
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
      v.description(
        'Current execution status of the workflow. Typically remains WORKFLOW_EXECUTION_STATUS_RUNNING\n unless a de-dupe occurs or in specific scenarios handled within the ExecuteMultiOperation (refer to its docs).',
      ),
    ),
    eagerWorkflowTask: v.pipe(
      PollWorkflowTaskQueueResponseSchema,
      v.description(
        'When `request_eager_execution` is set on the `StartWorkflowExecutionRequest`, the server - if supported - will\n return the first workflow task to be eagerly executed.\n The caller is expected to have a worker available to process the task.',
      ),
    ),
    link: v.pipe(LinkSchema, v.description('Link to the workflow event.')),
  }),
)

export type StartWorkflowExecutionResponse = v.InferOutput<
  typeof StartWorkflowExecutionResponseSchema
>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
        ),
      ),
      details: v.pipe(
        v.array(GoogleProtobufAnySchema),
        v.description(
          'A list of messages that carry the error details.  There is a common set of message types for APIs to use.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const StopBatchOperationRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace that contains the batch operation')),
    jobId: v.pipe(v.string(), v.description('Batch job id')),
    reason: v.pipe(v.string(), v.description('Reason to stop a batch operation')),
    identity: v.pipe(v.string(), v.description('Identity of the operator')),
  }),
)

export type StopBatchOperationRequest = v.InferOutput<typeof StopBatchOperationRequestSchema>

export const StopBatchOperationResponseSchema = v.partial(v.object({}))

export type StopBatchOperationResponse = v.InferOutput<typeof StopBatchOperationResponseSchema>

export const TerminateActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    activityId: v.string(),
    runId: v.pipe(
      v.string(),
      v.description('Activity run ID, targets the latest run if run_id is empty.'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client.')),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe termination requests.')),
    reason: v.pipe(
      v.string(),
      v.description(
        "Reason for requesting the termination, recorded in in the activity's result failure outcome.",
      ),
    ),
  }),
)

export type TerminateActivityExecutionRequest = v.InferOutput<
  typeof TerminateActivityExecutionRequestSchema
>

export const TerminateActivityExecutionResponseSchema = v.partial(v.object({}))

export type TerminateActivityExecutionResponse = v.InferOutput<
  typeof TerminateActivityExecutionResponseSchema
>

export const TerminateNexusOperationExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    operationId: v.string(),
    runId: v.pipe(v.string(), v.description('Operation run ID, targets the latest run if empty.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    requestId: v.pipe(v.string(), v.description('Used to de-dupe termination requests.')),
    reason: v.pipe(
      v.string(),
      v.description(
        "Reason for requesting the termination, recorded in the operation's result failure outcome.",
      ),
    ),
  }),
)

export type TerminateNexusOperationExecutionRequest = v.InferOutput<
  typeof TerminateNexusOperationExecutionRequestSchema
>

export const TerminateNexusOperationExecutionResponseSchema = v.partial(v.object({}))

export type TerminateNexusOperationExecutionResponse = v.InferOutput<
  typeof TerminateNexusOperationExecutionResponseSchema
>

export const TerminateWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    workflowExecution: WorkflowExecutionSchema,
    reason: v.string(),
    details: v.pipe(
      PayloadsSchema,
      v.description('Serialized additional information to attach to the termination event'),
    ),
    identity: v.pipe(v.string(), v.description('The identity of the worker/client')),
    firstExecutionRunId: v.pipe(
      v.string(),
      v.description(
        'If set, this call will error if the most recent (if no run id is set on\n `workflow_execution`), or specified (if it is) workflow execution is not part of the same\n execution chain as this id.',
      ),
    ),
    links: v.pipe(
      v.array(LinkSchema),
      v.description('Links to be associated with the WorkflowExecutionTerminated event.'),
    ),
  }),
)

export type TerminateWorkflowExecutionRequest = v.InferOutput<
  typeof TerminateWorkflowExecutionRequestSchema
>

export const TerminateWorkflowExecutionResponseSchema = v.partial(v.object({}))

export type TerminateWorkflowExecutionResponse = v.InferOutput<
  typeof TerminateWorkflowExecutionResponseSchema
>

export const TriggerWorkflowRuleRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    execution: v.pipe(
      WorkflowExecutionSchema,
      v.description('Execution info of the workflow which scheduled this activity'),
    ),
    id: v.string(),
    spec: v.pipe(
      WorkflowRuleSpecSchema,
      v.description('Note: Rule ID and expiration date are not used in the trigger request.'),
    ),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request'),
    ),
  }),
)

export type TriggerWorkflowRuleRequest = v.InferOutput<typeof TriggerWorkflowRuleRequestSchema>

export const TriggerWorkflowRuleResponseSchema = v.partial(
  v.object({
    applied: v.pipe(
      v.boolean(),
      v.description(
        'True is the rule was applied, based on the rule conditions (predicate/visibility_query).',
      ),
    ),
  }),
)

export type TriggerWorkflowRuleResponse = v.InferOutput<typeof TriggerWorkflowRuleResponseSchema>

export const UnpauseActivityExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity.'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('The ID of the activity to target.')),
    runId: v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    resetAttempts: v.pipe(
      v.boolean(),
      v.description('Providing this flag will also reset the number of attempts.'),
    ),
    resetHeartbeat: v.pipe(
      v.boolean(),
      v.description('Providing this flag will also reset the heartbeat details.'),
    ),
    reason: v.pipe(v.string(), v.description('Reason to unpause the activity.')),
    jitter: v.pipe(
      v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
      v.description(
        'If set, the activity will start at a random time within the specified jitter duration.',
      ),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      ),
    ),
  }),
)

export type UnpauseActivityExecutionRequest = v.InferOutput<
  typeof UnpauseActivityExecutionRequestSchema
>

export const UnpauseActivityExecutionResponseSchema = v.partial(v.object({}))

export type UnpauseActivityExecutionResponse = v.InferOutput<
  typeof UnpauseActivityExecutionResponseSchema
>

export const UnpauseActivityRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('Namespace of the workflow which scheduled this activity.'),
      ),
      execution: v.pipe(
        WorkflowExecutionSchema,
        v.description('Execution info of the workflow which scheduled this activity'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request.'),
      ),
      id: v.pipe(v.string(), v.description('Only the activity with this ID will be unpaused.')),
      type: v.pipe(v.string(), v.description('Unpause all running activities with of this type.')),
      unpauseAll: v.pipe(v.boolean(), v.description('Unpause all running activities.')),
      resetAttempts: v.pipe(
        v.boolean(),
        v.description('Providing this flag will also reset the number of attempts.'),
      ),
      resetHeartbeat: v.pipe(
        v.boolean(),
        v.description('Providing this flag will also reset the heartbeat details.'),
      ),
      jitter: v.pipe(
        v.pipe(v.string(), v.regex(/^-?(?:0|[1-9][0-9]{0,11})(?:\.[0-9]{1,9})?s$/)),
        v.description(
          'If set, the activity will start at a random time within the specified jitter duration.',
        ),
      ),
    }),
  ),
  v.description('Deprecated. Use `UnpauseActivityExecutionRequest`.'),
)

export type UnpauseActivityRequest = v.InferOutput<typeof UnpauseActivityRequestSchema>

export const UnpauseActivityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Deprecated. Use `UnpauseActivityExecutionResponse`.'),
)

export type UnpauseActivityResponse = v.InferOutput<typeof UnpauseActivityResponseSchema>

export const UnpauseWorkflowExecutionRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace of the workflow to unpause.')),
    workflowId: v.pipe(
      v.string(),
      v.description('ID of the workflow execution to be paused. Required.'),
    ),
    runId: v.pipe(
      v.string(),
      v.description(
        'Run ID of the workflow execution to be paused. Optional. If not provided, the current run of the workflow will be paused.',
      ),
    ),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    reason: v.pipe(v.string(), v.description('Reason to unpause the workflow execution.')),
    requestId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for this unpause request for idempotence. Typically UUIDv4.',
      ),
    ),
  }),
)

export type UnpauseWorkflowExecutionRequest = v.InferOutput<
  typeof UnpauseWorkflowExecutionRequestSchema
>

export const UnpauseWorkflowExecutionResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response to a successful UnpauseWorkflowExecution request.'),
)

export type UnpauseWorkflowExecutionResponse = v.InferOutput<
  typeof UnpauseWorkflowExecutionResponseSchema
>

export const UpdateActivityExecutionOptionsRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(
      v.string(),
      v.description('Namespace of the workflow which scheduled this activity'),
    ),
    workflowId: v.pipe(
      v.string(),
      v.description(
        'If provided, targets a workflow activity for the given workflow ID.\n If empty, targets a standalone activity.',
      ),
    ),
    activityId: v.pipe(v.string(), v.description('The ID of the activity to target.')),
    runId: v.pipe(v.string(), v.description('Run ID of the workflow or standalone activity.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request'),
    ),
    activityOptions: v.pipe(
      ActivityOptionsSchema,
      v.description('Activity options. Partial updates are accepted and controlled by update_mask'),
    ),
    updateMask: v.pipe(
      v.string(),
      v.description('Controls which fields from `activity_options` will be applied'),
    ),
    restoreOriginal: v.pipe(
      v.boolean(),
      v.description(
        'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
      ),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description(
        'Resource ID for routing. Contains "workflow:{workflow_id}" for workflow activities or "activity:{activity_id}" for standalone activities.',
      ),
    ),
  }),
)

export type UpdateActivityExecutionOptionsRequest = v.InferOutput<
  typeof UpdateActivityExecutionOptionsRequestSchema
>

export const UpdateActivityExecutionOptionsResponseSchema = v.partial(
  v.object({
    activityOptions: v.pipe(
      ActivityOptionsSchema,
      v.description('Activity options after an update'),
    ),
  }),
)

export type UpdateActivityExecutionOptionsResponse = v.InferOutput<
  typeof UpdateActivityExecutionOptionsResponseSchema
>

export const UpdateActivityOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(
        v.string(),
        v.description('Namespace of the workflow which scheduled this activity'),
      ),
      execution: v.pipe(
        WorkflowExecutionSchema,
        v.description('Execution info of the workflow which scheduled this activity'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('The identity of the client who initiated this request'),
      ),
      activityOptions: v.pipe(
        ActivityOptionsSchema,
        v.description(
          'Activity options. Partial updates are accepted and controlled by update_mask',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description('Controls which fields from `activity_options` will be applied'),
      ),
      id: v.pipe(v.string(), v.description('Only activity with this ID will be updated.')),
      type: v.pipe(v.string(), v.description('Update all running activities of this type.')),
      matchAll: v.pipe(v.boolean(), v.description('Update all running activities.')),
      restoreOriginal: v.pipe(
        v.boolean(),
        v.description(
          'If set, the activity options will be restored to the default.\n Default options are then options activity was created with.\n They are part of the first schedule event.\n This flag cannot be combined with any other option; if you supply\n restore_original together with other options, the request will be rejected.',
        ),
      ),
    }),
  ),
  v.description(
    'NOTE: keep in sync with temporal.api.batch.v1.BatchOperationUpdateActivityOptions\n Deprecated. Use `UpdateActivityExecutionOptionsRequest`.',
  ),
)

export type UpdateActivityOptionsRequest = v.InferOutput<typeof UpdateActivityOptionsRequestSchema>

export const UpdateActivityOptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      activityOptions: v.pipe(
        ActivityOptionsSchema,
        v.description('Activity options after an update'),
      ),
    }),
  ),
  v.description('Deprecated. Use `UpdateActivityExecutionOptionsResponse`.'),
)

export type UpdateActivityOptionsResponse = v.InferOutput<
  typeof UpdateActivityOptionsResponseSchema
>

export const UpdateNamespaceInfoSchema = v.partial(
  v.object({
    description: v.string(),
    ownerEmail: v.string(),
    data: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'A key-value map for any customized purpose.\n If data already exists on the namespace,\n this will merge with the existing key values.',
      ),
    ),
    state: v.pipe(
      v.picklist([
        'NAMESPACE_STATE_UNSPECIFIED',
        'NAMESPACE_STATE_REGISTERED',
        'NAMESPACE_STATE_DEPRECATED',
        'NAMESPACE_STATE_DELETED',
      ]),
      v.description(
        'New namespace state, server will reject if transition is not allowed.\n Allowed transitions are:\n  Registered -> [ Deleted | Deprecated | Handover ]\n  Handover -> [ Registered ]\n Default is NAMESPACE_STATE_UNSPECIFIED which is do not change state.',
      ),
    ),
  }),
)

export type UpdateNamespaceInfo = v.InferOutput<typeof UpdateNamespaceInfoSchema>

export const UpdateNamespaceRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    updateInfo: UpdateNamespaceInfoSchema,
    config: NamespaceConfigSchema,
    replicationConfig: NamespaceReplicationConfigSchema,
    securityToken: v.string(),
    deleteBadBinary: v.string(),
    promoteNamespace: v.pipe(
      v.boolean(),
      v.description(
        'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
      ),
    ),
  }),
)

export type UpdateNamespaceRequest = v.InferOutput<typeof UpdateNamespaceRequestSchema>

export const UpdateNamespaceResponseSchema = v.partial(
  v.object({
    namespaceInfo: NamespaceInfoSchema,
    config: NamespaceConfigSchema,
    replicationConfig: NamespaceReplicationConfigSchema,
    failoverVersion: v.string(),
    isGlobalNamespace: v.boolean(),
  }),
)

export type UpdateNamespaceResponse = v.InferOutput<typeof UpdateNamespaceResponseSchema>

export const UpdateNexusEndpointRequestSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Server-generated unique endpoint ID.')),
    version: v.pipe(
      v.string(),
      v.description('Data version for this endpoint. Must match current version.'),
    ),
    spec: EndpointSpecSchema,
  }),
)

export type UpdateNexusEndpointRequest = v.InferOutput<typeof UpdateNexusEndpointRequestSchema>

export const UpdateNexusEndpointResponseSchema = v.partial(
  v.object({
    endpoint: v.pipe(
      EndpointSchema,
      v.description(
        'Data post acceptance. Can be used to issue additional updates to this record.',
      ),
    ),
  }),
)

export type UpdateNexusEndpointResponse = v.InferOutput<typeof UpdateNexusEndpointResponseSchema>

export const UpdateRefSchema = v.pipe(
  v.partial(v.object({ workflowExecution: WorkflowExecutionSchema, updateId: v.string() })),
  v.description('The data needed by a client to refer to a previously invoked Workflow Update.'),
)

export type UpdateRef = v.InferOutput<typeof UpdateRefSchema>

export const UpdateScheduleRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('The namespace of the schedule to update.')),
    scheduleId: v.pipe(v.string(), v.description('The id of the schedule to update.')),
    schedule: v.pipe(
      ScheduleSchema,
      v.description(
        'The new schedule. The four main fields of the schedule (spec, action,\n policies, state) are replaced completely by the values in this message.',
      ),
    ),
    conflictToken: v.pipe(
      v.string(),
      v.description(
        'This can be the value of conflict_token from a DescribeScheduleResponse,\n which will cause this request to fail if the schedule has been modified\n between the Describe and this Update.\n If missing, the schedule will be updated unconditionally.',
      ),
    ),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    requestId: v.pipe(
      v.string(),
      v.description(
        'A unique identifier for this update request for idempotence. Typically UUIDv4.',
      ),
    ),
    searchAttributes: v.pipe(
      SearchAttributesSchema,
      v.description(
        'Schedule search attributes to be updated.\n Do not set this field if you do not want to update the search attributes.\n A non-null empty object will set the search attributes to an empty map.\n Note: you cannot only update the search attributes with `UpdateScheduleRequest`,\n you must also set the `schedule` field; otherwise, it will unset the schedule.',
      ),
    ),
    memo: v.pipe(
      MemoSchema,
      v.description(
        'Schedule memo to replace. If set, replaces the entire memo.\n Do not set this field if you do not want to update the memo.\n A non-null empty object will clear the memo.',
      ),
    ),
  }),
)

export type UpdateScheduleRequest = v.InferOutput<typeof UpdateScheduleRequestSchema>

export const UpdateScheduleResponseSchema = v.partial(v.object({}))

export type UpdateScheduleResponse = v.InferOutput<typeof UpdateScheduleResponseSchema>

export const UpdateTaskQueueConfigRequestRateLimitUpdateSchema = v.partial(
  v.object({
    rateLimit: v.pipe(RateLimitSchema, v.description('Rate Limit to be updated')),
    reason: v.pipe(v.string(), v.description('Reason for why the rate limit was set.')),
  }),
)

export type UpdateTaskQueueConfigRequestRateLimitUpdate = v.InferOutput<
  typeof UpdateTaskQueueConfigRequestRateLimitUpdateSchema
>

export const UpdateTaskQueueConfigRequestSchema = v.partial(
  v.object({
    namespace: v.string(),
    identity: v.string(),
    taskQueue: v.pipe(v.string(), v.description('Selects the task queue to update.')),
    taskQueueType: v.picklist([
      'TASK_QUEUE_TYPE_UNSPECIFIED',
      'TASK_QUEUE_TYPE_WORKFLOW',
      'TASK_QUEUE_TYPE_ACTIVITY',
      'TASK_QUEUE_TYPE_NEXUS',
    ]),
    updateQueueRateLimit: v.pipe(
      UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
      v.description(
        'Update to queue-wide rate limit.\n If not set, this configuration is unchanged.\n NOTE: A limit set by the worker is overriden; and restored again when reset.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
      ),
    ),
    updateFairnessKeyRateLimitDefault: v.pipe(
      UpdateTaskQueueConfigRequestRateLimitUpdateSchema,
      v.description(
        'Update to the default fairness key rate limit.\n If not set, this configuration is unchanged.\n If the `rate_limit` field in the `RateLimitUpdate` is missing, remove the existing rate limit.',
      ),
    ),
    setFairnessWeightOverrides: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'If set, overrides the fairness weight for each specified fairness key.\n Fairness keys not listed in this map will keep their existing overrides (if any).',
      ),
    ),
    unsetFairnessWeightOverrides: v.pipe(
      v.array(v.string()),
      v.description(
        'If set, removes any existing fairness weight overrides for each specified fairness key.\n Fairness weights for corresponding keys fall back to the values set during task creation (if any),\n or to the default weight of 1.0.',
      ),
    ),
  }),
)

export type UpdateTaskQueueConfigRequest = v.InferOutput<typeof UpdateTaskQueueConfigRequestSchema>

export const UpdateTaskQueueConfigResponseSchema = v.partial(
  v.object({ config: TaskQueueConfigSchema }),
)

export type UpdateTaskQueueConfigResponse = v.InferOutput<
  typeof UpdateTaskQueueConfigResponseSchema
>

export const UpdateWorkerConfigRequestSchema = v.partial(
  v.object({
    namespace: v.pipe(v.string(), v.description('Namespace this worker belongs to.')),
    identity: v.pipe(
      v.string(),
      v.description('The identity of the client who initiated this request.'),
    ),
    reason: v.pipe(
      v.string(),
      v.description('Reason for sending worker command, can be used for audit purpose.'),
    ),
    workerConfig: v.pipe(
      WorkerConfigSchema,
      v.description(
        'Partial updates are accepted and controlled by update_mask.\n The worker configuration to set.',
      ),
    ),
    updateMask: v.pipe(
      v.string(),
      v.description('Controls which fields from `worker_config` will be applied'),
    ),
    selector: v.pipe(
      WorkerSelectorSchema,
      v.description('Defines which workers should receive this command.'),
    ),
    resourceId: v.pipe(
      v.string(),
      v.description('Resource ID for routing. Contains the worker grouping key.'),
    ),
  }),
)

export type UpdateWorkerConfigRequest = v.InferOutput<typeof UpdateWorkerConfigRequestSchema>

export const UpdateWorkerConfigResponseSchema = v.partial(
  v.object({
    workerConfig: v.pipe(
      WorkerConfigSchema,
      v.description(
        'The worker configuration. Will be returned if the command was sent to a single worker.',
      ),
    ),
  }),
)

export type UpdateWorkerConfigResponse = v.InferOutput<typeof UpdateWorkerConfigResponseSchema>

export const UpdateWorkerDeploymentVersionComputeConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
      computeConfigScalingGroups: v.pipe(
        v.record(v.string(), ComputeConfigScalingGroupUpdateSchema),
        v.description(
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
        ),
      ),
      removeComputeConfigScalingGroups: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this create request for idempotence. Typically UUIDv4.\n If a second request with the same ID is recieved, it is considered a successful no-op.\n Retrying with a different request ID for the same deployment name + build ID is an error.',
        ),
      ),
    }),
  ),
  v.description('Used to update the compute config of a Worker Deployment Version.'),
)

export type UpdateWorkerDeploymentVersionComputeConfigRequest = v.InferOutput<
  typeof UpdateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const UpdateWorkerDeploymentVersionComputeConfigResponseSchema = v.partial(v.object({}))

export type UpdateWorkerDeploymentVersionComputeConfigResponse = v.InferOutput<
  typeof UpdateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const UpdateWorkerDeploymentVersionMetadataRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      version: v.pipe(v.string(), v.description('Deprecated. Use `deployment_version`.')),
      deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
      upsertEntries: v.record(v.string(), PayloadSchema),
      removeEntries: v.pipe(
        v.array(v.string()),
        v.description('List of keys to remove from the metadata.'),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
    }),
  ),
  v.description('Used to update the user-defined metadata of a Worker Deployment Version.'),
)

export type UpdateWorkerDeploymentVersionMetadataRequest = v.InferOutput<
  typeof UpdateWorkerDeploymentVersionMetadataRequestSchema
>

export const UpdateWorkerDeploymentVersionMetadataResponseSchema = v.partial(
  v.object({
    metadata: v.pipe(
      VersionMetadataSchema,
      v.description('Full metadata after performing the update.'),
    ),
  }),
)

export type UpdateWorkerDeploymentVersionMetadataResponse = v.InferOutput<
  typeof UpdateWorkerDeploymentVersionMetadataResponseSchema
>

export const UpdateWorkflowExecutionOptionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(v.string(), v.description('The namespace name of the target Workflow.')),
      workflowExecution: v.pipe(
        WorkflowExecutionSchema,
        v.description(
          'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
        ),
      ),
      workflowExecutionOptions: v.pipe(
        WorkflowExecutionOptionsSchema,
        v.description(
          'Workflow Execution options. Partial updates are accepted and controlled by update_mask.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Controls which fields from `workflow_execution_options` will be applied.\n To unset a field, set it to null and use the update mask to indicate that it should be mutated.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
    }),
  ),
  v.description(
    'Keep the parameters in sync with:\n   - temporal.api.batch.v1.BatchOperationUpdateWorkflowExecutionOptions.\n   - temporal.api.workflow.v1.PostResetOperation.UpdateWorkflowOptions.',
  ),
)

export type UpdateWorkflowExecutionOptionsRequest = v.InferOutput<
  typeof UpdateWorkflowExecutionOptionsRequestSchema
>

export const UpdateWorkflowExecutionOptionsResponseSchema = v.partial(
  v.object({
    workflowExecutionOptions: v.pipe(
      WorkflowExecutionOptionsSchema,
      v.description('Workflow Execution options after update.'),
    ),
  }),
)

export type UpdateWorkflowExecutionOptionsResponse = v.InferOutput<
  typeof UpdateWorkflowExecutionOptionsResponseSchema
>

export const WaitPolicySchema = v.pipe(
  v.partial(
    v.object({
      lifecycleStage: v.pipe(
        v.picklist([
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
          'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
        ]),
        v.description(
          'Indicates the Update lifecycle stage that the Update must reach before\n API call is returned.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.',
        ),
      ),
    }),
  ),
  v.description("Specifies client's intent to wait for Update results."),
)

export type WaitPolicy = v.InferOutput<typeof WaitPolicySchema>

export const UpdateWorkflowExecutionRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.pipe(v.string(), v.description('The namespace name of the target Workflow.')),
      workflowExecution: v.pipe(
        WorkflowExecutionSchema,
        v.description(
          'The target Workflow Id and (optionally) a specific Run Id thereof.\n (-- api-linter: core::0203::optional=disabled\n     aip.dev/not-precedent: false positive triggered by the word "optional" --)',
        ),
      ),
      firstExecutionRunId: v.pipe(
        v.string(),
        v.description(
          'If set, this call will error if the most recent (if no Run Id is set on\n `workflow_execution`), or specified (if it is) Workflow Execution is not\n part of the same execution chain as this Id.',
        ),
      ),
      waitPolicy: v.pipe(
        WaitPolicySchema,
        v.description(
          "Specifies client's intent to wait for Update results.\n NOTE: This field works together with API call timeout which is limited by\n server timeout (maximum wait time). If server timeout is expired before\n user specified timeout, API call returns even if specified stage is not reached.\n Actual reached stage will be included in the response.",
        ),
      ),
      request: v.pipe(
        RequestSchema,
        v.description(
          'The request information that will be delivered all the way down to the\n Workflow Execution.',
        ),
      ),
    }),
  ),
  v.description(
    "(-- api-linter: core::0134=disabled\n     aip.dev/not-precedent: Update RPCs don't follow Google API format. --)",
  ),
)

export type UpdateWorkflowExecutionRequest = v.InferOutput<
  typeof UpdateWorkflowExecutionRequestSchema
>

export const UpdateWorkflowExecutionResponseSchema = v.partial(
  v.object({
    updateRef: v.pipe(
      UpdateRefSchema,
      v.description('Enough information for subsequent poll calls if needed. Never null.'),
    ),
    outcome: v.pipe(
      OutcomeSchema,
      v.description(
        'The outcome of the Update if and only if the Workflow Update\n has completed. If this response is being returned before the Update has\n completed then this field will not be set.',
      ),
    ),
    stage: v.pipe(
      v.picklist([
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED',
        'UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED',
      ]),
      v.description(
        "The most advanced lifecycle stage that the Update is known to have\n reached, where lifecycle stages are ordered\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_UNSPECIFIED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ADMITTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_ACCEPTED <\n UPDATE_WORKFLOW_EXECUTION_LIFECYCLE_STAGE_COMPLETED.\n UNSPECIFIED will be returned if and only if the server's maximum wait\n time was reached before the Update reached the stage specified in the\n request WaitPolicy, and before the context deadline expired; clients may\n may then retry the call as needed.",
      ),
    ),
  }),
)

export type UpdateWorkflowExecutionResponse = v.InferOutput<
  typeof UpdateWorkflowExecutionResponseSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      namespace: v.string(),
      deploymentVersion: v.pipe(WorkerDeploymentVersionSchema, v.description('Required.')),
      computeConfigScalingGroups: v.pipe(
        v.record(v.string(), ComputeConfigScalingGroupUpdateSchema),
        v.description(
          'Optional. Contains the compute config scaling groups to add or update for the Worker\n Deployment.',
        ),
      ),
      removeComputeConfigScalingGroups: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. Contains the compute config scaling groups to remove from the Worker Deployment.',
        ),
      ),
      identity: v.pipe(
        v.string(),
        v.description('Optional. The identity of the client who initiated this request.'),
      ),
    }),
  ),
  v.description(
    'Used to validate the compute config without attaching it to a Worker Deployment Version.',
  ),
)

export type ValidateWorkerDeploymentVersionComputeConfigRequest = v.InferOutput<
  typeof ValidateWorkerDeploymentVersionComputeConfigRequestSchema
>

export const ValidateWorkerDeploymentVersionComputeConfigResponseSchema = v.partial(v.object({}))

export type ValidateWorkerDeploymentVersionComputeConfigResponse = v.InferOutput<
  typeof ValidateWorkerDeploymentVersionComputeConfigResponseSchema
>

export const getApiV1ClusterInfoHandler = defineHandler({ response: GetClusterInfoResponseSchema })

export const getApiV1NamespacesHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      'namespaceFilter.includeDeleted': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListNamespacesResponseSchema,
})

export const postApiV1NamespacesHandler = defineHandler({
  json: RegisterNamespaceRequestSchema,
  response: RegisterNamespaceResponseSchema,
})

export const getApiV1NamespacesNamespaceHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      id: v.string(),
      weakConsistency: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: DescribeNamespaceResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListActivityExecutionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: PauseActivityRequestSchema,
  response: PauseActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: ResetActivityRequestSchema,
  response: ResetActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UnpauseActivityRequestSchema,
  response: UnpauseActivityResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateActivityOptionsRequestSchema,
  response: UpdateActivityOptionsResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      includeInput: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeOutcome: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      longPollToken: v.string(),
    }),
  ),
  response: DescribeActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: StartActivityExecutionRequestSchema,
  response: StartActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RequestCancelActivityExecutionRequestSchema,
  response: RequestCancelActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RespondActivityTaskCompletedByIdRequestSchema,
  response: RespondActivityTaskCompletedByIdResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RespondActivityTaskFailedByIdRequestSchema,
  response: RespondActivityTaskFailedByIdResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RecordActivityTaskHeartbeatByIdRequestSchema,
  response: RecordActivityTaskHeartbeatByIdResponseSchema,
})

export const getApiV1NamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  query: v.partial(v.object({ runId: v.string() })),
  response: PollActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: PauseActivityExecutionRequestSchema,
  response: PauseActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: ResetActivityExecutionRequestSchema,
  response: ResetActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), activityId: v.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: TerminateActivityExecutionRequestSchema,
  response: TerminateActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: UnpauseActivityExecutionRequestSchema,
  response: UnpauseActivityExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: UpdateActivityExecutionOptionsRequestSchema,
  response: UpdateActivityExecutionOptionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskCompletedRequestSchema,
  response: RespondActivityTaskCompletedResponseSchema,
})

export const getApiV1NamespacesNamespaceActivityCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountActivityExecutionsResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityFailHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskFailedRequestSchema,
  response: RespondActivityTaskFailedResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RecordActivityTaskHeartbeatRequestSchema,
  response: RecordActivityTaskHeartbeatResponseSchema,
})

export const postApiV1NamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskCanceledRequestSchema,
  response: RespondActivityTaskCanceledResponseSchema,
})

export const getApiV1NamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListArchivedWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
    }),
  ),
  response: ListBatchOperationsResponseSchema,
})

export const getApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  response: DescribeBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  json: StartBatchOperationRequestSchema,
  response: StartBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  json: StopBatchOperationRequestSchema,
  response: StopBatchOperationResponseSchema,
})

export const postApiV1NamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'deployment.series_name': v.string() }),
    json: SetCurrentDeploymentRequestSchema,
    response: SetCurrentDeploymentResponseSchema,
  })

export const getApiV1NamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), seriesName: v.string() }),
  response: GetCurrentDeploymentResponseSchema,
})

export const getApiV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      seriesName: v.string(),
    }),
  ),
  response: ListDeploymentsResponseSchema,
})

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment.series_name': v.string(),
      'deployment.build_id': v.string(),
    }),
    query: v.partial(
      v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
    ),
    response: DescribeDeploymentResponseSchema,
  })

export const getApiV1NamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment.series_name': v.string(),
      'deployment.build_id': v.string(),
    }),
    query: v.partial(
      v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
    ),
    response: GetDeploymentReachabilityResponseSchema,
  })

export const getApiV1NamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountNexusOperationExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListNexusOperationExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      includeInput: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeOutcome: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      longPollToken: v.string(),
    }),
  ),
  response: DescribeNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  json: StartNexusOperationExecutionRequestSchema,
  response: StartNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  json: RequestCancelNexusOperationExecutionRequestSchema,
  response: RequestCancelNexusOperationExecutionResponseSchema,
})

export const getApiV1NamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      waitStage: v.picklist([
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ]),
    }),
  ),
  response: PollNexusOperationExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler(
  {
    param: v.object({ namespace: v.string(), operationId: v.string() }),
    json: TerminateNexusOperationExecutionRequestSchema,
    response: TerminateNexusOperationExecutionResponseSchema,
  },
)

export const getApiV1NamespacesNamespaceScheduleCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountSchedulesResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      maximumPageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListSchedulesResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  response: DescribeScheduleResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: CreateScheduleRequestSchema,
  response: CreateScheduleResponseSchema,
})

export const deleteApiV1NamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  query: v.partial(v.object({ identity: v.string() })),
  response: DeleteScheduleResponseSchema,
})

export const getApiV1NamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ListScheduleMatchingTimesResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: PatchScheduleRequestSchema,
  response: PatchScheduleResponseSchema,
})

export const postApiV1NamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: UpdateScheduleRequestSchema,
  response: UpdateScheduleResponseSchema,
})

export const getApiV1NamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  response: ListSearchAttributesResponseSchema,
})

export const postApiV1NamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: v.object({ namespace: v.string(), taskQueue: v.string() }),
  json: UpdateTaskQueueConfigRequestSchema,
  response: UpdateTaskQueueConfigResponseSchema,
})

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), taskQueue: v.string() }),
    query: v.partial(
      v.object({
        maxSets: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    response: GetWorkerBuildIdCompatibilityResponseSchema,
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), taskQueue: v.string() }),
    response: GetWorkerVersioningRulesResponseSchema,
  })

export const getApiV1NamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'task_queue.name': v.string() }),
  query: v.partial(
    v.object({
      'taskQueue.name': v.string(),
      'taskQueue.kind': v.picklist([
        'TASK_QUEUE_KIND_UNSPECIFIED',
        'TASK_QUEUE_KIND_NORMAL',
        'TASK_QUEUE_KIND_STICKY',
        'TASK_QUEUE_KIND_WORKER_COMMANDS',
      ]),
      'taskQueue.normalName': v.string(),
      taskQueueType: v.picklist([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
      reportStats: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      reportConfig: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeTaskQueueStatus: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      apiMode: v.picklist([
        'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED',
        'DESCRIBE_TASK_QUEUE_MODE_ENHANCED',
      ]),
      'versions.buildIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'versions.unversioned': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'versions.allActive': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      taskQueueTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
      ),
      reportPollers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      reportTaskReachability: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: DescribeTaskQueueResponseSchema,
})

export const postApiV1NamespacesNamespaceUpdateHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateNamespaceRequestSchema,
  response: UpdateNamespaceResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'deployment_version.deployment_name': v.string() }),
    json: CreateWorkerDeploymentVersionRequestSchema,
    response: CreateWorkerDeploymentVersionResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    query: v.partial(
      v.object({
        version: v.string(),
        'deploymentVersion.buildId': v.string(),
        'deploymentVersion.deploymentName': v.string(),
        reportTaskQueueStats: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: DescribeWorkerDeploymentVersionResponseSchema,
  })

export const deleteApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    query: v.partial(
      v.object({
        version: v.string(),
        'deploymentVersion.buildId': v.string(),
        'deploymentVersion.deploymentName': v.string(),
        skipDrainage: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        identity: v.string(),
      }),
    ),
    response: DeleteWorkerDeploymentVersionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: UpdateWorkerDeploymentVersionMetadataRequestSchema,
    response: UpdateWorkerDeploymentVersionMetadataResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
    }),
  ),
  response: ListWorkerDeploymentsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  response: DescribeWorkerDeploymentResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  json: CreateWorkerDeploymentRequestSchema,
  response: CreateWorkerDeploymentResponseSchema,
})

export const deleteApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  query: v.partial(v.object({ identity: v.string() })),
  response: DeleteWorkerDeploymentResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentCurrentVersionRequestSchema,
    response: SetWorkerDeploymentCurrentVersionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentManagerRequestSchema,
    response: SetWorkerDeploymentManagerResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentRampingVersionRequestSchema,
    response: SetWorkerDeploymentRampingVersionResponseSchema,
  })

export const getApiV1NamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      buildIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      taskQueues: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      reachability: v.picklist([
        'TASK_REACHABILITY_UNSPECIFIED',
        'TASK_REACHABILITY_NEW_WORKFLOWS',
        'TASK_REACHABILITY_EXISTING_WORKFLOWS',
        'TASK_REACHABILITY_OPEN_WORKFLOWS',
        'TASK_REACHABILITY_CLOSED_WORKFLOWS',
      ]),
    }),
  ),
  response: GetWorkerTaskReachabilityResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkersHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
      includeSystemWorkers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListWorkersResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: v.object({ namespace: v.string(), workerInstanceKey: v.string() }),
  response: DescribeWorkerResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: FetchWorkerConfigRequestSchema,
  response: FetchWorkerConfigResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RecordWorkerHeartbeatRequestSchema,
  response: RecordWorkerHeartbeatResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateWorkerConfigRequestSchema,
  response: UpdateWorkerConfigResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ nextPageToken: v.string() })),
  response: ListWorkflowRulesResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: CreateWorkflowRuleRequestSchema,
  response: CreateWorkflowRuleResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), ruleId: v.string() }),
  response: DescribeWorkflowRuleResponseSchema,
})

export const deleteApiV1NamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), ruleId: v.string() }),
  response: DeleteWorkflowRuleResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListWorkflowExecutionsResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
  query: v.partial(v.object({ 'execution.workflowId': v.string(), 'execution.runId': v.string() })),
  response: DescribeWorkflowExecutionResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
  query: v.partial(
    v.object({
      'execution.workflowId': v.string(),
      'execution.runId': v.string(),
      maximumPageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      waitNewEvent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      historyEventFilterType: v.picklist([
        'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
        'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
        'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
      ]),
      skipArchival: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GetWorkflowExecutionHistoryResponseSchema,
})

export const getApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
    query: v.partial(
      v.object({
        'execution.workflowId': v.string(),
        'execution.runId': v.string(),
        maximumPageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        nextPageToken: v.string(),
      }),
    ),
    response: GetWorkflowExecutionHistoryReverseResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'execution.workflow_id': v.string(),
      'query.query_type': v.string(),
    }),
    json: QueryWorkflowRequestSchema,
    response: QueryWorkflowResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
    json: TriggerWorkflowRuleRequestSchema,
    response: TriggerWorkflowRuleResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: StartWorkflowExecutionRequestSchema,
  response: StartWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskCompletedByIdRequestSchema,
    response: RespondActivityTaskCompletedByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskFailedByIdRequestSchema,
    response: RespondActivityTaskFailedByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RecordActivityTaskHeartbeatByIdRequestSchema,
    response: RecordActivityTaskHeartbeatByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: PauseActivityExecutionRequestSchema,
    response: PauseActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: ResetActivityExecutionRequestSchema,
    response: ResetActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: UnpauseActivityExecutionRequestSchema,
    response: UnpauseActivityExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: UpdateActivityExecutionOptionsRequestSchema,
    response: UpdateActivityExecutionOptionsResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: PauseWorkflowExecutionRequestSchema,
  response: PauseWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), signalName: v.string() }),
    json: SignalWithStartWorkflowExecutionRequestSchema,
    response: SignalWithStartWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: UnpauseWorkflowExecutionRequestSchema,
  response: UnpauseWorkflowExecutionResponseSchema,
})

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: RequestCancelWorkflowExecutionRequestSchema,
    response: RequestCancelWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: ResetWorkflowExecutionRequestSchema,
    response: ResetWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'workflow_execution.workflow_id': v.string(),
      signalName: v.string(),
    }),
    json: SignalWorkflowExecutionRequestSchema,
    response: SignalWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: TerminateWorkflowExecutionRequestSchema,
    response: TerminateWorkflowExecutionResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: UpdateWorkflowExecutionOptionsRequestSchema,
    response: UpdateWorkflowExecutionOptionsResponseSchema,
  })

export const postApiV1NamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'workflow_execution.workflow_id': v.string(),
      'request.input.name': v.string(),
    }),
    json: UpdateWorkflowExecutionRequestSchema,
    response: UpdateWorkflowExecutionResponseSchema,
  })

export const getApiV1NexusEndpointsHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      name: v.string(),
    }),
  ),
  response: ListNexusEndpointsResponseSchema,
})

export const postApiV1NexusEndpointsHandler = defineHandler({
  json: CreateNexusEndpointRequestSchema,
  response: CreateNexusEndpointResponseSchema,
})

export const getApiV1NexusEndpointsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetNexusEndpointResponseSchema,
})

export const deleteApiV1NexusEndpointsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  response: DeleteNexusEndpointResponseSchema,
})

export const postApiV1NexusEndpointsIdUpdateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateNexusEndpointRequestSchema,
  response: UpdateNexusEndpointResponseSchema,
})

export const getApiV1SystemInfoHandler = defineHandler({ response: GetSystemInfoResponseSchema })

export const getClusterHandler = defineHandler({ response: GetClusterInfoResponseSchema })

export const getClusterNamespacesHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      'namespaceFilter.includeDeleted': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListNamespacesResponseSchema,
})

export const postClusterNamespacesHandler = defineHandler({
  json: RegisterNamespaceRequestSchema,
  response: RegisterNamespaceResponseSchema,
})

export const getClusterNamespacesNamespaceHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      id: v.string(),
      weakConsistency: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: DescribeNamespaceResponseSchema,
})

export const getClusterNamespacesNamespaceSearchAttributesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  response: ListSearchAttributesResponseSchema,
})

export const postClusterNamespacesNamespaceUpdateHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateNamespaceRequestSchema,
  response: UpdateNamespaceResponseSchema,
})

export const getClusterNexusEndpointsHandler = defineHandler({
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      name: v.string(),
    }),
  ),
  response: ListNexusEndpointsResponseSchema,
})

export const postClusterNexusEndpointsHandler = defineHandler({
  json: CreateNexusEndpointRequestSchema,
  response: CreateNexusEndpointResponseSchema,
})

export const getClusterNexusEndpointsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GetNexusEndpointResponseSchema,
})

export const deleteClusterNexusEndpointsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  response: DeleteNexusEndpointResponseSchema,
})

export const postClusterNexusEndpointsIdUpdateHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateNexusEndpointRequestSchema,
  response: UpdateNexusEndpointResponseSchema,
})

export const getNamespacesNamespaceActivitiesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListActivityExecutionsResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedPauseHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: PauseActivityRequestSchema,
  response: PauseActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedResetHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: ResetActivityRequestSchema,
  response: ResetActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UnpauseActivityRequestSchema,
  response: UnpauseActivityResponseSchema,
})

export const postNamespacesNamespaceActivitiesDeprecatedUpdateOptionsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateActivityOptionsRequestSchema,
  response: UpdateActivityOptionsResponseSchema,
})

export const getNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      includeInput: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeOutcome: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      longPollToken: v.string(),
    }),
  ),
  response: DescribeActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: StartActivityExecutionRequestSchema,
  response: StartActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdCancelHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RequestCancelActivityExecutionRequestSchema,
  response: RequestCancelActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdCompleteHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RespondActivityTaskCompletedByIdRequestSchema,
  response: RespondActivityTaskCompletedByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdFailHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RespondActivityTaskFailedByIdRequestSchema,
  response: RespondActivityTaskFailedByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RecordActivityTaskHeartbeatByIdRequestSchema,
  response: RecordActivityTaskHeartbeatByIdResponseSchema,
})

export const getNamespacesNamespaceActivitiesActivityIdOutcomeHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  query: v.partial(v.object({ runId: v.string() })),
  response: PollActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdPauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: PauseActivityExecutionRequestSchema,
  response: PauseActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdResetHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: ResetActivityExecutionRequestSchema,
  response: ResetActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdResolveAsCanceledHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: RespondActivityTaskCanceledByIdRequestSchema,
  response: RespondActivityTaskCanceledByIdResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdTerminateHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: TerminateActivityExecutionRequestSchema,
  response: TerminateActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: UnpauseActivityExecutionRequestSchema,
  response: UnpauseActivityExecutionResponseSchema,
})

export const postNamespacesNamespaceActivitiesActivityIdUpdateOptionsHandler = defineHandler({
  param: v.object({ namespace: v.string(), activityId: v.string() }),
  json: UpdateActivityExecutionOptionsRequestSchema,
  response: UpdateActivityExecutionOptionsResponseSchema,
})

export const postNamespacesNamespaceActivityCompleteHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskCompletedRequestSchema,
  response: RespondActivityTaskCompletedResponseSchema,
})

export const getNamespacesNamespaceActivityCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountActivityExecutionsResponseSchema,
})

export const postNamespacesNamespaceActivityFailHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskFailedRequestSchema,
  response: RespondActivityTaskFailedResponseSchema,
})

export const postNamespacesNamespaceActivityHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RecordActivityTaskHeartbeatRequestSchema,
  response: RecordActivityTaskHeartbeatResponseSchema,
})

export const postNamespacesNamespaceActivityResolveAsCanceledHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RespondActivityTaskCanceledRequestSchema,
  response: RespondActivityTaskCanceledResponseSchema,
})

export const getNamespacesNamespaceArchivedWorkflowsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListArchivedWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceBatchOperationsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
    }),
  ),
  response: ListBatchOperationsResponseSchema,
})

export const getNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  response: DescribeBatchOperationResponseSchema,
})

export const postNamespacesNamespaceBatchOperationsJobIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  json: StartBatchOperationRequestSchema,
  response: StartBatchOperationResponseSchema,
})

export const postNamespacesNamespaceBatchOperationsJobIdStopHandler = defineHandler({
  param: v.object({ namespace: v.string(), jobId: v.string() }),
  json: StopBatchOperationRequestSchema,
  response: StopBatchOperationResponseSchema,
})

export const postNamespacesNamespaceCurrentDeploymentDeploymentSeriesNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'deployment.series_name': v.string() }),
  json: SetCurrentDeploymentRequestSchema,
  response: SetCurrentDeploymentResponseSchema,
})

export const getNamespacesNamespaceCurrentDeploymentSeriesNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), seriesName: v.string() }),
  response: GetCurrentDeploymentResponseSchema,
})

export const getNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      seriesName: v.string(),
    }),
  ),
  response: ListDeploymentsResponseSchema,
})

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment.series_name': v.string(),
      'deployment.build_id': v.string(),
    }),
    query: v.partial(
      v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
    ),
    response: DescribeDeploymentResponseSchema,
  })

export const getNamespacesNamespaceDeploymentsDeploymentSeriesNameDeploymentBuildIdReachabilityHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment.series_name': v.string(),
      'deployment.build_id': v.string(),
    }),
    query: v.partial(
      v.object({ 'deployment.seriesName': v.string(), 'deployment.buildId': v.string() }),
    ),
    response: GetDeploymentReachabilityResponseSchema,
  })

export const getNamespacesNamespaceNexusOperationCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountNexusOperationExecutionsResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListNexusOperationExecutionsResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      includeInput: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeOutcome: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      longPollToken: v.string(),
    }),
  ),
  response: DescribeNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  json: StartNexusOperationExecutionRequestSchema,
  response: StartNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdCancelHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  json: RequestCancelNexusOperationExecutionRequestSchema,
  response: RequestCancelNexusOperationExecutionResponseSchema,
})

export const getNamespacesNamespaceNexusOperationsOperationIdPollHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  query: v.partial(
    v.object({
      runId: v.string(),
      waitStage: v.picklist([
        'NEXUS_OPERATION_WAIT_STAGE_UNSPECIFIED',
        'NEXUS_OPERATION_WAIT_STAGE_STARTED',
        'NEXUS_OPERATION_WAIT_STAGE_CLOSED',
      ]),
    }),
  ),
  response: PollNexusOperationExecutionResponseSchema,
})

export const postNamespacesNamespaceNexusOperationsOperationIdTerminateHandler = defineHandler({
  param: v.object({ namespace: v.string(), operationId: v.string() }),
  json: TerminateNexusOperationExecutionRequestSchema,
  response: TerminateNexusOperationExecutionResponseSchema,
})

export const getNamespacesNamespaceScheduleCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountSchedulesResponseSchema,
})

export const getNamespacesNamespaceSchedulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      maximumPageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListSchedulesResponseSchema,
})

export const getNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  response: DescribeScheduleResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: CreateScheduleRequestSchema,
  response: CreateScheduleResponseSchema,
})

export const deleteNamespacesNamespaceSchedulesScheduleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  query: v.partial(v.object({ identity: v.string() })),
  response: DeleteScheduleResponseSchema,
})

export const getNamespacesNamespaceSchedulesScheduleIdMatchingTimesHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  query: v.partial(
    v.object({
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ListScheduleMatchingTimesResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdPatchHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: PatchScheduleRequestSchema,
  response: PatchScheduleResponseSchema,
})

export const postNamespacesNamespaceSchedulesScheduleIdUpdateHandler = defineHandler({
  param: v.object({ namespace: v.string(), scheduleId: v.string() }),
  json: UpdateScheduleRequestSchema,
  response: UpdateScheduleResponseSchema,
})

export const postNamespacesNamespaceTaskQueuesTaskQueueUpdateConfigHandler = defineHandler({
  param: v.object({ namespace: v.string(), taskQueue: v.string() }),
  json: UpdateTaskQueueConfigRequestSchema,
  response: UpdateTaskQueueConfigResponseSchema,
})

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerBuildIdCompatibilityHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), taskQueue: v.string() }),
    query: v.partial(
      v.object({
        maxSets: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    response: GetWorkerBuildIdCompatibilityResponseSchema,
  })

export const getNamespacesNamespaceTaskQueuesTaskQueueWorkerVersioningRulesHandler = defineHandler({
  param: v.object({ namespace: v.string(), taskQueue: v.string() }),
  response: GetWorkerVersioningRulesResponseSchema,
})

export const getNamespacesNamespaceTaskQueuesTaskQueueNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'task_queue.name': v.string() }),
  query: v.partial(
    v.object({
      'taskQueue.name': v.string(),
      'taskQueue.kind': v.picklist([
        'TASK_QUEUE_KIND_UNSPECIFIED',
        'TASK_QUEUE_KIND_NORMAL',
        'TASK_QUEUE_KIND_STICKY',
        'TASK_QUEUE_KIND_WORKER_COMMANDS',
      ]),
      'taskQueue.normalName': v.string(),
      taskQueueType: v.picklist([
        'TASK_QUEUE_TYPE_UNSPECIFIED',
        'TASK_QUEUE_TYPE_WORKFLOW',
        'TASK_QUEUE_TYPE_ACTIVITY',
        'TASK_QUEUE_TYPE_NEXUS',
      ]),
      reportStats: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      reportConfig: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeTaskQueueStatus: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      apiMode: v.picklist([
        'DESCRIBE_TASK_QUEUE_MODE_UNSPECIFIED',
        'DESCRIBE_TASK_QUEUE_MODE_ENHANCED',
      ]),
      'versions.buildIds': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'versions.unversioned': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'versions.allActive': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      taskQueueTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'TASK_QUEUE_TYPE_UNSPECIFIED',
            'TASK_QUEUE_TYPE_WORKFLOW',
            'TASK_QUEUE_TYPE_ACTIVITY',
            'TASK_QUEUE_TYPE_NEXUS',
          ]),
        ),
      ),
      reportPollers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      reportTaskReachability: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: DescribeTaskQueueResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'deployment_version.deployment_name': v.string() }),
    json: CreateWorkerDeploymentVersionRequestSchema,
    response: CreateWorkerDeploymentVersionResponseSchema,
  })

export const getNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    query: v.partial(
      v.object({
        version: v.string(),
        'deploymentVersion.buildId': v.string(),
        'deploymentVersion.deploymentName': v.string(),
        reportTaskQueueStats: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: DescribeWorkerDeploymentVersionResponseSchema,
  })

export const deleteNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    query: v.partial(
      v.object({
        version: v.string(),
        'deploymentVersion.buildId': v.string(),
        'deploymentVersion.deploymentName': v.string(),
        skipDrainage: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        identity: v.string(),
      }),
    ),
    response: DeleteWorkerDeploymentVersionResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateComputeConfigHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: UpdateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: UpdateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdUpdateMetadataHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: UpdateWorkerDeploymentVersionMetadataRequestSchema,
    response: UpdateWorkerDeploymentVersionMetadataResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentVersionsDeploymentVersionDeploymentNameDeploymentVersionBuildIdValidateComputeConfigHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'deployment_version.deployment_name': v.string(),
      'deployment_version.build_id': v.string(),
    }),
    json: ValidateWorkerDeploymentVersionComputeConfigRequestSchema,
    response: ValidateWorkerDeploymentVersionComputeConfigResponseSchema,
  })

export const getNamespacesNamespaceWorkerDeploymentsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
    }),
  ),
  response: ListWorkerDeploymentsResponseSchema,
})

export const getNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  response: DescribeWorkerDeploymentResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  json: CreateWorkerDeploymentRequestSchema,
  response: CreateWorkerDeploymentResponseSchema,
})

export const deleteNamespacesNamespaceWorkerDeploymentsDeploymentNameHandler = defineHandler({
  param: v.object({ namespace: v.string(), deploymentName: v.string() }),
  query: v.partial(v.object({ identity: v.string() })),
  response: DeleteWorkerDeploymentResponseSchema,
})

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetCurrentVersionHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentCurrentVersionRequestSchema,
    response: SetWorkerDeploymentCurrentVersionResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetManagerHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentManagerRequestSchema,
    response: SetWorkerDeploymentManagerResponseSchema,
  })

export const postNamespacesNamespaceWorkerDeploymentsDeploymentNameSetRampingVersionHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), deploymentName: v.string() }),
    json: SetWorkerDeploymentRampingVersionRequestSchema,
    response: SetWorkerDeploymentRampingVersionResponseSchema,
  })

export const getNamespacesNamespaceWorkerTaskReachabilityHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      buildIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      taskQueues: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      reachability: v.picklist([
        'TASK_REACHABILITY_UNSPECIFIED',
        'TASK_REACHABILITY_NEW_WORKFLOWS',
        'TASK_REACHABILITY_EXISTING_WORKFLOWS',
        'TASK_REACHABILITY_OPEN_WORKFLOWS',
        'TASK_REACHABILITY_CLOSED_WORKFLOWS',
      ]),
    }),
  ),
  response: GetWorkerTaskReachabilityResponseSchema,
})

export const getNamespacesNamespaceWorkersHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
      includeSystemWorkers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ListWorkersResponseSchema,
})

export const getNamespacesNamespaceWorkersDescribeWorkerInstanceKeyHandler = defineHandler({
  param: v.object({ namespace: v.string(), workerInstanceKey: v.string() }),
  response: DescribeWorkerResponseSchema,
})

export const postNamespacesNamespaceWorkersFetchConfigHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: FetchWorkerConfigRequestSchema,
  response: FetchWorkerConfigResponseSchema,
})

export const postNamespacesNamespaceWorkersHeartbeatHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: RecordWorkerHeartbeatRequestSchema,
  response: RecordWorkerHeartbeatResponseSchema,
})

export const postNamespacesNamespaceWorkersUpdateConfigHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: UpdateWorkerConfigRequestSchema,
  response: UpdateWorkerConfigResponseSchema,
})

export const getNamespacesNamespaceWorkflowCountHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ query: v.string() })),
  response: CountWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(v.object({ nextPageToken: v.string() })),
  response: ListWorkflowRulesResponseSchema,
})

export const postNamespacesNamespaceWorkflowRulesHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  json: CreateWorkflowRuleRequestSchema,
  response: CreateWorkflowRuleResponseSchema,
})

export const getNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), ruleId: v.string() }),
  response: DescribeWorkflowRuleResponseSchema,
})

export const deleteNamespacesNamespaceWorkflowRulesRuleIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), ruleId: v.string() }),
  response: DeleteWorkflowRuleResponseSchema,
})

export const getNamespacesNamespaceWorkflowsHandler = defineHandler({
  param: v.object({ namespace: v.string() }),
  query: v.partial(
    v.object({
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      query: v.string(),
    }),
  ),
  response: ListWorkflowExecutionsResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
  query: v.partial(v.object({ 'execution.workflowId': v.string(), 'execution.runId': v.string() })),
  response: DescribeWorkflowExecutionResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
  query: v.partial(
    v.object({
      'execution.workflowId': v.string(),
      'execution.runId': v.string(),
      maximumPageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      nextPageToken: v.string(),
      waitNewEvent: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      historyEventFilterType: v.picklist([
        'HISTORY_EVENT_FILTER_TYPE_UNSPECIFIED',
        'HISTORY_EVENT_FILTER_TYPE_ALL_EVENT',
        'HISTORY_EVENT_FILTER_TYPE_CLOSE_EVENT',
      ]),
      skipArchival: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GetWorkflowExecutionHistoryResponseSchema,
})

export const getNamespacesNamespaceWorkflowsExecutionWorkflowIdHistoryReverseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
    query: v.partial(
      v.object({
        'execution.workflowId': v.string(),
        'execution.runId': v.string(),
        maximumPageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        nextPageToken: v.string(),
      }),
    ),
    response: GetWorkflowExecutionHistoryReverseResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdQueryQueryQueryTypeHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'execution.workflow_id': v.string(),
      'query.query_type': v.string(),
    }),
    json: QueryWorkflowRequestSchema,
    response: QueryWorkflowResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsExecutionWorkflowIdTriggerRuleHandler = defineHandler({
  param: v.object({ namespace: v.string(), 'execution.workflow_id': v.string() }),
  json: TriggerWorkflowRuleRequestSchema,
  response: TriggerWorkflowRuleResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: StartWorkflowExecutionRequestSchema,
  response: StartWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdCompleteHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskCompletedByIdRequestSchema,
    response: RespondActivityTaskCompletedByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdFailHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskFailedByIdRequestSchema,
    response: RespondActivityTaskFailedByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdHeartbeatHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RecordActivityTaskHeartbeatByIdRequestSchema,
    response: RecordActivityTaskHeartbeatByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdPauseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: PauseActivityExecutionRequestSchema,
    response: PauseActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResetHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: ResetActivityExecutionRequestSchema,
    response: ResetActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdResolveAsCanceledHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: RespondActivityTaskCanceledByIdRequestSchema,
    response: RespondActivityTaskCanceledByIdResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUnpauseHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: UnpauseActivityExecutionRequestSchema,
    response: UnpauseActivityExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdActivitiesActivityIdUpdateOptionsHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), activityId: v.string() }),
    json: UpdateActivityExecutionOptionsRequestSchema,
    response: UpdateActivityExecutionOptionsResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdPauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: PauseWorkflowExecutionRequestSchema,
  response: PauseWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowIdSignalWithStartSignalNameHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), workflowId: v.string(), signalName: v.string() }),
    json: SignalWithStartWorkflowExecutionRequestSchema,
    response: SignalWithStartWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowIdUnpauseHandler = defineHandler({
  param: v.object({ namespace: v.string(), workflowId: v.string() }),
  json: UnpauseWorkflowExecutionRequestSchema,
  response: UnpauseWorkflowExecutionResponseSchema,
})

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdCancelHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: RequestCancelWorkflowExecutionRequestSchema,
    response: RequestCancelWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdResetHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: ResetWorkflowExecutionRequestSchema,
    response: ResetWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdSignalSignalNameHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'workflow_execution.workflow_id': v.string(),
      signalName: v.string(),
    }),
    json: SignalWorkflowExecutionRequestSchema,
    response: SignalWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdTerminateHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: TerminateWorkflowExecutionRequestSchema,
    response: TerminateWorkflowExecutionResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateOptionsHandler =
  defineHandler({
    param: v.object({ namespace: v.string(), 'workflow_execution.workflow_id': v.string() }),
    json: UpdateWorkflowExecutionOptionsRequestSchema,
    response: UpdateWorkflowExecutionOptionsResponseSchema,
  })

export const postNamespacesNamespaceWorkflowsWorkflowExecutionWorkflowIdUpdateRequestInputNameHandler =
  defineHandler({
    param: v.object({
      namespace: v.string(),
      'workflow_execution.workflow_id': v.string(),
      'request.input.name': v.string(),
    }),
    json: UpdateWorkflowExecutionRequestSchema,
    response: UpdateWorkflowExecutionResponseSchema,
  })

export const getSystemInfoHandler = defineHandler({ response: GetSystemInfoResponseSchema })
